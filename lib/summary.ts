import type { LogEntry } from "./types";

export type Verdict = "need_more" | "decision" | "content" | "mixed";

export type Summary = {
  total: number;
  misses: number;
  decisionMisses: number;
  contentMisses: number;
  changes: { total: number; helped: number; hurt: number; neutral: number };
  confidentWrong: number;
  unsureRight: number;
  verdict: Verdict;
};

const MIN_MISSES = 5;

export function summarize(logs: LogEntry[]): Summary {
  const count = (test: (log: LogEntry) => boolean) => logs.filter(test).length;

  const misses = count((l) => !l.final_correct);
  const decisionMisses = count((l) => !l.final_correct && l.knew_content);
  const contentMisses = misses - decisionMisses;

  // Compare in whole numbers so exactly 60% is not lost to rounding.
  const isMajority = (part: number) => part * 10 >= misses * 6;
  let verdict: Verdict = "mixed";
  if (misses < MIN_MISSES) verdict = "need_more";
  else if (isMajority(decisionMisses)) verdict = "decision";
  else if (isMajority(contentMisses)) verdict = "content";

  return {
    total: logs.length,
    misses,
    decisionMisses,
    contentMisses,
    changes: {
      total: count((l) => l.changed),
      helped: count((l) => l.changed && !l.first_correct && l.final_correct),
      hurt: count((l) => l.changed && l.first_correct && !l.final_correct),
      neutral: count((l) => l.changed && !l.first_correct && !l.final_correct),
    },
    confidentWrong: count((l) => l.confidence >= 4 && !l.final_correct),
    unsureRight: count((l) => l.confidence <= 2 && l.final_correct),
    verdict,
  };
}
