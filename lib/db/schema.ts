import { sql } from "drizzle-orm";
import { boolean, check, index, pgEnum, pgPolicy, pgTable, smallint, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { authenticatedRole, authUid, authUsers } from "drizzle-orm/supabase";

export const questionType = pgEnum("question_type", ["see_first", "do_first", "delegate", "bow_tie", "other"]);

export const questionLogs = pgTable(
  "question_logs",
  {
    id: uuid().primaryKey().defaultRandom(),
    user_id: uuid().notNull().default(sql`auth.uid()`).references(() => authUsers.id, { onDelete: "cascade" }),
    created_at: timestamp({ withTimezone: true, mode: "string" }).notNull().defaultNow(),
    question_type: questionType().notNull(),
    topic: text().notNull(),
    confidence: smallint().notNull(),
    first_correct: boolean().notNull(),
    changed: boolean().notNull(),
    final_correct: boolean().notNull(),
    knew_content: boolean().notNull(),
    stuck_between: text(),
  },
  (t) => [
    index("question_logs_user_created_idx").on(t.user_id, t.created_at.desc()),
    check("topic_length", sql`char_length(btrim(${t.topic})) between 1 and 120 and char_length(${t.topic}) <= 120`),
    check("confidence_range", sql`${t.confidence} between 1 and 5`),
    check("stuck_between_length", sql`char_length(${t.stuck_between}) <= 300`),
    // An unchanged answer keeps its result; a changed one can't go from right to right.
    check("answer_change_consistent", sql`case when ${t.changed} then not (${t.first_correct} and ${t.final_correct}) else ${t.first_correct} = ${t.final_correct} end`),
    pgPolicy("Read own logs", { for: "select", to: authenticatedRole, using: sql`${authUid} = ${t.user_id}` }),
    pgPolicy("Add own logs", { for: "insert", to: authenticatedRole, withCheck: sql`${authUid} = ${t.user_id}` }),
    pgPolicy("Delete own logs", { for: "delete", to: authenticatedRole, using: sql`${authUid} = ${t.user_id}` }),
  ],
);
