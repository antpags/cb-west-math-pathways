const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const htmlFiles = fs.readdirSync(root).filter(name => name.endsWith('.html')).sort();

test('all expected page shells are present', () => {
  assert.deepEqual(htmlFiles, [
    'advanced.html','ap-calculus-ab.html','ap-calculus-bc.html','ap-statistics.html',
    'build-pathway.html','calculus-3.html','computer-science.html','courses.html',
    'find-my-path.html','index.html','pathways.html','planning.html'
  ]);
});

test('local href and src references resolve inside the deployment package', () => {
  const missing = [];
  for (const file of htmlFiles) {
    const body = fs.readFileSync(path.join(root, file), 'utf8');
    for (const match of body.matchAll(/(?:href|src)=["']([^"']+)["']/g)) {
      const ref = match[1];
      if (/^(?:https?:|mailto:|tel:|data:|#)/i.test(ref)) continue;
      const pathname = decodeURIComponent(ref.split(/[?#]/)[0]);
      if (!pathname) continue;
      const resolved = path.resolve(root, pathname.replace(/^\//, ''));
      if (!resolved.startsWith(root + path.sep) || !fs.existsSync(resolved)) missing.push(`${file}: ${ref}`);
    }
  }
  assert.deepEqual(missing, []);
});

test('Build My Plan loads the simulator before the builder controller', () => {
  const body = fs.readFileSync(path.join(root, 'build-pathway.html'), 'utf8');
  const core = body.indexOf('simulator-core.js');
  const pdf = body.indexOf('plan-pdf.js');
  const builder = body.indexOf('pathway-builder.js');
  assert.ok(core >= 0 && pdf > core && builder > pdf);
});
