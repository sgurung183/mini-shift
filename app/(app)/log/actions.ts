"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/supabase/server";
import { parseLogForm } from "@/lib/validation";

export type SaveResult = { ok: true } | { ok: false; errors: Record<string, string> };

export async function saveLog(fd: FormData): Promise<SaveResult> {
  const supabase = await requireUser();
  const parsed = parseLogForm(fd);
  if (!parsed.ok) return parsed;

  const { error } = await supabase.from("question_logs").insert(parsed.data);
  if (error) {
    console.error("Saving a question log failed", error.code);
    return { ok: false, errors: { form: "Couldn't save that. Your answers are still here, so try again." } };
  }
  revalidatePath("/history");
  return { ok: true };
}
