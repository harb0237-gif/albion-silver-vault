/* Albion Silver Vault – shared layout. Every page: <main id="page">…</main><script src="layout.js"></script> */
(() => {
// ───────── CONFIGURATION ─────────
const LANGS = ['en', 'ar', 'ru', 'de', 'fr', 'es', 'pt']; // text arrays below follow this order
const LANG_NAMES = ['English', 'العربية', 'Русский', 'Deutsch', 'Français', 'Español', 'Português'];
// Menus, links, banners and VIP settings live in config.json
const CFG = { discord: 'https://discord.gg/ZxCbXaX9CJ', categories: {}, tools: [], tiers: [], changelog: [], monthlyCodes: [], revokedCodes: [] };
const TOOLS = []; // filled from config.json as [category, file, icon, names]
const STR = {
  vip: ['Remove Ads (VIP)','إزالة الإعلانات (VIP)','Убрать рекламу (VIP)','Werbung entfernen (VIP)','Retirer les pubs (VIP)','Quitar anuncios (VIP)','Remover anúncios (VIP)'],
  sync: ['Sync / Backup Profile','مزامنة / نسخ الملف','Синхронизация профиля','Profil sichern','Sauvegarder le profil','Guardar perfil','Backup do perfil'],
  home: ['Home','الرئيسية','Главная','Startseite','Accueil','Inicio','Início'],
  search: ['Search tools or items (Ctrl+K)','ابحث عن أداة أو عنصر (Ctrl+K)','Поиск инструментов и предметов (Ctrl+K)','Tools oder Items suchen (Ctrl+K)','Chercher outils ou objets (Ctrl+K)','Buscar herramientas u objetos (Ctrl+K)','Buscar ferramentas ou itens (Ctrl+K)'],
  searchItem: ['Check prices for','ابحث عن سعر','Узнать цену','Preise prüfen für','Voir le prix de','Ver precio de','Ver preço de'],
  gold: ['Gold','الذهب','Золото','Gold','Or','Oro','Ouro'],
  goldCard: ['Live Gold Price (Silver per Gold)','سعر الذهب المباشر (فضة لكل ذهبة)','Курс золота (серебра за 1 золото)','Goldkurs (Silber pro Gold)','Cours de l’or (argent par or)','Precio del oro (plata por oro)','Preço do ouro (prata por ouro)'],
  change: ['24h change','التغير خلال 24 ساعة','за 24 часа','24-h-Änderung','variation 24 h','cambio 24 h','variação 24 h'],
  server: ['Server','السيرفر','Сервер','Server','Serveur','Servidor','Servidor'],
  tagline: ['Market Prices, Economy & PvP/PvE Tools','أسعار السوق وأدوات الاقتصاد والقتال','Цены, экономика и инструменты PvP/PvE','Marktpreise, Wirtschaft & PvP/PvE-Tools','Prix, économie et outils PvP/PvE','Precios, economía y herramientas PvP/PvE','Preços, economia e ferramentas PvP/PvE'],
  highlights: ['Live Market Highlights','أبرز أسعار السوق المباشرة','Рынок сейчас','Markt-Highlights live','Le marché en direct','Mercado en vivo','Mercado ao vivo'],
  allTools: ['All Tools','كل الأدوات','Все инструменты','Alle Tools','Tous les outils','Todas las herramientas','Todas as ferramentas'],
  sell: ['Lowest sell','أرخص عرض بيع','Мин. продажа','Günstigstes Angebot','Vente la plus basse','Venta más baja','Menor venda'],
  buy: ['Highest buy','أعلى طلب شراء','Макс. покупка','Höchstes Kaufgesuch','Achat le plus haut','Compra más alta','Maior compra'],
  loading: ['Loading…','جارٍ التحميل…','Загрузка…','Lädt…','Chargement…','Cargando…','Carregando…'],
  noData: ['No data','لا توجد بيانات','Нет данных','Keine Daten','Aucune donnée','Sin datos','Sem dados'],
  wallTitle: ['Ad blocker detected','تم اكتشاف مانع إعلانات','Обнаружен блокировщик рекламы','Werbeblocker erkannt','Bloqueur de publicité détecté','Bloqueador de anuncios detectado','Bloqueador de anúncios detectado'],
  wallText: ['This tool is free and supported by ads. Please disable your ad blocker, then refresh the page.','هذه الأداة مجانية وتعتمد على الإعلانات. يرجى تعطيل مانع الإعلانات ثم تحديث الصفحة.','Инструмент бесплатный и живёт за счёт рекламы. Отключите блокировщик и обновите страницу.','Dieses Tool ist kostenlos und werbefinanziert. Bitte deaktiviere den Werbeblocker und lade neu.','Cet outil est gratuit et financé par la publicité. Désactivez votre bloqueur puis actualisez.','Esta herramienta es gratuita y se financia con anuncios. Desactiva el bloqueador y actualiza.','Esta ferramenta é gratuita e mantida por anúncios. Desative o bloqueador e atualize.'],
  refresh: ['Refresh Page','تحديث الصفحة','Обновить','Seite neu laden','Actualiser','Actualizar','Atualizar']
};
// ───────── END OF CONFIGURATION ─────────

const BRAND = 'Albion Silver Vault';
const logo = (size = 40) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64" role="img" aria-label="${BRAND}"><defs><linearGradient id="asv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8fafc"/><stop offset=".5" stop-color="#94a3b8"/><stop offset="1" stop-color="#e2e8f0"/></linearGradient></defs><path d="M32 3 56 11v19c0 15-10 26-24 31C18 56 8 45 8 30V11z" fill="url(#asv)"/><path d="M32 9 50 15v15c0 12-7 20-18 25-11-5-18-13-18-25V15z" fill="#1b1c20"/><circle cx="32" cy="27" r="9" fill="url(#asv)"/><path d="M28 32h8l3 14H25z" fill="url(#asv)"/><circle cx="32" cy="27" r="3.5" fill="#1b1c20"/><circle cx="50" cy="49" r="11" fill="#f59e0b" stroke="#fde68a" stroke-width="2.5"/><path d="M45 46a7 7 0 0 1 5-4" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;

const load = () => { try { return JSON.parse(localStorage.getItem('harb11.shared')) || {}; } catch (e) { return {}; } };
const store = patch => { try { localStorage.setItem('harb11.shared', JSON.stringify({ ...load(), ...patch })); } catch (e) {} };
let server = ['europe', 'west', 'east'].includes(load().server) ? load().server : 'europe';
let lang = LANGS.includes(load().lang) ? load().lang : 'en';
const L = () => LANGS.indexOf(lang);
const t = key => (STR[key] ? STR[key][L()] : key);
const api = path => fetch(`https://${server}.albion-online-data.com/api/v2/stats/${path}`).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
const toolName = tool => tool[3][L()];
const here = location.pathname.split('/').pop() || 'index.html';
window.Vault = { t, api, logo, TOOLS, toolName, STR, get lang() { return lang; }, get server() { return server; }, apply };

document.head.insertAdjacentHTML('beforeend', `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(logo(64))}">
<style>
:root{--v-bg:#121316;--v-box:#1b1c20;--v-card:#23252a;--v-line:#2f323a;--v-gold:#f59e0b;--v-text:#e8e9ec;--v-mute:#959aa5;--v-green:#22c55e;--v-red:#ef4444;color-scheme:dark}
*{box-sizing:border-box}body{margin:0;background:var(--v-bg);color:var(--v-text);font:14px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
a{color:inherit;text-decoration:none}
.vs{position:fixed;inset-block:0;inset-inline-start:0;width:240px;background:var(--v-box);border-inline-end:1px solid var(--v-line);overflow-y:auto;padding:12px;z-index:50;transition:transform .2s}
.vs h4{margin:16px 8px 6px;font-size:11px;color:var(--v-mute);text-transform:uppercase}
.vs a{display:flex;gap:8px;padding:8px;border-radius:8px;font-size:13px}.vs a:hover{background:var(--v-card)}.vs a[aria-current]{background:var(--v-gold);color:#121316;font-weight:700}
.vb{display:flex;gap:10px;align-items:center;font-weight:800;font-size:15px}.vb svg{flex:none}
.vw{margin-inline-start:240px;min-width:0}
.vh{position:sticky;top:0;z-index:40;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 16px;background:var(--v-box);border-bottom:1px solid var(--v-line)}
.vh select,.vh input,.vbtn{background:var(--v-card);color:var(--v-text);border:1px solid var(--v-line);border-radius:8px;padding:8px 10px;font:inherit}
.vfind{position:relative;flex:1;min-width:180px}.vfind input{width:100%}
.vdrop{display:none;position:absolute;top:calc(100% + 4px);inset-inline:0;background:var(--v-card);border:1px solid var(--v-gold);border-radius:8px;overflow:hidden}.vdrop.open{display:block}.vdrop a{display:block;padding:8px 10px}.vdrop a:hover,.vdrop a:focus{background:var(--v-gold);color:#121316}
.vgold{color:var(--v-gold);font-weight:700;white-space:nowrap}.up{color:var(--v-green)}.down{color:var(--v-red)}
.vburger,.vtop{display:none}
.vbody{display:flex;justify-content:center;align-items:flex-start;gap:16px;padding:16px}
#page{flex:1;min-width:0;max-width:1150px}
.vside{display:none;width:160px;flex:none;position:sticky;top:76px}
.vads{display:flex;flex-direction:column;align-items:center;gap:12px;padding:8px 0 20px}
.ad-slot{display:flex;justify-content:center;max-width:100%;overflow:hidden}.ad-slot iframe{border:0;display:block;color-scheme:normal}
.pc-only{display:none}@media(min-width:1040px){.pc-only{display:flex}.mobile-only{display:none}}
@media(min-width:1500px){.vside{display:block}}
@media(max-width:899px){.vs{transform:translateX(-100%)}[dir=rtl] .vs{transform:translateX(100%)}.vs.open{transform:none;box-shadow:0 0 0 100vmax #0009}.vw{margin:0}.vburger,.vtop{display:flex}.vh{padding:8px}.vbody{padding:10px}}
.vvip{width:100%;margin:12px 0 6px;border-color:var(--v-gold);color:var(--v-gold);font-weight:700;cursor:pointer}
.vs summary{display:flex;justify-content:space-between;margin:12px 8px 4px;font-size:11px;color:var(--v-mute);text-transform:uppercase;cursor:pointer}.vs summary i{font-style:normal;background:var(--v-card);border-radius:10px;padding:0 7px}.vs hr{border:0;border-top:1px solid var(--v-line)}
.vmodal{background:var(--v-box);color:var(--v-text);border:1px solid var(--v-gold);border-radius:14px;padding:20px;width:min(560px,94vw);max-height:90vh;overflow:auto}.vmodal::backdrop{background:#000b}
.vmodal input,.vmodal textarea{width:100%;background:var(--v-card);color:var(--v-text);border:1px solid var(--v-line);border-radius:8px;padding:8px;font:inherit;margin:6px 0}
.vtiers{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}.vtiers div{border:1px solid var(--v-line);border-radius:10px;padding:10px;text-align:center}.vtiers b{display:block;font-size:22px;color:var(--v-gold)}.vtiers s{color:var(--v-mute)}.vtiers em{color:var(--v-green);font-style:normal;margin-inline-start:6px}
.vbanner{display:block;margin:0 16px;margin-top:12px;border:1px solid var(--v-gold);border-radius:10px;padding:10px;text-align:center}
body.vip .vads,body.vip .vside{display:none}
#page #server,#page #serverSelect,#page label:has(#server){display:none}
#adWall{position:fixed;inset:0;z-index:999999;background:rgba(10,10,12,.96);display:none;align-items:center;justify-content:center;padding:20px}#adWall.show{display:flex}#adWall div{background:var(--v-box);border:1px solid var(--v-gold);border-radius:14px;padding:26px;max-width:380px;text-align:center}
</style>`);

const AD = (key, w, h, media = 'all', cls = '') => `<div class="ad-slot ${cls}" data-key="${key}" data-w="${w}" data-h="${h}" data-media="${media}" style="width:${w}px;height:${h}px"></div>`;
const WIDE = '(min-width:1500px)', PC = '(min-width:1040px)', MOB = '(max-width:1039.98px)';
const page = document.getElementById('page');
const app = document.createElement('div'); app.id = 'vapp';
app.innerHTML = `<aside class="vs" id="vs"><a class="vb" href="./">${logo(38)}<span>${BRAND}</span></a><nav id="vnav"></nav></aside>
<div class="vw"><header class="vh">
  <button class="vbtn vburger" id="vburger" aria-label="Menu">☰</button><a class="vb vtop" href="./">${logo(32)}</a>
  <div class="vfind"><input id="vq" type="search" autocomplete="off"><div class="vdrop" id="vdrop"></div></div>
  <span class="vgold" id="vgold">🪙 …</span>
  <button class="vbtn" id="vsync" aria-label="Sync / Backup Profile">💾</button>
  <select id="vserver" aria-label="Server"><option value="europe">EU</option><option value="west">Americas</option><option value="east">Asia</option></select>
  <select id="vlang" aria-label="Language">${LANGS.map((c, i) => `<option value="${c}">${LANG_NAMES[i]}</option>`).join('')}</select>
</header>
<div class="ad-row vads" style="padding:12px 0 0">${AD('d4f632f97da259185c339f909c1c4c8a', 728, 90, PC, 'pc-only')}${AD('b19e73e042942a19e51582d86ad1ee7b', 320, 50, MOB, 'mobile-only')}</div>
<div class="vbody"><aside class="vside">${AD('0b38a767d179134f33b1b8643d402f2e', 160, 600, WIDE)}</aside><span id="vslot" hidden></span><aside class="vside">${AD('7b0d60edc437c007793b96d164c8ea00', 160, 300, WIDE)}</aside></div>
<div class="vads">${AD('39c078e2312d364e84224fc845286f9d', 468, 60, PC, 'pc-only')}${AD('b55bd51f00e52a051276033a131c4af0', 300, 250)}</div></div>`;
document.body.prepend(app);
document.getElementById('vslot').replaceWith(page);
document.body.insertAdjacentHTML('beforeend', `<div id="adWall" role="alertdialog" aria-modal="true"><div><h2 data-i18n="wallTitle"></h2><p data-i18n="wallText"></p><button class="vbtn" data-i18n="refresh" onclick="location.reload()"></button></div></div>`);
const $ = id => document.getElementById(id);

// translate anything marked data-i18n, rebuild the menu, set text direction
function apply() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  const link = (file, icon, name) => `<a href="${file === 'index.html' ? './' : file}"${file === here ? ' aria-current="page"' : ''}><span>${icon}</span>${name}</a>`;
  const entry = x => x.action ? `<a href="#" data-action="${x.action}"><span>${x.icon}</span>${x.names[L()]}</a>` : link(x.file, x.icon, x.names[L()]);
  $('vnav').innerHTML = `<button class="vbtn vvip" data-action="vip">💎 ${t('vip')}</button>` + link('index.html', '🏠', t('home')) + Object.entries(CFG.categories).map(([c, names]) => {
    const list = CFG.tools.filter(x => x.category === c && !x.hidden);
    const open = localStorage.getItem('harb11.nav.' + c) !== '0' || list.some(x => x.file === here);
    return list.length ? `<details data-cat="${c}"${open ? ' open' : ''}><summary>${names[L()]}<i>${list.length}</i></summary>${list.map(entry).join('')}</details>` : '';
  }).join('');
  $('vsync').title = t('sync');
  $('vq').placeholder = t('search');
}

// search: tools in any language, plus an item price lookup
function find() {
  const q = $('vq').value.trim(), low = q.toLowerCase();
  const hits = q ? TOOLS.filter(x => x[3].some(n => n.toLowerCase().includes(low))) : [];
  $('vdrop').innerHTML = hits.map(x => `<a href="${x[1]}">${x[2]} ${toolName(x)}</a>`).join('') + (q ? `<a id="vitem">🔎 ${t('searchItem')} “<b></b>”</a>` : '');
  if (q) { $('vitem').href = 'price-checker.html?q=' + encodeURIComponent(q); $('vitem').querySelector('b').textContent = q; }
  $('vdrop').classList.toggle('open', !!q);
}
$('vq').oninput = find;
$('vq').onkeydown = e => { if (e.key === 'Enter') $('vdrop').querySelector('a')?.click(); };
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('vq').focus(); }
  if (e.key === 'Escape') { $('vdrop').classList.remove('open'); $('vs').classList.remove('open'); }
});
document.addEventListener('click', e => {
  if (!e.target.closest('.vfind')) $('vdrop').classList.remove('open');
  if (!e.target.closest('#vs, #vburger')) $('vs').classList.remove('open');
});
$('vburger').onclick = () => $('vs').classList.toggle('open');

