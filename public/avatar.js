// Avatarmaker voor zorgverleners zonder foto. Het getekende gezicht zelf staat in draw.js (face).
// Kapsels per gender; bij 'alles' staan ze allemaal klaar, want niemand hoeft in een hokje
const KAPSEL = { lang:'Lang', bob:'Bob', knot:'Knot', staart:'Staart', vlecht:'Vlechten', krul:'Krullen', afro:'Afro', dread:'Dreads', kort:'Kort', kuif:'Kuif', kaal:'Kaal' };
const KAPSELS = { v:['lang', 'bob', 'knot', 'staart', 'vlecht', 'krul', 'afro', 'dread', 'kort'], m:['kort', 'kuif', 'kaal', 'krul', 'afro', 'dread', 'knot', 'lang'], x:Object.keys(KAPSEL) };
const AVA = {
  s:['Huid', { 5:'Heel licht', 0:'Licht', 1:'Lichtbruin', 2:'Bruin', 3:'Donkerbruin', 4:'Donker', 6:'Heel donker' }],
  st:['Haar', KAPSEL],
  b:['Gezichtshaar', { 0:'Geen', 3:'Stoppels', 2:'Snor', 4:'Sik', 1:'Baard' }],
  mo:['Gezicht', { 0:'Glimlach', 1:'Grote lach', 4:'Stralend', 2:'Knipoog', 3:'Tong uit' }],
  g:['Bril', { 0:'Geen', 1:'Rond', 2:'Vierkant', 3:'Zonnebril' }],
  hd:['Hoofd', { '':'Niets', doek:'Hoofddoek', tulband:'Tulband', keppel:'Keppel', pet:'Pet', muts:'Muts', band:'Haarband', bloem:'Bloem' }],
  x:['Extra', { oor:'Oorbellen', blos:'Blosjes', sproet:'Sproeten', gehoor:'Hoorapparaat' }],
  m:['Neem mee', { '':'Niets', koffie:'Kop koffie', bos:'Bloemen', hond:'Hond', kat:'Kat', boek:'Boek', hart:'Hart', stetho:'Stethoscoop' }],
  c:['Kleuren', null]
};
const HAARK = ['Zwart', 'Donkerbruin', 'Bruin', 'Blond', 'Grijs', 'Rood', 'Wit', 'Roze', 'Blauw'], KLEUR = ['Rood', 'Blauw', 'Crème', 'Paars', 'Oranje', 'Groen', 'Geel', 'Turquoise'], ACHTER = ['Roze', 'Geel', 'Oranje', 'Mint', 'Lichtblauw', 'Lila', 'Zand'];
const avaKind = n => n.avk || { v:'v', m:'m' }[n.sex] || 'x';
const avaNew = n => ({ s:1, h:1, st:{ v:'lang', m:'kort', x:'krul' }[avaKind(n)], b:0, g:0, mo:0, hd:'', a:6, x:[], m:'', c:1, bg:0, hs:0, u:1 });
// ook de oudere voorbeeldgezichten zijn zo te bewerken
const avaFrom = n => !n.look ? avaNew(n) : n.look.u ? n.look : { ...avaNew(n), ...n.look, ...(n.look.st === 'doek' ? { st:'lang', hd:'doek', a:n.look.c } : {}), u:1 };
const avaRandom = n => { const pick = a => a[Math.floor(Math.random() * a.length)], k = avaKind(n), maybe = (p, a, z) => Math.random() < p ? pick(a) : z;
  // de huidskleur blijft staan: die kies je zelf
  return { ...avaNew(n), s:n.look?.s ?? 1, st:pick(KAPSELS[k]), h:pick([0, 1, 2, 3, 4, 5, 7, 8]), b:k === 'v' ? 0 : maybe(.4, [1, 2, 3, 4], 0), g:maybe(.4, [1, 2, 3], 0), mo:pick([0, 1, 2, 3, 4]), hd:maybe(.3, ['pet', 'muts', 'band', 'bloem'], ''), x:maybe(.4, [['oor'], ['blos'], ['sproet']], []), m:pick(['koffie', 'bos', 'hond', 'kat', 'boek', 'hart', 'stetho']), a:pick([0, 3, 5, 6, 7]), c:pick([0, 1, 2, 3, 4, 5, 6, 7]), bg:pick([0, 1, 2, 3, 4, 5, 6]), hs:pick([0, 1, 2, 3, 4, 5, 6]) }; };
