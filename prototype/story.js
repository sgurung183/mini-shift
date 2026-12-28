// Comic panels for story questions. The clinical facts stay in questions.js; panels only add drawing and dialogue.
const INK = '#2a111c';
// The player's first name, already safe to put in HTML. The page sets it, and every drawing reads it when it is drawn.
const PLAYER = {name: ''};
const PANEL = (bg, art, label, h = 230, w = 360) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
  <path d="M0 0h${w}v${h}H0z" fill="${bg}"/><g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" font-family="Atkinson Hyperlegible,Verdana,sans-serif">${art.replace(/\{(badge|you|nurse) ?(\d*) ?(\d*)\}/g, (_, what, x, y) => what === 'badge' ? badge() : tag(+x, PLAYER.name ? `${PLAYER.name}, RN` : what === 'you' ? 'You' : 'You, the nurse', +y || 200))}</g></svg>`;

const dots = (x, y, cols, rows, color) => `<g fill="${color}" stroke="none">${Array.from({length: cols * rows}, (_, i) => {
  const c = i % cols, r = Math.floor(i / cols);
  return `<circle cx="${x + c * 14 + (r % 2) * 7}" cy="${y + r * 12}" r="${Math.max(.8, 4.4 - r * .6)}"/>`;
}).join('')}</g>`;

// tail: where the bubble points.
const bubble = (x, y, w, lines, [tx, ty], size = 18) => {
  const h = lines.length * (size + 4) + 16, cx = Math.min(x + w - 34, Math.max(x + 34, tx)), below = ty > y;
  const edge = below ? y + h : y;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="#fff"/><path d="M${cx - 11} ${edge}L${tx} ${ty}L${cx + 11} ${edge}" fill="#fff"/><path d="M${cx - 9} ${edge}h18" stroke="#fff" stroke-width="5" stroke-linecap="butt"/>
    <g fill="${INK}" stroke="none" font-size="${size}" text-anchor="middle">${lines.map((l, i) => `<text x="${x + w / 2}" y="${y + 8 + (i + 1) * (size + 4) - 5}">${l}</text>`).join('')}</g>`;
};
const burst = (x, y, r, text, size = 24) => `<path d="${Array.from({length: 24}, (_, i) => {
  const a = i * Math.PI / 12, d = i % 2 ? r * .74 : r;
  return `${i ? 'L' : 'M'}${(x + Math.cos(a) * d * 1.45).toFixed(1)} ${(y + Math.sin(a) * d).toFixed(1)}`;
}).join('')}z" fill="#ffd23f"/><text x="${x}" y="${y + size * .35}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${INK}" stroke="none">${text}</text>`;