// live gold price with the change over about 24 hours
let goldSeq = 0;
function gold() {
  const mine = ++goldSeq; $('vgold').textContent = '🪙 …';
  const send = detail => { window.Vault.gold = detail; document.dispatchEvent(new CustomEvent('vault:gold', { detail })); };
  api('gold.json?count=30') /* 30 hourly points, for a true 24h change */.then(rows => {
    if (mine !== goldSeq) return;
    const list = rows.map(r => ({ p: r.price, d: Date.parse(r.timestamp + 'Z') })).sort((a, b) => b.d - a.d);
    const now = list[0], old = list.find(r => now.d - r.d >= 864e5);
    const change = old ? (now.p - old.p) / old.p * 100 : null;
    $('vgold').innerHTML = `🪙 ${now.p.toLocaleString('en-US')} ${change === null ? '' : `<small class="${change >= 0 ? 'up' : 'down'}">${change >= 0 ? '▲' : '▼'} ${Math.abs(change).toFixed(2)}%</small>`}`;
    send({ price: now.p, change });
  }).catch(() => { if (mine === goldSeq) { $('vgold').textContent = '🪙 —'; send(null); } });
}
$('vserver').value = server; $('vlang').value = lang;
$('vserver').onchange = e => { server = e.target.value; syncPage(); store({ server }); gold(); document.dispatchEvent(new Event('vault:server')); };
$('vlang').onchange = e => { lang = e.target.value; store({ lang }); apply(); document.dispatchEvent(new Event('vault:lang')); };
apply(); gold();

