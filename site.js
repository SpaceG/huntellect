// Spricht mit der Huntellect-Installation wie ein Browser: anmelden, Sitzungs-
// keks behalten, die Editor-Seite holen und die darin eingebettete Konfiguration
// auslesen. Die Seite selbst wird nicht veraendert.
const { net, session } = require('electron');

const PROFILES = {
  local: { baseUrl: 'http://localhost:8888/huntellect-neustart', partition: 'persist:hl-local' },
  live: { baseUrl: 'https://huntellect.cc', partition: 'persist:hl-live' },
};

const CSRF = /name="csrf" value="([a-f0-9]{64})"/;
const CONFIG = /<script id="app-bl-config" type="application\/json">\s*([\s\S]*?)<\/script>/;
// Dieses Feld steht nur auf den Anmelde-/Registrierseiten. Taucht es auf,
// wo ein Beitrag stehen sollte, ist die Sitzung weg. Verlaesslicher als das
// Weiterleitungs-Flag, das Electron anders als ein Browser setzt.
const AUTH_PAGE = /id="account-password"/;
// Das Profilbild steht nicht im Editor-Config, aber im Kontomenue der Navbar
// jeder angemeldeten Seite.
const NAV_AVATAR = /app-account-menu"(?:(?!app-avatar)[\s\S]){0,400}?<span class="app-avatar app-avatar-small">\s*<img src="([^"]+)"/;

let profile = PROFILES.local;
let locale = 'de'; // de | en — bestimmt die Sprache der Inhalte von der Seite

function useProfile(name) {
  profile = PROFILES[name] ?? PROFILES.local;
}

function setLocale(name) {
  locale = name === 'en' ? 'en' : 'de';
}

function url(route) {
  return profile.baseUrl + '/' + locale + route;
}

function request(route, options = {}) {
  return net.fetch(url(route), {
    session: session.fromPartition(profile.partition),
    ...options,
  });
}

async function csrfToken(route = '/signin') {
  const response = await request(route);
  const match = CSRF.exec(await response.text());
  if (!match) throw new Error('Kein Sitzungstoken auf der Seite gefunden.');
  return match[1];
}

// Erfolg = die Anmeldeseite erscheint nicht mehr. 429 = zu viele Versuche.
async function login(email, password) {
  const body = new URLSearchParams({ csrf: await csrfToken(), email, password });
  const response = await request('/signin', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });
  if (response.status === 429) {
    const wait = Number(response.headers.get('retry-after') || 0);
    const minutes = Math.max(1, Math.ceil(wait / 60));
    return { ok: false, errorKey: 'rate_limited', minutes };
  }
  const html = await response.text();
  if (AUTH_PAGE.test(html)) return { ok: false, errorKey: 'bad_credentials' };
  if (!response.ok) return { ok: false, errorKey: 'http', status: response.status };
  return { ok: true };
}

// Ein Aufruf liefert alles: Sitzungstoken, Werkzeugkatalog, Vorlagen und jeden
// eigenen Beitrag als vollstaendiges Dokument.
async function editorConfig() {
  const response = await request('/build-log-editor');
  if (response.status === 401) return { ok: false, reason: 'auth' };
  const html = await response.text();
  if (AUTH_PAGE.test(html)) return { ok: false, reason: 'auth' };
  const match = CONFIG.exec(html);
  if (!match) return { ok: false, reason: response.ok ? 'parse' : 'http', status: response.status };
  return { ok: true, config: JSON.parse(match[1]) };
}


function absolute(pathOrUrl) {
  return /^https?:/.test(pathOrUrl) ? pathOrUrl : new URL(pathOrUrl, profile.baseUrl).href;
}

// Das Profilbild aus dem Kontomenue einer angemeldeten Seite auslesen — der
// Editor-Config liefert es nicht. Leerer String, wenn keins hinterlegt ist.
const SETTINGS_AVATAR = /app-settings-avatar[^"]*"\s*>\s*<img src="([^"]+)"/;

// Das Profilbild steht nicht im Editor-Config, aber im Kontomenue der Navbar
// (und im Profilbereich) der Einstellungsseite — die ist angemeldet, nutzer-
// spezifisch und nicht anonym gecacht. Leerer String, wenn keins hinterlegt ist.
const NAV_NAME = /app-account-dropdown"(?:(?!<strong>)[\s\S]){0,200}?<strong>([^<]+)<\/strong>/;

const unescapeHtml = value => String(value)
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#0?39;/g, "'").replace(/&amp;/g, '&');

async function profileCard() {
  try {
    const response = await request('/settings');
    if (!response.ok) return { avatar: '', name: '' };
    const html = await response.text();
    const image = NAV_AVATAR.exec(html) || SETTINGS_AVATAR.exec(html);
    const name = NAV_NAME.exec(html);
    return {
      avatar: image ? absolute(image[1]) : '',
      name: name ? unescapeHtml(name[1]).trim() : '',
    };
  } catch {
    return { avatar: '', name: '' };
  }
}

// Speichert ein Dokument ueber die JSON-Schnittstelle. revision aus der letzten
// Antwort muss mitgeschickt werden, sonst meldet der Server einen Konflikt (409).
async function saveDocument(saveUrl, csrf, document, mode) {
  const response = await net.fetch(absolute(saveUrl), {
    session: session.fromPartition(profile.partition),
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ csrf, mode, document }),
  });
  let data = {};
  try { data = await response.json(); } catch { /* kein JSON */ }
  if (response.status === 200 && data.ok) return { ok: true, document: data.document };
  if (response.status === 409) return { ok: false, conflict: true, document: data.document, error: data.error };
  if (response.status === 401 || response.status === 403) return { ok: false, reason: 'auth', error: data.error };
  return { ok: false, error: data.error || `Speichern ging schief (${response.status}).` };
}


// Einen veroeffentlichten Beitrag zurueckziehen (unpublish) oder loeschen.
async function mutateLog(mutateUrl, csrf, action) {
  const response = await net.fetch(absolute(mutateUrl), {
    session: session.fromPartition(profile.partition),
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ csrf, action }),
  });
  let data = {};
  try { data = await response.json(); } catch { /* kein JSON */ }
  if (response.status === 200 && data.ok) return { ok: true, document: data.document };
  if (response.status === 401 || response.status === 403) return { ok: false, reason: 'auth', error: data.error };
  return { ok: false, error: data.error || `Aktion ging schief (${response.status}).` };
}

module.exports = { useProfile, setLocale, login, editorConfig, profileCard, saveDocument, mutateLog, baseUrl: () => profile.baseUrl, partition: () => profile.partition };
