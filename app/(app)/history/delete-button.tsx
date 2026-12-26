"use client";

import { useState, useTransition } from "react";
import { deleteLog } from "./actions";

const button = "min-h-11 rounded-lg px-3 font-medium";

export function DeleteButton({ id }: { id: string }) {
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  if (!asking) {
    return (
      <button onClick={() => setAsking(true)} className={`${button} -ml-3 text-muted underline-offset-4 hover:underline`}>
        Delete
      </button>
    );
  }

  const confirm = () =>
    startTransition(async () => {
      try {
        setError((await deleteLog(id)).error);
      } catch {
        setError("Couldn't reach the server. Try again.");
      }
    });

  return (
    <div className="mt-2">
      <p>Delete this entry?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <button autoFocus disabled={pending} onClick={confirm} className={`${button} border border-danger text-danger`}>Yes, delete</button>
        <button disabled={pending} onClick={() => { setAsking(false); setError(undefined); }} className={`${button} border border-line`}>Keep</button>
      </div>
      {error && <p role="alert" className="mt-2 text-danger">{error}</p>}
    </div>
  );
}