// calculators keep their own hidden server box: keep it equal to the header's
function syncPage() {
  const el = document.querySelector('#page #server, #page #serverSelect');
  if (el && el.value !== server) { el.value = server; el.dispatchEvent(new Event('change', { bubbles: true })); }
}

// ───────── modals ─────────
const modal = document.createElement('dialog'); modal.className = 'vmodal'; document.body.appendChild(modal);
const esc = v => String(v).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const safeUrl = u => /^https:\/\//.test(u || '') ? u : '';
const openModal = html => { modal.innerHTML = html + '<p><button class="vbtn" data-close>Close</button></p>'; if (!modal.open) modal.showModal(); };
modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) modal.close(); });

// ───────── VIP codes ─────────
// Checked in the browser only, so this deters casual sharing; it cannot stop a determined user.
const b64 = v => Uint8Array.from(atob(v.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
async function check(code) {
  try {
    code = (code || '').trim(); if (!code) return null;
    if (code.includes('.')) {
      const [body, sig] = code.split('.');
      const key = await crypto.subtle.importKey('jwk', CFG.publicKey, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
      if (!await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, b64(sig), new TextEncoder().encode(body))) return null;
      const p = JSON.parse(new TextDecoder().decode(b64(body)));
      return (p.exp && Date.now() > p.exp) || CFG.revokedCodes.includes(p.id) || CFG.revokedCodes.includes(code) ? null : p;
    }
    const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code.toUpperCase())))].map(b => b.toString(16).padStart(2, '0')).join('');
    const month = new Date().toISOString().slice(0, 7);
    return CFG.monthlyCodes.some(m => m.month === month && m.hash === hash) && !CFG.revokedCodes.includes(code.toUpperCase()) ? { plan: 'Monthly ' + month } : null;
  } catch (e) { return null; }
}
let vip = null;
function vipModal(message = '') {
  const pay = safeUrl(CFG.subscriptionUrl) || CFG.discord;
  openModal(`<h2>💎 ${t('vip')}</h2>${vip ? `<p class="up">VIP active: ${esc(vip.plan)}${vip.exp ? ' until ' + new Date(vip.exp).toLocaleDateString() : ''}${vip.seats ? ' · ' + +vip.seats + ' seats' : ''}</p>` : ''}
    <div class="vtiers">${CFG.tiers.map(x => `<div>${esc(x.name)}<b>$${+x.price}</b>${x.was > x.price ? `<s>$${+x.was}</s><em>-${Math.round((1 - x.price / x.was) * 100)}%</em>` : ''}<br><a class="vbtn" href="${esc(pay)}" target="_blank" rel="noopener">${safeUrl(CFG.subscriptionUrl) ? 'Buy' : 'Buy on Discord'}</a></div>`).join('')}</div>
    <p><small>VIP removes ads so you can focus on finding profitable flips. It does not sell or give in-game Silver and cannot promise profit.</small></p>
    <input id="vcode" placeholder="Paste your VIP code" autocomplete="off"><button class="vbtn" id="vgo">Activate</button> <span role="status">${esc(message)}</span>`);
  modal.querySelector('#vgo').onclick = async () => {
    const lock = +get('harb11.viplock') || 0;
    if (Date.now() < lock) return vipModal(`Too many attempts. Try again in ${Math.ceil((lock - Date.now()) / 6e4)} min.`);
    const code = modal.querySelector('#vcode').value;
    if (await check(code)) { put('harb11.vip', code.trim()); put('harb11.vipfails', 0); return location.reload(); }
    const fails = (+get('harb11.vipfails') || 0) + 1;
    put('harb11.vipfails', fails % 5);
    if (fails >= 5) put('harb11.viplock', Date.now() + 9e5);
    vipModal(fails >= 5 ? 'Too many attempts. Locked for 15 minutes.' : `Code not valid (${5 - fails} tries left).`);
  };
}

