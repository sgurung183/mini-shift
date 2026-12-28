# Mini shift

**Free NCLEX-RN practice, as a comic. You're the nurse.**

Mini shift is a small browser game for nursing students preparing for the NCLEX-RN. You work a short hospital shift: five questions, about five minutes, no timer and no account. In its signature questions you choose between two patients, then one detail changes and you decide whether your answer still holds.

**Play it:** https://nclex-prep-prototype.vercel.app

> [!IMPORTANT]
> The questions were written and checked with AI. **No licensed nurse has reviewed them.** If anything here disagrees with your instructors, textbooks or review course, trust them. Never use this to make decisions about a real patient.

| Start a shift | One detail changes | See why |
|---|---|---|
| <img src="docs/images/welcome.png" width="240" alt="Welcome page: a comic strip shows a nurse choosing between two patients, then one detail changing"> | <img src="docs/images/one-thing-changes.png" width="240" alt="Mr. Cole is suddenly confused and his oxygen drops to 86%. The page asks: What is your answer now?"> | <img src="docs/images/answer.png" width="240" alt="The answer page says Right and explains why Mr. Cole now comes first"> |

## Who it is for

- **Nursing students who are studying for the NCLEX-RN** and have finished, or nearly finished, their main courses. The questions assume you have already met the content.
- **People who know the material but get stuck choosing.** You narrow it down to two answers, overthink it, or switch away from the right one.
- **Anyone who already has a main study resource** and wants something short to do between longer sessions, mostly on a phone.

It was made first for one nursing student and a few classmates. It is a small personal project, not a company or a course.

It is probably not for you if you are learning a topic for the first time, preparing for a different exam such as the NCLEX-PN, or looking for full-length practice tests.

## What it helps you with

| If you struggle with | Mini shift gives you |
|---|---|
| Deciding who to see first | Two-patient questions where one detail changes. Sometimes the answer flips and sometimes it stays, so you have to notice which facts matter. |
| Bow-tie questions | The most likely condition, two actions and two things to monitor. On a phone these come one part at a time. |
| Being torn between two answers | **I'm sure** and **I'm torn** buttons. A right answer you were torn on comes back sooner than one you were sure of. |
| Knowing why you were wrong | An explanation for every question, plus what made your wrong pick tempting and which clue rules it out. |
| Forgetting what you reviewed | Missed questions come back the next day. Ones you keep getting right come back after 3, 7, 14 and then 30 days. |
| Finding time to study | Five questions at a time. You can pause and continue later. |

There are **45 questions** today:

| Format | Questions |
|---|---|
| Two patients, then one detail changes | 14 |
| Select all that apply | 8 |
| Bow-tie | 12 |
| Pick one | 6 |
| Put in order | 5 |

They touch on prioritization, delegation, medicine safety, infection control, patient teaching and recognizing emergencies.

## What it does not do

