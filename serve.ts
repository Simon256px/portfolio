// Serveur de production et de dev local (Bun 1.5 + bun:sqlite) :
// - sert le site statique généré dans _site/
// - expose l'API likes sur SQLite (WAL) :
//   GET  /api/likes  -> { counts: { "slug": 3, ... } }
//   POST /api/like   -> body { slug, liked } -> { count, liked }
// Un like par visiteur : dédoublonnage par empreinte SHA-256(sel + IP + user-agent).

import { Database } from "bun:sqlite";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";

const SITE_DIR = resolve(import.meta.dir, "_site");
const DB_PATH = process.env.DB_PATH || join(process.env.DATA_DIR || join(import.meta.dir, "data"), "likes.sqlite");
const SALT = process.env.LIKE_SALT ?? "simoncourtois-likes-v1";
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,99}$/;
const HOSTNAME = process.env.HOST || "0.0.0.0";
const PORT = Number(process.env.PORT ?? 8000);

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
`);

const stmtAllCounts = db.query<{ slug: string; count: number }, []>("SELECT slug, count FROM counts");
const stmtHasVote = db.query<{ ok: number }, [string, string]>("SELECT 1 AS ok FROM votes WHERE slug = ? AND fp = ?");
const stmtGetCount = db.query<{ count: number }, [string]>("SELECT count FROM counts WHERE slug = ?");
const stmtInsertVote = db.query("INSERT OR IGNORE INTO votes (slug, fp) VALUES (?, ?)");
const stmtDeleteVote = db.query("DELETE FROM votes WHERE slug = ? AND fp = ?");
const stmtUpsertCount = db.query("INSERT INTO counts (slug, count) VALUES (?, ?) ON CONFLICT(slug) DO UPDATE SET count = excluded.count");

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
    if (req.method !== "GET" && req.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405 });
    }
    return serveStatic(url.pathname);
  },
});

console.log(`Portfolio Bun server listening on http://${server.hostname}:${server.port}`);
