"use client";

import { useActionState } from "react";
import { signIn } from "./actions";

const field = "mt-1 block w-full rounded-lg border border-line bg-card px-3 py-3 text-base";

export default function LoginPage() {
  const [state, action, pending] = useActionState(signIn, {});
  return (
    <main className="mx-auto max-w-sm px-4 py-16">
      <h1 className="text-2xl font-semibold">Question log</h1>
      <form action={action} className="mt-8 space-y-5">
        <label className="block font-medium">
          Email
          <input name="email" type="email" autoComplete="email" required defaultValue={state.email} key={state.email} className={field} />
        </label>
        <label className="block font-medium">
          Password
          <input name="password" type="password" autoComplete="current-password" required className={field} />
        </label>
        {state.error && <p role="alert" className="text-danger">{state.error}</p>}
        <button disabled={pending} className="w-full rounded-lg bg-accent py-3 font-semibold text-on-accent disabled:opacity-60">
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
