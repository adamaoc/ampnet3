// Checks the static export: robots, sitemap, JSON-LD, alts, and old URLs.
import { existsSync, readFileSync, statSync } from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import routes from '../src/data/case-study-routes.json' with { type: 'json' };
import publicPaths from '../src/data/public-paths.json' with { type: 'json' };

const ORIGIN = 'https://ampnet.media';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'out');
const failures = [];

function fail(message) {
  failures.push(message);
}

function readOut(rel) {
  const file = path.join(out, rel);
  if (!existsSync(file)) {
    fail(`Missing ${rel}`);
    return '';
  }
  return readFileSync(file, 'utf8');
}

function jsonLd(html) {
  const blocks = [];
  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  for (const match of html.matchAll(re)) {
    try {
      blocks.push(JSON.parse(match[1]));
    } catch (error) {
      fail(`JSON-LD is not valid JSON: ${error.message}`);
    }
  }
  return blocks;
}

function meta(html, attr, key) {
  const re = new RegExp(
    `<meta ${attr}="${key}" content="([^"]*)"`,
    'g'
  );
  return [...html.matchAll(re)].map(match => match[1]);
}

const robots = readOut('robots.txt');
if (!/user-agent:\s*\*/i.test(robots)) fail('robots.txt does not allow every crawler');
if (!/^allow:\s*\/\s*$/im.test(robots)) fail('robots.txt does not allow /');
if (/^disallow:\s*\/\s*$/im.test(robots)) fail('robots.txt blocks the site');
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) {
  fail('robots.txt does not point at the sitemap');
}

const sitemap = readOut('sitemap.xml');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const caseUrls = Object.values(routes).map(
  route => `${ORIGIN}/works/${route.section}/${route.slug}/`
);
const expected = [
  ...publicPaths.map(item => new URL(item, ORIGIN).href),
  ...caseUrls,
];
const missing = expected.filter(url => !locs.includes(url));
const extra = locs.filter(url => !expected.includes(url));
if (missing.length) fail(`Sitemap is missing ${missing.join(', ')}`);
if (extra.length) fail(`Sitemap has unexpected URLs ${extra.join(', ')}`);
if (new Set(locs).size !== locs.length) fail('Sitemap repeats a URL');
if (locs.some(url => !url.startsWith(`${ORIGIN}/`))) {
  fail('Sitemap has a URL outside https://ampnet.media');
}
if (/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/.test(sitemap)) {
  fail('Sitemap still lists an old id URL');
}

const redirectText = readFileSync(path.join(root, 'public/_redirects'), 'utf8');
const rules = redirectText
  .split('\n')
  .map(line => line.trim())
  .filter(Boolean)
  .map(line => {
    const [from, to, code] = line.split(/\s+/);
    return { from, to, code };
  });
if (rules.some(rule => rule.code !== '301')) fail('A redirect is not a 301');

const expectedRedirects = [];
for (const [id, route] of Object.entries(routes)) {
  if (id === route.slug) continue;
  const to = `/works/${route.section}/${route.slug}/`;
  for (const section of [route.section, ...(route.legacySections ?? [])]) {
    expectedRedirects.push({ from: `/works/${section}/${id}`, to });
    expectedRedirects.push({ from: `/works/${section}/${id}/`, to });
  }
}
for (const item of expectedRedirects) {
  const rule = rules.find(entry => entry.from === item.from);
  if (!rule) fail(`Missing 301 from ${item.from}`);
  else if (rule.to !== item.to) {
    fail(`${item.from} points at ${rule.to}, expected ${item.to}`);
  }
  const html = readOut(
    `${item.from.replace(/^\/|\/$/g, '')}/index.html`
  );
  if (!html.includes(`url=${item.to}`) || !html.includes(`${ORIGIN}${item.to}`)) {
    fail(`Old page ${item.from} does not send people to ${item.to}`);
  }
  if (!html.includes('noindex')) fail(`Old page ${item.from} can be indexed`);
}

const home = readOut('index.html');
const orgBlocks = jsonLd(home);
const graph = orgBlocks.flatMap(block => block['@graph'] || [block]);
const org = graph.find(
  node =>
    node['@type']?.includes?.('Organization') &&
    node['@type']?.includes?.('LocalBusiness')
);
if (!org) fail('Home page has no Organization / LocalBusiness JSON-LD');
else {
  if (org.name !== 'AmpNet Media') fail(`Organization name is ${org.name}`);
  if (org.url !== ORIGIN) fail(`Organization url is ${org.url}`);
  if (org.email !== 'contact@ampnetmedia.com') fail(`Organization email is ${org.email}`);
  if (org.areaServed?.name !== 'Dallas-Fort Worth, Texas') {
    fail('Organization area served is wrong');
  }
  if (JSON.stringify(org.sameAs) !== JSON.stringify(['https://github.com/ampnetmedia'])) {
    fail(`sameAs is ${JSON.stringify(org.sameAs)}`);
  }
  const dumped = JSON.stringify(org);
  if (/streetAddress|telephone|phone/i.test(dumped)) {
    fail('Organization includes an address or phone');
  }
}
if (!graph.some(node => node['@type'] === 'WebSite' && node.url === ORIGIN)) {
  fail('Home page has no WebSite JSON-LD');
}