// ───────── profile backup ─────────
function syncModal(message = '') {
  const data = {};
  Object.keys(localStorage).filter(k => k.startsWith('harb11.') && !k.startsWith('harb11.viplock') && k !== 'harb11.vipfails').forEach(k => data[k] = localStorage.getItem(k));
  openModal(`<h2>💾 ${t('sync')}</h2><p>Copy this text to another device and import it there. It contains your VIP code, so keep it private.</p>
    <textarea id="vdata" rows="6">${esc(JSON.stringify(data))}</textarea><button class="vbtn" id="vcopy">Copy</button> <button class="vbtn" id="vimport">Import the text above</button> <span role="status">${esc(message)}</span>`);
  modal.querySelector('#vcopy').onclick = () => { modal.querySelector('#vdata').select(); navigator.clipboard.writeText(modal.querySelector('#vdata').value); };
  modal.querySelector('#vimport').onclick = () => {
    try {
      const entries = Object.entries(JSON.parse(modal.querySelector('#vdata').value)).filter(([k, v]) => k.startsWith('harb11.') && typeof v === 'string');
      if (!entries.length) throw new Error();
      entries.forEach(([k, v]) => put(k, v)); location.reload();
    } catch (e) { syncModal('That text is not a valid profile.'); }
  };
}
$('vsync').onclick = () => syncModal();
document.addEventListener('click', e => {
  const action = e.target.closest('[data-action]')?.dataset.action;
  if (!action) return;
  e.preventDefault();
  if (action === 'vip') vipModal();
  if (action === 'discord') window.open(CFG.discord, '_blank', 'noopener');
  if (action === 'changelog') openModal(`<h2>📝 Change Log</h2><ul>${CFG.changelog.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`);
  if (action === 'guide') openModal('<h2>📡 Data Client Guide</h2><p>Prices here come from the Albion Online Data Project, which players feed by running its free data client.</p><ol><li>Download the client from <a class="up" href="https://www.albion-online-data.com" target="_blank" rel="noopener">albion-online-data.com</a>.</li><li>Run it while you play.</li><li>Open the in-game market and browse items. Their prices are uploaded and appear here shortly after.</li></ol>');
});
document.addEventListener('toggle', e => { if (e.target.dataset?.cat) put('harb11.nav.' + e.target.dataset.cat, e.target.open ? '1' : '0'); }, true);
document.addEventListener('change', e => {
  if (['server', 'serverSelect'].includes(e.target.id) && e.target.closest('#page') && e.target.value !== server) { $('vserver').value = e.target.value; $('vserver').onchange({ target: $('vserver') }); }
});