// A name tag under someone in a picture. x: the middle of the person. Long names are squeezed to fit.
const chars = html => html.replace(/&#\d+;/g, '.').length;
const tag = (x, text, y = 200) => {
  const n = chars(text), full = n * 7.9 + 18, own = text.endsWith(', RN'), w = own ? Math.min(129, full) : full, at = Math.max(4, Math.min(356 - w, x - w / 2));
  return `<rect x="${at}" y="${y}" width="${w}" height="25" rx="7" fill="#fff" stroke-width="2.5"/><text x="${at + w / 2}" y="${y + 18}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}" stroke="none" ${own && n > 9 ? `textLength="${w - 14}" lengthAdjust="spacingAndGlyphs"` : ''}>${text}</text>`;
};
// These are filled in when the panel is drawn, because the name can change.
const you = (x, y = 200) => `{you ${x} ${y}}`, youNurse = (x, y = 200) => `{nurse ${x} ${y}}`;
const badge = () => { const n = chars(PLAYER.name); return `<g stroke-width="2"><rect x="-49" y="46" width="42" height="26" rx="4" fill="#fff"/><path d="M-32 46h8" stroke="#ffd23f" stroke-width="4"/><g fill="${INK}" stroke="none" text-anchor="middle" font-weight="700">${n ? `<text x="-28" y="59" font-size="12" ${n > 5 ? 'textLength="36" lengthAdjust="spacingAndGlyphs"' : ''}>${PLAYER.name}</text><text x="-28" y="69" font-size="10">RN</text>` : '<text x="-28" y="65" font-size="17">RN</text>'}</g></g>`; };
const AIDE = 'Nursing assistant';

const FACES = {
  // Every patient looks like this until the question is answered, so the drawing can't give the answer away.
  plain: '<path d="M-13-4v3M10-4v3" stroke-width="5"/><path d="M-20-14q6-3 12-1M4-15q6-2 12 1"/><path d="M-9 13h15" fill="none"/>',
  calm: '<path d="M-14-4v3M10-4v3" stroke-width="5"/><path d="M-20-14q6-4 12-1M4-15q6-3 12 1"/><path d="M-11 12q9 7 17 0" fill="none"/>',
  pain: '<path d="M-20-8l10 5-10 5M16-8L6-3l10 5" fill="none"/><path d="M-20-17l13 4M16-17L3-13"/><path d="M-13 11h22v9h-22zM-6 11v9M2 11v9" fill="#fff"/><path d="M26-22q9 11 1 14-8-2-1-14z" fill="#8fd3f0" stroke-width="2.5"/>',
  lost: '<circle cx="-13" cy="-3" r="7" fill="#fff"/><circle cx="10" cy="-3" r="7" fill="#fff"/><path d="M-15-4v1M13-1v1" stroke-width="5"/><path d="M-22-18q8-3 13 2M4-13q7-7 14-3" fill="none"/><path d="M-12 15q5-6 9 0t9 0" fill="none"/>',
  sleep: '<path d="M-20-3q6 5 12 0M4-3q6 5 12 0" fill="none"/><ellipse cx="-1" cy="13" rx="4" ry="5" fill="#fff"/>',
  angry: '<path d="M-12-2v3M10-2v3" stroke-width="5"/><path d="M-22-17l16 8M20-17L4-9"/><path d="M-9 9q7-5 16 0v8q-8-4-16 0z" fill="#fff"/>',
  sore: '<path d="M-12 0v3M10 0v3" stroke-width="5"/><path d="M-18-12l12-2M16-12L4-14M-8 14q7-4 14 0" fill="none"/>',
  focus: '<path d="M-12-3v4M10-3v4" stroke-width="5"/><path d="M-20-11l13 1M3-10l13-1"/><path d="M-7 13q7 3 13 0" fill="none"/>',
};
const head = (x, y, skin, hair, face, extra = '') => `<g transform="translate(${x} ${y})">${hair.back ?? ''}<path d="M-32-6q0-30 31-30t31 30q0 40-31 40T-32-6z" fill="${skin}"/>${hair.front}${FACES[face]}${extra}</g>`;

const COLE = {skin: '#c98d62', gown: '#a9d3e6', hair: {front: '<path d="M-33-4q-5-26 12-33 22-12 42 4 13 10 9 29-6-14-14-17-18 5-38 1-8 4-11 16z" fill="#d9d5d2"/>'}};
const REYES = {skin: '#eab68d', gown: '#c9e2b8', hair: {back: '<path d="M-36-4q-3-38 35-38t36 38q2 34 8 50h-86q8-18 7-50z" fill="#4a2a20"/>', front: '<path d="M-32-4q2-26 25-31 26-3 38 30-14-6-24-18-14 17-39 19z" fill="#4a2a20"/>'}};
const wavy = c => ({front: `<path d="M-34 2q-8-22 4-32 6-14 22-12 14-8 26 2 16 4 14 20 6 10-1 22-6-4-7-14-10-2-14-9-10 8-22 6-8 4-9 12-6 4-13 5z" fill="${c}"/>`});
const crop = c => ({front: `<path d="M-33-6q-1-32 33-32t31 32q-6-13-15-15-18 5-34 0-9 3-15 15z" fill="${c}"/>`});
const long = c => ({back: REYES.hair.back.replace('#4a2a20', c), front: REYES.hair.front.replace('#4a2a20', c)});
const bald = c => ({front: `<path d="M-33 0q-5-10 1-17M31 0q5-10-1-17" fill="none" stroke="${c}" stroke-width="7"/><path d="M-14-29q8-5 16-3" fill="none" stroke="#fff" stroke-width="3"/>`});
const scarf = c => ({back: `<path d="M-40 2q-2-46 39-46t39 46q0 32 12 50h-100q10-20 10-50z" fill="${c}"/>`, front: `<path d="M-33 0q-2-36 32-38 33 2 31 38-6-20-31-22-26 2-32 22z" fill="${c}"/>`});
const person = (skin, gown, hair) => ({skin, gown, hair});
const PEOPLE = {
  Okafor: person('#7d4d35', '#f3d9a4', bald('#5b5250')), Lindqvist: person('#f2c9a8', '#d9c9ea', wavy('#e6e2df')),
  Haddad: person('#d9a077', '#c9e2b8', bald('#cfc9c6')), Kai: person('#e3ad82', '#f6c4c0', crop('#22120f')),
  Park: person('#f0c79c', '#a9d3e6', long('#22120f')), Diaz: person('#c98d62', '#f3d9a4', crop('#8f8884')),
  Bell: person('#8a5a3f', '#d9c9ea', wavy('#d9d5d2')), Novak: person('#f2c9a8', '#a9d3e6', crop('#b98a4e')),
  Abbott: person('#f2c9a8', '#c9e2b8', bald('#e6e2df')), Vance: person('#a7694a', '#f6c4c0', wavy('#22120f')),
  Ito: person('#f0c79c', '#f3d9a4', crop('#d9d5d2')), Flores: person('#c98d62', '#a9d3e6', wavy('#8f8884')),
  Grant: person('#e3ad82', '#d9c9ea', wavy('#cfc9c6')), Silva: person('#b87a54', '#c9e2b8', crop('#4a2a20')),
  Rossi: person('#e3ad82', '#c9e2b8', crop('#4a2a20')), Tran: person('#f0c79c', '#d9c9ea', wavy('#8f8884')),
  Ana: person('#c98d62', '#f6c4c0', long('#22120f')), Xiong: person('#f0c79c', '#c9e2b8', long('#22120f')),
  Lee: person('#f0c79c', '#a9d3e6', crop('#22120f')), Joy: person('#8a5a3f', '#f3d9a4', wavy('#22120f')),
  Wade: person('#f2c9a8', '#a9d3e6', crop('#6b4a2c')), Yang: person('#f0c79c', '#d9c9ea', long('#4a2a20')),
  Noor: person('#d9a077', '#a9d3e6', scarf('#3b7f8f')), Reed: person('#7d4d35', '#f6c4c0', crop('#22120f')),
  Chen: person('#f0c79c', '#a9d3e6', bald('#8f8884')), Alvarez: person('#c98d62', '#f6c4c0', wavy('#8f8884')),
  Mia: person('#b87a54', '#f6c4c0', long('#22120f')), Leo: person('#f2c9a8', '#c9e2b8', crop('#b98a4e')),
  Owens: person('#8a5a3f', '#c9e2b8', crop('#22120f')), Kim: person('#f0c79c', '#d9c9ea', long('#22120f')),
  Hale: person('#f2c9a8', '#f3d9a4', crop('#d9d5d2')), Ortiz: person('#d9a077', '#d9c9ea', wavy('#e6e2df')),
  Yusuf: person('#a7694a', '#a9d3e6', bald('#5b5250')), Lane: person('#f2c9a8', '#c9e2b8', wavy('#d9d5d2')),
  Silas: person('#d9a077', '#c9e2b8', crop('#6b4a2c')),
};
const TUBE = '<path d="M-31 6q18 0 26 0h8q12 0 26 0" fill="none" stroke="#3b8fb5" stroke-width="3"/>';

// A patient sitting up in bed. pose adds the arms.
const inBed = (who, face, {tube = false, pose = ''} = {}) => `
  <path d="M24 92h16v128H24z" fill="#b8a3ac"/><path d="M36 74q46-14 78 4l8 88H36z" fill="#fff"/>
  <path d="M46 222q-2-68 38-74 48 2 62 74z" fill="${who.gown}"/>
  ${head(86, 112, who.skin, who.hair, face, tube ? TUBE : '')}
  <path d="M30 186q90-22 306-6v50H30z" fill="#f2c4d3"/><path d="M30 186q90-22 306-6v14q-216-16-306 6z" fill="#fff"/>${pose}`;
const armTo = (d, [x, y], skin) => `<path d="${d}" fill="none" stroke-width="20"/><path d="${d}" fill="none" stroke="${skin}" stroke-width="13"/><circle cx="${x}" cy="${y}" r="10" fill="${skin}"/>`;
const POSES = {
  belly: skin => armTo('M62 172q24 26 74 14', [142, 184], skin),
  chest: skin => armTo('M126 184q-6-20-28-22', [92, 162], skin),
  neck: skin => armTo('M128 190q8-34-24-40', [98, 148], skin),
  reach: skin => armTo('M120 178q28-10 42-34', [165, 137], skin),
};
const HOLD_BELLY = '<path d="M62 172q24 26 74 14" fill="none" stroke-width="20"/><path d="M62 172q24 26 74 14" fill="none" stroke="#eab68d" stroke-width="13"/><circle cx="142" cy="184" r="10" fill="#eab68d"/>';
const monitor = (x, y, value, alarm, label = 'Oxygen') => `<path d="M${x + 44} ${y + 70}v60" stroke-width="7"/><rect x="${x}" y="${y}" width="92" height="72" rx="8" fill="${INK}"/>
  <path d="M${x + 9} ${y + 57}h16l6-11 8 18 7-12h36" fill="none" stroke="${alarm ? '#ff8f8f' : '#7fe0c8'}" stroke-width="3"/>
  <g stroke="none" fill="${alarm ? '#ff8f8f' : '#7fe0c8'}"><text x="${x + 10}" y="${y + 20}" font-size="14">${label}</text><text x="${x + 10}" y="${y + 43}" font-size="24" font-weight="700">${value}</text></g>`;
const nurse = (x, y, face = 'focus', s = 1, coat = '#6d1838') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-56 122q2-66 36-74h38q36 8 38 74z" fill="${coat}"/><path d="M-13 26v22l13 20 13-20V26z" fill="#a7694a"/><path d="M-22 48q-6 34 14 44M22 48q8 30-8 46" fill="none"/><circle cx="12" cy="98" r="7" fill="#d9d5d2"/>${coat === '#6d1838' ? '{badge}' : ''}
  ${head(0, 0, '#a7694a', {back: '<circle cx="2" cy="-42" r="17" fill="#22120f"/>', front: '<path d="M-33-2q-2-36 32-36 35 0 32 36-9-20-24-23-20 8-34 2-4 8-6 21z" fill="#22120f"/>'}, face)}</g>`;

const drip = (x, color, label = '') => `<path d="M${x} 30v176M${x - 22} 30h44" stroke-width="6"/><path d="M${x - 40} 40h32v46q-16 12-32 0z" fill="${color}"/><path d="M${x - 24} 92q-6 60-96 84" fill="none" stroke="${color}" stroke-width="4"/><text x="${x - 24}" y="70" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}" stroke="none">${label}</text>`;
const BANDAGE = '<path d="M-20 36q19 8 38 0v11q-19 8-38 0z" fill="#fff"/>';
const SKY = '#bfe0ec', SAND = '#f7dca8', ROSE = '#f3cfd9', MINT = '#cfe3d3', RED = '#ae1f2b', HALL = '#93445f';

