// Comic panels for story questions. The clinical facts stay in questions.js; panels only add drawing and dialogue.
const INK = '#2a111c';
const PANEL = (bg, art, label, h = 230) => `<svg viewBox="0 0 360 ${h}" role="img" aria-label="${label}">
  <path d="M0 0h360v${h}H0z" fill="${bg}"/><g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" font-family="Atkinson Hyperlegible,Verdana,sans-serif">${art}</g></svg>`;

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

const FACES = {
  calm: '<path d="M-14-4v3M10-4v3" stroke-width="5"/><path d="M-20-14q6-4 12-1M4-15q6-3 12 1"/><path d="M-11 12q9 7 17 0" fill="none"/>',
  pain: '<path d="M-20-8l10 5-10 5M16-8L6-3l10 5" fill="none"/><path d="M-20-17l13 4M16-17L3-13"/><path d="M-13 11h22v9h-22zM-6 11v9M2 11v9" fill="#fff"/><path d="M26-22q9 11 1 14-8-2-1-14z" fill="#8fd3f0" stroke-width="2.5"/>',
  lost: '<circle cx="-13" cy="-3" r="7" fill="#fff"/><circle cx="10" cy="-3" r="7" fill="#fff"/><path d="M-15-4v1M13-1v1" stroke-width="5"/><path d="M-22-18q8-3 13 2M4-13q7-7 14-3" fill="none"/><path d="M-12 15q5-6 9 0t9 0" fill="none"/>',
  focus: '<path d="M-12-3v4M10-3v4" stroke-width="5"/><path d="M-20-11l13 1M3-10l13-1"/><path d="M-7 13q7 3 13 0" fill="none"/>',
};
const head = (x, y, skin, hair, face, extra = '') => `<g transform="translate(${x} ${y})">${hair.back ?? ''}<path d="M-32-6q0-30 31-30t31 30q0 40-31 40T-32-6z" fill="${skin}"/>${hair.front}${FACES[face]}${extra}</g>`;

const COLE = {skin: '#c98d62', gown: '#a9d3e6', hair: {front: '<path d="M-33-4q-5-26 12-33 22-12 42 4 13 10 9 29-6-14-14-17-18 5-38 1-8 4-11 16z" fill="#d9d5d2"/>'}};
const REYES = {skin: '#eab68d', gown: '#c9e2b8', hair: {back: '<path d="M-36-4q-3-38 35-38t36 38q2 34 8 50h-86q8-18 7-50z" fill="#4a2a20"/>', front: '<path d="M-32-4q2-26 25-31 26-3 38 30-14-6-24-18-14 17-39 19z" fill="#4a2a20"/>'}};
const TUBE = '<path d="M-31 6q18 0 26 0h8q12 0 26 0" fill="none" stroke="#3b8fb5" stroke-width="3"/>';

// A patient sitting up in bed. pose adds the arms.
const inBed = (who, face, {tube = false, pose = ''} = {}) => `
  <path d="M24 92h16v128H24z" fill="#b8a3ac"/><path d="M36 74q46-14 78 4l8 88H36z" fill="#fff"/>
  <path d="M46 222q-2-68 38-74 48 2 62 74z" fill="${who.gown}"/>
  ${head(86, 112, who.skin, who.hair, face, tube ? TUBE : '')}
  <path d="M30 186q90-22 306-6v50H30z" fill="#f2c4d3"/><path d="M30 186q90-22 306-6v14q-216-16-306 6z" fill="#fff"/>${pose}`;
const HOLD_BELLY = '<path d="M62 172q24 26 74 14" fill="none" stroke-width="20"/><path d="M62 172q24 26 74 14" fill="none" stroke="#eab68d" stroke-width="13"/><circle cx="142" cy="184" r="10" fill="#eab68d"/>';
const REACH = '<path d="M120 178q28-10 42-34" fill="none" stroke-width="20"/><path d="M120 178q28-10 42-34" fill="none" stroke="#c98d62" stroke-width="13"/><circle cx="165" cy="137" r="10" fill="#c98d62"/>';
const monitor = (x, y, value, alarm) => `<path d="M${x + 44} ${y + 70}v60" stroke-width="7"/><rect x="${x}" y="${y}" width="92" height="72" rx="8" fill="${INK}"/>
  <path d="M${x + 9} ${y + 57}h16l6-11 8 18 7-12h36" fill="none" stroke="${alarm ? '#ff8f8f' : '#7fe0c8'}" stroke-width="3"/>
  <g stroke="none" fill="${alarm ? '#ff8f8f' : '#7fe0c8'}"><text x="${x + 10}" y="${y + 20}" font-size="14">Oxygen</text><text x="${x + 10}" y="${y + 43}" font-size="24" font-weight="700">${value}</text></g>`;
