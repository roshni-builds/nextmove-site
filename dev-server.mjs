// Local preview only (not deployed): serves the site and /api/score.
// MOCK_SCORE=1 returns a fake score so you can test without an API key.
import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import handler from "./api/score.js";

const root = path.resolve("."), port = Number(process.env.PORT || 8766);
const types = { ".html": "text/html; charset=utf-8", ".json": "application/json", ".jpg": "image/jpeg", ".js": "text/javascript", ".svg": "image/svg+xml" };

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/api/score") {
    let body = "";
    for await (const chunk of req) body += chunk;
    try { req.body = body ? JSON.parse(body) : {}; } catch { req.body = {}; }
    res.status = (code) => { res.statusCode = code; return res; };
    res.json = (obj) => { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(obj)); return res; };
    if (process.env.MOCK_SCORE === "1" && req.method === "POST") {
      await new Promise((r) => setTimeout(r, 800));
      return res.status(200).json({
        criteria: ["Structure", "Insight", "Analysis", "Recommendation", "Communication"].map((name, i) => ({ name, score: 8 + (i % 2), note: "Mock note." })),
        covered: [0, 1, 2], strengths: ["Mock strength"], gaps: ["Mock gap"], modelAnswer: "Mock model answer.",
      });
    }
    return handler(req, res);
  }
  const file = path.join(root, decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname));
  if (!file.startsWith(root) || /node_modules|\.env|api[\/\\]/.test(path.relative(root, file))) { res.statusCode = 404; return res.end("Not found"); }
  try {
    const data = await readFile(file);
    res.setHeader("Content-Type", types[path.extname(file)] || "application/octet-stream");
    res.end(data);
  } catch { res.statusCode = 404; res.end("Not found"); }
}).listen(port, () => console.log(`NextMove.ai on http://localhost:${port}`));