const say = (lines, tip, y = 9) => { const w = Math.max(...lines.map(chars)) * 9.4 + 34; return bubble(Math.min(352 - w, 122), y, w, lines, tip); };
// A line that starts with @ calls the player by name, once they have given one.
const call = ([first, ...rest]) => first[0] !== '@' ? [first, ...rest] : PLAYER.name ? [`Nurse ${PLAYER.name},`, first[1].toLowerCase() + first.slice(2), ...rest] : [first.slice(1), ...rest];
// One patient in bed. x: what they are doing and what is around them.
const bed = (bg, key, face, x = {}) => () => {
  const who = PEOPLE[key], alarm = bg === RED;
  return PANEL(bg, `${dots(190, 8, 12, 6, alarm ? '#c53a45' : '#fff8')}
    ${inBed(who, face, {tube: x.tube, pose: x.pose ? POSES[x.pose](who.skin) : ''})}${x.neck ? `<g transform="translate(86 112)">${BANDAGE}</g>` : ''}
    ${x.mon ? monitor(250, 90, x.mon[0], alarm, x.mon[1]) : ''}${x.drip ? drip(300, ...x.drip) : ''}${x.say ? say(call(x.say), [118, 90]) : ''}${x.burst ? burst(...x.burst) : ''}${x.more ?? ''}`, x.alt);
};
const desk = (bg, lines, face, alt, more = '', top = '') => () => PANEL(bg, `${dots(6, 8, 26, 6, '#fff3')}${more}${nurse(180, 116, face)}${bubble(180 - (Math.max(...lines.map(l => l.length)) * 9.4 + 34) / 2, 6, Math.max(...lines.map(l => l.length)) * 9.4 + 34, lines, [180, 62])}${top}`, alt);
const DOORS = [16, 82, 236, 302].map(x => `<path d="M${x} 78h44v152H${x}z" fill="#fff"/><rect x="${x + 11}" y="52" width="22" height="13" rx="6" fill="#ffd23f"/>`).join('');
const VIALS = [['N', '#e9e3e6', 52], ['R', '#dff3f8', 262]].map(([t, c, x]) => `<path d="M${x + 6} 104h34v16h-34z" fill="#8d6376"/><path d="M${x} 120h46v76H${x}z" fill="#fff"/><path d="M${x} 142h46v54H${x}z" fill="${c}"/><text x="${x + 23}" y="178" text-anchor="middle" font-size="24" font-weight="700" fill="${INK}" stroke="none">${t}</text>`).join('');

