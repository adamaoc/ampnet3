// Writes public/_redirects and the static pages at old case-study addresses.
// This site is a folder of files. Next.js cannot send a 301 from that export.
// _redirects is the 301 list (Cloudflare Pages and Netlify read it).
// The HTML pages are what the current static host actually serves. Each one
// points search engines and browsers at the new slug.

import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import routes from '../src/data/case-study-routes.json' with { type: 'json' };

const ORIGIN = 'https://ampnet.media';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

// Old addresses that no longer have their own page.
const preserved = [
  {
    // Sample blog page, removed.
    from: '/magic',
    to: '',
    title: 'Home',
    link: 'Go to the home page',
  },
  {
    from: '/works/websites/f12af726-c2c4-48b5-8ff7-84d6c7fd6f12',
    to: '/works',
    title: 'Work',
    link: 'See the work',
  },
  {
    from: '/works/websites/396fda62-3465-4da0-a934-b82272819e99',
    to: '/works',
    title: 'Work',
    link: 'See the work',
  },
];

function redirects() {
  const list = [...preserved];
  for (const [id, route] of Object.entries(routes)) {
    if (id === route.slug) continue;
    const to = `/works/${route.section}/${route.slug}`;
    const sections = [route.section, ...(route.legacySections ?? [])];
    for (const section of sections) {
      list.push({
        from: `/works/${section}/${id}`,
        to,
        title: route.title,
        link: `See ${route.title}`,
      });
    }
  }
  return list;
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function page({ title, link, to }) {
  const dest = `${to}/`;
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(title)} — AMPNET</title>
    <link rel="canonical" href="${ORIGIN}${dest}" />
    <meta name="robots" content="noindex" />
    <meta http-equiv="refresh" content="0; url=${dest}" />
    <script>location.replace('${dest}');</script>
  </head>
  <body>
    <p><a href="${dest}">${escapeHtml(link)}</a></p>
  </body>
</html>
`;
}

const list = redirects();
const lines = [];
for (const item of list) {
  lines.push(`${item.from}  ${item.to}/  301`);
  lines.push(`${item.from}/  ${item.to}/  301`);
}
writeFileSync(path.join(root, 'public/_redirects'), `${lines.join('\n')}\n`);

for (const item of list) {
  const file = path.join(root, 'public', item.from.slice(1), 'index.html');
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, page(item));
}

console.log(`Wrote ${list.length} permanent redirects.`);
