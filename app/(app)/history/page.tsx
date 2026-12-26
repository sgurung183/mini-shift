import { requireUser } from "@/lib/supabase/server";
import { summarize, type Summary } from "@/lib/summary";
import { QUESTION_TYPES, type LogEntry } from "@/lib/types";
import { DeleteButton } from "./delete-button";

const date = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "America/Los_Angeles" });
const typeLabel = Object.fromEntries(QUESTION_TYPES.map((t) => [t.value, t.label]));

export default async function HistoryPage() {
  const supabase = await requireUser();
  const { data, error } = await supabase
    .from("question_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .overrideTypes<LogEntry[], { merge: false }>();

  if (error) {
    return <p role="alert" className="text-danger">Couldn&apos;t load your entries. Refresh to try again.</p>;
  }
  if (data.length === 0) {
    return (
      <>
        <h1 className="text-2xl font-semibold">History</h1>
        <p className="mt-4">Nothing logged yet. Your patterns show up here once you log a few questions.</p>
      </>
    );
  }
  return (
    <>
      <h1 className="text-2xl font-semibold">History</h1>
      <SummaryPanel summary={summarize(data)} />
      <ul className="mt-8 divide-y divide-line border-t border-line">
        {data.map((log) => (
          <li key={log.id} className="py-4">
            <p className="text-sm text-muted">{date.format(new Date(log.created_at))}, {typeLabel[log.question_type]}</p>
            <h2 className="font-semibold wrap-anywhere">{log.topic}</h2>
            <p>
              {outcome(log)}. Sure: {log.confidence} of 5. {log.knew_content ? "Knew the content." : "Didn't know the content."}
            </p>
            {log.stuck_between && <p className="mt-1 text-muted wrap-anywhere">{log.stuck_between}</p>}
            <DeleteButton id={log.id} />
          </li>
        ))}
      </ul>
    </>
  );
}

function outcome(log: LogEntry) {
  const word = (right: boolean) => (right ? "right" : "wrong");
  if (log.changed) return `Changed from ${word(log.first_correct)} to ${word(log.final_correct)}`;
  return log.final_correct ? "Right" : "Wrong";
}

const VERDICTS = {
  need_more: "Too early to see a pattern. It takes at least 5 missed questions.",
  decision: "Most misses are decisions: you knew the content but picked the wrong answer.",
  content: "Most misses are content you hadn't learned yet.",
  mixed: "Misses are split between content and decisions.",
};

function SummaryPanel({ summary: s }: { summary: Summary }) {
  const rows: [string, number][] = [
    ["Questions logged", s.total],
    ["Missed", s.misses],
    ["Missed, knew the content", s.decisionMisses],
    ["Missed, didn't know the content", s.contentMisses],
    ["Changes that helped", s.changes.helped],
    ["Changes that hurt", s.changes.hurt],
    ["Changes from wrong to wrong", s.changes.neutral],
    ["Sure (4 or 5) but wrong", s.confidentWrong],
    ["Unsure (1 or 2) but right", s.unsureRight],
  ];
  return (
    <section aria-label="Summary" className="mt-4 rounded-lg bg-card p-4">
      <p className="text-lg font-medium">{VERDICTS[s.verdict]}</p>
      <dl className="mt-4 space-y-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-muted">{label}</dt>
            <dd className="font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