function avaMaker(n) {
  const L = n.look, k = avaKind(n), tabs = Object.keys(AVA).filter(t => t !== 'b' || k !== 'v'), tab = tabs.includes(n.avt) ? n.avt : 's';
  const on = (f, v) => f === 'x' ? (L.x || []).includes(v) : String(L[f] ?? '') === String(v);
  const tile = (f, v, t) => { const look = f === 'x' ? { ...L, x:[v] } : { ...L, [f]:/^\d+$/.test(v) ? +v : v }; if (f === 'st') look.hd = ''; return `<button type="button" class="avt" data-a="nwava" data-v="${f}:${v}" aria-pressed="${on(f, v)}"><span style="background:${BG[L.bg]}">${face(look, 0, 0, '100%')}</span>${t}</button>`; };
  const dots = (f, t, C, N) => `<div class="fld"><span>${t}</span><div class="chips">${C.map((c, i) => `<button type="button" class="sws" style="background:${Array.isArray(c) ? c[0] : c}" data-a="nwava" data-v="${f}:${i}" aria-pressed="${L[f] === i}" aria-label="${N[i]}" title="${N[i]}"></button>`).join('')}</div></div>`;
  const kinds = `<div class="chips" role="group" aria-label="Welke kapsels">${[['v', 'Vrouw'], ['m', 'Man'], ['x', 'Alle kapsels']].map(([x, t]) => `<button type="button" class="pill sm" data-a="nwavk" data-v="${x}" aria-pressed="${k === x}">${t}</button>`).join('')}</div>`;
  const tiles = (f, keys) => `<div class="avg">${keys.map(v => tile(f, v, AVA[f][1][v])).join('')}</div>`;
  // cijfersleutels worden door JavaScript gesorteerd; daarom hier de volgorde van huid en gezichtshaar
  const ORD = { s:[5, 0, 1, 2, 3, 4, 6], b:[0, 3, 2, 4, 1], mo:[0, 1, 4, 2, 3] };
  const body = tab === 'c' ? dots('c', 'Kleding', CLO, KLEUR) + dots('bg', 'Achtergrond', BG, ACHTER)
    : tab === 'st' ? kinds + (['doek', 'tulband'].includes(L.hd) ? '<p class="mut sm">Kies je een kapsel, dan gaat je hoofddoek of tulband af.</p>' : '') + tiles('st', KAPSELS[k]) + dots('h', 'Haarkleur', HAIR, HAARK)
    : tiles(tab, (ORD[tab] || Object.keys(AVA[tab][1])).map(String)) + (tab === 'hd' && L.hd && L.hd !== 'bloem' ? dots('a', 'Kleur', CLO, KLEUR) : '') + (tab === 'b' && L.b ? dots('h', 'Haarkleur', HAIR, HAARK) : '');
  return `<div class="avm"><div class="avh"><button type="button" data-a="nwhuis" data-v="" aria-label="Ander huis">${house(L.hs || 0, { look:L }, true)}</button><p class="sm mut">Tik op het huis om te verhuizen</p><button type="button" class="b s m" data-a="nwrand" data-v="">${ic('star')}Verras me</button></div>
<div class="stack"><div class="chips avn" role="group" aria-label="Onderdeel">${tabs.map(t => `<button type="button" class="pill sm" data-a="nwavt" data-v="${t}" aria-pressed="${t === tab}">${AVA[t][0]}</button>`).join('')}</div>${body}</div></div>`;
}
