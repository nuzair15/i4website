// Serve scene.html (with node_modules) locally and save renders as transparent PNGs.
// usage: node render.mjs <outDir> "<name>?query" ...
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { chromePath } from "../scripts/lib/browser.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const types = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript" };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const f = u.startsWith("/node_modules/") ? path.join(ROOT, u) : path.join(import.meta.dirname, u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": types[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
}).listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const port = server.address().port;

const [out, ...jobs] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const b = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
for (const job of jobs) {
  const [name, query = ""] = job.split("?");
  const qs = new URLSearchParams(query);
  const w = +(qs.get("w") || 1600), h = +(qs.get("h") || 1400);
  const p = await b.newPage();
  const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  await p.goto(`http://127.0.0.1:${port}/scene.html?${query}`, { waitUntil: "load" });
  await p.waitForFunction("window.__done === true", { timeout: 300000 });
  const data = await p.evaluate(() => document.querySelector("canvas").toDataURL("image/png"));
  fs.writeFileSync(path.join(out, name + ".png"), Buffer.from(data.split(",")[1], "base64"));
  console.log(name, errs.length ? "ERRORS: " + errs.join(" | ") : "ok");
  await p.close();
}
await b.close(); server.close();
