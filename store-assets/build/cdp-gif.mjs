// usage: node cdp-gif.mjs <url> <outdir> <width> <height> <seconds>
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, mkdirSync } from 'node:fs';
const [url, outdir, w, h, secs] = process.argv.slice(2);
mkdirSync(outdir, { recursive: true });
const dir = mkdtempSync('/tmp/claude-1000/cdp-');
const port = 9800 + Math.floor(Math.random() * 100);
const chrome = spawn('chromium', ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) { await sleep(200); try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch {} }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const waiting = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; waiting.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Emulation.setDeviceMetricsOverride', { width: +w, height: +h, deviceScaleFactor: 1, mobile: false });
await send('Emulation.setFocusEmulationEnabled', { enabled: true });
await send('Page.enable');
await send('Page.navigate', { url });
await sleep(400);
const t0 = Date.now(); const times = []; let n = 0;
while (Date.now() - t0 < secs * 1000) {
  const s = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(`${outdir}/f${String(n).padStart(4, '0')}.png`, Buffer.from(s.result.data, 'base64'));
  times.push(Date.now() - t0); n++;
  await sleep(40);
}
writeFileSync(`${outdir}/times.json`, JSON.stringify(times));
ws.close(); chrome.kill(); console.log('frames', n);
