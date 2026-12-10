// Minimal zero-dependency static server for Railway. Serves ./public.
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, "public");
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

http
  .createServer((req, res) => {
    let raw;
    try { raw = decodeURIComponent(req.url.split("?")[0]); } catch { raw = "/"; }
    const rel = raw === "/" ? "index.html" : raw.replace(/^\/+/, "");
    const file = path.resolve(ROOT, rel);
    if (!file.startsWith(ROOT + path.sep)) {
      res.writeHead(403).end("Forbidden");
      return;
    }
    fs.readFile(file, (err, body) => {
      if (err) {
        fs.readFile(path.join(ROOT, "index.html"), (e2, home) => {
          if (e2) res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
          else res.writeHead(200, { "Content-Type": TYPES[".html"] }).end(home);
        });
        return;
      }
      res.writeHead(200, {
        "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream",
        "Cache-Control": "no-cache",
      });
      res.end(body);
    });
  })
  .listen(PORT, "0.0.0.0", () => console.log(`Shannon Valley Excavac wireframe listening on ${PORT}`));
