// Lists every built page for search engines.
const pages = import.meta.glob("./**/*.astro", { eager: true });
export function GET() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const paths = Object.keys(pages)
    .filter((p) => !p.includes("[") && !p.includes("404") && !p.includes("sitemap"))
    .map((p) => p.replace(/^\.\//, "/").replace(/(index)?\.astro$/, "").replace(/([^/])$/, "$1/"));
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...new Set(paths)].sort().map((p) => `  <url><loc>https://i4techno.com${p}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n")}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
