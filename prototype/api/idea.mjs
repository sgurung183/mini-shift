// Saves an "I wish…" note as an issue in the private repository. Runs on Vercel.
// IDEAS_TOKEN: a GitHub token that can only read and write issues in this one repository.
const ISSUES = 'https://api.github.com/repos/sgurung183/NCLEX-Prep/issues';
const HOUR = 36e5, MOST = 30;
let recent = [];

const reply = (status, body) => Response.json(body, {status, headers: {'cache-control': 'no-store'}});

/** Tells the page whether notes can be saved, so it can offer to copy them instead. */
export function GET() {
  return reply(200, {ready: Boolean(process.env.IDEAS_TOKEN)});
}

export async function POST(request) {
  const origin = request.headers.get('origin');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get('host')) return reply(403, {error: 'wrong origin'});
  if (!process.env.IDEAS_TOKEN) return reply(503, {error: 'not set up'});

  let note;
  try { note = await request.json(); } catch { return reply(400, {error: 'not JSON'}); }
  const idea = typeof note?.idea === 'string' ? note.idea.trim() : '';
  if (!idea || idea.length > 1500) return reply(400, {error: 'write 1 to 1500 characters'});
  const question = /^[a-z0-9-]{1,60}$/.test(note.question ?? '') ? note.question : null;

  // A brake for one running copy of this function, so a script can't flood the issue list.
  recent = recent.filter(t => t > Date.now() - HOUR);
  if (recent.length >= MOST) return reply(429, {error: 'too many notes this hour'});
  recent.push(Date.now());

  // Inside a code fence, GitHub doesn't notify people, link issues or load images.
  const body = `~~~~text\n${idea.replaceAll('~~~', '~ ~ ~')}\n~~~~\n\n${question ? `Question: \`${question}\`` : 'Not on a question.'}\n\nSent from the "I wish…" button.`;
  try {
    const saved = await fetch(ISSUES, {
      method: 'POST',
      headers: {authorization: `Bearer ${process.env.IDEAS_TOKEN}`, accept: 'application/vnd.github+json', 'content-type': 'application/json', 'user-agent': 'mini-shift'},
      body: JSON.stringify({title: `Wish: ${idea.replace(/\s+/g, ' ').slice(0, 70)}`, body}),
      signal: AbortSignal.timeout(8000),
    });
    if (saved.status === 201) return reply(201, {saved: true});
    console.error('GitHub refused the note:', saved.status);
  } catch (error) { console.error('GitHub could not be reached:', error.name); }
  return reply(502, {error: 'not saved'});
}
