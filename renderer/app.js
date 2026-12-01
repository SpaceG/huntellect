// --- Sprache -----------------------------------------------------------------
const I18N = {
  de: {
    nav_buildlogs: 'Build-Logs', nav_all: 'Alle', nav_drafts: 'Entwürfe', nav_published: 'Veröffentlicht',
    nav_tools: 'Tools', nav_all_tools: 'Alle Tools', nav_my_stack: 'Mein Stack', nav_submit_tool: 'Tool eintragen',
    theme_light: 'Hell', theme_dark: 'Dunkel', new_log: 'Neuer Build-Log',
    all_buildlogs: 'Alle Build-Logs.', sorted_by: 'Sortiert nach: Zuletzt bearbeitet',
    ed_back: '← Build-Logs', publish: 'Veröffentlichen', save_draft: 'Entwurf speichern', save_as_draft: 'Als Entwurf speichern',
    title_ph: 'Titel', body_ph: 'Schreib deinen Build Log. Markdown ist erlaubt — ## Überschrift, - Liste, **fett**.',
    blk_heading: '+ Überschrift', blk_list: 'Liste', blk_quote: 'Zitat', blk_divider: 'Trenner', blk_tool: 'Toolkarte', blk_image: 'Bild', blk_link: 'Link',
    stack_costs: 'Stack & Kosten', add_tool: '+ Tool',
    signin_intro: 'Melde dich an deiner Installation an, damit deine Build Logs hier erscheinen.',
    email: 'E-Mail', password: 'Passwort', email_ph: 'du@beispiel.de', password_ph: 'Dein Passwort', signin_btn: 'Anmelden', logout: 'Abmelden',
    tpl_fallback: 'Build Log', just_now: 'gerade eben', min_ago: 'vor {n} Min.', hours_ago: 'vor {n} Std.',
    block_one: 'Block', block_many: 'Blöcke', untitled: 'Ohne Titel', status_published: 'Veröffentlicht', status_draft: 'Entwurf',
    keep_writing: 'Weiterschreiben', last_edited: 'Zuletzt bearbeitet {d}', per_month_suffix: '/ Monat',
    no_drafts: 'Keine Entwürfe.', none_published: 'Noch nichts veröffentlicht.', no_logs: 'Noch kein Build Log in diesem Konto.',
    tools_heading: 'Alle Tools.', tools_sub: '{n} Tools im Katalog · zum Öffnen anklicken',
    mystack_heading: 'Mein Stack.', mystack_sub: 'Die Tools, mit denen du in deinen Build Logs gebaut hast.',
    used_times: '{n}× genutzt', mystack_empty: 'Noch keine Tools in deinen Build Logs. Füge im Editor unter „Stack & Kosten“ welche hinzu.',
    submit_heading: 'Tool eintragen.', submit_note: 'Das Formular zum Eintragen eines neuen Tools kommt als Nächstes.',
    reading_time: '{n} Min. Lesezeit', cover_add: '+ Titelbild hinzufügen', cover_change: 'Ändern', cover_remove: 'Entfernen', cover_alt: 'Titelbild',
    remove: 'Entfernen', amount_ph: 'Betrag', verdict_ph: 'Kurzes Urteil (optional)',
    per_month: 'pro Monat', per_year: 'pro Jahr', once: 'einmalig', free: 'kostenlos',
    stack_empty: 'Noch keine Tools. Füge die Werkzeuge hinzu, mit denen du gebaut hast.', sum_approx: 'Summe ≈ {v}',
    tool_search_ph: 'Tool suchen', no_tool_found: 'Kein Tool gefunden.', insert_toolcard: 'Toolkarte einfügen', close: 'Schließen',
    insert_link: 'Link einfügen', link_title_ph: 'Titel (optional)', insert: 'Einfügen', image_word: 'Bild',
    st_saved: 'Gespeichert', st_new_draft: 'Neuer Entwurf', st_unsaved: 'Ungespeicherte Änderungen',
    st_publish_missing: 'Zum Veröffentlichen fehlen Titel oder Text.', st_publishing: 'Wird veröffentlicht…', st_saving: 'Wird gespeichert…',
    st_saved_account: 'Im Konto gespeichert', st_conflict: 'Anderswo geändert — mit „Build-Logs“ neu laden.',
    st_saving_draft: 'Wird als Entwurf gespeichert…', st_saved_draft: 'Als Entwurf gespeichert',
    err_save_failed: 'Speichern ging schief.', err_offline_failed: 'Offline nehmen ging schief.',
    err_image_read: 'Bild konnte nicht gelesen werden.', err_image_big: 'Bild zu groß. Bitte ein kleineres wählen.',
    err_site: 'Die Seite antwortet nicht wie erwartet. Läuft MAMP?',
    err_bad_credentials: 'E-Mail oder Passwort stimmt nicht.', err_rate_limited: 'Zu viele Versuche. Wieder möglich in {n} Minuten.',
    err_session_expired: 'Die Sitzung ist abgelaufen. Noch einmal versuchen.', err_login_failed: 'Die Anmeldung ging schief ({n}).',
  },
  en: {
    nav_buildlogs: 'Build Logs', nav_all: 'All', nav_drafts: 'Drafts', nav_published: 'Published',
    nav_tools: 'Tools', nav_all_tools: 'All Tools', nav_my_stack: 'My Stack', nav_submit_tool: 'Submit a Tool',
    theme_light: 'Light', theme_dark: 'Dark', new_log: 'New Build Log',
    all_buildlogs: 'All Build Logs.', sorted_by: 'Sorted by: Last edited',
    ed_back: '← Build Logs', publish: 'Publish', save_draft: 'Save draft', save_as_draft: 'Save as draft',
    title_ph: 'Title', body_ph: 'Write your build log. Markdown is supported — ## heading, - list, **bold**.',
    blk_heading: '+ Heading', blk_list: 'List', blk_quote: 'Quote', blk_divider: 'Divider', blk_tool: 'Tool card', blk_image: 'Image', blk_link: 'Link',
    stack_costs: 'Stack & Costs', add_tool: '+ Tool',
    signin_intro: 'Sign in to your installation to see your build logs here.',
    email: 'Email', password: 'Password', email_ph: 'you@example.com', password_ph: 'Your password', signin_btn: 'Sign in', logout: 'Sign out',
    tpl_fallback: 'Build Log', just_now: 'just now', min_ago: '{n} min ago', hours_ago: '{n} h ago',
    block_one: 'block', block_many: 'blocks', untitled: 'Untitled', status_published: 'Published', status_draft: 'Draft',
    keep_writing: 'Keep writing', last_edited: 'Last edited {d}', per_month_suffix: '/ month',
    no_drafts: 'No drafts.', none_published: 'Nothing published yet.', no_logs: 'No build logs in this account yet.',
    tools_heading: 'All Tools.', tools_sub: '{n} tools in the catalogue · click to open',
    mystack_heading: 'My Stack.', mystack_sub: 'The tools you built with across your build logs.',
    used_times: 'used {n}×', mystack_empty: 'No tools in your build logs yet. Add some in the editor under “Stack & Costs”.',
    submit_heading: 'Submit a Tool.', submit_note: 'The form to submit a new tool is coming next.',
    reading_time: '{n} min read', cover_add: '+ Add cover image', cover_change: 'Change', cover_remove: 'Remove', cover_alt: 'Cover image',
    remove: 'Remove', amount_ph: 'Amount', verdict_ph: 'Short verdict (optional)',
    per_month: 'per month', per_year: 'per year', once: 'one-time', free: 'free',
    stack_empty: 'No tools yet. Add the tools you built with.', sum_approx: 'Sum ≈ {v}',
    tool_search_ph: 'Search tools', no_tool_found: 'No tool found.', insert_toolcard: 'Insert tool card', close: 'Close',
    insert_link: 'Insert link', link_title_ph: 'Title (optional)', insert: 'Insert', image_word: 'Image',
    st_saved: 'Saved', st_new_draft: 'New draft', st_unsaved: 'Unsaved changes',
    st_publish_missing: 'Publishing needs a title and body.', st_publishing: 'Publishing…', st_saving: 'Saving…',
    st_saved_account: 'Saved to your account', st_conflict: 'Changed elsewhere — reload with “Build Logs”.',
    st_saving_draft: 'Saving as draft…', st_saved_draft: 'Saved as draft',
    err_save_failed: 'Saving failed.', err_offline_failed: 'Taking offline failed.',
    err_image_read: 'Could not read the image.', err_image_big: 'Image too large. Please choose a smaller one.',
    err_site: 'The site is not responding as expected. Is MAMP running?',
    err_bad_credentials: 'Wrong email or password.', err_rate_limited: 'Too many attempts. Try again in {n} minutes.',
    err_session_expired: 'Your session expired. Try again.', err_login_failed: 'Sign-in failed ({n}).',
  },
};

