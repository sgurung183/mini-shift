import { requireUser } from "@/lib/supabase/server";
import { LogForm } from "./log-form";

export default async function LogPage() {
  await requireUser();
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">Log a question</h1>
      <LogForm />
    </>
  );
}
