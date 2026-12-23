// Serveur de production et de dev local (Bun 1.5 + bun:sqlite) :
// - sert le site statique généré dans _site/
// - expose l'API likes sur SQLite (WAL) :
//   GET  /api/likes   -> { counts: { "slug": 3, ... } }
//   POST /api/like    -> body { slug, liked } -> { count, liked }
// - expose l'API contact sur SQLite (WAL) + SMTPS natif (Infomaniak :465) :
//   POST /api/contact -> body { site, name, email, subject?, message, website?, startedAt? } -> { ok: true }
// Un like par visiteur : dédoublonnage par empreinte SHA-256(sel + IP + user-agent).

import { Database } from "bun:sqlite";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";

const SITE_DIR = resolve(import.meta.dir, "_site");
const DB_PATH = process.env.DB_PATH || join(process.env.DATA_DIR || join(import.meta.dir, "data"), "likes.sqlite");
const SALT = process.env.LIKE_SALT ?? "simoncourtois-likes-v1";
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,99}$/;
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"\x00-\x1f]+@[^\s@<>()[\]\\,;:"\x00-\x1f]+\.[^\s@<>()[\]\\,;:"\x00-\x1f]{2,}$/;
const ALLOWED_HOSTS = new Set([
  "simoncourtois.com",
  "www.simoncourtois.com",
  "nocturea.com",
  "www.nocturea.com",
  "localhost",
  "127.0.0.1",
]);
const HOSTNAME = process.env.HOST || "0.0.0.0";
const PORT = Number(process.env.PORT ?? 8000);
const SMTP_HOST = "mail.infomaniak.com";
const SMTP_PORT = 465;

mkdirSync(dirname(DB_PATH), { recursive: true });
const db = new Database(DB_PATH, { create: true });
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA synchronous = NORMAL;
  CREATE TABLE IF NOT EXISTS counts (
    slug TEXT PRIMARY KEY,
    count INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS votes (
    slug TEXT NOT NULL,
    fp TEXT NOT NULL,
    PRIMARY KEY (slug, fp)
  );
  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL,
    site TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL,
    ip TEXT NOT NULL DEFAULT '',
    user_agent TEXT NOT NULL DEFAULT '',
    email_sent INTEGER NOT NULL DEFAULT 0,
    email_error TEXT NOT NULL DEFAULT ''
  );
`);

const stmtAllCounts = db.query<{ slug: string; count: number }, []>("SELECT slug, count FROM counts");
const stmtHasVote = db.query<{ ok: number }, [string, string]>("SELECT 1 AS ok FROM votes WHERE slug = ? AND fp = ?");
const stmtGetCount = db.query<{ count: number }, [string]>("SELECT count FROM counts WHERE slug = ?");
const stmtInsertVote = db.query("INSERT OR IGNORE INTO votes (slug, fp) VALUES (?, ?)");
const stmtDeleteVote = db.query("DELETE FROM votes WHERE slug = ? AND fp = ?");
const stmtUpsertCount = db.query("INSERT INTO counts (slug, count) VALUES (?, ?) ON CONFLICT(slug) DO UPDATE SET count = excluded.count");

const stmtInsertContact = db.query<{ id: number }, [string, string, string, string, string, string, string, string]>(
  `INSERT INTO contacts (created_at, site, name, email, subject, message, ip, user_agent, email_sent, email_error)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, '')
   RETURNING id`,
);
const stmtUpdateContactEmail = db.query<void, [number, string, number]>(
  "UPDATE contacts SET email_sent = ?, email_error = ? WHERE id = ?",
);

const toggleLikeTx = db.transaction((slug: string, fp: string, liked: boolean): number => {
  const has = Boolean(stmtHasVote.get(slug, fp));
  const current = stmtGetCount.get(slug)?.count ?? 0;
  if (liked === has) return current;
  const next = liked ? current + 1 : Math.max(0, current - 1);
  if (liked) stmtInsertVote.run(slug, fp);
  else stmtDeleteVote.run(slug, fp);
  stmtUpsertCount.run(slug, next);
  return next;
});

function getCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const row of stmtAllCounts.all()) {
    counts[row.slug] = row.count;
  }
  return counts;
}

function clientIp(req: Request, server: ReturnType<typeof Bun.serve>): string {
  const real = req.headers.get("x-real-ip");
  if (real) return real.trim();
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return server.requestIP(req)?.address ?? "";
}

async function fingerprint(req: Request, server: ReturnType<typeof Bun.serve>): Promise<string> {
  const ip = clientIp(req, server);
  const ua = req.headers.get("user-agent") ?? "";
  const data = new TextEncoder().encode(`${SALT}|${ip}|${ua}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

