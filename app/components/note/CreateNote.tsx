import { useNotes } from "@/app/hooks/useNotes";
import { Plus } from "lucide-react";

export function CreateNote() {
  const { handleCreateNote } = useNotes();
  return (
    <button
      type="button"
      onClick={handleCreateNote}
      title="Create note"
      className="absolute cursor-pointer bottom-6 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-orange-400 text-slate-100 shadow-sm t hover:bg-orange-500 hover:text-slate-50 hover:scale-120 transition-transform"
    >
      <Plus className="h-6 w-6" />
    </button>
  );
}
