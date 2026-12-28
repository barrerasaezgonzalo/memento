"use client";

import { useContext } from "react";
import { NotesContext } from "../providers/NotesContext";

export function useNotes() {
  const context = useContext(NotesContext);

  if (!context) {
    throw new Error("useNotes debe utilizarse dentro de NotesProvider");
  }

  return context;
}