let lang = 'de';

function t(key, params) {
  let s = (I18N[lang] && I18N[lang][key]) ?? I18N.de[key] ?? key;
  if (params) for (const k in params) s = s.split('{' + k + '}').join(params[k]);
  return s;
}

function applyStaticI18n() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.setAttribute('placeholder', t(el.dataset.i18nPh)); });
}

function loginError(answer) {
  if (answer.errorKey === 'rate_limited') return t('err_rate_limited', { n: answer.minutes });
  if (answer.errorKey === 'bad_credentials') return t('err_bad_credentials');
  if (answer.errorKey === 'csrf') return t('err_session_expired');
  return t('err_login_failed', { n: answer.status ?? '?' });
}

// --- Regler hell/dunkel. Dunkel ist die Voreinstellung, die Wahl bleibt gespeichert.
const themeButtons = document.querySelectorAll('[data-theme-set]');

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.themeSet === theme));
  });
  try { localStorage.setItem('theme', theme); } catch { /* ohne Speicher geht es auch */ }
}

themeButtons.forEach(button => {
  button.addEventListener('click', () => applyTheme(button.dataset.themeSet));
});

let savedTheme = null;
try { savedTheme = localStorage.getItem('theme'); } catch { /* ohne Speicher geht es auch */ }
applyTheme(savedTheme === 'light' ? 'light' : 'dark');

// --- Zustand -----------------------------------------------------------------

let origin = '';
let tools = [];
let templateNames = new Map();
const documents = new Map(); // id -> vollstaendiges Dokument vom Server
let allLogs = [];             // alle Beitraege, ungefiltert
let listFilter = 'all';       // all | draft | published

const escape = value => String(value ?? '').replace(/[&<>"]/g, c => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]
));

const asset = value => {
  if (!value) return '';
  return /^(data:|https?:\/\/)/.test(value) ? value : origin + value;
};

// Private Bilder (Entwuerfe) liegen hinter der Anmeldung: ein direkter <img>-src
// auf die Seite scheitert (SameSite-Keks) und blitzt kaputt auf. Solche Bilder
// darum gar nicht erst direkt setzen, sondern mit Platzhalter zeichnen und ueber
// die angemeldete Sitzung nachholen (image:fetch).
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

const needsAuth = url => !!origin && typeof url === 'string' && url.startsWith(origin + '/');

// Das src-Attribut fuer ein Bild von der Seite: privat -> Platzhalter +
// data-auth-src (wird nachgeholt), oeffentlich oder data: -> direkt.
const imgSrc = url => needsAuth(url)
  ? `src="${BLANK}" data-auth-src="${escape(url)}"`
  : `src="${escape(url)}"`;

// Die mit Platzhalter gezeichneten privaten Bilder ueber die Sitzung nachholen.
function hydrateAuthImages(root) {
  (root || document).querySelectorAll('img[data-auth-src]').forEach(img => {
    const url = img.dataset.authSrc;
    delete img.dataset.authSrc;
    window.desk.authImage(url).then(data => { if (data) img.src = data; });
  });
}

const templateName = key => templateNames.get(key) || t('tpl_fallback');

