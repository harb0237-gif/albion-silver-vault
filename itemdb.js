/* Every game item, from the community ao-bin-dumps list. Cached in IndexedDB for 7 days. */
window.ItemDB = (() => {
const URLS = ['https://raw.githubusercontent.com/ao-data/ao-bin-dumps/master/formatted/items.json', 'https://cdn.jsdelivr.net/gh/ao-data/ao-bin-dumps@master/formatted/items.json'];
const CODES = { en: 'EN-US', ar: 'AR-SA', ru: 'RU-RU', de: 'DE-DE', fr: 'FR-FR', es: 'ES-ES', pt: 'PT-BR' }, WEEK = 6048e5;
const store = (mode, run) => new Promise((ok, no) => {
  const open = indexedDB.open('asv', 1);
  open.onupgradeneeded = () => open.result.createObjectStore('kv');
  open.onerror = no;
  open.onsuccess = () => { const req = run(open.result.transaction('kv', mode).objectStore('kv')); req.onsuccess = () => ok(req.result); req.onerror = no; };
});
async function raw() {
  let saved; try { saved = await store('readonly', s => s.get('items')); } catch (e) {}
  if (saved && Date.now() - saved.time < WEEK) return saved.list;
  for (const url of URLS) {
    try {
      const r = await fetch(url); if (!r.ok) continue;
      const list = (await r.json()).filter(x => x.UniqueName).map(x => [x.UniqueName, Object.values(CODES).map((c, i) => { const n = x.LocalizedNames?.[c] || ''; return i && n === x.LocalizedNames?.['EN-US'] ? '' : n; })]);
      if (!list.length) continue;
      try { await store('readwrite', s => s.put({ time: Date.now(), list }, 'items')); } catch (e) {}
      return list;
    } catch (e) {}
  }
  if (saved) return saved.list; // an old copy beats nothing
  throw new Error('item list unavailable');
}
const CATS = ['Weapons','Armor','Off-Hands','Capes & Bags','Mounts','Consumables','Resources','Materials & Artifacts','Farming & Animals','Tools & Journals'];
const WEAPON = [['War Gloves',/KNUCKLES/],['Shapeshifter',/SHAPESHIFTER/],['Crossbow',/CROSSBOW/],['Bow',/BOW/],['Quarterstaff',/QUARTERSTAFF|IRONCLADED|DOUBLEBLADED|COMBATSTAFF|TWINSCYTHE|ROCKSTAFF/],['Arcane Staff',/ARCANE|ENIGMATIC/],['Cursed Staff',/CURSED|DEMONIC|SKULLORB/],['Fire Staff',/FIRE|INFERNO/],['Frost Staff',/FROST|GLACIAL|ICE/],['Holy Staff',/HOLY|DIVINE/],['Nature Staff',/NATURE|WILD/],['Dagger',/DAGGER|CLAW|RAPIER|IRONGAUNTLETS|DUALSICKLE/],['Spear',/SPEAR|GLAIVE|TRIDENT|HARPOON/],['Axe',/AXE|HALBERD|SCYTHE/],['Sword',/SWORD|CLAYMORE|SCIMITAR|CLEAVER/],['Mace',/MACE|FLAIL/],['Hammer',/HAMMER|RAM_/]];
function classify(b) {
  const m = x => x.test(b);
  if (m(/TOOL|JOURNAL|GATHERER/)) return [9, m(/JOURNAL/) ? 'Journals' : m(/TOOL/) ? 'Tools' : 'Gathering Gear'];
  if (m(/^ARTEFACT|^QUESTITEM|^SKILLBOOK|TOKEN|^UNIQUE|FURNITURE/)) return [7, m(/^ARTEFACT/) ? 'Artifacts' : 'Other'];
  if (m(/^(MAIN|2H)_/)) return [0, WEAPON.find(w => w[1].test(b))?.[0] || 'Other'];
  if (m(/^(HEAD|ARMOR|SHOES)_/)) return [1, (m(/_PLATE/) ? 'Plate' : m(/_LEATHER/) ? 'Leather' : m(/_CLOTH/) ? 'Cloth' : 'Other') + ' ' + { HEAD: 'Helmets', ARMOR: 'Armors', SHOES: 'Shoes' }[b.split('_')[0]]];
  if (m(/^OFF_/)) return [2, 'Off-Hands'];
  if (m(/^CAPE|^BAG/)) return [3, m(/^BAG/) ? 'Bags' : 'Capes'];
  if (m(/MOUNT/)) return [4, 'Mounts'];
  if (m(/^(MEAL|POTION|FISH)/)) return [5, m(/^MEAL/) ? 'Food' : m(/^POTION/) ? 'Potions' : 'Fish'];
  if (m(/^(ORE|WOOD|HIDE|FIBER|ROCK)$/)) return [6, 'Raw'];
  if (m(/^(METALBAR|PLANKS|LEATHER|CLOTH|STONEBLOCK)$/)) return [6, 'Refined'];
  if (m(/^FARM_|^(CARROT|BEAN|WHEAT|TURNIP|CABBAGE|POTATO|CORN|PUMPKIN|AGARIC|COMFREY|BURDOCK|TEASEL|FOXGLOVE|MULLEIN|YARROW|EGG|MILK|MEAT|BUTTER|FLOUR|BREAD|ALCOHOL)/)) return [8, m(/BABY|GROWN/) ? 'Animals' : m(/SEED/) ? 'Seeds' : 'Produce'];
  return [7, m(/^(RUNE|SOUL|RELIC|SHARD|ESSENCE)/) ? 'Enchanting' : 'Other'];
}
let groups;
async function load() {
  if (groups) return groups;
  const map = new Map();
  for (const [id, names] of await raw()) {
    const t = id.match(/^T(\d)_(.+?)(?:_LEVEL\d)?(?:@(\d))?$/), base = t ? t[2] : id.replace(/@\d$/, '');
    const tier = t ? +t[1] : 0, ench = t ? +(t[3] || 0) : 0;
    if (!map.has(base)) { const [c, sub] = classify(base); map.set(base, { base, cat: CATS[c], sub, v: {}, names: {}, text: base.toLowerCase() }); }
    const g = map.get(base);
    g.v[tier + '.' + ench] = id; g.names[id] = names; g.text += ' ' + names.join(' ').toLowerCase();
  }
  return groups = [...map.values()].sort((a, b) => a.base.localeCompare(b.base));
}
const RES = { ORE: 'Ore', WOOD: 'Logs', HIDE: 'Hide', FIBER: 'Fiber', ROCK: 'Stone', METALBAR: 'Metal Bar', PLANKS: 'Planks', LEATHER: 'Leather', CLOTH: 'Cloth', STONEBLOCK: 'Stone Block' };
const nameOf = (g, id) => { const n = g.names[id] || []; return n[Object.keys(CODES).indexOf(Vault.lang)] || n[0] || g.base; };
const title = g => RES[g.base] || nameOf(g, g.v['4.0'] || Object.values(g.v)[0]).replace(/^(Beginner|Novice|Journeyman|Adept|Expert|Master|Grandmaster|Elder)'s /, '');
return { load, CATS, nameOf, title };
})();
