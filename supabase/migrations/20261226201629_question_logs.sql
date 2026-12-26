CREATE TYPE "public"."question_type" AS ENUM('see_first', 'do_first', 'delegate', 'bow_tie', 'other');--> statement-breakpoint
CREATE TABLE "question_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid DEFAULT auth.uid() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"question_type" "question_type" NOT NULL,
	"topic" text NOT NULL,
	"confidence" smallint NOT NULL,
	"first_correct" boolean NOT NULL,
	"changed" boolean NOT NULL,
	"final_correct" boolean NOT NULL,
	"knew_content" boolean NOT NULL,
	"stuck_between" text,
	CONSTRAINT "topic_length" CHECK (char_length(btrim("question_logs"."topic")) between 1 and 120 and char_length("question_logs"."topic") <= 120),
	CONSTRAINT "confidence_range" CHECK ("question_logs"."confidence" between 1 and 5),
	CONSTRAINT "stuck_between_length" CHECK (char_length("question_logs"."stuck_between") <= 300),
	CONSTRAINT "answer_change_consistent" CHECK (case when "question_logs"."changed" then not ("question_logs"."first_correct" and "question_logs"."final_correct") else "question_logs"."first_correct" = "question_logs"."final_correct" end)
);
--> statement-breakpoint
ALTER TABLE "question_logs" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "question_logs" ADD CONSTRAINT "question_logs_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "question_logs_user_created_idx" ON "question_logs" USING btree ("user_id","created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE POLICY "Read own logs" ON "question_logs" AS PERMISSIVE FOR SELECT TO "authenticated" USING ((select auth.uid()) = "question_logs"."user_id");--> statement-breakpoint
CREATE POLICY "Add own logs" ON "question_logs" AS PERMISSIVE FOR INSERT TO "authenticated" WITH CHECK ((select auth.uid()) = "question_logs"."user_id");--> statement-breakpoint
CREATE POLICY "Delete own logs" ON "question_logs" AS PERMISSIVE FOR DELETE TO "authenticated" USING ((select auth.uid()) = "question_logs"."user_id");