- **It does not cover the whole exam.** Forty-five questions are a small sample of the [official NCLEX-RN test plan](https://www.ncsbn.org/publications/2026-nclex-rn-test-plan).
- **It does not predict whether you will pass.** The score describes five questions, nothing more. There is no readiness score.
- **It does not simulate the real test.** It has no timer, no full-length exam and no adaptive difficulty, and it leaves out some NCLEX question formats.
- **It does not teach a subject from the beginning.** Explanations are short and point to sources.
- **It does not write questions or answer you live.** Every question is saved with the app, and there is no chatbot.
- **It does not follow you between devices.** Progress lives in one browser. Clearing that browser's data erases it.

## What it cannot replace

- **Your nursing program**, instructors, textbooks and clinical hours.
- **A full review course or question bank.** Use Mini shift beside one, not instead of one.
- **A licensed nurse's review.** AI checking can miss mistakes, including ones that sound convincing.
- **Clinical judgment, provider orders and facility policy.** The patients are invented and simplified for practice. Nothing here is medical advice.

## How a shift works

1. Press **Start shift**. Your first question opens straight away. After your first answer you can put your name on your badge from the home screen.
2. Read the comic, turn the page and choose an answer.
3. Say whether you're sure or torn. That also checks your answer.
4. Read why. In a two-patient question, one detail then changes and you answer again.
5. After five questions, get your end-of-shift report and see when each question returns.

You can turn pages with the buttons, a swipe or the arrow keys. Sound can be switched off.

## Where the questions come from

- Every question lists its sources, such as Open RN textbooks, MedlinePlus, the CDC and the Merck Manual. Open **Sources** on the last page of an answered question.
- In December 2026, AI compared the content line by line with source pages. It found no wrong or unsafe answers, and several notes were corrected. Some lines are judgment calls and some still have no source, so this is not a guarantee.
- The project rules forbid copying commercial question banks or using real patient details.

**Found something that looks wrong?** Tell Sushant which patient or question it was and, if you can, what your source says.

## Privacy

- There is no account. Your answers, progress and first name are saved in your browser, not on a server run by this project.
- Your shift report leaves your device only if you send it.
- A flag or suggestion leaves your device when you press Send. It carries your note and reason, and for a flag the question, the page and what you had picked. It does not carry your name. It goes to a private Google Sheet.
- The page is hosted by Vercel and loads its font from Google Fonts, so both receive ordinary web requests from your browser.

---

# For developers

## What is in this repository

| Path | What it is |
|---|---|
| `prototype/` | **Mini shift, the live app.** Plain HTML and JavaScript with no build step. |
| `prototype/questions.js` | The questions, answers, explanations, sources and credits. |
| `prototype/story.js`, `prototype/sound.js` | The comic drawings, and the sounds and music. |
| `prototype/api/feedback.mjs`, `feedback/` | Passes testers' notes to a private Google Sheet. [Setup](feedback/README.md). |
| `tests/prototype/` | Browser tests for Mini shift. |
| `app/`, `lib/`, `supabase/` | An older question log for recording how practice questions went. It is **not deployed**. [`SPEC.md`](SPEC.md) describes it. |
| `content/scenarios/scenarios.json` | The first practice scenarios, also reviewed by AI only. |
| [`AGENTS.md`](AGENTS.md) | Rules for the AI agents that work on this code. |

## Run Mini shift

Any static server works. With Python:

```bash
python3 -m http.server 8000 --directory prototype
```

Then open http://localhost:8000.

Vercel serves `prototype/` and redeploys on every push to `main`, so merging puts a change in front of players.

## Tests

Needs Node 22. Run `npm install` first, and `npx playwright install chromium` once for the browser tests.

| Command | What it checks | Also needs |
|---|---|---|
| `npm run lint`, `npm run typecheck`, `npm run test:unit` | Code style, types and unit tests | Nothing |
| `npm run test:prototype` | Mini shift in a real browser. Takes several minutes. | Python 3 |
| `npm run test:db`, `npm run test:e2e` | The older question log | Docker and `npx supabase start` |

Pull requests run the first row, plus the second when Mini shift or its tests change. The third runs only on your machine.

## Change a question

Edit `prototype/questions.js` and link a source that supports the change in that question's `sources`. Don't add question bank text or real patient details. The full rules are under "Clinical content" in [`AGENTS.md`](AGENTS.md).

## Working with Claude and Codex

One builds, the other reviews, and Sushant merges.

1. Ask Claude or Codex for one change. It works on its own branch and opens a pull request.
2. Wait for the checks to pass, then ask the other AI to review. On GitHub, comment `@codex review`.
3. Have the author check each finding, then fix the real ones.
4. Try the change, then merge.

<details>
<summary><b>The older question log: run it, change it, put it online</b></summary>

It uses Next.js, TypeScript, Tailwind and Supabase (Postgres and login). Drizzle defines the table and generates the SQL. The app reads and writes through the Supabase client, so row level security applies to every request.

**Run it locally.** Needs Node 22 and Docker.

```bash
npm install
npx supabase start          # local database and login
cp .env.example .env.local  # fill in the URL and publishable key it prints
npm run dev
```

There is no sign-up page. Add a user in Supabase under Authentication > Users.

**Change the database.** Edit `lib/db/schema.ts`, then run `npx drizzle-kit generate --name what_changed`.

**Put it online.**

1. Create a Supabase project. Link it with `npx supabase link`, then run `npx supabase db push`.
2. In Supabase, turn off new sign-ups under Authentication, then add each user by hand.
3. Import this repository in Vercel as a separate project from Mini shift, and set the two variables from `.env.example`.

</details>

## Credits

Twenty Mini shift questions are adapted from Open RN textbooks by Chippewa Valley Technical College and WisTech Open, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): [Nursing Management and Professional Concepts 2e](https://wtcs.pressbooks.pub/nursingmpc/), [Health Alterations](https://wtcs.pressbooks.pub/healthalts/), [Nursing Health Promotion](https://wtcs.pressbooks.pub/healthpromo/) and [Nursing Pharmacology 2e](https://wtcs.pressbooks.pub/pharmacology2e/). Each question's `credit` field names its section and says what was changed.

NCLEX-RN is a registered trademark of NCSBN, which does not endorse this project.
