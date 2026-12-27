# nclex-prep

A private practice tool for NCLEX-RN clinical decisions. This first version is a question log: record how each practice question went, then see whether misses come from missing content or from choosing wrong despite knowing it.

- `content/scenarios/scenarios.json`: practice scenarios. They have been **reviewed by AI only, not by a licensed nurse**.
- `prototype/`: "Mini shift", a playable page with five-question rounds. Open it with any static server. `story.js` draws the comic panels.
- `SPEC.md`: how the question log behaves.

## Mini shift online

Vercel serves `prototype/` and redeploys on every push to `main`. `prototype/api/idea.mjs` files each "I wish…" note as an issue titled "Wish: …" in this repository. It needs one Vercel environment variable, `IDEAS_TOKEN`: a fine-grained GitHub token for this repository only, with Issues set to read and write. Without it, the button copies the note instead.

## Credits

Twenty Mini shift questions are adapted from Open RN textbooks by Chippewa Valley Technical College and WisTech Open, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): [Nursing Management and Professional Concepts 2e](https://wtcs.pressbooks.pub/nursingmpc/), [Health Alterations](https://wtcs.pressbooks.pub/healthalts/), [Nursing Health Promotion](https://wtcs.pressbooks.pub/healthpromo/) and [Nursing Pharmacology 2e](https://wtcs.pressbooks.pub/pharmacology2e/). Each question's `credit` field names its section and says what was changed.

Don't put question bank text or real patient details in this project.

## Stack

Next.js, TypeScript, Tailwind, Supabase (Postgres and login). Drizzle defines the table and generates the SQL. The app reads and writes through the Supabase client, so row level security applies to every request.

## Run it locally

Needs Node 22 and Docker.

```bash
npm install
npx supabase start          # local database and login
cp .env.example .env.local  # fill in the URL and publishable key it prints
npm run dev
```

There is no sign-up page. Add a user in Supabase under Authentication > Users.

## Tests

`npm run test:unit` needs nothing else. `npm run test:db` and `npm run test:e2e` need `npx supabase start`. The browser tests also need `npx playwright install chromium` once.

## Change the database

Edit `lib/db/schema.ts`, then run `npx drizzle-kit generate --name what_changed`.

## Put it online

1. Create a Supabase project. Link it with `npx supabase link`, then run `npx supabase db push`.
2. In Supabase, turn off new sign-ups under Authentication, then add each user by hand.
3. Import this repository in Vercel and set the two variables from `.env.example`.
