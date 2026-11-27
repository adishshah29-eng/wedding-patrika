/* A very small headless-Chrome driver over the DevTools protocol (Node 22+, no packages). */
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch() {
  const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
  if (!exe) throw new Error('No Chrome or Edge found');
  const profile = mkdtempSync(join(tmpdir(), 'shubh-chrome-'));
  const proc = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--hide-scrollbars', '--mute-audio', '--no-first-run', '--enable-unsafe-swiftshader', 'about:blank']);
  const portFile = join(profile, 'DevToolsActivePort');
  for (let i = 0; i < 150 && !(existsSync(portFile) && readFileSync(portFile, 'utf8').includes('\n')); i++) await sleep(100);
  const [port, path] = readFileSync(portFile, 'utf8').split('\n');
  const ws = new WebSocket(`ws://127.0.0.1:${port}${path}`);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let seq = 0;
  const pending = new Map(), listeners = new Set();
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id) { const p = pending.get(d.id); pending.delete(d.id); d.error ? p.j(new Error(d.error.message)) : p.r(d.result); }
    else listeners.forEach((f) => f(d));
  };
  const send = (method, params = {}, sessionId) => new Promise((r, j) => { pending.set(++seq, { r, j }); ws.send(JSON.stringify({ id: seq, method, params, sessionId })); });

  /* a tab at a given size; collects errors and failed requests as it goes */
  async function open({ width = 1440, height = 900, reduced = false, onNewDocument } = {}) {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const s = (m, p) => send(m, p, sessionId);
    const errors = [], urls = new Map(), net = { bytes: 0, count: 0 }, sizes = [];
    const on = (d) => {
      if (d.sessionId !== sessionId) return;
      if (d.method === 'Runtime.exceptionThrown') errors.push(`exception: ${d.params.exceptionDetails.exception?.description?.split('\n').slice(0, 3).join(' | ') || d.params.exceptionDetails.text}`);
      if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push(`console: ${d.params.args.map((a) => a.value || a.description).join(' ').slice(0, 300)}`);
      if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !/google\.com|gstatic\.com\/maps/.test(d.params.entry.url || '')) errors.push(`log: ${d.params.entry.text} ${d.params.entry.url || ''}`);
      if (d.method === 'Network.requestWillBeSent') urls.set(d.params.requestId, d.params.request.url);
      if (d.method === 'Network.loadingFinished') { net.bytes += d.params.encodedDataLength; net.count++; sizes.push([urls.get(d.params.requestId), d.params.encodedDataLength / 1024]); }
      if (d.method === 'Network.loadingFailed' && !d.params.canceled && !/google/.test(urls.get(d.params.requestId) || '')) errors.push(`request failed: ${urls.get(d.params.requestId)} ${d.params.errorText}`);
    };
    listeners.add(on);
    await s('Runtime.enable'); await s('Log.enable'); await s('Network.enable'); await s('Page.enable');
    await s('Network.setCacheDisabled', { cacheDisabled: false });
    await s('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 760 });
    if (width < 760) await s('Emulation.setTouchEmulationEnabled', { enabled: true });
    if (reduced) await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    if (onNewDocument) await s('Page.addScriptToEvaluateOnNewDocument', { source: onNewDocument });
    const ev = async (expression) => {
      const r = await s('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    };
    const until = async (expression, ms = 36000) => {
      for (const end = Date.now() + ms; Date.now() < end; await sleep(150)) if (await ev(expression).catch(() => false)) return true;
      return false;
    };
    const goto = (url) => s('Page.navigate', { url });
    const shot = async () => Buffer.from((await s('Page.captureScreenshot', { format: 'jpeg', quality: 78 })).data, 'base64');
    const key = async (name, code, shift = false) => {
      for (const type of ['keyDown', 'keyUp']) await s('Input.dispatchKeyEvent', { type, key: name, code: name, windowsVirtualKeyCode: code, modifiers: shift ? 8 : 0, text: type === 'keyDown' && name === 'Enter' ? '\r' : undefined });
    };
    const tap = async (x, y) => { for (const type of ['mousePressed', 'mouseReleased']) await s('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }); };
    const close = async () => { listeners.delete(on); await send('Target.closeTarget', { targetId }); };
    return { s, ev, until, goto, shot, key, tap, close, errors, net, sizes };
  }

  async function quit() {
    ws.close(); proc.kill();
    await sleep(300);
    try { rmSync(profile, { recursive: true, force: true }); } catch { /* Chrome may still hold a file for a moment */ }
  }
  return { open, quit };
}