// The nurse goes to a patient. late: the other patient still needs someone.
const visit = (bg, key, name, face, x, lines, cap, late) => ({cap, art: () => {
  const who = PEOPLE[key];
  return PANEL(bg, `${inBed(who, face, {tube: x.tube, pose: x.pose ? POSES[x.pose](who.skin) : ''})}${x.neck ? `<g transform="translate(86 112)">${BANDAGE}</g>` : ''}${nurse(286, 118)}${late ? burst(190, 48, 42, late, 15) : say(lines, [272, 78], 6)}${tag(90, name)}${you(286)}`, cap);
}});
// Builds a two-patient story. p.A and p.B: [title, person, background, face, extras]. The face and pose show only after the answer. t: the panel for the change, and how each patient looks after it.
function pair(p, t) {
  const names = {A: p.A[0], B: p.B[0]}, other = {A: 'B', B: 'A'};
  const end = (step, right, k) => {
    const [title, key, bg, face, x] = p[k], ok = k === right;
    const now = (step === 2 && t.face?.[k]) || x.after || face;
    return visit(bg, key, title, now, x, ['I\u2019m here,', `${title}.`], ok ? `You go to ${title}.` : `You are with ${title}. ${names[other[k]]} still needs someone.`, !ok && step === 2 && t.sound);
  };
  return {names, people: {A: PEOPLE[p.A[1]], B: PEOPLE[p.B[1]]}, go: 'Go to ', sound: t.ring ? 'ring' : 'alert',
    open: ['A', 'B'].map(k => ({who: k, art: bed(p[k][2], p[k][1], 'plain', {...p[k][4], pose: '', alt: `${names[k]} in bed`})})),
    twist: [{art: t.art}],
    ends: {1: {A: end(1, t.first, 'A'), B: end(1, t.first, 'B')}, 2: {A: end(2, t.second, 'A'), B: end(2, t.second, 'B')}}};
}
// The panel for a change looks the same whether or not the answer changes: same colors, plain faces, no alarms.
const RAYS = Array.from({length: 12}, (_, i) => { const at = a => `${(180 + Math.cos(a) * 320).toFixed(0)} ${(130 + Math.sin(a) * 320).toFixed(0)}`, a = i * Math.PI / 6; return `<path d="M180 130L${at(a)}L${at(a + Math.PI / 12)}z"/>`; }).join('');
const news = (art, label) => () => PANEL('#fbe7b0', `<g fill="#f6d680" stroke="none">${RAYS}</g>${art}`, label);

