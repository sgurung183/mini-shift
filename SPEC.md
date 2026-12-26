# Question log: behaviour

Next.js App Router, Supabase auth, English UI, phone first. Accounts are created by the owner in Supabase; there is no sign-up page.

## Pages
- `/` redirects to `/log`. Signed-out visitors to any page but `/login` are redirected to `/login`.
- `/login`: fields labelled "Email" and "Password", button "Sign in". Bad credentials show a `role="alert"` message. Success goes to `/log`.
- `/log`: the form below. On success shows a `role="status"` message "Saved" and resets. Invalid input shows `role="alert"` and keeps what was entered.
- `/history`: summary, then the user's entries newest first, each with a "Delete" button that asks for confirmation inline ("Delete this entry?" with "Yes, delete" and "Keep").
- Header on signed-in pages: links "Log" and "History", button "Sign out".

## Form (radio groups are fieldsets with these legends)
| Legend / label | name | values (visible label) |
|---|---|---|
| Kind of question | question_type | see_first (Who to see first), do_first (What to do first), delegate (Delegation), bow_tie (Bow-tie), other (Other) |
| Topic (text, required, 1-120 after trim) | topic | |
| How sure were you before submitting? | confidence | 1 to 5 |
| Was your first choice right? | first_correct | yes / no (Right / Wrong) |
| Did you change your answer? | changed | yes / no (Yes / No) |
| Was your final answer right? (only shown when changed = yes) | final_correct | yes / no (Right / Wrong) |
| After the rationale | knew_content | yes (I knew this) / no (I didn't know this) |
| What were you stuck between? (optional, max 300, textarea) | stuck_between | |

If not changed, final_correct equals first_correct, whatever was posted. Changed with first and final both right is invalid.

## Modules
- `lib/validation.ts`: `parseLogForm(fd: FormData): { ok: true; data: NewLog } | { ok: false; errors: Record<string, string> }`. `NewLog` is snake_case with real booleans/numbers; empty `stuck_between` becomes null.
- `lib/summary.ts`: `summarize(logs: LogEntry[]): Summary` with
  `{ total, misses, decisionMisses, contentMisses, changes: { total, helped, hurt, neutral }, confidentWrong, unsureRight, verdict }`.
  miss = final wrong. decisionMiss = miss and knew content; contentMiss = miss and did not. helped = wrong to right, hurt = right to wrong, neutral = wrong to wrong. confidentWrong = confidence >= 4 and final wrong. unsureRight = confidence <= 2 and final right.
  verdict: fewer than 5 misses `need_more`; decisionMisses/misses >= 0.6 `decision`; contentMisses/misses >= 0.6 `content`; else `mixed`.
- `lib/types.ts` exports `LogEntry`, `NewLog`.

## Database
`supabase/migrations/*.sql`: table `public.question_logs` (id, user_id default auth.uid(), created_at, and the fields above). Row level security: a signed-in user can select, insert and delete only their own rows; no update; anonymous gets nothing. The same validity rules are enforced by check constraints.