const nurse = (x, y, face = 'focus', s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-56 122q2-66 36-74h38q36 8 38 74z" fill="#6d1838"/><path d="M-13 26v22l13 20 13-20V26z" fill="#a7694a"/><path d="M-22 48q-6 34 14 44M22 48q8 30-8 46" fill="none"/><circle cx="12" cy="98" r="7" fill="#d9d5d2"/>
  ${head(0, 0, '#a7694a', {back: '<circle cx="2" cy="-42" r="17" fill="#22120f"/>', front: '<path d="M-33-2q-2-36 32-36 35 0 32 36-9-20-24-23-20 8-34 2-4 8-6 21z" fill="#22120f"/>'}, face)}</g>`;

const STORIES = {
  'pneumonia-vs-postop-pain': {
    names: {A: 'Mr. Cole', B: 'Ms. Reyes'},
    open: [
      {wide: true, cap: 'Your shift starts with two call lights.', art: () => PANEL('#93445f', `
        ${dots(8, 10, 26, 6, '#a95a75')}<path d="M0 176h360v34H0z" fill="#d9a9ba"/>
        ${[22, 268].map((x, i) => `<path d="M${x + 22} 30L${x - 18} 176h110L${x + 48} 30z" fill="#ffd23f" opacity=".35" stroke="none"/><path d="M${x} 56h70v120H${x}z" fill="#fff"/><rect x="${x + 21}" y="22" width="28" height="15" rx="7" fill="#ffd23f"/><text x="${x + 35}" y="128" text-anchor="middle" font-size="32" font-weight="700" fill="${INK}" stroke="none">${'AB'[i]}</text>`).join('')}
        ${nurse(180, 100)}${bubble(106, 8, 148, ['Who needs me?'], [180, 50], 17)}`, 'A nurse stands between two rooms, A and B, with both call lights on', 210)},
      {who: 'A', art: () => PANEL('#bfe0ec', `${dots(190, 8, 12, 6, '#a5d0e0')}${inBed(COLE, 'calm', {tube: true})}${monitor(246, 78, '93%')}${bubble(128, 12, 204, ['Same as this morning.'], [118, 88])}`, 'Mr. Cole sits up in bed looking calm, with oxygen tubing. The monitor shows 93%')},
      {who: 'B', art: () => PANEL('#f7dca8', `${dots(190, 8, 12, 6, '#f0cb85')}${inBed(REYES, 'pain', {pose: HOLD_BELLY})}${bubble(134, 10, 210, ['The medicine isn\u2019t', 'helping. It\u2019s worse!'], [126, 90])}`, 'Ms. Reyes holds their belly in pain')},
    ],
    twist: [{art: () => PANEL('#ae1f2b', `${dots(6, 8, 26, 7, '#c53a45')}${inBed(COLE, 'lost', {tube: true, pose: REACH})}${monitor(250, 92, '86%', true)}${bubble(124, 10, 126, ['Where\u2026', 'where am I?'], [116, 92])}${burst(306, 48, 32, 'BEEP!', 21)}`, 'Mr. Cole looks confused and reaches out. The monitor alarm sounds and shows 86%')}],
    // One ending per half and choice.
    ends: {
      1: {
        A: {cap: 'You go to Mr. Cole. Down the hall, Ms. Reyes is still calling.', art: () => PANEL('#bfe0ec', `${inBed(COLE, 'calm', {tube: true})}${nurse(286, 106)}${bubble(120, 10, 128, ['I\u2019m okay!'], [116, 90])}`, 'The nurse stands by Mr. Cole, who looks calm')},
        B: {cap: 'You go to Ms. Reyes first.', art: () => PANEL('#f7dca8', `${inBed(REYES, 'pain', {pose: HOLD_BELLY})}${nurse(286, 112)}${bubble(142, 8, 208, ['I\u2019m here. Tell me', 'about the pain.'], [272, 74])}`, 'The nurse stands by Ms. Reyes')},
      },
      2: {
        A: {cap: 'You get to Mr. Cole right away.', art: () => PANEL('#bfe0ec', `${inBed(COLE, 'lost', {tube: true})}${nurse(286, 112)}${bubble(136, 8, 214, ['I\u2019m right here,', 'Mr. Cole.'], [272, 74])}`, 'The nurse is at Mr. Cole\u2019s bedside')},
        B: {cap: 'You are with Ms. Reyes, and Mr. Cole\u2019s alarm keeps going.', art: () => PANEL('#f7dca8', `${inBed(REYES, 'pain', {pose: HOLD_BELLY})}${nurse(286, 124)}${burst(196, 48, 42, 'BEEP BEEP', 15)}`, 'The nurse is with Ms. Reyes while an alarm sounds elsewhere')},
      },
    },
  },
};
