import { supabase } from "../lib/supabaseClient";
import type { NoteVersion } from "../types";

export async function getNoteVersions(noteId: string): Promise<NoteVersion[]> {
  const { data, error } = await supabase
    .from("ws_note_versions")
    .select("*")
    .eq("note_id", Number(noteId))
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data.map((item) => ({
    id: String(item.id),
    content: item.content,
    createdAt: item.created_at,
  }));
}

export async function createNoteVersion(
  userId: string,
  noteId: string,
  content: string,
): Promise<void> {
  const { error } = await supabase.from("ws_note_versions").insert({
    user_id: userId,
    note_id: Number(noteId),
    content,
  });

  if (error) throw error;
}
