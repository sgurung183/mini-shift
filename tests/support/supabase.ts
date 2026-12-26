import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// npm scripts, vitest and Playwright all run from the project root.
const root = process.cwd();

export type Stack = { url: string; publishableKey: string; secretKey: string };

export function supabaseCli(...args: string[]): string {
  return execFileSync(path.join(root, "node_modules/.bin/supabase"), args, {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, SUPABASE_TELEMETRY_DISABLED: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });
}

/** Keys come from the running local stack, so none are stored in the repo. */
export function localStack(): Stack {
  const cached = process.env.TEST_SUPABASE_STACK;
  if (cached) return JSON.parse(cached) as Stack;

  let out: string;
  try {
    out = supabaseCli("status", "-o", "json");
  } catch (cause) {
    throw new Error("Local Supabase is not running. Start it with `npx supabase start`.", { cause });
  }
  const status = JSON.parse(out.slice(out.indexOf("{"), out.lastIndexOf("}") + 1));
  const stack: Stack = {
    url: status.API_URL,
    publishableKey: status.PUBLISHABLE_KEY,
    secretKey: status.SECRET_KEY,
  };
  // The suites create and delete users, so refuse anything but a local stack.
  if (!["127.0.0.1", "localhost"].includes(new URL(stack.url).hostname)) {
    throw new Error(`Refusing to run tests against ${stack.url}`);
  }
  process.env.TEST_SUPABASE_STACK = JSON.stringify(stack);
  return stack;
}

const noSession = { auth: { persistSession: false, autoRefreshToken: false } };

export function anonClient(): SupabaseClient {
  const s = localStack();
  return createClient(s.url, s.publishableKey, noSession);
}

export function adminClient(): SupabaseClient {
  const s = localStack();
  return createClient(s.url, s.secretKey, noSession);
}

export type TestUser = { id: string; email: string; password: string };

export async function createUser(prefix: string): Promise<TestUser> {
  const email = `${prefix}-${randomUUID()}@example.com`;
  const password = `pw-${randomUUID()}`;
  const { data, error } = await adminClient().auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (error) throw error;
  return { id: data.user.id, email, password };
}

export async function deleteUser(user: TestUser): Promise<void> {
  const { error } = await adminClient().auth.admin.deleteUser(user.id);
  if (error) throw error;
}

export async function signedInClient(user: TestUser): Promise<SupabaseClient> {
  const client = anonClient();
  const { error } = await client.auth.signInWithPassword(user);
  if (error) throw error;
  return client;
}

export const validRow = {
  question_type: "see_first",
  topic: "Heart failure",
  confidence: 3,
  first_correct: true,
  changed: false,
  final_correct: true,
  knew_content: true,
  stuck_between: null as string | null,
};