function slugExists(slug: string): boolean {
  return existsSync(join(SITE_DIR, "journal", slug, "index.html"));
}

/* ------------------------------------------------------------ contact API */

const CONTACT_WINDOW_MS = 15 * 60 * 1000;
const CONTACT_MAX_PER_WINDOW = 5;
const contactHits = new Map<string, number[]>();

function isContactRateLimited(ip: string): boolean {
  const now = Date.now();
  const cutoff = now - CONTACT_WINDOW_MS;
  if (contactHits.size > 500) {
    for (const [k, times] of contactHits) {
      const kept = times.filter((t) => t > cutoff);
      if (kept.length === 0) contactHits.delete(k);
      else contactHits.set(k, kept);
    }
  }
  const prev = (contactHits.get(ip) ?? []).filter((t) => t > cutoff);
  if (prev.length >= CONTACT_MAX_PER_WINDOW) {
    contactHits.set(ip, prev);
    return true;
  }
  prev.push(now);
  contactHits.set(ip, prev);
  return false;
}

function hostFromHeader(raw: string | null): string {
  if (!raw) return "";
  return raw.trim().toLowerCase().replace(/:\d+$/, "");
}

function originAllowed(req: Request): boolean {
  const host = hostFromHeader(req.headers.get("host"));
  if (!ALLOWED_HOSTS.has(host)) return false;
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      const originHost = new URL(origin).hostname.toLowerCase();
      if (!ALLOWED_HOSTS.has(originHost)) return false;
    } catch {
      return false;
    }
  }
  return true;
}

type SiteKey = "nocturea" | "simoncourtois";

function inferSite(rawSite: unknown, req: Request): SiteKey | null {
  const s = typeof rawSite === "string" ? rawSite.trim().toLowerCase() : "";
  if (s === "nocturea" || s === "simoncourtois") return s;
  const host = hostFromHeader(req.headers.get("host"));
  if (host.includes("nocturea")) return "nocturea";
  if (host.includes("simoncourtois")) return "simoncourtois";
  return null;
}

function encodeRfc2047(text: string): string {
  const bytes = new TextEncoder().encode(text);
  const b64 = Buffer.from(bytes).toString("base64");
  return `=?UTF-8?B?${b64}?=`;
}

function cleanHeaderValue(s: string): string {
  return s.replace(/[\r\n]+/g, " ").trim();
}

function dotStuffCrlf(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n")
    .map((line) => (line.startsWith(".") ? "." + line : line))
    .join("\r\n");
}

function smtpCredentials(site: SiteKey): { user: string; pass: string; label: string } {
  if (site === "nocturea") {
    return {
      user: (process.env.NOCTUREA_SMTP_USER || "hello@nocturea.com").trim(),
      pass: (process.env.NOCTUREA_SMTP_PASS || "").trim(),
      label: "Nocturea",
    };
  }
  return {
    user: (process.env.SIMON_SMTP_USER || "hello@simoncourtois.com").trim(),
    pass: (process.env.SIMON_SMTP_PASS || "").trim(),
    label: "Simon Courtois",
  };
}

