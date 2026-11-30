const { app, BrowserWindow, Menu, nativeImage, shell, session, net, ipcMain, nativeTheme, safeStorage } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const site = require('./site');

app.setName('huntellect'); // Name im Menue und im Dock

const PARTITION = 'persist:hl-local';
let secretPath = null;
let lastCsrf = null;
let lastSaveUrl = null;

// Das Fenster traegt die echten Ampelknoepfe von macOS, deshalb hiddenInset:
// die Knoepfe liegen oben links ueber der Seitenleiste, wie in der Vorlage.
function createWindow() {
  const window = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1040,
    minHeight: 640,
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 20, y: 20 },
    backgroundColor: '#18181b',
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      partition: site.partition(), // dasselbe Fach wie die Anmeldung, sonst fehlt den Bildern der Zugang
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  window.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  window.once('ready-to-show', () => {
    window.show();
    window.focus();
    app.focus({ steal: true }); // Fenster zuverlaessig in den Vordergrund holen
  });
}

// Das Passwort liegt verschluesselt im Schluesselbund des Macs, nie im Klartext
// und nie im Projektordner.
function rememberLogin(email, password) {
  if (!safeStorage.isEncryptionAvailable()) return;
  const secret = safeStorage.encryptString(JSON.stringify({ email, password }));
  fs.writeFileSync(secretPath, secret, { mode: 0o600 });
}

function recallLogin() {
  try {
    if (!safeStorage.isEncryptionAvailable() || !fs.existsSync(secretPath)) return null;
    return JSON.parse(safeStorage.decryptString(fs.readFileSync(secretPath)));
  } catch {
    return null;
  }
}

// Ein Bild ueber die angemeldete Sitzung holen und als data:-URL zurueckgeben
// (ein direkter <img>-Zugriff traegt den Login-Keks nicht mit, SameSite).
async function imageDataUrl(url) {
  try {
    const response = await net.fetch(url, { session: session.fromPartition(site.partition()) });
    if (!response.ok) return '';
    const type = response.headers.get('content-type') || 'image/webp';
    const buffer = Buffer.from(await response.arrayBuffer());
    return `data:${type};base64,${buffer.toString('base64')}`;
  } catch {
    return '';
  }
}

async function loadLogs() {
  let answer = await site.editorConfig();
  if (!answer.ok && answer.reason === 'auth') {
    const saved = recallLogin();
    if (!saved) return { ok: false, reason: 'auth' };
    const attempt = await site.login(saved.email, saved.password);
    if (!attempt.ok) return { ok: false, reason: 'auth', errorKey: attempt.errorKey, minutes: attempt.minutes, status: attempt.status };
    answer = await site.editorConfig();
  }
  if (!answer.ok) return answer;
  lastCsrf = answer.config.csrf;
  lastSaveUrl = answer.config.saveUrl;
  const who = recallLogin();
  const avatarUrl = await site.profileAvatar();
  const avatar = avatarUrl ? await imageDataUrl(avatarUrl) : '';
  return { ok: true, config: answer.config, baseUrl: site.baseUrl(), email: who ? who.email : '', avatar };
}

// Speichern mit einem Wiederholungsversuch, falls die Sitzung abgelaufen ist.
async function saveDocument(document, mode) {
  if (!lastSaveUrl) return { ok: false, error: 'Noch keine Verbindung zur Seite.' };
  let result = await site.saveDocument(lastSaveUrl, lastCsrf, document, mode);
  if (result.reason === 'auth') {
    const saved = recallLogin();
    if (saved) {
      const attempt = await site.login(saved.email, saved.password);
      if (attempt.ok) {
        const fresh = await site.editorConfig();
        if (fresh.ok) {
          lastCsrf = fresh.config.csrf;
          lastSaveUrl = fresh.config.saveUrl;
          result = await site.saveDocument(lastSaveUrl, lastCsrf, document, mode);
        }
      }
    }
  }
  return result;
}

