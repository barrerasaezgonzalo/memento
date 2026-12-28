import { useCategories } from "@/app/hooks/useCategories";
import { useNotes } from "@/app/hooks/useNotes";
import { ChevronDown, Folder } from "lucide-react";

export function Metadata() {
  const { selectedNote, handleNoteChange } = useNotes();
  const { categories } = useCategories();
  if (!selectedNote) return null;

  return (
    <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 bg-slate-200/40 px-6 py-2 text-sm">
      <div className="flex items-center gap-1.5">
        <div className="relative flex items-center gap-2">
          <Folder size={20} className="shrink-0 text-slate-400" />
          <select
            value={selectedNote.category}
            onChange={(e) => handleNoteChange({ category: e.target.value })}
            className="w-full cursor-pointer appearance-none rounded border border-slate-400 bg-white px-3 py-1 pr-8 text-sm font-medium text-slate-500 shadow-sm outline-none transition-all focus:border-slate-400 focus:ring-2 focus:ring-slate-200 capitalize"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1 h-4 w-4 translate-y-1 text-slate-400" />
        </div>
      </div>
    </div>
  );
}
