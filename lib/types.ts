import type { questionLogs } from "./db/schema";

export type LogEntry = typeof questionLogs.$inferSelect;
export type NewLog = Omit<LogEntry, "id" | "user_id" | "created_at">;
export type QuestionType = LogEntry["question_type"];

export const QUESTION_TYPES: { value: QuestionType; label: string }[] = [
  { value: "see_first", label: "Who to see first" },
  { value: "do_first", label: "What to do first" },
  { value: "delegate", label: "Delegation" },
  { value: "bow_tie", label: "Bow-tie" },
  { value: "other", label: "Other" },
];
