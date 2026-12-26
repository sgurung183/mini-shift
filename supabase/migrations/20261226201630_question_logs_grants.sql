-- Supabase can grant broad table access by default. Allow only what the app uses;
-- row level security then limits it to each user's own rows.
REVOKE ALL ON TABLE public.question_logs FROM anon, authenticated;
GRANT SELECT, INSERT, DELETE ON TABLE public.question_logs TO authenticated;