const STORIES = {
  'chest-pain-vs-angry-family': pair({
    A: ['Mr. Okafor', 'Okafor', SKY, 'pain', {pose: 'chest', mon: ['90%'], say: ['My chest hurts.']}],
    B: ['Mrs. Lindqvist', 'Lindqvist', SAND, 'calm', {mon: ['96%'], say: ['Is it time for my pill?']}],
  }, {first: 'A', second: 'A', sound: 'HELP!', art: news(`<g transform="translate(92 124)"><path d="M-58 122q4-66 38-74h38q34 8 38 74z" fill="#3b7f8f"/><path d="M-13 26v24h26V26z" fill="#f2c9a8"/>${head(0, 0, '#f2c9a8', long('#b98a4e'), 'angry')}</g>${nurse(288, 128)}${bubble(120, 6, 200, ['We\u2019ve waited', '40 minutes!'], [116, 96])}${tag(92, 'Mrs. Lindqvist\u2019s daughter')}${youNurse(290)}`, 'The daughter complains to the nurse')}),
  'low-glucose-vs-copd-baseline': pair({
    A: ['Mr. Haddad', 'Haddad', SKY, 'calm', {tube: true, mon: ['90%'], say: ['That\u2019s normal for me.']}],
    B: ['Kai', 'Kai', SAND, 'lost', {pose: 'reach', mon: ['58', 'Sugar'], say: ['I feel so shaky\u2026']}],
  }, {first: 'B', second: 'B', sound: 'HELLO?', art: news(`${inBed(PEOPLE.Haddad, 'plain', {tube: true})}${monitor(250, 90, '89%')}${say(['I feel the same.'], [118, 90])}${tag(90, 'Mr. Haddad')}`, 'Mr. Haddad in bed. The monitor shows 89%')}),
  'thyroidectomy-vs-heart-failure': pair({
    A: ['Ms. Park', 'Park', MINT, 'calm', {neck: true, say: ['Just a bit sore.']}],
    B: ['Mr. Diaz', 'Diaz', SAND, 'lost', {mon: ['92%'], say: ['The bathroom trip', 'wore me out.']}],
  }, {first: 'B', second: 'A', sound: 'HEEEE!', face: {A: 'pain'}, art: news(`${inBed(PEOPLE.Park, 'plain')}<g transform="translate(86 112)">${BANDAGE}</g>${say(['My neck feels tight.'], [118, 90])}${tag(90, 'Ms. Park')}`, 'Ms. Park in bed with a bandage on the neck')}),
  'two-call-lights': pair({
    A: ['Mr. Abbott', 'Abbott', MINT, 'lost', {say: ['I need the bathroom!']}],
    B: ['Ms. Vance', 'Vance', SAND, 'pain', {pose: 'chest', say: ['My heart is', 'fluttering again.']}],
  }, {first: 'B', second: 'B', sound: 'BEEP BEEP', art: news(`<path d="M36 40h92v190H36z" fill="#fff"/><text x="82" y="144" text-anchor="middle" font-size="30" font-weight="700" fill="${INK}" stroke="none">504</text>${nurse(262, 128, 'focus', 1, '#3b7f8f')}${bubble(204, 6, 148, ['I\u2019m right here!'], [262, 72])}${tag(82, 'Mr. Abbott\u2019s room')}${tag(262, AIDE)}`, 'A nursing assistant stands outside room 504')}),
  'acute-vs-chronic-pain': pair({
    A: ['Mr. Rossi', 'Rossi', SKY, 'sore', {say: ['My belly hurts.'], after: 'pain'}],
    B: ['Mrs. Tran', 'Tran', SKY, 'sore', {say: ['My knees hurt.']}],
  }, {first: 'A', second: 'B', sound: 'HELLO?', art: news(`${nurse(180, 116)}${bubble(62, 6, 236, ['Both of them, at once?'], [180, 62])}${youNurse(180)}`, 'The nurse thinks about both patients')}),
  'critical-lab-call': pair({
    A: ['Mr. Ito', 'Ito', SKY, 'calm', {say: ['My ride\u2019s on its way!'], more: `<path d="M262 150q0-22 26-22t26 22" fill="none"/><path d="M244 150h88v48h-88z" fill="#6d1838"/>`}],
    B: ['Mrs. Flores', 'Flores', SAND, 'calm', {say: ['Just resting.']}],
  }, {first: 'A', second: 'B', sound: 'RING!', ring: true, art: news(`${nurse(98, 122)}<path d="M132 104q14 22-2 44" fill="none" stroke-width="13"/><path d="M132 104q14 22-2 44" fill="none" stroke="#fff" stroke-width="6"/>${bubble(150, 8, 200, ['Lab calling. Mrs. Flores\u2019', 'hemoglobin is 6.9.'], [146, 100], 16)}${youNurse(98)}`, 'The nurse takes a phone call from the lab')}),
  'handoff-report': pair({
    A: ['Mrs. Grant', 'Grant', SKY, 'lost', {tube: true, mon: ['92%'], say: ['Rough night.']}],
    B: ['Mr. Silva', 'Silva', SAND, 'calm', {drip: ['#fff', 'PCA'], say: ['Pain\u2019s okay.']}],
  }, {first: 'A', second: 'B', sound: 'HURRY!', face: {B: 'sleep'}, art: news(`${inBed(PEOPLE.Silva, 'sleep')}${nurse(290, 128, 'focus', 1, '#3b7f8f')}${bubble(120, 6, 190, ['Mr. Silva is very', 'hard to wake.'], [276, 88])}${tag(90, 'Mr. Silva')}${tag(290, AIDE)}`, 'A nursing assistant calls out beside Mr. Silva, who is asleep')}),
  'delegating-feeding': {
    names: {A: 'Mrs. Bell', B: 'Mr. Novak'}, people: {A: PEOPLE.Bell, B: PEOPLE.Novak}, go: '',
    open: [{who: 'A', art: bed(MINT, 'Bell', 'plain', {say: ['These hands won\u2019t grip.'], alt: 'Mrs. Bell in bed'})},
      {who: 'B', art: bed(SAND, 'Novak', 'plain', {say: ['I\u2019m starving!'], alt: 'Mr. Novak in bed'})}],
    twist: [{art: news(`${inBed(PEOPLE.Bell, 'plain')}${nurse(290, 128, 'focus', 1, '#3b7f8f')}${bubble(120, 6, 200, ['Mrs. Bell keeps', 'coughing.'], [276, 88])}${tag(90, 'Mrs. Bell')}${tag(290, `${AIDE} (UAP)`)}`, 'Mrs. Bell coughs while the assistant calls out')}],
    ends: {1: {
      A: {cap: 'The assistant helps Mrs. Bell with lunch.', art: () => PANEL(MINT, `${inBed(PEOPLE.Bell, 'calm')}${nurse(286, 118, 'calm', 1, '#3b7f8f')}${say(['Ready for soup?'], [272, 78], 6)}${tag(90, 'Mrs. Bell')}${tag(286, AIDE)}`, 'The assistant sits with Mrs. Bell')},
    }, 2: {
      Neither: {cap: 'You stop the meal and go to Mrs. Bell.', art: () => PANEL(MINT, `${inBed(PEOPLE.Bell, 'lost')}${nurse(286, 118)}${say(['Let\u2019s stop there.'], [272, 78], 6)}${tag(90, 'Mrs. Bell')}${you(286)}`, 'The nurse stands by Mrs. Bell')},
    }},
  },
  'pneumonia-vs-postop-pain': {
    names: {A: 'Mr. Cole', B: 'Ms. Reyes'}, people: {A: COLE, B: REYES}, go: 'Go to ',
    open: [
      {who: 'A', art: () => PANEL('#bfe0ec', `${dots(190, 8, 12, 6, '#a5d0e0')}${inBed(COLE, 'plain', {tube: true})}${monitor(246, 78, '93%')}${bubble(128, 12, 204, ['Same as this morning.'], [118, 88])}`, 'Mr. Cole sits up in bed with oxygen tubing. The monitor shows 93%')},
      {who: 'B', art: () => PANEL('#f7dca8', `${dots(190, 8, 12, 6, '#f0cb85')}${inBed(REYES, 'plain')}${bubble(134, 10, 210, ['The medicine', 'isn\u2019t helping.'], [126, 90])}`, 'Ms. Reyes sits up in bed')},
    ],
    twist: [{art: news(`${inBed(COLE, 'plain', {tube: true})}${monitor(250, 92, '86%')}${bubble(124, 10, 130, ['Where am I?'], [116, 92])}${tag(90, 'Mr. Cole')}`, 'Mr. Cole sits up in bed. The monitor shows 86%')}],
    // One ending per half and choice.
    ends: {
      1: {
        A: {cap: 'You go to Mr. Cole. Down the hall, Ms. Reyes is still calling.', art: () => PANEL('#bfe0ec', `${inBed(COLE, 'calm', {tube: true})}${nurse(286, 106)}${bubble(120, 10, 128, ['I\u2019m okay!'], [116, 90])}${tag(90, 'Mr. Cole')}${you(286)}`, 'The nurse stands by Mr. Cole, who looks calm')},
        B: {cap: 'You go to Ms. Reyes first.', art: () => PANEL('#f7dca8', `${inBed(REYES, 'pain', {pose: HOLD_BELLY})}${nurse(286, 112)}${bubble(142, 8, 208, ['I\u2019m here. Tell me', 'about the pain.'], [272, 74])}${tag(90, 'Ms. Reyes')}${you(286)}`, 'The nurse stands by Ms. Reyes')},
      },
      2: {
        A: {cap: 'You get to Mr. Cole right away.', art: () => PANEL('#bfe0ec', `${inBed(COLE, 'lost', {tube: true})}${nurse(286, 112)}${bubble(136, 8, 214, ['I\u2019m right here,', 'Mr. Cole.'], [272, 74])}${tag(90, 'Mr. Cole')}${you(286)}`, 'The nurse is at Mr. Cole\u2019s bedside')},
        B: {cap: 'You are with Ms. Reyes, and Mr. Cole\u2019s alarm keeps going.', art: () => PANEL('#f7dca8', `${inBed(REYES, 'pain', {pose: HOLD_BELLY})}${nurse(286, 124)}${burst(196, 48, 42, 'BEEP BEEP', 15)}${tag(90, 'Ms. Reyes')}${you(286)}`, 'The nurse is with Ms. Reyes while an alarm sounds elsewhere')},
      },
    },
  },
  'chest-pressure-vs-groin-bleed': pair({
    A: ['Ms. Alvarez', 'Alvarez', SKY, 'calm', {say: ['Still lying flat.']}],
    B: ['Mr. Chen', 'Chen', SAND, 'pain', {pose: 'chest', say: ['My chest feels', 'heavy.']}],
  }, {first: 'B', second: 'A', sound: 'HELP!', face: {A: 'lost'}, art: news(`${inBed(PEOPLE.Alvarez, 'plain')}${say(['The bed feels wet.'], [118, 90])}${tag(90, 'Ms. Alvarez')}`, 'Ms. Alvarez calls out from bed')}),
  'tonsillectomy-swallowing': pair({
    A: ['Mia', 'Mia', MINT, 'sore', {say: ['My throat hurts.']}],
    B: ['Leo', 'Leo', SAND, 'sleep', {say: ['So\u2026 sleepy\u2026']}],
  }, {first: 'B', second: 'A', sound: 'GULP!', face: {A: 'lost'}, art: news(`${inBed(PEOPLE.Mia, 'plain')}${say(['Gulp. Gulp. Gulp.'], [118, 90])}${tag(90, 'Mia')}`, 'Mia swallows again and again')}),
  'suicide-risk-sudden-calm': pair({
    A: ['Mr. Owens', 'Owens', SKY, 'sore', {say: ['It\u2019s been a long night.'], after: 'sore'}],
    B: ['Ms. Kim', 'Kim', SAND, 'lost', {say: ['Can we talk?', 'Right now?']}],
  }, {first: 'A', second: 'A', sound: 'HELLO?', face: {A: 'calm'}, art: news(`${inBed(PEOPLE.Owens, 'plain')}${say(['I\u2019m fine now.', 'Keep my watch.'], [118, 90])}${tag(90, 'Mr. Owens')}`, 'Mr. Owens holds out his watch')}),
  'chest-tube-vs-confusion': pair({
    A: ['Mr. Hale', 'Hale', MINT, 'calm', {mon: ['95%'], say: ['I\u2019m comfortable.']}],
    B: ['Ms. Ortiz', 'Ortiz', SAND, 'lost', {say: ['Where is this?']}],
  }, {first: 'B', second: 'A', sound: 'BEEP BEEP', face: {A: 'pain'}, art: news(`${inBed(PEOPLE.Hale, 'plain')}${monitor(250, 90, '84%')}${say(['I can\u2019t breathe!'], [118, 90])}${tag(90, 'Mr. Hale')}`, 'Mr. Hale in bed. The monitor shows 84%')}),
  'high-potassium-bad-sample': pair({
    A: ['Mr. Yusuf', 'Yusuf', SKY, 'calm', {mon: ['6.8', 'Potassium'], say: ['I missed dialysis.']}],
    B: ['Ms. Lane', 'Lane', SAND, 'calm', {mon: ['3.4', 'Potassium'], say: ['I feel fine.']}],
  }, {first: 'A', second: 'A', sound: 'RING!', ring: true, art: news(`${nurse(98, 122)}<path d="M132 104q14 22-2 44" fill="none" stroke-width="13"/><path d="M132 104q14 22-2 44" fill="none" stroke="#fff" stroke-width="6"/>${bubble(150, 8, 200, ['Lab calling. That', 'sample was damaged.'], [146, 100], 16)}${youNurse(98)}`, 'The nurse takes a phone call from the lab')}),
};