function formatDate(iso) {
  const stamp = Date.parse(iso);
  if (Number.isNaN(stamp)) return '';
  const minutes = Math.round((Date.now() - stamp) / 60000);
  if (minutes < 2) return t('just_now');
  if (minutes < 60) return t('min_ago', { n: minutes });
  if (minutes < 60 * 24) return t('hours_ago', { n: Math.round(minutes / 60) });
  return new Date(stamp).toLocaleDateString(lang === 'en' ? 'en-US' : 'de-CH', { day: 'numeric', month: 'short' });
}

function countBlocks(body) {
  return (String(body ?? '').match(/^\[\[(bl|tool):/gm) || []).length;
}

function readingTime(body) {
  const words = String(body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function monthlyCost(stack) {
  const total = (stack || []).reduce((sum, item) => {
    const amount = Number.parseFloat(item.amount);
    if (!Number.isFinite(amount)) return sum;
    if (item.period === 'year') return sum + amount / 12;
    if (item.period === 'month') return sum + amount;
    return sum;
  }, 0);
  if (total <= 0) return '';
  const currency = (stack.find(item => item.currency) || {}).currency || 'CHF';
  return `${Math.round(total)} ${currency} ${t('per_month_suffix')}`;
}

function logosFor(stack) {
  return (stack || [])
    .map(item => tools.find(tool => tool.id === item.id))
    .filter(tool => tool && tool.logo)
    .slice(0, 4)
    .map(tool => `<img src="${escape(asset(tool.logo))}" alt="${escape(tool.name)}" style="width:26px;height:26px;margin-right:-6px;border-radius:7px;border:2px solid var(--ring);object-fit:contain;background:#fff">`)
    .join('');
}

// --- Liste -------------------------------------------------------------------

function renderContinue(log) {
  const target = document.getElementById('continue');
  if (!log) { target.innerHTML = ''; return; }
  const blocks = countBlocks(log.body);
  const cost = monthlyCost(log.stack);
  const meta = [
    t('last_edited', { d: formatDate(log.updatedAt) }),
    blocks ? `${blocks} ${blocks === 1 ? t('block_one') : t('block_many')}` : '',
    cost,
  ].filter(Boolean).join(' · ');
  const cover = asset(log.cover);
  target.innerHTML = `
    <p class="eb" style="margin-bottom:10px">${escape(t('keep_writing'))}</p>
    <section style="display:grid;grid-template-columns:${cover ? '1.15fr 1fr' : '1fr'};gap:0;border-radius:16px;overflow:hidden;background:var(--card);border:1px solid var(--card-line)">
      ${cover ? `<img ${imgSrc(cover)} alt="${escape(t('cover_alt'))}" style="width:100%;height:290px;object-fit:cover">` : ''}
      <div style="padding:32px 34px;display:flex;flex-direction:column;min-height:290px;box-sizing:border-box">
        <span style="align-self:flex-start;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--chip-line);border-radius:999px;padding:4px 10px;font-size:11px;color:var(--side)"><span style="width:6px;height:6px;border-radius:50%;background:#f59e0b"></span>${escape(t('status_draft'))} · ${escape(templateName(log.template))}</span>
        <h1 style="margin:18px 0 0;font-family:'PT Serif',serif;font-weight:400;font-size:38px;line-height:1.1;letter-spacing:-.02em">${escape(log.title || t('untitled'))}</h1>
        <p style="margin:12px 0 0;font-size:14px;line-height:1.6;color:var(--muted)">${escape(meta)}</p>
        <button type="button" data-open="${escape(log.id)}" style="margin-top:auto;align-self:flex-start;font-size:14px;padding:0 0 6px;border:0;border-bottom:1px solid var(--link-line);background:transparent;color:var(--text);font-family:inherit;cursor:pointer">${escape(t('keep_writing'))} &nbsp;→</button>
      </div>
    </section>`;
  hydrateAuthImages(target);
}

function renderRows(logs) {
  const host = document.getElementById('logs');
  host.innerHTML = logs.map(log => {
    const published = log.status === 'published';
    const cover = asset(log.cover);
    return `
    <button type="button" class="row" data-open="${escape(log.id)}" style="text-align:left;font-family:inherit;color:inherit;display:grid;grid-template-columns:88px minmax(0,1fr) 130px 120px 100px;gap:20px;align-items:center;padding:12px 10px;border:0;border-bottom:1px solid var(--card-line);background:transparent;cursor:pointer;width:100%">
      ${cover
        ? `<img ${imgSrc(cover)} alt="" style="width:88px;height:52px;object-fit:cover;border-radius:7px">`
        : '<span style="width:88px;height:52px;border-radius:7px;background:var(--card);border:1px solid var(--card-line)"></span>'}
      <div style="min-width:0">
        <div style="font-size:15px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escape(log.title || t('untitled'))}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px">${escape(templateName(log.template))}</div>
      </div>
      <div style="display:flex">${logosFor(log.stack)}</div>
      <span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--side)"><span style="width:6px;height:6px;border-radius:50%;background:${published ? '#22c55e' : '#a1a1aa'}"></span>${escape(published ? t('status_published') : t('status_draft'))}</span>
      <span style="font-size:12px;color:var(--muted);text-align:right">${escape(formatDate(log.updatedAt))}</span>
    </button>`;
  }).join('');
  hydrateAuthImages(host);
}

function show(config, baseUrl) {
  origin = new URL(baseUrl).origin;
  tools = Array.isArray(config.tools) ? config.tools : [];
  templateNames = new Map((config.templates || []).map(entry => [entry.key, entry.name]));
  newEditorBase = config.editorUrl ? origin + config.editorUrl : '';

  const logs = [...(config.drafts || [])].sort((a, b) => (b.updated || 0) - (a.updated || 0));
  documents.clear();
  logs.forEach(log => documents.set(log.id, log));

  const drafts = logs.filter(log => log.status !== 'published');
  document.getElementById('count-all').textContent = logs.length || '';
  document.getElementById('count-drafts').textContent = drafts.length || '';
  document.getElementById('count-published').textContent = logs.length - drafts.length || '';
  document.getElementById('count-tools').textContent = tools.length || '';

  allLogs = logs;
  renderContinue(drafts[0]);
  applyFilter();
}

// Liste nach der Auswahl in der Seitenleiste zeichnen.
function applyFilter() {
  const list = listFilter === 'draft' ? allLogs.filter(log => log.status !== 'published')
    : listFilter === 'published' ? allLogs.filter(log => log.status === 'published')
    : allLogs;
  renderRows(list);
  const note = document.getElementById('note');
  if (!allLogs.length) note.textContent = t('no_logs');
  else if (!list.length) note.textContent = listFilter === 'draft' ? t('no_drafts') : t('none_published');
  else note.textContent = '';
}

// Zwischen Build-Logs, Alle Tools, Mein Stack und Tool eintragen umschalten.
function setActiveSidebar(link) {
  document.querySelectorAll('aside .side').forEach(side => side.classList.toggle('is-current', side === link));
}

function showView(name) {
  ['logs', 'tools', 'stack', 'submit'].forEach(view => {
    document.getElementById('view-' + view).hidden = view !== name;
  });
  if (name === 'tools') renderTools();
  if (name === 'stack') renderMyStack();
  if (name === 'submit') renderSubmitPlaceholder();
}

// Alle Tools: der oeffentliche Katalog als Kachelraster.
function renderTools() {
  const target = document.getElementById('view-tools');
  const sorted = [...tools].sort((a, b) => a.name.localeCompare(b.name, lang));
  target.innerHTML = `
    <h2 style="margin:0 0 4px;font-size:22px;font-weight:600;letter-spacing:-.03em">${escape(t('tools_heading'))}</h2>
    <p style="margin:0 0 22px;font-size:13px;color:var(--muted)">${escape(t('tools_sub', { n: sorted.length }))}</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px">
      ${sorted.map(tool => `
        <button type="button" class="tool-card" data-open-url="${escape(tool.url || '')}">
          ${tool.logo ? `<img src="${escape(asset(tool.logo))}" alt="" style="width:40px;height:40px;border-radius:9px;object-fit:contain;background:#fff;flex:none">` : `<span style="width:40px;height:40px;border-radius:9px;background:var(--card);display:grid;place-items:center;font-weight:600;flex:none">${escape(tool.initial || tool.name[0] || '?')}</span>`}
          <span style="min-width:0;text-align:left">
            <span style="display:block;font-size:14px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escape(tool.name)}</span>
            <span style="display:block;font-size:12px;color:var(--muted);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escape(tool.category || 'Tool')}</span>
          </span>
        </button>`).join('')}
    </div>`;
}

// Mein Stack: die Tools aus allen eigenen Build Logs, zusammengezaehlt.
function renderMyStack() {
  const target = document.getElementById('view-stack');
  const counts = new Map();
  allLogs.forEach(log => (log.stack || []).forEach(item => {
    const entry = counts.get(item.id) || { id: item.id, posts: 0 };
    entry.posts += 1;
    counts.set(item.id, entry);
  }));
  const rows = [...counts.values()]
    .map(entry => ({ ...entry, tool: tools.find(tool => tool.id === entry.id) }))
    .sort((a, b) => b.posts - a.posts);
  target.innerHTML = `
    <h2 style="margin:0 0 4px;font-size:22px;font-weight:600;letter-spacing:-.03em">${escape(t('mystack_heading'))}</h2>
    <p style="margin:0 0 22px;font-size:13px;color:var(--muted)">${escape(t('mystack_sub'))}</p>
    ${rows.length ? `<div style="display:grid;border-top:1px solid var(--card-line)">${rows.map(row => `
      <button type="button" class="row" data-open-url="${escape(row.tool ? row.tool.url || '' : '')}" style="text-align:left;font-family:inherit;color:inherit;display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:16px;align-items:center;padding:12px 10px;border:0;border-bottom:1px solid var(--card-line);background:transparent;cursor:pointer;width:100%">
        ${row.tool && row.tool.logo ? `<img src="${escape(asset(row.tool.logo))}" alt="" style="width:40px;height:40px;border-radius:9px;object-fit:contain;background:#fff">` : `<span style="width:40px;height:40px;border-radius:9px;background:var(--card)"></span>`}
        <span style="min-width:0"><span style="display:block;font-size:15px;font-weight:500">${escape(row.tool ? row.tool.name : row.id)}</span><span style="display:block;font-size:12px;color:var(--muted);margin-top:2px">${escape(row.tool ? (row.tool.category || 'Tool') : '')}</span></span>
        <span style="font-size:12px;color:var(--muted)">${escape(t('used_times', { n: row.posts }))}</span>
      </button>`).join('')}</div>`
    : `<p style="font-size:13px;color:var(--muted)">${escape(t('mystack_empty'))}</p>`}`;
}

function renderSubmitPlaceholder() {
  document.getElementById('view-submit').innerHTML = `
    <h2 style="margin:0 0 4px;font-size:22px;font-weight:600;letter-spacing:-.03em">${escape(t('submit_heading'))}</h2>
    <p style="margin:0;font-size:14px;line-height:1.6;color:var(--muted);max-width:420px">${escape(t('submit_note'))}</p>`;
}

// Tool-Website im echten Browser oeffnen.
document.addEventListener('click', event => {
  const card = event.target.closest('[data-open-url]');
  if (card && card.dataset.openUrl) { event.preventDefault(); window.desk.openExternal(card.dataset.openUrl); }
});

document.querySelectorAll('[data-view]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    setActiveSidebar(link);
    if (link.dataset.view !== 'logs') showView(link.dataset.view);
    else showView('logs');
  });
});

document.querySelectorAll('[data-filter]').forEach(link => {
  link.addEventListener('click', () => {
    listFilter = link.dataset.filter;
    showView('logs');
    applyFilter();
  });
});

// --- Editor ------------------------------------------------------------------

let newEditorBase = '';
let current = null;   // das Dokument, das gerade bearbeitet wird
let dirty = false;
let saving = false;

const editor = document.getElementById('editor');
const elTitle = document.getElementById('ed-title');
const elBody = document.getElementById('ed-body');
const elEyebrow = document.getElementById('ed-eyebrow');
const elDot = document.getElementById('ed-dot');
const elStatusText = document.getElementById('ed-status-text');
const elCover = document.getElementById('ed-cover');
const elCoverFile = document.getElementById('ed-cover-file');
const elStackRows = document.getElementById('ed-stack-rows');
const elStackTotal = document.getElementById('ed-stack-total');
const elStackPicker = document.getElementById('ed-stack-picker');
const elBlockImage = document.getElementById('ed-block-image');
const elPopover = document.getElementById('ed-popover');
const elSave = document.getElementById('ed-save');
const elPublish = document.getElementById('ed-publish');

function setStatus(text, color) {
  elStatusText.textContent = text;
  elDot.style.background = color || 'var(--muted)';
}

// Bei einem veroeffentlichten Beitrag heisst der linke Knopf "Als Entwurf
// speichern" und nimmt ihn zugleich offline; sonst normal "Entwurf speichern".
function refreshSaveButton() {
  elSave.textContent = (current && current.status === 'published') ? t('save_as_draft') : t('save_draft');
}

function grow(el) {
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 'px';
}

function refreshEyebrow() {
  const name = templateName(current.template);
  elEyebrow.textContent = `${name} · ${t('reading_time', { n: readingTime(elBody.value) })}`;
}

// Die Seite speichert Bloecke als unlesbare [[bl:...]]-Codes. Beim Oeffnen
// rechnen wir Tool- und Bildbloecke in lesbare Kurzform zurueck.
function decodeBlocks(body) {
  return String(body || '').replace(/\[\[bl:([A-Za-z0-9+/=]+)\]\]/g, (whole, b64) => {
    try {
      const json = decodeURIComponent(globalThis.escape(atob(b64)));
      const block = JSON.parse(json);
      if (block.type === 'tool' && block.id) return `[[tool:${block.id}]]`;
      if (block.type === 'image' && block.src) return `![${block.alt || ''}](${block.src})`;
    } catch { /* unbekannter Block bleibt, wie er ist */ }
    return whole;
  });
}

// Text an der Cursorstelle einsetzen.
function insertBody(text) {
  const start = elBody.selectionStart ?? elBody.value.length;
  const end = elBody.selectionEnd ?? elBody.value.length;
  elBody.value = elBody.value.slice(0, start) + text + elBody.value.slice(end);
  const pos = start + text.length;
  elBody.selectionStart = elBody.selectionEnd = pos;
  elBody.focus();
  markDirty();
}

// Einen Block auf eigener Zeile einsetzen.
function insertBlock(text) {
  const start = elBody.selectionStart ?? elBody.value.length;
  const before = elBody.value.slice(0, start);
  const pad = before.length === 0 ? '' : (before.endsWith('\n\n') ? '' : before.endsWith('\n') ? '\n' : '\n\n');
  insertBody(pad + text + '\n');
}

function hidePopover() {
  elPopover.hidden = true;
  elPopover.innerHTML = '';
}

function showPopover(inner) {
  elPopover.innerHTML = `
    <div data-pop-scrim style="position:absolute;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:40px;-webkit-app-region:no-drag">
      <div style="width:min(460px,100%);max-height:72vh;overflow:auto;background:var(--rail);border:1px solid var(--line);border-radius:16px;padding:20px">${inner}</div>
    </div>`;
  elPopover.hidden = false;
}

elPopover.addEventListener('click', event => {
  if (event.target.hasAttribute('data-pop-scrim') || event.target.closest('[data-pop-close]')) hidePopover();
});

// Toolkarte: Katalog durchsuchen und [[tool:slug]] einsetzen.
function toolButtons(hits, attr) {
  return hits.map(tool => `
    <button type="button" class="st-pick" data-${attr}="${escape(tool.id)}">
      ${tool.logo ? `<img src="${escape(asset(tool.logo))}" alt="" style="width:28px;height:28px;border-radius:7px;object-fit:contain;background:#fff;flex:none">` : '<span style="width:28px;height:28px;border-radius:7px;background:var(--card);flex:none"></span>'}
      <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escape(tool.name)}</span>
      <span style="color:var(--muted);font-size:12px">${escape(tool.category || '')}</span>
    </button>`).join('') || `<p style="margin:8px 2px;font-size:13px;color:var(--muted)">${escape(t('no_tool_found'))}</p>`;
}

function openToolPopover() {
  showPopover(`
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
      <strong style="font-size:15px;font-weight:600">${escape(t('insert_toolcard'))}</strong>
      <button type="button" class="pill" data-pop-close style="height:28px;padding:0 10px">${escape(t('close'))}</button>
    </div>
    <input id="ed-pop-search" class="st-field" type="text" placeholder="${escape(t('tool_search_ph'))}" autocomplete="off">
    <div id="ed-pop-results" style="max-height:46vh;overflow:auto;margin-top:8px;display:grid;gap:2px"></div>`);
  const search = document.getElementById('ed-pop-search');
  const results = document.getElementById('ed-pop-results');
  const needle = () => search.value.trim().toLowerCase();
  const paint = () => {
    const hits = tools.filter(tool => !needle() || tool.name.toLowerCase().includes(needle())).slice(0, 40);
    results.innerHTML = toolButtons(hits, 'tool-pick');
  };
  search.addEventListener('input', paint); // nur die Liste neu, das Feld bleibt stehen
  results.addEventListener('click', event => {
    const button = event.target.closest('[data-tool-pick]');
    if (!button) return;
    insertBlock(`[[tool:${button.dataset.toolPick}]]`);
    hidePopover();
  });
  paint();
  search.focus();
}

// Link: Adresse und Titel abfragen, als Markdown-Link einsetzen.
function openLinkPopover() {
  showPopover(`
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
      <strong style="font-size:15px;font-weight:600">${escape(t('insert_link'))}</strong>
      <button type="button" class="pill" data-pop-close style="height:28px;padding:0 10px">${escape(t('close'))}</button>
    </div>
    <div style="display:grid;gap:10px">
      <input id="ed-link-url" class="st-field" type="url" placeholder="https://…" autocomplete="off">
      <input id="ed-link-title" class="st-field" type="text" placeholder="${escape(t('link_title_ph'))}" autocomplete="off">
      <button type="button" id="ed-link-insert" class="pill" style="justify-self:start;height:36px">${escape(t('insert'))}</button>
    </div>`);
  const url = document.getElementById('ed-link-url');
  url.focus();
  document.getElementById('ed-link-insert').addEventListener('click', () => {
    const address = url.value.trim();
    if (!/^https?:\/\//.test(address)) { url.style.borderColor = '#f87171'; return; }
    const title = document.getElementById('ed-link-title').value.trim() || address;
    insertBody(`[${title}](${address})`);
    hidePopover();
  });
}

document.getElementById('ed-blocks').addEventListener('click', async event => {
  const button = event.target.closest('[data-block]');
  if (!button) return;
  const kind = button.dataset.block;
  if (kind === 'heading') insertBlock('## ');
  else if (kind === 'list') insertBlock('- ');
  else if (kind === 'quote') insertBlock('> ');
  else if (kind === 'divider') insertBlock('---');
  else if (kind === 'tool') openToolPopover();
  else if (kind === 'link') openLinkPopover();
  else if (kind === 'image') elBlockImage.click();
});

elBlockImage.addEventListener('change', async () => {
  const file = elBlockImage.files[0];
  elBlockImage.value = '';
  if (!file) return;
  try {
    const url = await processImage(file);
    insertBlock(`![${t('image_word')}](${url})`);
  } catch (error) {
    setStatus(error.message, '#f87171');
  }
});

const CURRENCIES = ['CHF', 'EUR', 'USD'];
const periods = () => [['month', t('per_month')], ['year', t('per_year')], ['once', t('once')], ['free', t('free')]];

function toolById(id) {
  return tools.find(tool => tool.id === id);
}

function options(list, selected) {
  return list.map(([value, label]) => `<option value="${escape(value)}"${value === selected ? ' selected' : ''}>${escape(label)}</option>`).join('');
}

// Ein Stack-Eintrag: Tool, Betrag, Waehrung, Zeitraum, kurzes Urteil.
function renderStack() {
  const stack = current.stack || (current.stack = []);
  elStackRows.innerHTML = stack.length ? stack.map((item, index) => {
    const tool = toolById(item.id);
    const name = tool ? tool.name : item.id;
    const logo = tool && tool.logo ? `<img src="${escape(asset(tool.logo))}" alt="" style="width:30px;height:30px;border-radius:8px;object-fit:contain;background:#fff;flex:none">` : '';
    const free = item.period === 'free';
    return `
      <div style="border-top:1px solid var(--card-line);padding:16px 0">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          ${logo}
          <strong style="flex:1;font-size:15px;font-weight:500;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escape(name)}</strong>
          <button type="button" class="pill" data-stack-remove="${index}" style="height:28px;padding:0 10px">${escape(t('remove'))}</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1.2fr;gap:10px">
          <input class="st-field" type="text" inputmode="decimal" placeholder="${escape(t('amount_ph'))}" value="${escape(item.amount || '')}" data-stack="${index}" data-field="amount"${free ? ' disabled style="opacity:.5"' : ''}>
          <select class="st-field" data-stack="${index}" data-field="currency"${free ? ' disabled style="opacity:.5"' : ''}>${options(CURRENCIES.map(c => [c, c]), item.currency || 'CHF')}</select>
          <select class="st-field" data-stack="${index}" data-field="period">${options(periods(), item.period || 'month')}</select>
        </div>
        <input class="st-field" type="text" maxlength="500" placeholder="${escape(t('verdict_ph'))}" value="${escape(item.verdict || '')}" data-stack="${index}" data-field="verdict" style="margin-top:10px">
      </div>`;
  }).join('') : `<p style="margin:14px 2px 2px;font-size:13px;color:var(--muted)">${escape(t('stack_empty'))}</p>`;
  renderStackTotal();
}

function renderStackTotal() {
  const total = monthlyCost(current.stack);
  elStackTotal.textContent = total ? t('sum_approx', { v: total }) : '';
}

// Suche aus dem Katalog, um ein Tool hinzuzufuegen.
function openPicker() {
  elStackPicker.hidden = false;
  elStackPicker.innerHTML = `
    <input id="ed-stack-search" class="st-field" type="text" placeholder="${escape(t('tool_search_ph'))}" autocomplete="off">
    <div id="ed-stack-results" style="max-height:240px;overflow:auto;margin-top:8px;display:grid;gap:2px"></div>`;
  const search = document.getElementById('ed-stack-search');
  const results = document.getElementById('ed-stack-results');
  const paint = () => {
    const needle = search.value.trim().toLowerCase();
    const chosen = new Set((current.stack || []).map(item => item.id));
    const hits = tools.filter(tool => !chosen.has(tool.id)).filter(tool => !needle || tool.name.toLowerCase().includes(needle)).slice(0, 40);
    results.innerHTML = toolButtons(hits, 'stack-pick');
  };
  search.addEventListener('input', paint); // nur die Liste neu, das Feld bleibt stehen
  paint();
  search.focus();
}

function closePicker() {
  elStackPicker.hidden = true;
  elStackPicker.innerHTML = '';
}

document.getElementById('ed-stack-add').addEventListener('click', () => {
  if (elStackPicker.hidden) openPicker(); else closePicker();
});

// Tool waehlen, Felder aendern, Eintrag entfernen.
document.getElementById('ed-stack').addEventListener('click', event => {
  const pick = event.target.closest('[data-stack-pick]');
  if (pick) {
    current.stack = current.stack || [];
    current.stack.push({ id: pick.dataset.stackPick, amount: '', currency: 'CHF', period: 'month', verdict: '' });
    closePicker();
    markDirty();
    renderStack();
    return;
  }
  const remove = event.target.closest('[data-stack-remove]');
  if (remove) {
    current.stack.splice(Number(remove.dataset.stackRemove), 1);
    markDirty();
    renderStack();
  }
});

function onStackField(event) {
  const field = event.target.closest('[data-stack]');
  if (!field) return;
  const item = current.stack[Number(field.dataset.stack)];
  if (!item) return;
  item[field.dataset.field] = field.value;
  if (field.dataset.field === 'period') { renderStack(); markDirty(); return; } // Zeitraum aendert die Felder
  markDirty();
  renderStackTotal();
}
document.getElementById('ed-stack').addEventListener('input', onStackField);
document.getElementById('ed-stack').addEventListener('change', onStackField);

// Das Titelbild: data:-URL direkt nach der Auswahl, sonst die Server-Adresse.
function renderCover() {
  const src = asset(current.cover);
  if (src) {
    elCover.innerHTML = `
      <div style="position:relative;height:190px;border-radius:14px;overflow:hidden;background:var(--card);border:1px solid var(--card-line)">
        <img ${imgSrc(src)} alt="${escape(t('cover_alt'))}" style="width:100%;height:100%;object-fit:cover">
        <div style="position:absolute;right:12px;bottom:12px;display:flex;gap:8px">
          <button type="button" data-cover="change" style="height:32px;padding:0 14px;border:0;border-radius:999px;background:rgba(255,255,255,.92);color:#18181b;font:inherit;font-size:12px;cursor:pointer">${escape(t('cover_change'))}</button>
          <button type="button" data-cover="remove" style="height:32px;padding:0 14px;border:0;border-radius:999px;background:rgba(24,24,27,.72);color:#fff;font:inherit;font-size:12px;cursor:pointer">${escape(t('cover_remove'))}</button>
        </div>
      </div>`;
  } else {
    elCover.innerHTML = `
      <button type="button" data-cover="add" style="width:100%;height:120px;border:1px dashed var(--chip-line);border-radius:14px;background:transparent;color:var(--muted);font:inherit;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px">${escape(t('cover_add'))}</button>`;
  }
  hydrateAuthImages(elCover);
}

// Bild verkleinern und als WebP einbetten, wie es die Website selbst macht.
function processImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(t('err_image_read')));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error(t('err_image_read')));
      img.onload = () => {
        const max = 2000;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        canvas.getContext('2d').drawImage(img, 0, 0, width, height);
        const url = canvas.toDataURL('image/webp', 0.85);
        const bytes = Math.ceil((url.length - url.indexOf(',') - 1) * 3 / 4);
        if (bytes > 5 * 1024 * 1024) { reject(new Error(t('err_image_big'))); return; }
        resolve(url);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

elCover.addEventListener('click', event => {
  const button = event.target.closest('[data-cover]');
  if (!button) return;
  if (button.dataset.cover === 'remove') { current.cover = ''; markDirty(); renderCover(); return; }
  elCoverFile.click();
});

elCoverFile.addEventListener('change', async () => {
  const file = elCoverFile.files[0];
  elCoverFile.value = '';
  if (!file) return;
  try {
    current.cover = await processImage(file);
    markDirty();
    renderCover();
  } catch (error) {
    setStatus(error.message, '#f87171');
  }
});

function openEditor(doc) {
  current = JSON.parse(JSON.stringify(doc));
  elTitle.value = current.title || '';
  elBody.value = decodeBlocks(current.body || '');
  dirty = false;
  closePicker();
  renderCover();
  renderStack();
  refreshEyebrow();
  const live = current.status === 'published';
  setStatus(live ? t('status_published') : (current.serverId ? t('st_saved') : t('st_new_draft')), live ? '#22c55e' : 'var(--muted)');
  refreshSaveButton();
  editor.hidden = false;
  grow(elTitle); // erst messen, wenn der Editor sichtbar ist, sonst wird die Hoehe null
  elTitle.focus();
}

function newDocument() {
  openEditor({
    format: 'huntellect-build-log',
    version: 1,
    id: crypto.randomUUID(),
    serverId: null,
    title: '',
    body: '',
    template: 'buildlog',
  });
}

function markDirty() {
  dirty = true;
  refreshEyebrow();
  if (!saving) setStatus(t('st_unsaved'), 'var(--muted)');
}

elTitle.addEventListener('input', () => { grow(elTitle); markDirty(); });
elBody.addEventListener('input', markDirty);

async function save(mode) {
  if (saving) return;
  current.title = elTitle.value.trim();
  current.body = elBody.value;
  if (mode === 'publish' && (!current.title || !current.body.trim())) {
    setStatus(t('st_publish_missing'), '#f87171');
    return;
  }
  saving = true;
  setStatus(mode === 'publish' ? t('st_publishing') : t('st_saving'), 'var(--muted)');
  const result = await window.desk.save(current, mode);
  saving = false;
  if (result.ok) {
    current = result.document;
    documents.set(current.id, current);
    elBody.value = decodeBlocks(current.body || ''); // Server liefert Endform, wir machen sie wieder lesbar
    renderCover(); // und das Titelbild jetzt als gespeicherte Adresse
    renderStack();
    dirty = false;
    const live = current.status === 'published';
    setStatus(live ? t('status_published') : t('st_saved_account'), '#22c55e');
    refreshSaveButton();
    return;
  }
  if (result.conflict) {
    setStatus(t('st_conflict'), '#f87171');
    if (result.document) current = result.document;
    return;
  }
  setStatus(result.error || t('err_save_failed'), '#f87171');
}

// Ein veroeffentlichter Beitrag: Aenderungen sichern UND offline nehmen.
async function saveAsDraft() {
  if (saving) return;
  current.title = elTitle.value.trim();
  current.body = elBody.value;
  saving = true;
  setStatus(t('st_saving_draft'), 'var(--muted)');
  const saved = await window.desk.save(current, 'draft');
  if (!saved.ok) { saving = false; setStatus(saved.error || t('err_save_failed'), '#f87171'); return; }
  current = saved.document;
  const offline = current.deleteUrl ? await window.desk.mutate(current.deleteUrl, 'unpublish') : { ok: true, document: current };
  saving = false;
  if (offline.ok && offline.document) {
    current = offline.document;
    documents.set(current.id, current);
    elBody.value = decodeBlocks(current.body || '');
    dirty = false;
    setStatus(t('st_saved_draft'), 'var(--muted)');
    refreshSaveButton();
    return;
  }
  setStatus(offline.error || t('err_offline_failed'), '#f87171');
}

elSave.addEventListener('click', () => {
  if (current && current.status === 'published') saveAsDraft();
  else save('draft');
});
elPublish.addEventListener('click', () => save('publish'));

document.getElementById('ed-back').addEventListener('click', () => {
  editor.hidden = true;
  load(); // Liste neu laden, damit der frische Stand erscheint
});

// --- Anmeldung ---------------------------------------------------------------

const signin = document.getElementById('signin');
const signinError = document.getElementById('signin-error');

// Zeigt in der Seitenleiste, mit welchem Konto man angemeldet ist.
function showWhoami(name, avatar) {
  const who = document.getElementById('whoami');
  if (!name && !avatar) { who.hidden = true; return; }
  document.getElementById('whoami-email').textContent = name;
  const av = document.getElementById('whoami-avatar');
  // avatar ist bereits eine fertige data:-URL (im Hauptprozess geholt), darum
  // direkt setzen — kein Buchstaben-Platzhalter, der zuerst aufblitzt.
  if (avatar) {
    av.textContent = '';
    av.innerHTML = `<img src="${avatar}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">`;
  } else {
    av.textContent = (name.trim()[0] || '•').toUpperCase();
  }
  who.hidden = false;
}

// Augen-Knopf: Passwort anzeigen oder verbergen — immer genau ein Symbol.
const EYE_OPEN = '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>';
const EYE_OFF = '<path d="M3 3l18 18"/><path d="M10.6 10.6a3 3 0 0 0 4.2 4.2"/><path d="M9.9 4.2A10.9 10.9 0 0 1 12 4c6.5 0 10 8 10 8a18 18 0 0 1-3 3.9M6.1 6.1A18 18 0 0 0 2 12s3.5 7 10 7a10.9 10.9 0 0 0 3.6-.6"/>';
document.getElementById('password-eye').addEventListener('click', () => {
  const input = document.getElementById('password');
  const reveal = input.type === 'password';
  input.type = reveal ? 'text' : 'password';
  document.getElementById('eye-icon').innerHTML = reveal ? EYE_OFF : EYE_OPEN;
  input.focus();
});

async function load() {
  const answer = await window.desk.loadLogs();
  if (answer.ok) {
    signin.hidden = true;
    document.getElementById('logout').hidden = false;
    showWhoami(answer.name || '', answer.avatar || '');
    show(answer.config, answer.baseUrl);
    return;
  }
  if (answer.reason === 'auth') {
    signin.hidden = false;
    document.getElementById('logout').hidden = true;
    document.getElementById('whoami').hidden = true;
    if (answer.errorKey) signinError.textContent = loginError(answer);
    document.getElementById('email').focus();
    return;
  }
  document.getElementById('note').textContent = t('err_site');
}

document.getElementById('signin-form').addEventListener('submit', async event => {
  event.preventDefault();
  signinError.textContent = '';
  const attempt = await window.desk.login(
    document.getElementById('email').value,
    document.getElementById('password').value,
  );
  if (!attempt.ok) { signinError.textContent = loginError(attempt); return; }
  document.getElementById('password').value = '';
  load();
});

// Abmelden: Passwort und Sitzung loeschen, zurueck zur Anmeldung.
document.getElementById('logout').addEventListener('click', async event => {
  event.preventDefault();
  await window.desk.logout();
  editor.hidden = true;
  document.getElementById('logout').hidden = true;
  document.getElementById('whoami').hidden = true;
  document.getElementById('email').value = '';
  document.getElementById('password').value = '';
  signinError.textContent = '';
  signin.hidden = false;
  document.getElementById('email').focus();
});

// Klicks: Build Log oeffnen, neuen anlegen, tote Links abfangen.
document.addEventListener('click', event => {
  const opener = event.target.closest('[data-open]');
  if (opener) {
    const doc = documents.get(opener.dataset.open);
    if (doc) openEditor(doc);
    return;
  }
  if (event.target.closest('#new-log')) {
    event.preventDefault();
    newDocument();
    return;
  }
  const link = event.target.closest('a[href="#"]');
  if (link) event.preventDefault();
});

// Private Bilder (Entwuerfe) scheitern beim direkten Laden wegen der Cookie-Regel.
// Wenn ein Bild von der Seite nicht laedt, holen wir es ueber die Anmeldung nach.
document.addEventListener('error', async event => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || img.dataset.authTried) return;
  if (!origin || !img.src.startsWith(origin + '/')) return;
  img.dataset.authTried = '1';
  const data = await window.desk.authImage(img.src);
  if (data) img.src = data;
}, true);

// --- Sprachregler + Start ----------------------------------------------------

const langButtons = document.querySelectorAll('[data-lang-set]');

function applyLang(value) {
  lang = I18N[value] ? value : 'de';
  langButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.langSet === lang)));
  try { localStorage.setItem('lang', lang); } catch { /* ohne Speicher geht es auch */ }
  applyStaticI18n();
}

langButtons.forEach(button => {
  button.addEventListener('click', async () => {
    if (button.dataset.langSet === lang) return;
    applyLang(button.dataset.langSet);
    await window.desk.setLocale(lang);
    if (!signin.hidden) return;        // auf der Anmeldung: nur Beschriftungen
    const openId = editor.hidden ? null : (current && current.id);
    await load();                      // Inhalte in neuer Sprache holen
    if (openId) { const doc = documents.get(openId); if (doc) openEditor(doc); }
  });
});

let savedLang = null;
try { savedLang = localStorage.getItem('lang'); } catch { /* ohne Speicher geht es auch */ }

(async () => {
  applyLang(savedLang === 'en' ? 'en' : 'de');
  await window.desk.setLocale(lang);
  load();
})();