// ads: one isolated iframe per unit, so atOptions never collide
const crawler = /Googlebot|Google-InspectionTool|Bingbot|Slurp|DuckDuckBot|YandexBot/i.test(navigator.userAgent);
window.adFailed = () => {
  if (!navigator.onLine || crawler || vip) return;
  $('adWall').classList.add('show'); app.inert = true; document.documentElement.style.overflow = 'hidden';
};
const slots = app.querySelectorAll('.ad-slot');
const loadAds = () => slots.forEach(slot => {
  const { key, w, h, media } = slot.dataset;
  if (slot.firstChild || !matchMedia(media).matches) return;
  const f = document.createElement('iframe');
  f.title = 'Advertisement'; f.width = w; f.height = h; f.setAttribute('scrolling', 'no');
  f.srcdoc = `<body style="margin:0"><script>atOptions={'key':'${key}','format':'iframe','height':${h},'width':${w},'params':{}};<\/script><script data-cfasync="false" src="https://bauval.org/22/${key}" onerror="parent.adFailed()"><\/script></body>`;
  slot.appendChild(f);
});
function startAds() {
[PC, WIDE].forEach(q => matchMedia(q).addEventListener('change', loadAds));
loadAds();
const social = document.createElement('script'); // Adsterra Social Bar
social.dataset.cfasync = 'false'; social.src = 'https://bauval.org/14/f7c232f977a65376d008a1d44b59db50'; social.onerror = window.adFailed;
document.body.appendChild(social);
{
  const bait = document.createElement('div'); bait.className = 'adsbox ad-banner adsbygoogle'; bait.style.cssText = 'position:absolute;top:-999px;width:10px;height:10px';
  document.body.appendChild(bait);
  setTimeout(() => { const c = getComputedStyle(bait); if (c.display === 'none' || c.visibility === 'hidden') window.adFailed(); bait.remove(); }, 2000);
}
}

function banner(b) {
  if (!b?.enabled || !b.text) return;
  const a = document.createElement(safeUrl(b.url) ? 'a' : 'div');
  a.className = 'vbanner'; a.textContent = b.text;
  if (safeUrl(b.url)) { a.href = b.url; a.target = '_blank'; a.rel = 'noopener sponsored'; }
  app.querySelector('.vbody').before(a);
}
fetch('config.json', { cache: 'no-store' }).then(r => r.json()).then(c => Object.assign(CFG, c)).catch(() => console.warn('config.json could not be loaded (open the site over http).')).then(async () => {
  TOOLS.push(...CFG.tools.filter(x => x.file && !x.hidden).map(x => [x.category, x.file, x.icon, x.names]));
  apply(); document.dispatchEvent(new Event('vault:lang')); syncPage();
  banner(CFG.sponsor); banner(CFG.promo);
  vip = await check(get('harb11.vip'));
  if (vip) document.body.classList.add('vip'); else startAds();
});
})();
