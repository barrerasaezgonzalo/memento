import { supabase } from "../lib/supabaseClient";
import { Category, DatabaseCategory } from "../types";

function mapCategory(data: DatabaseCategory): Category {
  return {
    id: data.id,
    userId: data.user_id,
    name: data.name,
    createdAt: data.created_at,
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

// Obtiene las categorías del usuario.
export async function getCategories(userId: string): Promise<Category[]> {
  const { data, error } = await supabase
    .from("ws_categories")
    .select("*")
    .eq("user_id", userId)
    .order("name", { ascending: true });

  if (error) throw formatSupabaseError(error);

  return (data as DatabaseCategory[]).map(mapCategory);
}

// Crea una categoría.
export async function createCategory(
  userId: string,
  name: string,
): Promise<Category> {
  const { data, error } = await supabase
    .from("ws_categories")
    .insert({
      user_id: userId,
      name: name.trim().toLowerCase(),
    })
    .select("*")
    .single();

  if (error) throw formatSupabaseError(error);

  return mapCategory(data as DatabaseCategory);
}

// Renombra una categoría y actualiza las notas asociadas.
export async function updateCategory(
  id: number,
  userId: string,
  newName: string,
): Promise<void> {
  const { data: category, error: categoryError } = await supabase
    .from("ws_categories")
    .select("name")
    .eq("id", id)
    .eq("user_id", userId)
    .single();

  if (categoryError) throw formatSupabaseError(categoryError);

  const oldName = category.name;
  const updatedName = newName.trim().toLowerCase();

  if (oldName === "uncategorized" || updatedName === "uncategorized") {
    throw new Error("The uncategorized category cannot be renamed.");
  }

  const { error: notesError } = await supabase
    .from("ws_notes")
    .update({ category: updatedName })
    .eq("user_id", userId)
    .eq("category", oldName);

  if (notesError) throw formatSupabaseError(notesError);

  const { error } = await supabase
    .from("ws_categories")
    .update({ name: updatedName })
    .eq("id", id)
    .eq("user_id", userId);

  if (error) throw formatSupabaseError(error);
}

// Elimina una categoría y reasigna sus notas a uncategorized.
export async function deleteCategory(
  id: number,
  userId: string,
): Promise<void> {
  const { data: category, error: categoryError } = await supabase
    .from("ws_categories")
    .select("name")
    .eq("id", id)
    .eq("user_id", userId)
    .single();

  if (categoryError) throw formatSupabaseError(categoryError);

  if (category.name === "uncategorized") {
    throw new Error("The uncategorized category cannot be deleted.");
  }

  const { error: notesError } = await supabase
    .from("ws_notes")
    .update({ category: "uncategorized" })
    .eq("user_id", userId)
    .eq("category", category.name);

  if (notesError) throw formatSupabaseError(notesError);

  const { error } = await supabase
    .from("ws_categories")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);

  if (error) throw formatSupabaseError(error);
}
