import assert from "node:assert/strict";

// Verifica o HTML servido, inclusive sem JavaScript, em dev ou next start.
const base = new URL(process.argv[2] || "http://127.0.0.1:3217");
const official = "https://www.psicanalistaklebermoreira.com.br";
const paths = ["/", "/politica-de-privacidade", "/termos-de-uso"];
const titles = new Set();
const descriptions = new Set();
const assets = new Set();
let checks = 0;

function check(condition, message) {
  assert.ok(condition, message);
  checks++;
}

function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]));
}

async function request(path, options = {}) {
  return fetch(new URL(path, base), { redirect: "manual", signal: AbortSignal.timeout(15000), ...options });
}

for (const path of paths) {
  const response = await request(path);
  check(response.status === 200, `${path}: HTTP 200`);
  check(!/noindex|nofollow|none/i.test(response.headers.get("x-robots-tag") || ""), `${path}: X-Robots-Tag`);
  const html = await response.text();
  const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map(([tag]) => attributes(tag));
  const links = [...html.matchAll(/<link\b[^>]*>/g)].map(([tag]) => attributes(tag));
  const value = name => meta.find(m => m.name === name || m.property === name)?.content;
  const canonical = links.filter(link => link.rel === "canonical");
  const expected = new URL(path, official).href;
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];

  check(!!title && !titles.has(title), `${path}: title único`);
  titles.add(title);
  check(!!value("description") && !descriptions.has(value("description")), `${path}: description única`);
  descriptions.add(value("description"));
  check(/<html\b[^>]*lang="pt-BR"/.test(html), `${path}: idioma`);
  check([...html.matchAll(/<h1\b/g)].length === 1, `${path}: um H1 no HTML inicial`);
  // A serialização de produção do Next omite a barra final na origem.
  check(canonical.length === 1 && new URL(canonical[0].href).href === expected, `${path}: canonical absoluta própria`);
  check(!meta.some(m => /robots|googlebot|bingbot/i.test(m.name || "") && /noindex|nofollow|none/i.test(m.content || "")), `${path}: indexável`);
  check(new URL(value("og:url")).href === expected, `${path}: og:url própria`);
  check(value("og:title") === title && value("og:description") === value("description"), `${path}: Open Graph consistente`);
  check(value("og:locale") === "pt_BR" && value("twitter:card") === "summary", `${path}: locale e Twitter Card`);
  check(value("twitter:title") === title && value("twitter:description") === value("description"), `${path}: Twitter consistente`);
  for (const key of ["og:image", "twitter:image"]) {
    const image = new URL(value(key));
    check(image.origin === official, `${path}: ${key} no domínio oficial`);
    assets.add(image.pathname);
  }

  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id));
  for (const [, tag] of html.matchAll(/(<a\b[^>]*>)/g)) {
    const href = attributes(tag).href;
    if (!href) continue;
    const url = new URL(href.replaceAll("&amp;", "&"), base);
    if (href.startsWith("#")) check(ids.has(decodeURIComponent(url.hash.slice(1))), `${path}: destino ${href}`);
    if (href.startsWith("/") && !href.startsWith("//")) check(paths.includes(url.pathname), `${path}: link interno ${href}`);
    if (url.hostname === "wa.me") check(/^\/\d{10,15}$/.test(url.pathname) && !!url.searchParams.get("text"), `${path}: WhatsApp válido`);
    if (url.protocol === "tel:") check(/^tel:\+\d{10,15}$/.test(href), `${path}: telefone válido`);
  }

  if (path === "/") {
    check(html.includes("Terapia de base psicanalítica para adultos.") && html.includes("100% on-line, pelo Google Meet"), "Conteúdo essencial no HTML sem JS");
    const scripts = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
    check(scripts.length === 1, "Um grafo JSON-LD");
    const schema = JSON.parse(scripts[0][1]);
    check(schema["@context"] === "https://schema.org", "Contexto JSON-LD");
    const graph = schema["@graph"];
    check(["WebSite", "WebPage", "Person", "Service"].every(type => graph.some(node => node["@type"] === type)), "Entidades semânticas");
    const nodeIds = new Set(graph.map(node => node["@id"]));
    check(nodeIds.size === graph.length, "IDs sem duplicação");
    for (const [, id] of JSON.stringify(schema).matchAll(/"@id":"([^"]+)"/g)) check(nodeIds.has(id), `Referência resolvida: ${id}`);
    check(!/"(?:aggregateRating|review|price|address|hasCredential)"/.test(JSON.stringify(schema)), "Sem alegações não verificadas no schema");
  }
  console.log(`OK ${path}: HTTP, metadados, HTML e links`);
}

const robotsResponse = await request("/robots.txt");
check(robotsResponse.status === 200 && /text\/plain/.test(robotsResponse.headers.get("content-type")), "robots: HTTP e MIME");
const robots = await robotsResponse.text();
check(/User-Agent:\s*\*/i.test(robots) && /Allow:\s*\//i.test(robots), "Acesso público de Googlebot, Bingbot e OAI-SearchBot");
check(!/Disallow:\s*\//i.test(robots) && !/GPTBot/i.test(robots), "Sem restrições novas nem política específica de treinamento");
check(robots.includes(`Sitemap: ${official}/sitemap.xml`), "Sitemap no robots");

const sitemapResponse = await request("/sitemap.xml");
check(sitemapResponse.status === 200 && /xml/.test(sitemapResponse.headers.get("content-type")), "sitemap: HTTP e MIME");
const sitemap = await sitemapResponse.text();
check(sitemap.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'), "Namespace do sitemap");
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
assert.deepEqual(locations.sort(), paths.map(path => new URL(path, official).href).sort());
check(!sitemap.includes("<lastmod>"), "Sem datas artificiais no sitemap");

for (const asset of [...assets, "/favicon.ico"]) check((await request(asset)).status === 200, `Imagem acessível: ${asset}`);
for (const bot of ["Googlebot", "bingbot", "OAI-SearchBot"]) check((await request("/", { headers: { "user-agent": bot } })).status === 200, `HTTP público para ${bot} (simulação local)`);
const missing = await request("/url-inexistente-seo");
check(missing.status === 404, "URL inexistente retorna 404");
check(/name="robots" content="noindex"/.test(await missing.text()), "404 não indexável");
console.log(`OK robots, sitemap, imagens, bots e 404 — ${checks} verificações`);