// A small head and shoulders, always with the plain face.
const portrait = who => `<svg viewBox="-46 -58 92 100" aria-hidden="true"><path d="M-46-58h92V42h-92z" fill="#f6d680"/><g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path d="M-46 60q2-28 30-30h32q28 2 30 30z" fill="${who.gown}"/>${head(0, -4, who.skin, who.hair, 'plain')}</g></svg>`;

// One opening panel for the questions that are not told as a two-patient story.
const SCENES = {
  'digoxin-toxicity': bed(SKY, 'Haddad', 'calm', {say: ['One pill every morning.'], alt: 'A patient sits up in bed'}),
  'opioid-sedation': bed(RED, 'Reed', 'sleep', {mon: ['87%'], burst: [176, 54, 32, 'Zzz\u2026', 22], alt: 'A patient is asleep. The monitor shows 87%'}),
  'ppe-on': desk(MINT, ['What goes on first?'], 'focus', 'A nurse gets ready outside a room'),
  'fast-afib-actions': bed(RED, 'Diaz', 'pain', {pose: 'chest', mon: ['182', 'Pulse'], say: ['@My heart\u2019s pounding!'], alt: 'A patient holds their chest. The monitor shows a pulse of 182'}),
  'cure-order': desk(HALL, ['Everyone needs me!'], 'lost', 'A nurse stands between four rooms with call lights on', DOORS),
  'c-diff-precautions': desk(SAND, ['Outbreak. Be careful.'], 'focus', 'A nurse stops outside a room with a sign', '<path d="M18 78h92v152H18z" fill="#fff"/><path d="M34 106h60v52H34z" fill="#ffd23f"/><path d="M64 114v22M64 147v1" stroke-width="7"/>'),
  'transfusion-reaction': bed(RED, 'Bell', 'lost', {drip: ['#e5606b'], say: ['I\u2019m so cold\u2026'], alt: 'A patient receiving a blood transfusion looks unwell'}),
  'mix-insulin': desk(SKY, ['One syringe, two insulins.'], 'focus', 'A nurse with a vial of NPH and a vial of regular insulin', VIALS),
  'warfarin-teaching': bed(MINT, 'Noor', 'calm', {say: ['I\u2019m going home today!'], alt: 'A smiling patient sits up in bed'}),
  'magnesium-toxicity': bed(ROSE, 'Vance', 'calm', {drip: ['#cfeef6', 'Mg'], say: ['How are we doing?'], alt: 'A pregnant patient receiving an IV infusion', more: '<path d="M126 186q42-52 92-8" fill="#f2c4d3"/>'}),
  'dka': bed(SAND, 'Novak', 'lost', {pose: 'belly', mon: ['486', 'Sugar'], say: ['I can\u2019t keep', 'anything down.'], alt: 'A patient holds their belly. The meter shows 486'}),
  'treat-low-glucose': bed(SAND, 'Kai', 'lost', {pose: 'reach', say: ['I feel shaky\u2026'], alt: 'A shaky patient reaches out'}),
  'pain-after-dinner': bed(SAND, 'Ana', 'pain', {say: ['Not after dinner again\u2026'], alt: 'A patient in bed with belly pain'}),
  'vancomycin-trough': bed(SKY, 'Wade', 'calm', {drip: ['#cfeef6', 'IV'], say: ['@Is it time already?'], alt: 'A patient in bed beside an IV pole'}),
  'delegate-to-cna': () => PANEL(HALL, `${dots(6, 8, 26, 6, '#fff3')}${nurse(96, 122)}${nurse(268, 122, 'calm', 1, '#3b7f8f')}${bubble(170, 6, 182, ['What can I take?'], [262, 68])}`, 'A nursing assistant asks the nurse for work'),
  'infant-heart-defect': desk(MINT, ['Let\u2019s have a look at you.'], 'calm', 'A nurse smiles during an exam'),
  'start-of-shift-order': desk(HALL, ['Four rooms. Let\u2019s go.'], 'focus', 'A nurse stands between four patient rooms', DOORS),
  'tb-admission': bed(SAND, 'Xiong', 'calm', {say: ['I\u2019m always tired.'], alt: 'A patient sits up in bed'}),
  'levofloxacin-heel-pain': bed(SKY, 'Bell', 'calm', {say: ['@My heel is sore today.'], alt: 'A patient talks to the nurse from bed'}),
  'too-much-levothyroxine': desk(SAND, ['How have you been?'], 'calm', 'A nurse talks with a patient in a clinic'),
  'crackers-after-bleed': bed(MINT, 'Yang', 'calm', {say: ['@Crackers, please?'], alt: 'A patient in bed asks for a snack'}),
  'consent-not-ready': bed(SKY, 'Joy', 'calm', {say: ['Where do I sign?'], alt: 'A patient in bed waits for surgery'}),
  'asthma-red-zone': bed(SAND, 'Lee', 'lost', {mon: ['90%'], say: ['Inhaler\u2026 no help\u2026'], alt: 'A teenager in bed is short of breath. The monitor shows 90%'}),
  'newborn-jaundice': desk(SKY, ['Time to check on you.'], 'calm', 'A nurse in the newborn nursery'),
  'radioactive-iodine': bed(MINT, 'Reed', 'calm', {say: ['So I can go home?'], alt: 'A patient sits up, ready to go home'}),
  'flank-pain': bed(SAND, 'Wade', 'pain', {say: ['It won\u2019t let up!'], alt: 'A patient in pain in bed'}),
  'autonomic-dysreflexia': bed(SAND, 'Silas', 'pain', {mon: ['188', 'BP'], say: ['My head is', 'pounding!'], alt: 'A patient with a pounding headache. The monitor shows 188'}),
  'anaphylaxis': bed(RED, 'Kim', 'lost', {drip: ['#cfeef6', 'IV'], say: ['I feel strange\u2026'], alt: 'A patient receiving an IV medicine looks unwell'}),
  'sepsis-older-adult': bed(ROSE, 'Ortiz', 'lost', {mon: ['88', 'BP'], say: ['Is it Tuesday?'], alt: 'A confused older patient in bed. The monitor shows 88'}),
  'acute-stroke': bed(SKY, 'Yusuf', 'lost', {say: ['Mmy ahrm\u2026'], alt: 'A patient in bed has trouble speaking'}),
  'alcohol-withdrawal': bed(SAND, 'Hale', 'lost', {say: ['Get these bugs off!'], alt: 'A shaky patient brushes at the sheets'}),
};

