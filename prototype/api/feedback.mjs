// Passes a tester's note to the private Google Sheet (see feedback/README.md). Runs on Vercel.
// FEEDBACK_URL: the Apps Script web app. FEEDBACK_SECRET: the SECRET script property that web app checks.
const KINDS = ['wrong', 'confusing', 'broken', 'idea'];
const SCREENS = ['home', 'play', 'end'];
const HOUR = 36e5, MOST = 30, NOTE = 1000, BODY = 8000;
let recent = [];

const reply = (status, body) => Response.json(body, {status, headers: {'cache-control': 'no-store'}});
const slug = v => (typeof v === 'string' && /^[A-Za-z0-9-]{1,60}$/.test(v) ? v : '');
const small = v => (Number.isInteger(v) && v >= 1 && v <= 5 ? v : '');

/** Keeps only the fields the sheet has, or returns null when the note can't be used. */
function clean(n) {
  if (!n || typeof n !== 'object') return null;
  const note = typeof n.note === 'string' ? n.note.trim() : '';
  if (!KINDS.includes(n.kind) || !SCREENS.includes(n.screen) || !slug(n.id) || note.length > NOTE || (n.kind === 'idea' && !note)) return null;
  const picks = Array.isArray(n.picks) ? n.picks.filter(p => typeof p === 'string').slice(0, 20).map(p => p.slice(0, 200)) : [];
  return {id: n.id, kind: n.kind, note, question: slug(n.question), door: small(n.door), screen: n.screen, page: slug(n.page), step: small(n.step), checked: n.checked === true, picks: picks.join(' | ')};
}

export async function POST(request) {
  const origin = request.headers.get('origin');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get('host')) return reply(403, {error: 'wrong origin'});
  const {FEEDBACK_URL: url, FEEDBACK_SECRET: secret, VERCEL_GIT_COMMIT_SHA: commit} = process.env;
  if (!url || !secret) return reply(503, {error: 'not set up'});

  let note = null;
  try {
    const text = await request.text();
    if (text.length <= BODY) note = clean(JSON.parse(text));
  } catch {}
  if (!note) return reply(400, {error: 'not a usable note'});

  // A brake for one running copy of this function. The script also stops at 100 rows a day.
  recent = recent.filter(t => t > Date.now() - HOUR);
  if (recent.length >= MOST) return reply(429, {error: 'too many notes this hour'});
  recent.push(Date.now());

  try {
    const answer = await fetch(url, {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify({...note, version: (commit ?? '').slice(0, 7), secret}),
      signal: AbortSignal.timeout(10_000),
    });
    // Apps Script answers 200 even for its error pages, so only its own "saved" counts.
    if (answer.ok && (await answer.json()).saved === true) return reply(201, {saved: true});
    console.error('The sheet did not save the note:', answer.status);
  } catch (error) { console.error('The sheet could not be reached:', error.name); }
  return reply(502, {error: 'not saved'});
}
