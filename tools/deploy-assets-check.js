#!/usr/bin/env node
// Check that the files needed for a deploy exist and that the page, manifest
// and game bundles do not point at missing local assets.
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
let rootArg = '.';
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--root' && args[i + 1]) {
    rootArg = args[i + 1];
    i += 1;
  } else if (args[i].startsWith('--root=')) {
    rootArg = args[i].slice('--root='.length);
  }
}

const root = path.resolve(rootArg);
const problems = [];
const checked = new Set();
const relPath = (p) => path.relative(root, p).split(path.sep).join('/');

function exists(rel) {
  const clean = rel.replace(/^\.?\//, '').split(/[?#]/)[0];
  if (!clean) return true;
  checked.add(clean);
  return fs.existsSync(path.join(root, clean));
}

function checkRef(ref, source) {
  const value = String(ref || '').trim();
  if (!value) return;
  if (/^(?:[a-z]+:)?\/\//i.test(value)) return; // external URL
  if (/^(?:data|blob|mailto|tel|javascript):/i.test(value)) return;
  if (value.startsWith('#') || value.includes('${') || value.includes('{{')) return;
  const clean = value.replace(/^\.?\//, '').split(/[?#]/)[0];
  if (!clean || clean.endsWith('/')) return;
  if (!exists(clean)) problems.push(`${source}: missing ${clean}`);
}

for (const required of ['index.html', 'manifest.webmanifest']) {
  if (!fs.existsSync(path.join(root, required))) {
    problems.push(`missing required file: ${required}`);
  } else if (fs.statSync(path.join(root, required)).size === 0) {
    problems.push(`empty required file: ${required}`);
  }
}

const indexPath = path.join(root, 'index.html');
if (fs.existsSync(indexPath)) {
  const html = fs.readFileSync(indexPath, 'utf8');
  for (const match of html.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)) {
    checkRef(match[1], 'index.html');
  }
}

const manifestPath = path.join(root, 'manifest.webmanifest');
if (fs.existsSync(manifestPath)) {
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    for (const icon of manifest.icons || []) {
      checkRef(icon.src, 'manifest.webmanifest');
    }
  } catch (err) {
    problems.push(`manifest.webmanifest: cannot parse JSON (${err.message})`);
  }
}

// Game bundles load sibling bundles by name. Catch stale names before deploy.
for (const name of fs.readdirSync(root)) {
  if (!/^game-v\d+.*\.js$/.test(name)) continue;
  const source = fs.readFileSync(path.join(root, name), 'utf8');
  const found = new Set(source.match(/game-v\d+[a-z0-9-]*\.js/g) || []);
  found.delete(name);
  for (const ref of found) {
    if (!exists(ref)) problems.push(`${name}: missing bundled script ${ref}`);
  }
}

if (problems.length) {
  for (const line of problems) console.error(`deploy-assets-check: ${line}`);
  process.exit(1);
}
console.log(`deploy-assets-check: ok (${checked.size} local files checked)`);
