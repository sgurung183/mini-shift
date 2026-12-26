"use client";

import { useState, useTransition, type FormEvent } from "react";
import { QUESTION_TYPES } from "@/lib/types";
import { saveLog } from "./actions";

type Values = Record<string, string>;

const RIGHT_WRONG = [
  { value: "yes", label: "Right" },
  { value: "no", label: "Wrong" },
];

export function LogForm() {
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [pending, startTransition] = useTransition();

  const set = (name: string, value: string) => {
    setSaved(false);
    setValues((v) => ({ ...v, [name]: value }));
  };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fd = new FormData(event.currentTarget);
    startTransition(async () => {
      let result;
      try {
        result = await saveLog(fd);
      } catch {
        result = { ok: false as const, errors: { form: "Couldn't reach the server. Your answers are still here, so try again." } };
      }
      setErrors(result.ok ? {} : result.errors);
      setSaved(result.ok);
      if (result.ok) setValues({});
    });
  }

  const choice = (name: string, legend: string, options: { value: string; label: string }[]) => (
    <Choice name={name} legend={legend} options={options} value={values[name]} error={errors[name]} onChange={set} />
  );
  const problems = Object.values(errors);

  return (
    <form onSubmit={submit} noValidate className="space-y-7">
      {choice("question_type", "Kind of question", QUESTION_TYPES)}

      <div>
        <label htmlFor="topic" className="font-medium">Topic</label>
        <p id="topic-hint" className="text-sm text-muted">A few of your own words. Please don&apos;t paste the question.</p>
        <input
          id="topic" name="topic" maxLength={120} autoComplete="off"
          value={values.topic ?? ""} onChange={(e) => set("topic", e.target.value)}
          aria-invalid={!!errors.topic} aria-describedby="topic-hint"
          className="mt-2 block w-full rounded-lg border border-line bg-card px-3 py-3 text-base"
        />
      </div>

      {choice("confidence", "How sure were you before submitting?", ["1", "2", "3", "4", "5"].map((n) => ({ value: n, label: n })))}
      {choice("first_correct", "Was your first choice right?", RIGHT_WRONG)}
      {choice("changed", "Did you change your answer?", [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }])}
      {values.changed === "yes" && choice("final_correct", "Was your final answer right?", RIGHT_WRONG)}
      {choice("knew_content", "After the rationale", [{ value: "yes", label: "I knew this" }, { value: "no", label: "I didn't know this" }])}

      <div>
        <label htmlFor="stuck_between" className="font-medium">What were you stuck between? (optional)</label>
        <textarea
          id="stuck_between" name="stuck_between" rows={3} maxLength={300}
          value={values.stuck_between ?? ""} onChange={(e) => set("stuck_between", e.target.value)}
          className="mt-2 block w-full rounded-lg border border-line bg-card px-3 py-3 text-base"
        />
      </div>

      {problems.length > 0 && (
        <div role="alert" className="rounded-lg border border-danger p-3 text-danger">
          <ul className="space-y-1">{problems.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      )}
      <button disabled={pending} className="w-full rounded-lg bg-accent py-3 font-semibold text-on-accent disabled:opacity-60">
        {pending ? "Saving…" : "Save"}
      </button>
      <p role="status" className="min-h-6 text-center font-medium text-accent">{saved ? "Saved" : ""}</p>
    </form>
  );
}

function Choice({ name, legend, options, value, error, onChange }: {
  name: string;
  legend: string;
  options: { value: string; label: string }[];
  value?: string;
  error?: string;
  onChange: (name: string, value: string) => void;
}) {
  return (
    <fieldset>
      <legend className={`font-medium ${error ? "text-danger" : ""}`}>{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="relative flex min-h-11 min-w-12 cursor-pointer items-center justify-center rounded-lg border border-line bg-card px-4 has-checked:border-accent has-checked:bg-accent has-checked:font-semibold has-checked:text-on-accent has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
          >
            <input
              type="radio" name={name} value={o.value} checked={value === o.value}
              onChange={() => onChange(name, o.value)}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
            {o.label}
          </label>
        ))}
      </div>
      {name === "confidence" && <p className="mt-1 text-sm text-muted">1 is a guess, 5 is certain.</p>}
    </fieldset>
  );
}
