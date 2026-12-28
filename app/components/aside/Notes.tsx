import { useNotes } from "@/app/hooks/useNotes";
import { Folder, Star } from "lucide-react";

export function Notes() {
  const { filteredNotes, handleSelectNote, handleCreateNote, selectedNote } =
    useNotes();
  return (
    <nav className="mt-4 border-t border-slate-300 pt-2 flex-1 space-y-0.5 overflow-y-auto mx-4 pb-4 min-w-0">
      {filteredNotes.length === 0 ? (
        <p className="px-2 py-4 text-center text-sm text-slate-500">
          No notes were found,
          <button
            type="button"
            onClick={handleCreateNote}
            className="ml-2 cursor-pointer "
          >
            why not add one?
          </button>
        </p>
      ) : (
        filteredNotes.map((note) => {
          return (
            <button
              key={note.id}
              type="button"
              onClick={() => handleSelectNote(note)}
              className={`cursor-pointer flex items-center gap-2 w-52 rounded pl-2 py-2 text-left text-sm transition-colors ${
                selectedNote?.id === note.id
                  ? "bg-indigo-500 font-medium text-slate-200"
                  : "text-slate-600 hover:bg-indigo-200/60"
              }`}
            >
              {note.featured ? (
                <Star
                  className={`shrink-0 h-4 w-4 ${note.featured ? "fill-amber-400 text-amber-500" : ""}`}
                />
              ) : (
                <Folder className="shrink-0 h-4 w-4 text-slate-400 " />
              )}
              <span className="min-w-0 truncate">{note.title}</span>
            </button>
          );
        })
      )}
    </nav>
  );
}
