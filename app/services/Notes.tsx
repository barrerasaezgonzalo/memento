import { supabase } from "../lib/supabaseClient";
import { DatabaseNote, Note } from "../types";

function mapNote(data: DatabaseNote): Note {
  return {
    id: data.id,
    title: data.title,
    content: data.content,
    category: data.category,
    featured: data.featured,
    updatedAt: data.updated_at,
  };
}

function formatSupabaseError(error: {
  message?: string;
  code?: string;
  details?: string;
  hint?: string;
}): Error {
  const parts = [
    error.code ? `[${error.code}]` : null,
    error.message ?? "Supabase request failed",
    error.details ? `details: ${error.details}` : null,
    error.hint ? `hint: ${error.hint}` : null,
  ].filter((part): part is string => Boolean(part));

  return new Error(parts.join(" | "));
}

export async function getNotes(): Promise<Note[]> {
  const { data, error } = await supabase
    .from("ws_notes")
    .select("*")
    .order("featured", { ascending: false, nullsFirst: false })
    .order("updated_at", { ascending: false });

  if (error) throw formatSupabaseError(error);

  return (data as DatabaseNote[]).map(mapNote);
}

export async function updateNote(note: Note): Promise<void> {
  const { error } = await supabase
    .from("ws_notes")
    .update({
      title: note.title,
      content: note.content,
      category: note.category,
      featured: note.featured,
      updated_at: new Date().toISOString(),
    })
    .eq("id", note.id);

  if (error) throw formatSupabaseError(error);
}

export async function createNote(
  userId: string,
  note: Omit<Note, "id">,
): Promise<Note> {
  const { data, error } = await supabase
    .from("ws_notes")
    .insert({
      user_id: userId,
      title: note.title,
      content: note.content,
      category: note.category,
      featured: note.featured,
    })
    .select("*")
    .single();

  if (error) throw formatSupabaseError(error);

  return mapNote(data as DatabaseNote);
}

export async function deleteNote(id: string): Promise<void> {
  const { error } = await supabase.from("ws_notes").delete().eq("id", id);

  if (error) throw formatSupabaseError(error);
}
