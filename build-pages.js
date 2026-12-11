#!/usr/bin/env node
/*
 * Creates the clean-URL page files for GitHub Pages.
 *
 * The site is a single-page app, so every page (/history/, /teams/ ...) needs a real
 * file at that address or GitHub Pages would answer "404". For each page listed in
 * `const pages={...}` in app.js this script writes <page>/index.html (a copy of the
 * stamped index.html with that page's canonical URL), plus 404.html for unknown
 * addresses. Run after stamp-version.js; the deploy workflow does both.
 *
 * Usage:  node scripts/build-pages.js [site-folder]
 */
const fs = require('fs');
const path = require('path');

const ORIGIN = 'https://penshurstparkcc.com';
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');

const match = app.match(/const pages=\{([^}]*)\}/);
if (!match) { console.error('ERROR: could not find "const pages={...}" in app.js.'); process.exit(1); }
const keys = match[1].split(',').map(s => s.trim().split(':')[0].trim()).filter(Boolean);
if (!keys.includes('home')) { console.error('ERROR: no "home" page found in app.js.'); process.exit(1); }

// Each page sits one folder down, so its relative links (styles.css, media/...) must resolve from the
// site folder. A relative <base> does that wherever the site is hosted (root or sub-folder).
const VIEWPORT = '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">';
if (!html.includes(VIEWPORT)) { console.error('ERROR: viewport meta tag not found in index.html.'); process.exit(1); }
if (/<base\s/i.test(html)) { console.error('ERROR: index.html must not contain a <base> tag.'); process.exit(1); }
const withBase = (page, href) => page.replace(VIEWPORT, `${VIEWPORT}\n<base href="${href}">`);

function withUrl(page, url) {
  return page
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
}

for (const key of keys.filter(k => k !== 'home')) {
  const dir = path.join(root, key);
  if (fs.existsSync(dir) && !fs.existsSync(path.join(dir, 'index.html'))) {
    console.error(`ERROR: "${key}" already exists in the site folder and is not a generated page.`);
    process.exit(1);
  }
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), withBase(withUrl(html, `${ORIGIN}/${key}/`), '../'));
  console.log(`/${key}/  ->  ${key}/index.html`);
}
// 404.html can be served from any depth, so it points at the site root (the live site is at the domain root).
fs.writeFileSync(path.join(root, '404.html'), withBase(html, '/'));
console.log('404.html written. Pages built:', keys.length);