async function sendSmtps(opts: {
  user: string;
  pass: string;
  fromLabel: string;
  replyToName: string;
  replyToEmail: string;
  subject: string;
  body: string;
}): Promise<void> {
  const timeoutMs = 12_000;
  let buffer = "";
  const decoder = new TextDecoder();
  let pendingResolve: ((res: { code: number; text: string }) => void) | null = null;
  let pendingReject: ((err: Error) => void) | null = null;

  function tryDrain() {
    if (!pendingResolve) return;
    const lines = buffer.split("\r\n");
    for (let i = 0; i < lines.length - 1; i++) {
      const line = lines[i];
      if (/^\d{3} /.test(line)) {
        const code = Number(line.slice(0, 3));
        const text = lines.slice(0, i + 1).join("\n");
        buffer = lines.slice(i + 1).join("\r\n");
        const r = pendingResolve;
        pendingResolve = null;
        pendingReject = null;
        r({ code, text });
        return;
      }
    }
  }

  function nextResponse(): Promise<{ code: number; text: string }> {
    return new Promise((res, rej) => {
      pendingResolve = res;
      pendingReject = rej;
      tryDrain();
    });
  }

  let socket: Awaited<ReturnType<typeof Bun.connect>> | null = null;
  const timer = setTimeout(() => {
    const err = new Error("SMTP timeout");
    if (pendingReject) {
      const r = pendingReject;
      pendingResolve = null;
      pendingReject = null;
      r(err);
    }
    try { socket?.end(); } catch {}
  }, timeoutMs);

  try {
    const greetingPromise = nextResponse();
    socket = await Bun.connect({
      hostname: SMTP_HOST,
      port: SMTP_PORT,
      tls: true,
      socket: {
        data(_sock, chunk) {
          buffer += decoder.decode(chunk, { stream: true });
          tryDrain();
        },
        error(_sock, err) {
          if (pendingReject) {
            const r = pendingReject;
            pendingResolve = null;
            pendingReject = null;
            r(err instanceof Error ? err : new Error(String(err)));
          }
        },
        close() {
          if (pendingReject) {
            const r = pendingReject;
            pendingResolve = null;
            pendingReject = null;
            r(new Error("SMTP connection closed unexpectedly"));
          }
        },
      },
    });

    async function expect(expected: number[], cmd?: string): Promise<void> {
      const p = cmd === undefined ? greetingPromise : nextResponse();
      if (cmd !== undefined) {
        socket!.write(cmd + "\r\n");
      }
      const resp = await p;
      if (!expected.includes(resp.code)) {
        throw new Error(`SMTP ${resp.code}: ${resp.text.slice(0, 200)}`);
      }
    }

    await expect([220]);
    await expect([250], "EHLO simoncourtois.com");

    const authToken = Buffer.from(`\u0000${opts.user}\u0000${opts.pass}`, "utf8").toString("base64");
    await expect([235], `AUTH PLAIN ${authToken}`);
    await expect([250], `MAIL FROM:<${opts.user}>`);
    await expect([250, 251], `RCPT TO:<${opts.user}>`);
    await expect([354], "DATA");

    const domain = opts.user.split("@")[1] || "simoncourtois.com";
    const safeReplyName = cleanHeaderValue(opts.replyToName).replace(/["<>]/g, "");
    const headers = [
      `From: ${encodeRfc2047(opts.fromLabel)} <${opts.user}>`,
      `To: <${opts.user}>`,
      `Reply-To: ${encodeRfc2047(safeReplyName)} <${cleanHeaderValue(opts.replyToEmail)}>`,
      `Subject: ${encodeRfc2047(cleanHeaderValue(opts.subject))}`,
      `Date: ${new Date().toUTCString()}`,
      `Message-ID: <${crypto.randomUUID()}@${domain}>`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=utf-8",
      "Content-Transfer-Encoding: 8bit",
    ].join("\r\n");

    const payload = `${headers}\r\n\r\n${dotStuffCrlf(opts.body)}\r\n.`;
    await expect([250], payload);

    try {
      socket.write("QUIT\r\n");
    } catch {}
  } finally {
    clearTimeout(timer);
    try { socket?.end(); } catch {}
  }
}

async function handleContact(req: Request, srv: ReturnType<typeof Bun.serve>): Promise<Response> {
  if (!originAllowed(req)) {
    return json({ error: "origine non autorisée" }, 403);
  }

  const ip = clientIp(req, srv);
  if (isContactRateLimited(ip)) {
    return json({ error: "trop de messages envoyés, réessayez plus tard" }, 429);
  }

  const ct = (req.headers.get("content-type") ?? "").toLowerCase();
  let raw: Record<string, unknown>;
  try {
    if (ct.includes("application/json")) {
      raw = (await req.json()) as Record<string, unknown>;
    } else if (ct.includes("application/x-www-form-urlencoded")) {
      const params = new URLSearchParams(await req.text());
      raw = Object.fromEntries(params.entries());
    } else {
      return json({ error: "content-type non supporté" }, 415);
    }
  } catch {
    return json({ error: "corps de requête invalide" }, 400);
  }

  // Honeypot anti-spam : répondre 200 silencieusement sans enregistrer.
  const honeypot = typeof raw.website === "string" ? raw.website.trim() : "";
  if (honeypot.length > 0) {
    return json({ ok: true });
  }

  // Vérification optionnelle de durée de remplissage (< 1.5s = bot probable).
  if (raw.startedAt !== undefined && raw.startedAt !== null && raw.startedAt !== "") {
    const started = Number(raw.startedAt);
    if (Number.isFinite(started) && started > 0 && Date.now() - started < 1500) {
      return json({ ok: true });
    }
  }

  const site = inferSite(raw.site, req);
  if (!site) {
    return json({ error: "site invalide" }, 400);
  }

  const name = typeof raw.name === "string" ? cleanHeaderValue(raw.name) : "";
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const subjectRaw = typeof raw.subject === "string" ? cleanHeaderValue(raw.subject) : "";

  let message = typeof raw.message === "string" ? raw.message.trim() : "";
  if (!message && typeof raw.project === "string") {
    const parts = [raw.project.trim()];
    if (typeof raw.deadline === "string" && raw.deadline.trim()) {
      parts.push(`Échéance : ${raw.deadline.trim()}`);
    }
    if (typeof raw.budget === "string" && raw.budget.trim()) {
      parts.push(`Budget : ${raw.budget.trim()}`);
    }
    message = parts.filter(Boolean).join("\n\n");
  }

  if (name.length < 1 || name.length > 120) {
    return json({ error: "nom invalide (1 à 120 caractères)" }, 400);
  }
  if (email.length < 3 || email.length > 254 || /[\r\n]/.test(email) || !EMAIL_RE.test(email)) {
    return json({ error: "adresse e-mail invalide" }, 400);
  }
  if (subjectRaw.length > 200) {
    return json({ error: "sujet trop long (max 200 caractères)" }, 400);
  }
  if (message.length < 5 || message.length > 5000) {
    return json({ error: "message invalide (5 à 5000 caractères)" }, 400);
  }

  const ua = (req.headers.get("user-agent") ?? "").slice(0, 300);
  const createdAt = new Date().toISOString();
  const row = stmtInsertContact.get(createdAt, site, name, email, subjectRaw, message, ip, ua);
  const id = row?.id ?? 0;

  const creds = smtpCredentials(site);
  if (!creds.pass || creds.pass === "CHANGE_ME") {
    stmtUpdateContactEmail.run(0, "smtp_not_configured", id);
    console.log(`[contact] saved id=${id} site=${site} (smtp_not_configured)`);
    return json({ ok: true });
  }

  const mailSubject = subjectRaw
    ? `[${creds.label}] ${subjectRaw}`
    : `[${creds.label}] Nouveau message de ${name}`;
  const mailBody = [
    `Site : ${site}`,
    `Nom : ${name}`,
    `Email : ${email}`,
    subjectRaw ? `Sujet : ${subjectRaw}` : null,
    `Date : ${createdAt}`,
    `IP : ${ip}`,
    "",
    "---",
    "",
    message,
  ].filter((line) => line !== null).join("\n");

  try {
    await sendSmtps({
      user: creds.user,
      pass: creds.pass,
      fromLabel: creds.label,
      replyToName: name,
      replyToEmail: email,
      subject: mailSubject,
      body: mailBody,
    });
    stmtUpdateContactEmail.run(1, "", id);
    console.log(`[contact] sent id=${id} site=${site}`);
  } catch (err) {
    const errMsg = (err instanceof Error ? err.message : String(err)).slice(0, 500);
    stmtUpdateContactEmail.run(0, errMsg, id);
    console.error(`[contact] saved id=${id} site=${site} smtp_error=${errMsg}`);
  }

  return json({ ok: true });
}

/* ------------------------------------------------------------ static files */

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/rss+xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

function cacheControlFor(ext: string): string {
  if ([".css", ".js", ".woff2", ".png", ".jpg", ".jpeg", ".svg", ".webp", ".ico"].includes(ext)) {
    return "public, max-age=604800";
  }
  return "no-cache";
}

function serveStatic(pathname: string): Response {
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return new Response("Bad Request", { status: 400 });
  }
  const candidate = resolve(SITE_DIR, "." + decoded);
  if (!candidate.startsWith(SITE_DIR)) {
    return new Response("Forbidden", { status: 403 });
  }
  let filePath: string | null = null;
  if (existsSync(candidate)) {
    const st = statSync(candidate);
    if (st.isDirectory()) {
      if (!decoded.endsWith("/")) {
        return Response.redirect(`${pathname}/`, 301);
      }
      const idx = join(candidate, "index.html");
      if (existsSync(idx)) filePath = idx;
    } else if (st.isFile()) {
      filePath = candidate;
    }
  }
  if (!filePath) {
    const notFound = join(SITE_DIR, "404.html");
    if (existsSync(notFound)) {
      return new Response(Bun.file(notFound), {
        status: 404,
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" },
      });
    }
    return new Response("404 Not Found", { status: 404 });
  }
  const ext = extname(filePath).toLowerCase();
  return new Response(Bun.file(filePath), {
    status: 200,
    headers: {
      "content-type": MIME[ext] ?? "application/octet-stream",
      "cache-control": cacheControlFor(ext),
    },
  });
}

const server = Bun.serve({
  hostname: HOSTNAME,
  port: PORT,
  async fetch(req, srv) {
    const url = new URL(req.url);
    if (url.pathname === "/api/likes" && req.method === "GET") {
      return json({ counts: getCounts() });
    }
    if (url.pathname === "/api/like" && req.method === "POST") {
      let body: { slug?: unknown; liked?: unknown };
      try {
        body = (await req.json()) as { slug?: unknown; liked?: unknown };
      } catch {
        return json({ error: "corps JSON invalide" }, 400);
      }
      const slug = String(body.slug ?? "");
      const liked = Boolean(body.liked);
      if (!SLUG_RE.test(slug) || !slugExists(slug)) {
        return json({ error: "article inconnu" }, 404);
      }
      const fp = await fingerprint(req, srv);
      const count = toggleLikeTx(slug, fp, liked);
      return json({ count, liked });
    }
    if (url.pathname === "/api/contact" && req.method === "POST") {
      return await handleContact(req, srv);
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405 });
    }
    return serveStatic(url.pathname);
  },
});

console.log(`Portfolio Bun server listening on http://${server.hostname}:${server.port}`);