// Anwendungsmenue, damit oben links "huntellect" steht statt "Electron".
function buildMenu() {
  const template = [
    { label: 'huntellect', submenu: [
      { role: 'about', label: 'Über huntellect' },
      { type: 'separator' },
      { role: 'hide', label: 'huntellect ausblenden' },
      { role: 'hideOthers', label: 'Andere ausblenden' },
      { role: 'unhide', label: 'Alle einblenden' },
      { type: 'separator' },
      { role: 'quit', label: 'huntellect beenden' },
    ]},
    { label: 'Bearbeiten', submenu: [
      { role: 'undo', label: 'Widerrufen' },
      { role: 'redo', label: 'Wiederholen' },
      { type: 'separator' },
      { role: 'cut', label: 'Ausschneiden' },
      { role: 'copy', label: 'Kopieren' },
      { role: 'paste', label: 'Einsetzen' },
      { role: 'selectAll', label: 'Alles auswählen' },
    ]},
    { label: 'Ansicht', submenu: [
      { role: 'resetZoom', label: 'Originalgröße' },
      { role: 'zoomIn', label: 'Vergrößern' },
      { role: 'zoomOut', label: 'Verkleinern' },
      { type: 'separator' },
      { role: 'togglefullscreen', label: 'Vollbild' },
    ]},
    { role: 'windowMenu', label: 'Fenster' },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

// Zurueckziehen/Loeschen mit einem Wiederholungsversuch bei abgelaufener Sitzung.
async function mutateLog(mutateUrl, action) {
  let result = await site.mutateLog(mutateUrl, lastCsrf, action);
  if (result.reason === 'auth') {
    const saved = recallLogin();
    if (saved) {
      const attempt = await site.login(saved.email, saved.password);
      if (attempt.ok) {
        const fresh = await site.editorConfig();
        if (fresh.ok) { lastCsrf = fresh.config.csrf; lastSaveUrl = fresh.config.saveUrl; }
        result = await site.mutateLog(mutateUrl, lastCsrf, action);
      }
    }
  }
  return result;
}

nativeTheme.themeSource = 'dark';

app.whenReady().then(() => {
  app.setAboutPanelOptions({ applicationName: 'huntellect', applicationVersion: app.getVersion() });
  buildMenu();
  if (process.platform === 'darwin' && app.dock) {
    app.dock.setIcon(nativeImage.createFromPath(path.join(__dirname, 'build', 'icon.png')));
  }
  secretPath = path.join(app.getPath('userData'), 'local-login.bin');
  site.useProfile('live'); // die App ist fuer die Nutzer von huntellect.cc

  ipcMain.handle('logs:load', () => loadLogs());

  ipcMain.handle('auth:login', async (event, { email, password }) => {
    const attempt = await site.login(email, password);
    if (!attempt.ok) return attempt;
    rememberLogin(email, password);
    return { ok: true };
  });

  ipcMain.handle('logs:save', (event, { document, mode }) => saveDocument(document, mode));

  ipcMain.handle('open:external', (event, url) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); });

  ipcMain.handle('logs:mutate', (event, { mutateUrl, action }) => mutateLog(mutateUrl, action));

  ipcMain.handle('app:locale', (event, lang) => { site.setLocale(lang); });

  // Private Bilder (Entwuerfe) ueber die angemeldete Sitzung holen und als
  // data:-URL zurueckgeben — ein direkter <img>-Zugriff traegt den Login-Keks
  // nicht mit (SameSite), darum scheitert er sonst.
  ipcMain.handle('image:fetch', async (event, url) => (await imageDataUrl(url)) || null);

  ipcMain.handle('auth:forget', () => {
    try { fs.unlinkSync(secretPath); } catch { /* war schon weg */ }
    return { ok: true };
  });

  // Abmelden: gespeichertes Passwort UND die Sitzung (Keks) loeschen.
  ipcMain.handle('auth:logout', async () => {
    try { fs.unlinkSync(secretPath); } catch { /* war schon weg */ }
    for (const part of ['persist:hl-local', 'persist:hl-live']) {
      try { await session.fromPartition(part).clearStorageData({ storages: ['cookies'] }); } catch { /* egal */ }
    }
    return { ok: true };
  });

  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
