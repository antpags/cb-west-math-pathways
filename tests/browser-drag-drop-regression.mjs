import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const mime = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.svg':'image/svg+xml', '.png':'image/png', '.webmanifest':'application/manifest+json' };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const filename = path.resolve(root, relative);
    if (!filename.startsWith(root + path.sep)) throw new Error('invalid path');
    const body = await readFile(filename);
    res.writeHead(200, { 'content-type': mime[path.extname(filename)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404); res.end('Not found');
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const webPort = server.address().port;
const debugPort = 9337;
const profile = await mkdtemp(path.join(tmpdir(), 'cbwest-edge-'));
const edge = spawn(process.env.EDGE_PATH || 'microsoft-edge', [
  '--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${debugPort}`,
  `--user-data-dir=${profile}`, 'about:blank'
], { stdio: 'ignore' });

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
async function json(url, options) { const response = await fetch(url, options); if (!response.ok) throw new Error(`${response.status} ${url}`); return response.json(); }
let ws;
try {
  let targets;
  for (let attempt = 0; attempt < 80; attempt++) {
    try { targets = await json(`http://localhost:${debugPort}/json/list`); break; } catch { await sleep(100); }
  }
  if (!targets?.length) throw new Error('Microsoft Edge DevTools endpoint did not start.');
  const target = targets.find(item => item.type === 'page') || targets[0];
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.addEventListener('open', resolve, { once:true }); ws.addEventListener('error', reject, { once:true }); });
  let nextId = 0;
  const pending = new Map();
  ws.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id); pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message)); else resolve(message.result);
    }
  });
  const cdp = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId; pending.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async expression => {
    const result = await cdp('Runtime.evaluate', { expression, awaitPromise:true, returnByValue:true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text || 'Browser evaluation failed');
    return result.result.value;
  };
  await cdp('Page.enable');
  await cdp('Page.navigate', { url:`http://127.0.0.1:${webPort}/build-pathway.html` });
  for (let attempt = 0; attempt < 100; attempt++) {
    if (await evaluate('document.readyState === "complete" && Boolean(window.CBWestBlockBuilder)')) break;
    await sleep(50);
  }
  assert.equal(await evaluate('Boolean(window.CBWestBlockBuilder)'), true, 'builder loaded');

  const setup = await evaluate(`(() => {
    const b=window.CBWestBlockBuilder;
    document.querySelector('#builder-start-course').value='2915';
    document.querySelector('#builder-start-grade').value='90';
    document.querySelector('#builder-start-rec').checked=true;
    b.state.plan={
      9:[{instance:'g9-geometry',id:'2122',year:9,start:1,grade:83,rec:false}],
      10:[{instance:'g10-algebra2',id:'2520',year:10,start:1,grade:83,rec:false}],
      11:[{instance:'g11-algebra3',id:'2221',year:11,start:1,grade:83,rec:false}],
      12:[]
    };
    b.renderBoard();
    document.querySelector('#builder-start-rec').dispatchEvent(new Event('change',{bubbles:true}));
    return {precalc:Boolean(document.querySelector('[data-pool-id="2110"]')),cs:Boolean(document.querySelector('[data-pool-id="2003"]'))};
  })()`);
  assert.equal(setup.precalc, true, 'Precalculus is available after Algebra 3/Trig');
  assert.equal(setup.cs, true, '9-week CS is available');

  const proposed = await evaluate(`(() => {
    const source=document.querySelector('[data-pool-id="2110"]');
    const grid=document.querySelector('.mp-cell[data-year="11"][data-start="3"]').closest('.track-grid');
    const rect=grid.getBoundingClientRect();
    const x=rect.left+rect.width*(2.5/4),y=rect.top+rect.height/2;
    const transfer=new DataTransfer();
    source.dispatchEvent(new DragEvent('dragstart',{bubbles:true,dataTransfer:transfer}));
    grid.dispatchEvent(new DragEvent('dragover',{bubbles:true,cancelable:true,clientX:x,clientY:y,dataTransfer:transfer}));
    grid.dispatchEvent(new DragEvent('drop',{bubbles:true,cancelable:true,clientX:x,clientY:y,dataTransfer:transfer}));
    return {message:document.querySelector('#impact-message').textContent,pending:window.CBWestBlockBuilder.state.pendingChange};
  })()`);
  assert.equal(proposed.pending.startMp, 3, 'the cursor-selected MP3 target is retained');
  assert.equal(proposed.pending.year, 11);
  assert.match(proposed.message, /MP3–MP4/);
  assert.doesNotMatch(proposed.message, /MP1–MP2/);
  await evaluate(`document.querySelector('#impact-confirm').click()`);
  const placed = await evaluate(`window.CBWestBlockBuilder.state.plan[11].find(item=>item.id==='2110')`);
  assert.equal(placed.start, 3, 'Precalculus is placed in MP3-MP4');

  const csProposal = await evaluate(`(() => {
    const source=document.querySelector('[data-pool-id="2003"]');
    const target=document.querySelector('.mp-cell[data-year="10"][data-start="3"]');
    const transfer=new DataTransfer();
    source.dispatchEvent(new DragEvent('dragstart',{bubbles:true,dataTransfer:transfer}));
    target.dispatchEvent(new DragEvent('drop',{bubbles:true,cancelable:true,dataTransfer:transfer}));
    return {message:document.querySelector('#impact-message').textContent,pending:window.CBWestBlockBuilder.state.pendingChange};
  })()`);
  assert.equal(csProposal.pending.startMp, 3);
  assert.match(csProposal.message, /MP3/);
  await evaluate(`document.querySelector('#impact-confirm').click()`);
  assert.equal(await evaluate(`window.CBWestBlockBuilder.state.plan[10].find(item=>item.id==='2003').start`), 3, '9-week course is placed in MP3');
  const verification = await evaluate(`window.CBWestBlockBuilder.verify().map(result=>({ok:result.ok,id:result.item?.id,issues:result.issues}))`);
  assert.equal(verification.filter(result => !result.ok).length, 0, JSON.stringify(verification));
  assert.equal(verification.find(result => result.id === '2110').ok, true, 'the MP3-MP4 course validates against the MP1-MP2 prerequisite');

  const illegalStarts = await evaluate(`(() => {
    const b=window.CBWestBlockBuilder;
    return {semester:b.add('2110',12,2),calc:b.add('2102',12,3),toast:document.querySelector('#site-toast').textContent};
  })()`);
  assert.equal(illegalStarts.semester, false, '18-week MP2 start is rejected');
  assert.equal(illegalStarts.calc, false, 'AP Calculus MP3 start is rejected');
  assert.match(illegalStarts.toast, /AP Calculus must begin in MP2/);

  for (const width of [1440, 1024, 768, 390, 320]) {
    await cdp('Emulation.setDeviceMetricsOverride', { width, height:900, deviceScaleFactor:1, mobile:width < 500 });
    await sleep(75);
    const layout = await evaluate(`(() => ({
      viewport:document.documentElement.clientWidth,
      scroll:document.documentElement.scrollWidth,
      board:document.querySelector('#block-board').getBoundingClientRect().width,
      visible:Boolean(document.querySelector('#block-board').offsetParent)
    }))()`);
    assert.equal(layout.visible, true, `builder remains visible at ${width}px`);
    assert.ok(layout.scroll <= layout.viewport + 1, `no page-level horizontal overflow at ${width}px (${layout.scroll}/${layout.viewport})`);
    assert.ok(layout.board > 0, `board retains width at ${width}px`);
  }

  console.log('PASS: MP3 drag/drop uses the actual drop target; timing, occupancy, prerequisites, and responsive layout remain enforced.');
} finally {
  try { ws?.close(); } catch {}
  const exited = edge.exitCode !== null ? Promise.resolve() : new Promise(resolve => edge.once('exit', resolve));
  edge.kill('SIGTERM');
  await Promise.race([exited, sleep(3000)]);
  server.close();
  await rm(profile, { recursive:true, force:true, maxRetries:5, retryDelay:100 });
}
