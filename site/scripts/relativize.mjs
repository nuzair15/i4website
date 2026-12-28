// Rewrites root-relative links in a built site to relative ones, so it can be opened from disk
// or served from a sub-path (for review previews). Not needed for the production deploy.
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, relative, dirname, posix } from "node:path";
const root = process.argv[2] || "dist";
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
for (const file of walk(root).filter((f) => /\.(html|css)$/.test(f))) {
  const rel = relative(dirname(file), root).split("\\").join("/") || ".";
  let s = readFileSync(file, "utf8");
  s = s.replace(/(href|src|poster|action)="\/(?!\/)([^"]*)"/g, (_, a, p) => {
    let t = p;
    if (t === "" || t.endsWith("/")) t += "index.html";
    else if (/\/[#?]|^[#?]/.test(t)) t = t.replace(/(^|\/)([#?])/, "$1index.html$2");
    return `${a}="${posix.normalize(rel + "/" + t)}"`;
  });
  s = s.replace(/url\(\/(?!\/)([^)]*)\)/g, (_, p) => `url(${posix.normalize(rel + "/" + p)})`);
  writeFileSync(file, s);
}
console.log("relativized", root);
