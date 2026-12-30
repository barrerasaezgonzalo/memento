"use client";

import { useNotes } from "@/app/hooks/useNotes";
import { useEffect } from "react";

export function SaveErrorToast() {
  const { saveError, clearSaveError, saveCurrentVersion, isSaving } =
    useNotes();

  useEffect(() => {
    if (!saveError) return;

    const timer = setTimeout(() => {
      clearSaveError();
    }, 5000);

    return () => clearTimeout(timer);
  }, [saveError, clearSaveError]);

  if (!saveError) return null;
  return (
    <div
      role="alert"
      className="fixed right-5 top-15 z-70 flex items-center gap-3 rounded border border-red-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-lg"
    >
      <span className="text-red-600">{saveError}</span>
      <button
        type="button"
        disabled={isSaving}
        onClick={() => void saveCurrentVersion()}
        className="cursor-pointer rounded bg-red-600 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-red-700 disabled:opacity-50"
      >
        Retry
      </button>
      <button
        type="button"
        onClick={clearSaveError}
        className="cursor-pointer text-xs font-medium text-slate-500 hover:text-slate-700"
      >
        Dismiss
      </button>
    </div>
  );
}
