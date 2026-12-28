import { useNotes } from "@/app/hooks/useNotes";
import { LayoutGrid, Star } from "lucide-react";

export function Tabs() {
  const { showFavoritesOnly, setShowFavoritesOnly } = useNotes();
  return (
    <div className="flex mt-1 justify-between items-center bg-slate-200 border text-xs border-slate-400 rounded py-2 px-2 ">
      <button
        type="button"
        onClick={() => setShowFavoritesOnly(false)}
        className="flex items-center gap-2"
      >
        <LayoutGrid
          className={`h-4 w-4 text-slate-400 bg-slate-100 cursor-pointer`}
        />
        <h2
          className={`cursor-pointer text-xs font-semibold  uppercase tracking-wider ${!showFavoritesOnly ? "text-slate-600" : "text-slate-400"}`}
        >
          All NOTES
        </h2>
      </button>
      <button
        type="button"
        onClick={() => setShowFavoritesOnly(true)}
        className={`cursor-pointer flex items-center gap-2 rounded px-2 py-1 text-xs `}
      >
        <Star
          className={`h-4 w-4 text-amber-500 ${
            showFavoritesOnly
              ? "font-medium  fill-amber-400"
              : " hover:bg-slate-100"
          }`}
        />
        <h2
          className={`text-xs font-semibold uppercase tracking-wider ${showFavoritesOnly ? "text-slate-600" : "text-slate-400"}`}
        >
          FAVORITES
        </h2>
      </button>
    </div>
  );
}
