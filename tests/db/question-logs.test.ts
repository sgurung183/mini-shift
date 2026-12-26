import type { SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  anonClient,
  createUser,
  deleteUser,
  signedInClient,
  validRow,
  type TestUser,
} from "../support/supabase";

const table = "question_logs";
let userA: TestUser;
let userB: TestUser;
let a: SupabaseClient;
let b: SupabaseClient;
let rowA: Record<string, unknown>;
let rowB: Record<string, unknown>;

async function insert(client: SupabaseClient, overrides: object = {}) {
  return client.from(table).insert({ ...validRow, ...overrides }).select().single();
}

/** What B can see of B's own row, whatever others tried to do to it. */
async function currentRowB() {
  const { data, error } = await b.from(table).select().eq("id", rowB.id).single();
  expect(error).toBeNull();
  return data;
}

beforeAll(async () => {
  [userA, userB] = await Promise.all([createUser("db-a"), createUser("db-b")]);
  [a, b] = await Promise.all([signedInClient(userA), signedInClient(userB)]);
  const [insA, insB] = await Promise.all([insert(a, { topic: "A row" }), insert(b, { topic: "B row" })]);
  if (insA.error) throw insA.error;
  if (insB.error) throw insB.error;
  rowA = insA.data;
  rowB = insB.data;
});

afterAll(async () => {
  await Promise.all([userA, userB].filter(Boolean).map(deleteUser));
});

describe("signed-in user and their own rows", () => {
  it("fills in id, user_id and created_at", () => {
    expect(rowA).toMatchObject({ ...validRow, topic: "A row", user_id: userA.id });
    expect(rowA.id).toBeTruthy();
    expect(Math.abs(Date.now() - Date.parse(rowA.created_at as string))).toBeLessThan(60_000);
  });

  it("can delete their own row", async () => {
    const { data: created } = await insert(a, { topic: "temporary" });
    const { data, error } = await a.from(table).delete().eq("id", created.id).select();
    expect(error).toBeNull();
    expect(data).toHaveLength(1);
    const after = await a.from(table).select().eq("id", created.id);
    expect(after.data).toEqual([]);
  });
});

describe("one user against another", () => {
  it("cannot read the other's rows, with or without asking for them", async () => {
    const all = await a.from(table).select();
    expect(all.error).toBeNull();
    expect(all.data!.length).toBeGreaterThan(0);
    expect(all.data!.every((row) => row.user_id === userA.id)).toBe(true);

    const targeted = await a.from(table).select().eq("id", rowB.id);
    expect(targeted.error).toBeNull();
    expect(targeted.data).toEqual([]);
  });

  it("cannot insert a row as the other", async () => {
    const { error } = await a.from(table).insert({ ...validRow, topic: "forged", user_id: userB.id });
    expect(error?.code).toBe("42501");
    const { data } = await b.from(table).select().eq("topic", "forged");
    expect(data).toEqual([]);
  });

  it("cannot delete the other's row", async () => {
    await a.from(table).delete().eq("id", rowB.id);
    expect(await currentRowB()).toEqual(rowB);
  });

  it("cannot take over the other's row with an upsert", async () => {
    const { error } = await a.from(table).upsert({ ...validRow, id: rowB.id, topic: "taken" });
    expect(error).not.toBeNull();
    expect(await currentRowB()).toEqual(rowB);
  });
});

describe("updates", () => {
  it("cannot change the user's own row", async () => {
    await a.from(table).update({ topic: "edited" }).eq("id", rowA.id);
    const { data } = await a.from(table).select().eq("id", rowA.id).single();
    expect(data).toEqual(rowA);
  });

  it("cannot change another user's row", async () => {
    await a.from(table).update({ topic: "edited" }).eq("id", rowB.id);
    expect(await currentRowB()).toEqual(rowB);
  });
});

describe("signed-out visitor", () => {
  it("reads nothing", async () => {
    const { data } = await anonClient().from(table).select();
    expect(data ?? []).toEqual([]);
  });

  it("cannot insert, with or without naming a user", async () => {
    const bare = await anonClient().from(table).insert(validRow);
    expect(bare.error).not.toBeNull();
    const named = await anonClient().from(table).insert({ ...validRow, topic: "anon", user_id: userB.id });
    expect(named.error).not.toBeNull();
    const { data } = await b.from(table).select().eq("topic", "anon");
    expect(data).toEqual([]);
  });

  it("cannot update or delete", async () => {
    await anonClient().from(table).update({ topic: "edited" }).eq("id", rowB.id);
    await anonClient().from(table).delete().eq("id", rowB.id);
    expect(await currentRowB()).toEqual(rowB);
  });

  it("cannot create an account through the public API", async () => {
    const { data, error } = await anonClient().auth.signUp({
      email: `signup-${crypto.randomUUID()}@example.com`,
      password: "long-enough-password",
    });
    expect(error?.code).toBe("signup_disabled");
    expect(data.user).toBeNull();
  });
});

describe("check constraints", () => {
  // The inserts below are the user's own, so only a constraint can refuse them.
  it.each([
    ["empty topic", { topic: "" }],
    ["blank topic", { topic: "   " }],
    ["121 character topic", { topic: "a".repeat(121) }],
    ["confidence 0", { confidence: 0 }],
    ["confidence 6", { confidence: 6 }],
    ["301 characters of stuck_between", { stuck_between: "b".repeat(301) }],
    ["unchanged, right then wrong", { changed: false, first_correct: true, final_correct: false }],
    ["unchanged, wrong then right", { changed: false, first_correct: false, final_correct: true }],
    ["changed, right both times", { changed: true, first_correct: true, final_correct: true }],
  ])("rejects %s", async (_, bad) => {
    const { error } = await insert(a, bad);
    expect(error?.code).toBe("23514");
  });

  it("rejects unknown question type", async () => {
    const { error } = await insert(a, { question_type: "hacked" });
    // Refused by the enum type rather than a check constraint.
    expect(error?.code).toBe("22P02");
  });

  it.each([
    "question_type",
    "topic",
    "confidence",
    "first_correct",
    "changed",
    "final_correct",
    "knew_content",
  ])("rejects a null %s", async (column) => {
    const { error } = await insert(a, { [column]: null });
    expect(error?.code).toBe("23502");
  });

  it.each([
    ["120 character topic", { topic: "a".repeat(120) }],
    ["300 characters of stuck_between", { stuck_between: "b".repeat(300) }],
    ["confidence 1", { confidence: 1 }],
    ["confidence 5", { confidence: 5 }],
    ["do_first", { question_type: "do_first" }],
    ["delegate", { question_type: "delegate" }],
    ["bow_tie", { question_type: "bow_tie" }],
    ["other", { question_type: "other" }],
    ["changed, wrong to right", { changed: true, first_correct: false, final_correct: true }],
    ["changed, right to wrong", { changed: true, first_correct: true, final_correct: false }],
    ["changed, wrong to wrong", { changed: true, first_correct: false, final_correct: false }],
    ["unchanged and wrong", { first_correct: false, final_correct: false }],
  ])("accepts %s", async (_, good) => {
    const { data, error } = await insert(a, good);
    expect(error).toBeNull();
    expect(data).toMatchObject(good);
  });
});
