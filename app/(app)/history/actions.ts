"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/supabase/server";

export async function deleteLog(id: string): Promise<{ error?: string }> {
  const supabase = await requireUser();
  if (!z.uuid().safeParse(id).success) return { error: "That entry doesn't exist." };
  const { error } = await supabase.from("question_logs").delete().eq("id", id);
  if (error) return { error: "Couldn't delete that. Try again." };
  revalidatePath("/history");
  return {};
}
