// Bedaunik Carousel Creator untuk Windows, Mac, dan Linux.
// Halamannya dilayani dari app://bedaunik supaya penyimpanan tetap sama walau aplikasi dipindah atau diperbarui.
const { app, BrowserWindow, Menu, protocol, session, shell, ipcMain } = require('electron');
const path = require('node:path'), fs = require('node:fs');
const SMOKE = !!process.env.BCC_SMOKE, HOME = 'app://bedaunik/index.html';
let win, yt;

if (SMOKE) app.setPath('userData', fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'bcc-')));
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
if (!SMOKE && !app.requestSingleInstanceLock()) app.quit();
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });

const isYt = u => { try { return /(^|\.)(youtube\.com|youtu\.be)$/.test(new URL(u).hostname); } catch { return false; } };
const isWeb = u => /^https:\/\//.test(u);

function openVideo(url) {
  if (yt && !yt.isDestroyed()) { yt.loadURL(url); yt.focus(); return; }
  yt = new BrowserWindow({ width: 1280, height: 760, title: 'Video', backgroundColor: '#000', autoHideMenuBar: true, webPreferences: { partition: 'persist:video', sandbox: true, contextIsolation: true, backgroundThrottling: false } });
  yt.webContents.setWindowOpenHandler(({ url }) => { if (isWeb(url)) shell.openExternal(url); return { action: 'deny' }; });
  yt.webContents.session.setPermissionRequestHandler((_, perm, cb) => cb(perm === 'fullscreen'));
  yt.on('closed', () => { yt = null; });
  yt.loadURL(url);
}

function create() {
  win = new BrowserWindow({ width: 1440, height: 900, minWidth: 420, minHeight: 600, show: false, backgroundColor: '#18181a', autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), sandbox: true, contextIsolation: true, spellcheck: false, backgroundThrottling: false } });
  win.once('ready-to-show', () => { if (!SMOKE) win.maximize(); win.show(); });
  win.webContents.setWindowOpenHandler(({ url }) => { if (isYt(url)) openVideo(url); else if (isWeb(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (url !== HOME) { e.preventDefault(); if (isWeb(url)) shell.openExternal(url); } });
  win.on('closed', () => { win = null; if (yt && !yt.isDestroyed()) yt.close(); });
  win.loadURL(HOME);
}

app.whenReady().then(async () => {
  const file = path.join(__dirname, 'www', 'index.html');
  protocol.handle('app', req => new URL(req.url).pathname === '/index.html'
    ? new Response(fs.readFileSync(file), { headers: { 'content-type': 'text/html; charset=utf-8' } })
    : new Response('', { status: 404 }));
  const ses = session.defaultSession, mine = wc => win && wc && wc.id === win.webContents.id;
  const OK = new Set(['fileSystem', 'persistent-storage', 'clipboard-sanitized-write', 'clipboard-read', 'fullscreen', 'display-capture', 'media']);
  ses.setPermissionRequestHandler((wc, perm, cb) => cb(mine(wc) && OK.has(perm)));
  ses.setPermissionCheckHandler((wc, perm) => (!wc || mine(wc)) && OK.has(perm));
  // merekam jendela video yang dibuka dari aplikasi ini, dengan suaranya
  ses.setDisplayMediaRequestHandler((req, cb) => {
    const f = yt && !yt.isDestroyed() && yt.webContents.mainFrame;
    if (!f) return cb(null);
    cb({ video: f, audio: f, enableLocalEcho: true });
    if (!SMOKE) yt.focus();
  });
  ipcMain.on('rec-done', () => { if (yt && !yt.isDestroyed()) yt.close(); if (win) win.focus(); });
  const mac = process.platform === 'darwin';
  Menu.setApplicationMenu(mac ? Menu.buildFromTemplate([{ role: 'appMenu' }, { role: 'editMenu' }, { role: 'windowMenu' }]) : null);
  create();
  app.on('activate', () => { if (!win) create(); });
  if (SMOKE) smoke();
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin' || SMOKE) app.quit(); });

async function smoke() {
  const die = setTimeout(() => { console.error('BCC_SMOKE waktu habis'); app.exit(2); }, 240000);
  await new Promise(r => win.webContents.once('did-finish-load', r));
  openVideo('data:text/html,<body style="margin:0;background:%23222"><canvas id=c width=900 height=500></canvas><script>const x=c.getContext("2d");let n=0;(function f(){x.fillStyle="hsl("+(n+=3)+" 90% 50%)";x.fillRect(0,0,900,500);requestAnimationFrame(f)})()</script>');
  await new Promise(r => setTimeout(r, 1500));
  const code = fs.readFileSync(process.env.BCC_SMOKE, 'utf8');
  let out; try { await win.webContents.executeJavaScript('window.__uji=1;0', true); out = await win.webContents.executeJavaScript(code, true); } catch (e) { out = JSON.stringify({ err: String(e) }); }
  console.log('BCC_HASIL ' + out); clearTimeout(die); app.exit(JSON.parse(out).ok ? 0 : 1);
}
