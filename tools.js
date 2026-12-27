/* Shared helpers for the calculator pages (load after layout.js) */
(() => {
const L = ('item|العنصر|Предмет|Item|Objet|Objeto|Item;tier|المستوى|Тир|Stufe|Niveau|Nivel|Nível;city|المدينة|Город|Stadt|Ville|Ciudad|Cidade;buyCity|مدينة الشراء|Город покупки|Kaufstadt|Ville d’achat|Ciudad de compra|Cidade de compra;sellCity|مدينة البيع|Город продажи|Verkaufsstadt|Ville de vente|Ciudad de venta|Cidade de venda;qty|الكمية|Количество|Menge|Quantité|Cantidad|Quantidade;fee|الرسوم (فضة)|Сбор (серебро)|Gebühr (Silber)|Frais (argent)|Tarifa (plata)|Taxa (prata);price|السعر|Цена|Preis|Prix|Precio|Preço;premium|بريميوم|Премиум|Premium|Premium|Premium|Premium;profit|صافي الربح / الخسارة|Чистая прибыль|Nettogewinn|Profit net|Beneficio neto|Lucro líquido;kills|عمليات القتل|Убийства|Kills|Éliminations|Bajas|Abates;deaths|مرات الموت|Смерти|Tode|Morts|Muertes|Mortes;assists|المساعدات|Помощь|Assists|Assistances|Asistencias|Assistências;loot|قيمة الغنائم|Ценность добычи|Beutewert|Valeur du butin|Valor del botín|Valor do saque;lost|قيمة المعدات المفقودة|Потерянная экипировка|Verlorene Ausrüstung|Équipement perdu|Equipo perdido|Equipamento perdido;copy|نسخ البطاقة|Копировать|Karte kopieren|Copier la carte|Copiar tarjeta|Copiar cartão;target|التعزيز المطلوب|Целевые чары|Zielverzauberung|Enchantement visé|Encantamiento objetivo|Encantamento alvo;damage|الضرر %|Износ %|Schaden %|Dégâts %|Daño %|Dano %;value|قيمة العنصر|Ценность предмета|Itemwert|Valeur d’objet|Valor del objeto|Valor do item;outbound|الذهاب|Туда|Hinweg|Aller|Ida|Ida;back|العودة|Обратно|Rückweg|Retour|Vuelta|Volta;from|من|Из|Von|De|Desde|De;to|إلى|В|Nach|Vers|Hacia|Para;journal|الدفتر|Журнал|Journal|Journal|Diario|Diário;transmute|التحويل|Трансмутация|Transmutation|Transmutation|Transmutación|Transmutação').split(';');
L.forEach(row => { const [k, ...v] = row.split('|'); Vault.STR[k] = [k[0].toUpperCase() + k.slice(1), ...v]; });
Object.assign(Vault.STR.buyCity, ['Buy City']); Object.assign(Vault.STR.sellCity, ['Sell City']); Object.assign(Vault.STR.qty, ['Quantity']); Object.assign(Vault.STR.fee, ['Fee (Silver)']); Object.assign(Vault.STR.profit, ['Net Profit / Loss']); Object.assign(Vault.STR.loot, ['Loot Value Gained']); Object.assign(Vault.STR.lost, ['Gear Value Lost']); Object.assign(Vault.STR.copy, ['Copy Card']); Object.assign(Vault.STR.target, ['Target Enchantment']); Object.assign(Vault.STR.damage, ['Damage %']); Object.assign(Vault.STR.value, ['Item Value']);

document.head.insertAdjacentHTML('beforeend', `<style>.box{background:var(--v-box);border:1px solid var(--v-line);border-radius:12px;padding:14px;margin-bottom:12px}h1{font-size:20px;margin:0 0 10px}.form{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px}.form label{font-size:12px;color:var(--v-mute)}.form input,.form select{width:100%;background:var(--v-card);color:var(--v-text);border:1px solid var(--v-line);border-radius:8px;padding:8px;font:inherit}.res{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px solid var(--v-line)}.big{font-size:28px;font-weight:800}.note{font-size:12px;color:var(--v-mute)}</style>`);

const $ = id => document.getElementById(id), num = n => Math.round(n).toLocaleString('en-US'), val = id => +$(id).value || 0;
const CITIES = ['Caerleon','Bridgewatch','Fort Sterling','Lymhurst','Martlock','Thetford','Brecilien'];
// gear: [id, name, materials] – material count also sets rune cost (×12)
const GEAR = [], add = list => list.split(';').forEach(x => { const [id, n, r] = x.split(':'); GEAR.push({ id, n, mats: r.split(',').map(m => ({ q: parseInt(m), r: m.replace(/\d+/, '') })) }); });
add('MAIN_SWORD:Broadsword:16METALBAR,8LEATHER;2H_CLAYMORE:Claymore:20METALBAR,12LEATHER;MAIN_AXE:Battleaxe:16METALBAR,8PLANKS;2H_AXE:Greataxe:20METALBAR,12PLANKS;MAIN_MACE:Mace:16METALBAR,8CLOTH;2H_HAMMER:Great Hammer:20METALBAR,12CLOTH;2H_BOW:Bow:32PLANKS;2H_WARBOW:Warbow:32PLANKS;2H_CROSSBOW:Crossbow:20PLANKS,12METALBAR;MAIN_DAGGER:Dagger:12METALBAR,12LEATHER;2H_DAGGERPAIR:Dagger Pair:16METALBAR,16LEATHER;MAIN_SPEAR:Spear:16PLANKS,8METALBAR;2H_QUARTERSTAFF:Quarterstaff:12METALBAR,20LEATHER;MAIN_FIRESTAFF:Fire Staff:16PLANKS,8METALBAR;MAIN_FROSTSTAFF:Frost Staff:16PLANKS,8METALBAR;MAIN_ARCANESTAFF:Arcane Staff:16PLANKS,8METALBAR;MAIN_CURSEDSTAFF:Cursed Staff:16PLANKS,8METALBAR;MAIN_HOLYSTAFF:Holy Staff:16PLANKS,8CLOTH;MAIN_NATURESTAFF:Nature Staff:16PLANKS,8CLOTH;OFF_SHIELD:Shield:4PLANKS,4METALBAR;OFF_BOOK:Tome of Spells:4CLOTH,4LEATHER;OFF_TORCH:Torch:4PLANKS,4CLOTH;BAG:Bag:8CLOTH,8LEATHER;CAPE:Cape:4CLOTH,4LEATHER');
[['PLATE','METALBAR',['Soldier','Knight','Guardian']],['LEATHER','LEATHER',['Mercenary','Hunter','Assassin']],['CLOTH','CLOTH',['Scholar','Cleric','Mage']]].forEach(([k, m, names]) => [['HEAD',8,'Helmet'],['ARMOR',16,'Armor'],['SHOES',8,'Boots']].forEach(([s, q, w]) => names.forEach((n, i) => add(`${s}_${k}_SET${i + 1}:${n} ${k === 'PLATE' ? w : s === 'HEAD' ? 'Hood' : s === 'ARMOR' ? 'Jacket' : 'Shoes'}:${q}${m}`))));
const RES = { METALBAR: 'Metal Bar', PLANKS: 'Planks', LEATHER: 'Leather', CLOTH: 'Cloth', ORE: 'Ore', WOOD: 'Logs', HIDE: 'Hide', FIBER: 'Fiber', ROCK: 'Stone' };
const gid = (tier, base, e = 0) => `T${tier}_${base}${e ? '@' + e : ''}`;
const rid = (tier, base, e = 0) => `T${tier}_${base}${e ? `_LEVEL${e}@${e}` : ''}`;
const label = key => `<span data-i18n="${key}"></span>`;
const opts = (values, sel) => values.map(v => { const [value, text] = Array.isArray(v) ? v : [v, v]; return `<option value="${value}"${value == sel ? ' selected' : ''}>${text}</option>`; }).join('');
const T = {
  $, num, val, CITIES, GEAR, RES, gid, rid,
  sel: (id, key, values, sel, load = true) => `<label>${label(key)}<select id="${id}"${load ? ' data-load' : ''}>${opts(values, sel)}</select></label>`,
  input: (id, key, v = 0, save = true, extra = '') => `<label>${label(key)} ${extra}<input id="${id}" type="number" min="0" step="any" value="${v}"${save ? '' : ' data-nosave'}></label>`,
  rows: list => list.map(([a, b]) => `<div class="res"><span>${a}</span><span>${b}</span></div>`).join(''),
  total: (key, v) => `<p class="note">${label(key)}</p><div class="big ${v < 0 ? 'down' : 'up'}">${num(v)} Silver</div>`,
  tax: () => ($('premium') && $('premium').value === '0' ? .08 : .04),
  seq: 0,
  async prices(ids, cities) {
    const mine = ++T.seq;
    try {
      const rows = await Vault.api(`prices/${[...new Set(ids)].join(',')}.json?locations=${[...new Set(cities)].map(encodeURIComponent).join(',')}&qualities=1`);
      if (mine !== T.seq) return null;
      T.status(rows.some(r => r.sell_price_min || r.buy_price_max) ? '' : '⚠️ No recent prices – enter them manually.');
      return (id, city, field = 'sell_price_min') => rows.find(r => r.item_id === id && r.city === city)?.[field] || 0;
    } catch (e) { if (mine === T.seq) T.status('⚠️ Price sync failed – enter prices manually.'); return null; }
  },
  status: text => { if ($('status')) $('status').textContent = text; },
  // builds the page, restores saved choices and wires every field
  start(page, html, { load, calc }) {
    const key = 'harb11.' + page, app = $('app');
    app.innerHTML = html + '<div class="note" id="status" role="status"></div>';
    let saved = {}; try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch (e) {}
    const fields = [...app.querySelectorAll('input,select')];
    fields.forEach(f => { if (saved[f.id] !== undefined && !f.hasAttribute('data-nosave') && (f.tagName !== 'SELECT' || [...f.options].some(o => o.value === saved[f.id]))) f.value = saved[f.id]; });
    const save = () => { try { localStorage.setItem(key, JSON.stringify(Object.fromEntries(fields.filter(f => !f.hasAttribute('data-nosave')).map(f => [f.id, f.value])))); } catch (e) {} };
    const refresh = async () => { calc(); if (load) { await load(); calc(); } };
    app.addEventListener('input', e => { if (!e.target.hasAttribute('data-load')) { save(); calc(); } });
    app.addEventListener('change', e => { if (e.target.hasAttribute('data-load')) { save(); refresh(); } });
    document.addEventListener('vault:server', refresh);
    document.addEventListener('vault:lang', calc);
    Vault.apply(); refresh();
  }
};
window.T = T;
})();
