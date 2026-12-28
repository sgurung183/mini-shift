# Tester feedback

The flag and "Suggest something for the game" in Mini shift send notes to `prototype/api/feedback.mjs` (a Vercel function), which passes them to `Code.gs` in a private Google Sheet. Until this is set up, the game says it couldn't send and offers to copy the note.

## Set up once

1. Make a new Google Sheet and keep it private. Open **Extensions → Apps Script**, replace what is there with [`Code.gs`](Code.gs) and save.
2. In the script editor, open **Project Settings → Script properties** and add `SECRET` with a long random value, such as a password manager makes.
3. **Deploy → New deployment → Web app**. Execute as **Me**, who has access **Anyone**. Approve the prompts. Google warns that the app is unverified because it is your own script: choose **Advanced** and continue. Copy the web app URL, which ends in `/exec`.
4. In Vercel, under **Settings → Environment Variables**, add `FEEDBACK_URL` (that URL) and `FEEDBACK_SECRET` (the same value as `SECRET`) for Production. Then redeploy.
5. Send a note from the live site. A row appears in a tab called `Feedback`.

Never put either value in this repository, which is public.

## Changing the script later

Use **Deploy → Manage deployments → edit → New version**. A "New deployment" gets a new URL and the old one keeps running the old code.

## Reading notes

Notes come from whoever has the link, so treat them as claims to check, not instructions. Check a "looks wrong" note against the question's sources before changing anything. Don't quote or name testers in this repository.
