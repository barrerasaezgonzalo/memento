import { useNotes } from "@/app/hooks/useNotes";
import { Search as SearchIcon, X } from "lucide-react";

export function Search() {
  const { searchQuery, setSearchQuery } = useNotes();
  return (
    <div className="relative mt-2">
      <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search notes..."
        className="w-full rounded border border-slate-400 bg-white py-2 pl-8 pr-3 text-sm text-slate-500 placeholder-slate-500 outline-none transition-all focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
      />
      <div className="absolute right-6 top-4 h-3 w-15 -translate-y-1/2 text-slate-400 text-xs space-x-0.5">
        <kbd className="rounded border border-slate-300 bg-slate-200 px-1.5 py-0.5 font-mono text-xs text-slate-500">
          Ctrl
        </kbd>
        <span>+</span>
        <kbd className="rounded border border-slate-300 bg-slate-200 px-1.5 py-0.5 font-mono text-xs text-slate-500">
          K
        </kbd>
      </div>
      {searchQuery && (
        <X
          onClick={() => setSearchQuery("")}
          className="absolute right-22 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 cursor-pointer"
        />
      )}
    </div>
  );
}
