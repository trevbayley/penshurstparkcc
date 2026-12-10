#!/usr/bin/env node
/*
 * Stamps cache-busting version strings into index.html.
 *
 * Replaces the ?v=... on styles.css, data.js and app.js with a short hash of each file's
 * contents, so a file's URL changes only when the file itself changes and
 * visitors never get a stale copy.
 *
 * Usage:  node scripts/stamp-version.js [site-folder]
 * The folder defaults to the repository root (the folder above /scripts).
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const indexPath = path.join(root, 'index.html');
const files = ['styles.css', 'data.js', 'app.js'];

let html = fs.readFileSync(indexPath, 'utf8');
let changed = false;

for (const file of files) {
  const hash = crypto.createHash('sha256')
    .update(fs.readFileSync(path.join(root, file)))
    .digest('hex')
    .slice(0, 10);
  const pattern = new RegExp(`(${file.replace('.', '\\.')}\\?v=)[^"']*`, 'g');
  if (!pattern.test(html)) {
    console.error(`ERROR: index.html has no "${file}?v=..." reference to stamp.`);
    process.exit(1);
  }
  const updated = html.replace(pattern, `$1${hash}`);
  if (updated !== html) changed = true;
  html = updated;
  console.log(`${file} -> v=${hash}`);
}

fs.writeFileSync(indexPath, html);
console.log(changed ? 'index.html updated.' : 'index.html already up to date.');
