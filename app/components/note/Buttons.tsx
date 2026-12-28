import { useNotes } from "@/app/hooks/useNotes";
import {
  Sparkles,
  Star,
  FileDiff,
  Download,
  Folder,
  Trash,
} from "lucide-react";

export function Buttons() {
  const {
    selectedNote,
    handleNoteChange,
    handleOpenVersions,
    handleDeleteNote,
    handleOpenCategoriesManager,
    handleDownload,
    handleImproveWithAi,
  } = useNotes();

  if (!selectedNote) return null;

  return (
    <div className="ml-4 flex items-center gap-1 text-slate-400 p-2">
      <button
        type="button"
        onClick={() => handleNoteChange({ featured: !selectedNote.featured })}
        className="cursor-pointer p-1.5 border border-slate-400 rounded hover:bg-slate-200  hover:text-slate-50"
      >
        <Star
          className={`shrink-0 ${selectedNote.featured ? "fill-amber-400 text-amber-500" : "text-amber-400"}`}
          size={17}
        />
      </button>

      <button
        type="button"
        onClick={handleImproveWithAi}
        disabled={!selectedNote.content}
        className="cursor-pointer p-1.5 border border-slate-400 rounded hover:bg-slate-200  hover:text-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Sparkles className="shrink-0 text-orange-400" size={17} />
      </button>

      <button
        type="button"
        onClick={handleOpenVersions}
        className="cursor-pointer p-1.5 border border-slate-400 rounded hover:bg-slate-200 hover:text-slate-500"
      >
        <FileDiff className={`shrink-0`} size={17} />
      </button>

      <button
        type="button"
        onClick={handleDownload}
        className="cursor-pointer p-1.5 border border-slate-400 rounded hover:bg-slate-200 hover:text-slate-500"
      >
        <Download className={`shrink-0`} size={17} />
      </button>

      <button
        type="button"
        onClick={handleOpenCategoriesManager}
        className="cursor-pointer p-1.5 border border-slate-400 rounded hover:bg-slate-200 hover:text-slate-500"
      >
        <Folder className={`shrink-0`} size={17} />
      </button>

      <button
        type="button"
        onClick={handleDeleteNote}
        className="cursor-pointer p-1.5 border border-slate-400 rounded hover:bg-slate-200 hover:text-red-800"
      >
        <Trash className={`shrink-0 text-red-400`} size={17} />
      </button>
    </div>
  );
}
