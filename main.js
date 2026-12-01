const { app, BrowserWindow, Menu, nativeImage, shell, session, net, ipcMain, nativeTheme } = require('electron');
const path = require('node:path');
const site = require('./site');

app.setName('huntellect'); // Name im Menue und im Dock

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

// Kein Passwort wird gespeichert: die App fasst den Schluesselbund nicht an.
// Angemeldet bleibt man ueber den Sitzungs-Keks in der persistenten Partition.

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
  const answer = await site.editorConfig();
  if (!answer.ok) return answer;
  lastCsrf = answer.config.csrf;
  lastSaveUrl = answer.config.saveUrl;
  const card = await site.profileCard();
  const avatar = card.avatar ? await imageDataUrl(card.avatar) : '';
  return { ok: true, config: answer.config, baseUrl: site.baseUrl(), name: card.name, avatar };
}

// Ist die Sitzung abgelaufen, meldet der Server 'auth' und die Oberflaeche
// bittet um eine neue Anmeldung — automatisch geht das nicht mehr, weil kein
// Passwort gespeichert wird.
async function saveDocument(document, mode) {
  if (!lastSaveUrl) return { ok: false, error: 'Noch keine Verbindung zur Seite.' };
  return site.saveDocument(lastSaveUrl, lastCsrf, document, mode);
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

// Zurueckziehen/Loeschen.
async function mutateLog(mutateUrl, action) {
  return site.mutateLog(mutateUrl, lastCsrf, action);
}

nativeTheme.themeSource = 'dark';

app.whenReady().then(() => {
  app.setAboutPanelOptions({ applicationName: 'huntellect', applicationVersion: app.getVersion() });
  buildMenu();
  if (process.platform === 'darwin' && app.dock) {
    app.dock.setIcon(nativeImage.createFromPath(path.join(__dirname, 'build', 'icon.png')));
  }
  site.useProfile('live'); // die App ist fuer die Nutzer von huntellect.cc

  ipcMain.handle('logs:load', () => loadLogs());

  ipcMain.handle('auth:login', async (event, { email, password }) => {
    const attempt = await site.login(email, password);
    return attempt.ok ? { ok: true } : attempt;
  });

  ipcMain.handle('logs:save', (event, { document, mode }) => saveDocument(document, mode));

  ipcMain.handle('open:external', (event, url) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); });

  ipcMain.handle('logs:mutate', (event, { mutateUrl, action }) => mutateLog(mutateUrl, action));

  ipcMain.handle('app:locale', (event, lang) => { site.setLocale(lang); });

  // Private Bilder (Entwuerfe) ueber die angemeldete Sitzung holen und als
  // data:-URL zurueckgeben — ein direkter <img>-Zugriff traegt den Login-Keks
  // nicht mit (SameSite), darum scheitert er sonst.
  ipcMain.handle('image:fetch', async (event, url) => (await imageDataUrl(url)) || null);

  ipcMain.handle('auth:forget', () => ({ ok: true })); // es wird nichts gespeichert

  // Abmelden: die Sitzung (Keks) loeschen.
  ipcMain.handle('auth:logout', async () => {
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
