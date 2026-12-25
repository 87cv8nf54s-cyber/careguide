const SKIN = [['#f6cdb0','#e7b18f'],['#e2ac82','#cd9266'],['#c98d62','#b27749'],['#9c6540','#83502f'],['#6f4430','#593322'],['#fde0cb','#f0c3a6'],['#573524','#432719']];
const HAIR = ['#231819','#4a2a1e','#8a5530','#e0a94a','#b9adb0','#b5482a','#f3eee6','#f07ba6','#3f7fc4'];
const CLO = [['#d9432c','#b93320'],['#2f6f8f','#235672'],['#f4efe6','#d9d0c4'],['#7a3b78','#5f2b5e'],['#ef8f2f','#d17518'],['#2e7d57','#216144'],['#ffc93c','#e5ab1a'],['#2fa39a','#22837b']];
const BG = ['#ffb9cb','#ffc93c','#f08a5d','#a9d8c0','#a5cdea','#cdb8ea','#efdcc0'];
function face(p, x = 0, y = 0, z = 100) {
  const [s, sd] = SKIN[p.s], h = HAIR[p.h], [c, cd] = CLO[p.c], [a, ad] = CLO[p.a ?? p.c], st = p.hd === 'doek' ? 'doek' : p.st, hat = ['pet', 'muts', 'tulband'].includes(p.hd), X = p.x || [], X2 = k => X.includes(k), dk = st === 'doek', bh = st === 'kaal' && !p.u ? HAIR[0] : h;
  const back = { lang:`<path d="M28 44c0-22 44-22 44 0v32H28z" fill="${h}"/>`, bob:`<path d="M28 42c0-24 44-24 44 0v18q-6 5-10 2H38q-5 3-10-2z" fill="${h}"/>`,
    krul:[[30,34],[28,46],[31,57],[38,24],[50,19],[62,24],[70,34],[72,46],[69,57]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="10" fill="${h}"/>`).join(''),
    knot:`<circle cx="50" cy="16" r="9.500" fill="${h}"/>`, doek:`<path d="M26 46c-1-32 49-32 48 0 0 12 3 20 7 28H19c4-8 7-16 7-28z" fill="${ad}"/>`,
    afro:`<circle cx="50" cy="35" r="27" fill="${h}"/><circle cx="29" cy="46" r="10" fill="${h}"/><circle cx="71" cy="46" r="10" fill="${h}"/>`, staart:`<path d="M58 22c26-10 32 18 23 44-3 9-11 8-9-1 4-17 1-27-12-31z" fill="${h}"/>`,
    vlecht:[0,1].map(i=>`<g transform="${i?'translate(100) scale(-1 1)':''}"><ellipse cx="31" cy="50" rx="6" ry="7" fill="${h}"/><ellipse cx="28" cy="59" rx="5.500" ry="6" fill="${h}"/><ellipse cx="27" cy="68" rx="5" ry="5.500" fill="${h}"/><path d="M23.500 73h7l1.500 8h-10z" fill="${h}"/><path d="M23 71.500h8v3h-8z" fill="${ad}"/></g>`).join(''),
    dread:[28,33.500,39,61,66.500,72].map((x,i)=>`<path d="M${50+(x-50)*.6} 29Q${x} 36 ${x} ${[66,71,60,60,71,66][i]}" stroke="${h}" stroke-width="6" stroke-linecap="round" fill="none"/>`).join('') }[hat && (st === 'knot' || st === 'afro' || st === 'krul') ? (st === 'knot' ? '' : 'pluk') : st] || (hat && (st === 'afro' || st === 'krul') ? `<circle cx="30" cy="48" r="9" fill="${h}"/><circle cx="70" cy="48" r="9" fill="${h}"/>` : '');
  const front = { lang:`<path d="M31 45c-2-26 40-28 38 0-4-8-12-13-20-14-4 7-11 11-18 14z" fill="${h}"/>`, bob:`<path d="M31 44c-2-27 40-27 38 0-2-5-5-8-8-10-9 3-21 3-26 1-2 2-3 5-4 9z" fill="${h}"/>`,
    kort:`<path d="M32 42c-4-26 40-27 36 0-1-4-2-7-4-9-9 2-20 1-26-2-3 3-5 6-6 11z" fill="${h}"/>`, krul:`<path d="M33 38c2-14 32-14 34 0-10-6-24-6-34 0z" fill="${h}"/>`,
    knot:`<path d="M32 42c-3-25 39-25 36 0-3-8-10-12-18-12s-15 4-18 12z" fill="${h}"/>`, doek:`<path d="M31 47c-2-27 40-27 38 0-4-19-34-19-38 0z" fill="${a}"/><path d="M33 58c4 12 30 12 34 0l5 16q-22 12-44 0z" fill="${a}"/>`,
    afro:`<path d="M32 41c1-18 35-18 36 0-9-8-27-8-36 0z" fill="${h}"/>`, staart:`<path d="M32 42c-3-25 39-25 36 0-3-8-10-12-18-12s-15 4-18 12z" fill="${h}"/>`, vlecht:`<path d="M31 46c-3-29 41-29 38 0-3-9-9-15-19-17-10 2-16 8-19 17z" fill="${h}"/>`,
    dread:`<path d="M32 42c-4-26 40-26 36 0-4-9-9-12-18-12s-14 3-18 12z" fill="${h}"/>`, kuif:`<path d="M32 42c-3-14 1-20 6-23 4-8 28-10 31 3 1 7 0 14-1 20-1-4-2-7-4-9-9 2-20 0-26-3-3 3-5 7-6 12z" fill="${h}"/>` }[hat ? '' : st] || '';
  const top = { pet:`<path d="M31 37c-1-24 39-24 38 0z" fill="${a}"/><path d="M30 36h41q9 1 9 5.500-24-4-50 0z" fill="${ad}"/><circle cx="50" cy="19" r="1.800" fill="${ad}"/>`, muts:`<circle cx="50" cy="13" r="6" fill="${ad}"/><path d="M31 38c-2-28 40-28 38 0z" fill="${a}"/><path d="M29 33h42q3 0 3 4.500t-3 4.500H29q-3 0-3-4.500t3-4.500z" fill="${ad}"/>`,
    tulband:`<path d="M29 40c-8-34 50-34 42 0-7-9-13-12-21-12s-14 3-21 12z" fill="${a}"/><path d="M31 35c8-14 24-18 36-17M29 29c9-9 20-12 30-13M69 35c-6-9-12-14-22-18" fill="none" stroke="${ad}" stroke-width="2" stroke-linecap="round"/>`, keppel:`<path d="M37 25c4-9 22-9 26 0q-13-5-26 0z" fill="${a}"/><path d="M37 25q13-5 26 0" fill="none" stroke="${ad}" stroke-width="1.800"/>`,
    band:`<path d="M32 35c8-11 28-11 36 0l1 6c-9-10-29-10-38 0z" fill="${a}"/>`, bloem:`<g transform="translate(66 29)">${[0,72,144,216,288].map(r=>`<ellipse cy="-5" rx="3.600" ry="4.600" transform="rotate(${r})" fill="#fff6e4"/>`).join('')}<circle r="3" fill="#ffc93c"/></g>` }[p.hd] || '';
  // iets om mee te nemen, rechtsonder
  const mee = { koffie:`<path d="M66 76h22v11q0 8-8 8h-6q-8 0-8-8z" fill="#fff6e4"/><path d="M88 79h3q4 0 4 4.500t-4 4.500h-3" fill="none" stroke="#fff6e4" stroke-width="3"/><path d="M66 76h22v4H66z" fill="#8a5530"/><path d="M73 72q-3-3 0-6M81 72q-3-3 0-6" fill="none" stroke="#fff6e4" stroke-width="2" stroke-linecap="round"/>`,
    bos:`<path d="M76 76l-4 23h14l-4-23z" fill="#fff6e4"/><path d="M79 78l-7-9M79 78V65M79 78l8-9" stroke="#2e7d57" stroke-width="2.500"/><circle cx="71" cy="68" r="5" fill="#d9432c"/><circle cx="79" cy="62" r="5" fill="#ffc93c"/><circle cx="87" cy="68" r="5" fill="#ef7f9b"/>`,
    hond:`<path d="M66 100q-1-12 13-12t13 12z" fill="#8a5530"/><path d="M69 76q0-9 10-9t10 9v6q0 9-10 9t-10-9z" fill="#c98d62"/><path d="M70 70q-7 0-6 11 5 1 7-6zM88 70q7 0 6 11-5 1-7-6z" fill="#8a5530"/><circle cx="75" cy="77" r="1.400" fill="#2b1131"/><circle cx="83" cy="77" r="1.400" fill="#2b1131"/><path d="M76.500 81.500h5l-2.500 2.500z" fill="#2b1131"/><path d="M77.500 86h3v2.500q-1.500 2-3 0z" fill="#ef7f9b"/>`,
    kat:`<path d="M66 100q0-11 13-11t13 11z" fill="#5d5560"/><path d="M68 67l5 4q6-2 12 0l5-4v13q0 10-11 10T68 80z" fill="#7d7480"/><circle cx="75" cy="78" r="1.500" fill="#ffc93c"/><circle cx="83" cy="78" r="1.500" fill="#ffc93c"/><path d="M77.500 81.500h3L79 83.500z" fill="#ef7f9b"/><path d="M65 80l6 1M65 85l6-2M93 80l-6 1M93 85l-6-2" stroke="#fff6e4" stroke-width="1"/>`,
    boek:`<path d="M62 74q9-3 16 2 7-5 16-2v20q-9-3-16 2-7-5-16-2z" fill="#2f6f8f"/><path d="M65 73q7-2 13 2 6-4 13-2v17q-7-2-13 2-6-4-13-2z" fill="#fff6e4"/><path d="M78 75v17M68 78q4-1 7 1M68 83q4-1 7 1M81 79q3-2 7-1M81 84q3-2 7-1" fill="none" stroke="#b9adb0" stroke-width="1.300"/>`,
    hart:`<path d="M78 95Q60 83 63 73c3-8 13-7 15 0 2-7 12-8 15 0 3 10-15 22-15 22z" fill="#d9432c" stroke="#fff6e4" stroke-width="2"/>`, stetho:`<path d="M39 69c-2 14 4 18 9 18s12-3 13-18M48 87q2 8 11 5" fill="none" stroke="#2b1131" stroke-width="2.600" stroke-linecap="round"/><circle cx="62" cy="91" r="4.500" fill="#e9e2ec" stroke="#2b1131" stroke-width="1.800"/>` }[p.m] || '';
  const my = p.b === 1 ? 57 : p.b === 2 ? 58 : 55, mo = p.mo || 0, dkr = p.u && (p.s === 4 || p.s === 6), eye = x => `${dkr ? `<ellipse cx="${x}" cy="45" rx="3.200" ry="2.800" fill="#fff"/>` : ''}<circle cx="${x}" cy="45" r="1.900"/>`, arc = x => `<path d="M${x - 2.800} 46q2.800-3.500 5.600 0" fill="none" stroke="#2b1131" stroke-width="1.700" stroke-linecap="round"/>`;
  const eyes = mo === 4 ? arc(43) + arc(57) : eye(43) + (mo === 2 ? arc(57) : eye(57));
  const mouth = mo === 1 || mo === 4 ? `<path d="M42.500 ${my - 1}h15q-1.500 7.500-7.500 7.500T42.500 ${my - 1}z" fill="#fff" stroke="#2b1131" stroke-width="1.400" stroke-linejoin="round"/>` : `${mo === 3 ? `<path d="M48 ${my + 1.800}h5.500v3.700q-2.700 3.500-5.500 0z" fill="#ef6f8d"/>` : ''}<path d="M44 ${my}q6 5 12 0" fill="${p.b === 1 ? '#fff' : 'none'}" stroke="${dkr ? '#e39a94' : '#2b1131'}" stroke-width="1.600" stroke-linecap="round"/>`;
  const hair = { 1:`<path d="M33 46c1 13 6 21 17 21s16-8 17-21c-3 7-7 8-17 8s-14-1-17-8z" fill="${bh}"/>`, 2:`<path d="M41 56.500q2-4.500 9-3.500 7-1 9 3.500-4.500.8-9-.8-4.500 1.600-9 .8z" fill="${bh}"/>`, 3:`<path d="M33.500 48c1 12 6 18 16.500 18s15.500-6 16.500-18c-3 5-7 5-16.500 5s-13.500 0-16.500-5z" fill="${bh}" opacity=".26"/>`, 4:`<path d="M44.500 61q5.500-2 11 0 0 8-5.500 9-5.500-1-5.500-9z" fill="${bh}"/>` }[p.b] || '';
  const glas = { 1:`<g fill="none" stroke="#2b1131" stroke-width="1.500"><circle cx="43" cy="45" r="5.500"/><circle cx="57" cy="45" r="5.500"/><path d="M48.500 45h3"/></g>`, 2:`<g fill="none" stroke="#2b1131" stroke-width="1.700"><rect x="36.500" y="40.500" width="12" height="9" rx="2"/><rect x="51.500" y="40.500" width="12" height="9" rx="2"/><path d="M48.500 44h3"/></g>`, 3:`<path d="M36 41h28v3q-1 7-6.500 7-5 0-6-6h-3q-1 6-6 6Q37 51 36 44z" fill="#2b1131"/><path d="M39.500 43.500l3 4M54 43.500l3 4" stroke="#fff" stroke-width="1.200" opacity=".5"/>` }[p.g] || '';
  const extra = (X2('blos') ? '<ellipse cx="39" cy="52" rx="3.600" ry="2.200" fill="#ef6f8d" opacity=".5"/><ellipse cx="61" cy="52" rx="3.600" ry="2.200" fill="#ef6f8d" opacity=".5"/>' : '') + (X2('sproet') ? `<g fill="${sd}">${[[38,51],[41,53],[43,50.500],[57,50.500],[59,53],[62,51]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r=".9"/>`).join('')}</g>` : '');
  const oren = dk ? '' : (X2('oor') ? '<g fill="none" stroke="#ffc93c" stroke-width="1.700"><circle cx="31.500" cy="54.500" r="3"/><circle cx="68.500" cy="54.500" r="3"/></g>' : '') + (X2('gehoor') ? '<path d="M68.500 39.500q6 4 2 12" fill="none" stroke="#2fa39a" stroke-width="2.800" stroke-linecap="round"/><circle cx="68" cy="47" r="1.700" fill="#2fa39a"/>' : '');
  const neck = `<path d="M42 56h16v16q-8 7-16 0z" fill="${sd}"/>`;
  return `<svg x="${x}" y="${y}" width="${z}" height="${z}" viewBox="0 0 100 100" aria-hidden="true">${back}<path d="M12 101c1-23 14-31 30-33q8 7 16 0c16 2 29 10 30 33z" fill="${c}"/><path d="M58 68c16 2 29 10 30 33H70c1-14-4-25-12-33z" fill="${cd}"/>${neck}<ellipse cx="32.500" cy="46" rx="3.500" ry="5" fill="${s}"/><ellipse cx="67.500" cy="46" rx="3.500" ry="5" fill="${sd}"/><path d="M33 42c0-20 34-20 34 0 0 14-6 24-17 24S33 56 33 42z" fill="${s}"/>${extra}${hair}${front}${top}<g fill="#2b1131">${eyes}</g>${mouth}<path d="M50 46l-1.500 5h2.500" fill="none" stroke="${sd}" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/>${glas}${oren}${mee}</svg>`;
}
// eigen foto, anders het getekende gezicht, anders de eerste letter
const pic = w => w.photo ? `<img src="${w.photo}" alt="">` : w.look ? face(w.look, 0, 0, '100%') : `<b class="ini">${/\p{L}/u.exec(w.name || '')?.[0].toUpperCase() || ''}</b>`;
// eigen achtergrondkleur bij een zelfgemaakte avatar
const avBg = w => w && !w.photo && w.look?.bg != null ? ` style="background:${BG[w.look.bg]}"` : '';
const av = (w, k = '') => `<span class="av ${k}"${avBg(w)}>${w ? pic(w) : ''}</span>`;

const WALL = [['#c8402b','#a83121'],['#f7e6cf','#e2cba9'],['#7d2b3f','#642031'],['#ef7f9b','#d9647f'],['#4c2a5c','#3b1e49'],['#e8683a','#cc5227'],['#fff6e4','#ead9bb']];
const DOOR = ['#2b1131','#c8402b','#ffc93c','#1f5b4a','#ef7f9b','#2f6f8f','#7d2b3f'];
function house(i, w, lit) {
  const [a, d] = WALL[i % 7], dr = DOOR[i % 7], n = 3 + i * 2, light = i % 7 === 1 || i % 7 === 6;
  const g = [
    'M10 118V92h16V74h16V56h16V38h18V20h48v18h18v18h16v18h16v18h16v26z',
    'M10 118V96c30-2 34-22 38-48 4-22 26-34 52-34s48 12 52 34c4 26 8 46 38 48v22z',
    'M10 118V92L100 18l90 74v26z',
    'M10 118V70h180v48zM4 58h192v14H4z',
    'M10 118V98q34 0 34-40h20V26h72v32h20q0 40 34 40v20z',
    'M10 118V92h16V74h16V56h16V38h18V20h48v18h18v18h16v18h16v18h16v26z',
    'M10 118V92L100 18l90 74v26z'][i % 7];
  const glass = lit ? 'light-dark(#fff3c9,#ffd65e)' : 'light-dark(#6b4a70,#24112d)', tr = light ? '#7d2b3f' : '#fff6e4', id = 'h' + i;
  return `<svg class="h" viewBox="0 0 200 330" aria-hidden="true"><defs><clipPath id="${id}"><path d="${g}"/><path d="M10 116h180v214H10z"/></clipPath><clipPath id="${id}w"><path d="M36 218V148q0-18 18-18h92q18 0 18 18v70z"/></clipPath></defs>
<path d="${g}" fill="${a}"/><path d="M10 116h180v214H10z" fill="${a}"/><g clip-path="url(#${id})"><path d="M146 0h54v330h-54z" fill="${d}"/></g>
${i%7===3?`<path d="M4 58h192v14H4z" fill="${tr}"/>`:''}<path d="M84 98V74q0-14 16-14t16 14v24z" fill="${i%3?glass:'light-dark(#6b4a70,#24112d)'}" stroke="${tr}" stroke-width="5"/><path d="M100 62v36" stroke="${tr}" stroke-width="3"/>
<path d="M30 222V146q0-22 24-22h92q24 0 24 22v76z" fill="${tr}"/><path d="M36 218V148q0-18 18-18h92q18 0 18 18v70z" fill="${glass}"/>
<g clip-path="url(#${id}w)">${lit ? `<path d="M36 130h22q2 50-22 84zM164 130h-22q-2 50 22 84z" fill="${dr}" opacity=".9"/>${face(w.look, 50, 124, 100)}` : `<path d="M36 128h62v92H36zM102 128h62v92h-62z" fill="light-dark(#8d6a90,#3a2045)"/><path d="M52 128v92M68 128v92M84 128v92M118 128v92M134 128v92M150 128v92" stroke="light-dark(#6b4a70,#24112d)" stroke-width="3"/>`}</g>
<path d="M24 218h152v10H24z" fill="${tr}"/><path d="M24 228h152v5H24z" fill="#2b1131" opacity=".22"/>
<path d="M28 330v-70q0-16 26-16t26 16v70z" fill="${tr}"/><path d="M34 330v-52h40v52z" fill="${dr}"/><path d="M34 272v-10q2-12 20-12t20 12v10z" fill="${glass}"/><path d="M40 286h28v14H40zM40 306h28v18H40z" fill="#000" opacity=".16"/><circle cx="69" cy="303" r="2.500" fill="#ffe08a"/>
<text x="90" y="284" font-family="Gabarito,sans-serif" font-weight="800" font-size="15" fill="${light?'#2b1131':'#fff'}">${n}</text>
<path d="M112 256h58v50h-58z" fill="${tr}"/><path d="M117 261h48v40h-48z" fill="${i%2&&lit?glass:'light-dark(#6b4a70,#24112d)'}"/>
${[
 '<path d="M118 330q-6-22 8-24 2-12 14-8 12-8 16 4 14 2 8 28z" fill="#2e7d57"/><circle cx="130" cy="312" r="4" fill="#ffc93c"/><circle cx="148" cy="308" r="4" fill="#ffc93c"/>',
 '<path d="M128 301q-2-16 8-18l-1-7 5 4h5l5-4v9q8 6 6 16z" fill="#2b1131"/>',
 '<g fill="none" stroke="#2b1131" stroke-width="3"><circle cx="112" cy="314" r="14"/><circle cx="160" cy="314" r="14"/><path d="M112 314l12-24h28l8 24M124 290l14 24 14-24M138 314h-26M118 288h12M152 290l-2-8h10" stroke="#ffc93c"/></g>',
 '<path d="M108 296h66v12h-66z" fill="#5f3a24"/><path d="M112 296q4-14 9 0 4-16 10 0 5-14 10 0 4-16 10 0 5-14 10 0 4-10 9 0z" fill="#2e7d57"/>'][i % 4]}
${i%4===2?'':'<path d="M22 324h64v6H22z" fill="#2b1131" opacity=".35"/>'}</svg>`;
}
const farRoofs = () => `<svg class="far" viewBox="0 0 1400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="var(--far2)" d="M0 300V120l60-50 60 50v-30h90V60l50-34 50 34v60h80l50-46 50 46V80h100v40l70-56 70 56v-30h80V50h20V20l14-20 14 20v30h20v70h90l54-46 54 46V90h100v40l60-50 64 50v170z"/><path fill="var(--far)" d="M0 300V180h70v-20l50-40 50 40v30h100v-40h90v30l60-46 60 46v20h120v-40l46-36 46 36v30h110v-34h100v34l60-44 60 44v20h110v-40h90v30l60-46 98 60v130z"/></svg>`;

function door(k) {
  const c = [['#ffb9cb','#c8402b','#a83121'],['#ffc93c','#2f6f8f','#235672'],['#c8402b','#2b1131','#43204b']][k];
  const inn = [
    `${face({s:0,h:4,st:'bob',c:3,g:1},112,112,120)}`,
    `<g fill="none" stroke="#2b1131" stroke-width="5"><circle cx="252" cy="236" r="28"/><circle cx="326" cy="236" r="28"/></g><path d="M252 236l20-46h42l12 46M272 190l22 46 20-46M294 236h-42M262 188h20M314 190l-4-14h16" fill="none" stroke="#c8402b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
    `${face({s:4,h:0,st:'kort',c:4},84,128,104)}${face({s:1,h:1,st:'lang',c:5},154,128,104)}`][k];
  const lit = '#fff3c9';
  return `<svg viewBox="0 0 360 264" aria-hidden="true"><path d="M0 0h360v264H0z" fill="${c[0]}"/><path d="M96 264V70q0-46 78-46t78 46v194z" fill="#fff6e4"/><path d="M108 264V84h132v180z" fill="${lit}"/><path d="M108 76q4-40 66-40t66 40z" fill="${lit}"/><path d="M174 36v40M136 42l14 34M212 42l-14 34" stroke="#fff6e4" stroke-width="4"/>${k!==1?inn:''}<g class="leaf"><path d="M108 84h${k===1?132:40}v180h-${k===1?132:40}z" fill="${c[1]}"/>${k===1?`<path d="M122 98h104v62H122zM122 178h104v70H122z" fill="${c[2]}"/><path d="M146 166h56v7h-56z" fill="#ffe08a"/><circle cx="228" cy="180" r="5" fill="#ffe08a"/>`:`<path d="M116 100h24v60h-24zM116 178h24v68h-24z" fill="${c[2]}"/>`}</g>${k===1?inn:''}${k===2?'<path d="M40 60h40v52H40zM40 130h40v52H40zM280 60h40v52h-40zM280 130h40v52h-40z" fill="#fff3c9"/><path d="M60 60v52M60 130v52M300 60v52M300 130v52" stroke="#c8402b" stroke-width="4"/>':k===0?'<path d="M286 264v-34h44v34z" fill="#c8402b"/><path d="M308 232q-34-14-22-54 16 8 22 32 4-34 24-40 10 40-24 62z" fill="#2e7d57"/>':''}<path d="M0 256h360v8H0z" fill="#2b1131"/></svg>`;
}

const IC = {
  lock:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3', star:'M12 4l2.500 5.300 5.500.7-4 4 1 5.800-5-2.800-5 2.800 1-5.800-4-4 5.500-.7z', cert:'M12 14a5 5 0 100-10 5 5 0 000 10zM9 13l-1.500 8 4.500-2.500 4.500 2.500L15 13', clock:'M12 20a8 8 0 100-16 8 8 0 000 16zM12 8v4l3 2',
  search:'M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l5 5',
  pin:'M12 21s7-6.500 7-12a7 7 0 10-14 0c0 5.500 7 12 7 12zM12 11.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5', check:'M4 12.500l5 5L20 6.500', x:'M6 6l12 12M18 6L6 18', cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  chat:'M4 5h16v11H10l-5 4v-4H4z', user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-5 4-7 8-7s8 2 8 7', users:'M9 11a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM2 20c0-4 3-6 7-6s7 2 7 6M16 4.500a3.500 3.500 0 010 6M18 14.500c2.500.8 4 2.500 4 5.500', plus:'M12 5v14M5 12h14',
  save:'M6 4h12v17l-6-5-6 5z', car:'M3 16v-4l3-6h12l3 6v4zM3 12h18M6 16v3M18 16v3', lang:'M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12.500h5', warn:'M12 4l9 16H3zM12 10v4M12 17v.2', bag:'M4 8h16v12H4zM9 8V5h6v3M4 13h16', home:'M4 11l8-7 8 7v9H4zM10 20v-6h4v6',
  adl:'M7 4v10M7 4c6 0 9 2 9 6M12 10h8M13 13v1M16 13v1M19 13v1M13 17v1M16 17v1M19 17v1M4 20h6', eten:'M4 11h16c0 5-3 8-8 8s-8-3-8-8zM9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4', huis:'M14 3l-4 9M6 12h9l2 9H4zM8 21l1-4M13 21v-4', begel:'M5 9h11v6a5 5 0 01-5 5h-1a5 5 0 01-5-5zM16 10h2a2.500 2.500 0 010 5h-2M8 3v3M12 3v3',
  vervoer:'M3 16v-4l3-6h12l3 6v4zM3 12h18M6 16v3M18 16v3', medic:'M8 4h8v4H8zM7 8h10v12H7zM10 14h4M12 12v4', verpl:'M9 4h6v5h5v6h-5v5H9v-5H4V9h5z', kind:'M12 20a7 7 0 100-14 7 7 0 000 14zM6 8a2.500 2.500 0 113-3M18 8a2.500 2.500 0 10-3-3M9.500 12v.5M14.500 12v.5M10 16c1 1 3 1 4 0'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
const LOGO = `<svg viewBox="0 0 32 34" aria-hidden="true"><path d="M2 34V13L16 1l14 12v21z" fill="#c8402b"/><path d="M10 34V20q0-6 6-6t6 6v14z" fill="#ffc93c"/><path d="M10 34V20q0-4 3-5.500V34z" fill="#2b1131"/></svg>`;
