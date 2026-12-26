import { z } from "zod";
import type { NewLog } from "./types";

const yesNo = (message: string) => z.enum(["yes", "no"], { error: message }).transform((v) => v === "yes");

const base = z.object({
  question_type: z.enum(["see_first", "do_first", "delegate", "bow_tie", "other"], { error: "Pick the kind of question." }),
  topic: z
    .string({ error: "Add a short topic." })
    .trim()
    .min(1, "Add a short topic.")
    .max(120, "Keep the topic to 120 characters."),
  confidence: z.enum(["1", "2", "3", "4", "5"], { error: "Pick how sure you were, 1 to 5." }).transform(Number),
  first_correct: yesNo("Say whether your first choice was right."),
  changed: yesNo("Say whether you changed your answer."),
  knew_content: yesNo("Say whether you knew the content."),
  stuck_between: z
    .string()
    // Browsers submit each line break as two characters, which would count against the limit.
    .transform((v) => v.replace(/\r\n/g, "\n").trim())
    .pipe(z.string().max(300, "Keep this to 300 characters."))
    .optional()
    .transform((v) => v || null),
});

const finalCorrect = yesNo("Say whether your final answer was right.");

export type ParseResult = { ok: true; data: NewLog } | { ok: false; errors: Record<string, string> };

export function parseLogForm(fd: FormData): ParseResult {
  const raw = Object.fromEntries(fd);
  const errors: Record<string, string> = {};

  const parsed = base.safeParse(raw);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
  }

  // The final answer is only asked, and only trusted, when the answer was changed.
  let final: boolean | undefined;
  if (raw.changed === "yes") {
    const result = finalCorrect.safeParse(raw.final_correct);
    if (!result.success) errors.final_correct = result.error.issues[0].message;
    else if (result.data && raw.first_correct === "yes")
      errors.final_correct = "A changed answer can't be right both times. Check your first and final answers.";
    else final = result.data;
  }

  if (!parsed.success || Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, data: { ...parsed.data, final_correct: final ?? parsed.data.first_correct } };
}