// The welcome comic: how a two-patient question works. Nobody here is a real question, so nothing gives an answer away.
const room = (x, bg, who, name) => `<g stroke="none"><path d="M${x + 42} 16L${x - 4} 32H${x + 116}L${x + 70} 16z" fill="#ffd23f" opacity=".25"/></g><rect x="${x + 42}" y="7" width="28" height="12" rx="6" fill="#ffd23f" stroke-width="2.5"/>
  <svg x="${x}" y="27" width="112" height="123" viewBox="14 48 146 160"><path d="M0 0h360v230H0z" fill="${bg}" stroke="none"/>${inBed(who, 'plain')}</svg><path d="M${x} 152V27h112v125" fill="none" stroke="#4c0e26" stroke-width="7" stroke-linejoin="miter"/>${tag(x + 56, name, 109)}`;
const ONE_DOOR = '<g transform="translate(16 6) scale(.5)"><path d="M34 34L-6 98H114L74 34z" fill="#ffd23f" opacity=".5" stroke="none"/><rect x="34" y="14" width="40" height="20" rx="9" fill="#ffd23f" stroke-width="6"/><g stroke-width="6"><path d="M0 48h108v212H0z" fill="#4c0e26"/><path d="M10 58h88v202H10z" fill="#fff"/><rect x="30" y="78" width="42" height="56" rx="4" fill="#6d1838"/></g><path d="M36 84h12v44H36z" fill="#93445f" stroke="none"/><rect x="74" y="150" width="14" height="8" rx="3" fill="#6d1838" stroke-width="3"/></g>';
const WELCOME = [
  {wide: true, cap: 'Choose who to see first.', art: () => PANEL(HALL, `<g stroke="none"><path d="M0 112h360v6H0z" fill="#b9718b"/><path d="M0 138h360v20H0z" fill="#d9a9ba"/></g>${room(12, SKY, PEOPLE.Reed, 'Mr. Reed')}${room(236, MINT, PEOPLE.Noor, 'Ms. Noor')}${nurse(180, 89, 'focus', .66)}${bubble(130, 3, 100, ['Who first?'], [180, 48], 17)}`, 'You, the nurse, stand in a corridor between two patients, Mr. Reed and Ms. Noor', 140)},
  {cls: 'loud', cap: 'One detail changes.', art: () => PANEL('#fbe7b0', `<g transform="translate(-68 -84)" fill="#f6d680" stroke="none">${RAYS}</g>${ONE_DOOR}${burst(127, 48, 35, 'DING!', 18)}`, 'A call light comes on over a door', 96, 180)},
  {cap: 'Stay or switch?', art: () => PANEL(SAND, `${dots(92, 72, 7, 3, '#f0cb85')}${nurse(48, 42, 'focus', .65)}${bubble(82, 8, 90, ['Still', 'Ms. Noor?'], [80, 72], 16)}`, 'You wonder: still Ms. Noor?', 96, 180)},
];
