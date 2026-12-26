import { localStack, supabaseCli } from "./supabase";

/** Applies any pending migrations without wiping local data. */
export default function setup() {
  localStack();
  supabaseCli("migration", "up", "--local");
}