const pagesToScan = [
  'index.html',
  'works/index.html',
  'works/websites/index.html',
  ...Object.values(routes).map(
    route => `works/${route.section}/${route.slug}/index.html`
  ),
];

for (const rel of pagesToScan) {
  const html = readOut(rel);
  if (/<img\b[^>]*\balt=""/i.test(html)) fail(`${rel} still has an empty image alt`);
  const hrefs = html.match(/href="[^"]+"/g) || [];
  for (const href of hrefs) {
    if (/[0-9a-f]{8}-[0-9a-f]{4}-/.test(href)) {
      fail(`${rel} still links to an old id: ${href}`);
    }
  }
}

for (const route of Object.values(routes)) {
  const rel = `works/${route.section}/${route.slug}/index.html`;
  const html = readOut(rel);
  const canonical = html.match(/rel="canonical" href="([^"]+)"/);
  const wanted = `${ORIGIN}/works/${route.section}/${route.slug}/`;
  if (canonical?.[1] !== wanted) {
    fail(`${rel} canonical is ${canonical?.[1] ?? 'missing'}`);
  }
  const works = jsonLd(html).filter(block => block['@type'] === 'CreativeWork');
  if (works.length !== 1) fail(`${rel} should have one CreativeWork`);
  else {
    const work = works[0];
    if (work.name !== route.title) fail(`${rel} CreativeWork name is ${work.name}`);
    if (!work.description) fail(`${rel} CreativeWork has no description`);
    if (!String(work.image).startsWith(`${ORIGIN}/images/projects/`)) {
      fail(`${rel} CreativeWork image is ${work.image}`);
    }
    if (work.url !== wanted) fail(`${rel} CreativeWork url is ${work.url}`);
  }
  const og = meta(html, 'property', 'og:image');
  const twitter = meta(html, 'name', 'twitter:image');
  if (og.length !== 1 || og[0].endsWith('/og.png')) {
    fail(`${rel} social image is ${og.join(', ') || 'missing'}`);
  }
  if (twitter.length !== 1 || twitter[0] !== og[0]) {
    fail(`${rel} twitter image does not match og:image`);
  }
  if (!html.includes(new URL(og[0]).pathname)) {
    fail(`${rel} does not show the same cover it shares`);
  }
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  const h1Text = h1?.[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  if (h1Text !== route.title) fail(`${rel} heading is ${h1Text}`);
}

const homeOg = meta(home, 'property', 'og:image');
if (!homeOg.some(url => url.endsWith('/og.png'))) {
  fail('Home social image should stay the shared site image');
}

function fileFor(pathname) {
  const rel = decodeURIComponent(pathname).replace(/^\/+/, '');
  const direct = path.join(out, rel);
  if (rel && existsSync(direct) && statSync(direct).isFile()) return direct;
  const index = path.join(out, rel, 'index.html');
  if (existsSync(index)) return index;
  return null;
}

function serve() {
  return new Promise(resolve => {
    const server = http.createServer((req, res) => {
      const pathname = new URL(req.url, ORIGIN).pathname;
      const rule = rules.find(entry => entry.from === pathname);
      if (rule) {
        res.writeHead(301, { Location: rule.to });
        res.end();
        return;
      }
      const file = fileFor(pathname);
      if (!file) {
        res.writeHead(404);
        res.end();
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(readFileSync(file));
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

function get(port, urlPath) {
  return new Promise((resolve, reject) => {
    const req = http.get({ hostname: '127.0.0.1', port, path: urlPath }, res => {
      res.resume();
      resolve({ status: res.statusCode, location: res.headers.location });
    });
    req.on('error', reject);
  });
}

const server = await serve();
const { port } = server.address();
try {
  for (const rule of rules) {
    const response = await get(port, rule.from);
    if (response.status !== 301 || response.location !== rule.to) {
      fail(
        `${rule.from} returned ${response.status} ${response.location ?? ''}, expected 301 ${rule.to}`
      );
    }
  }
  const fresh = await get(port, '/works/websites/schedule-clean/');
  if (fresh.status !== 200) fail(`New Schedule Clean URL returned ${fresh.status}`);
  const robotsResponse = await get(port, '/robots.txt');
  if (robotsResponse.status !== 200) fail(`robots.txt returned ${robotsResponse.status}`);
  const sitemapResponse = await get(port, '/sitemap.xml');
  if (sitemapResponse.status !== 200) {
    fail(`sitemap.xml returned ${sitemapResponse.status}`);
  }
} finally {
  await new Promise(resolve => server.close(resolve));
}

if (failures.length) {
  console.error(failures.map(item => `- ${item}`).join('\n'));
  process.exit(1);
}

console.log(
  `SEO check passed: ${locs.length} sitemap URLs, ${rules.length} redirect rules return 301.`
);
