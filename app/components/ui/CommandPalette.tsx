"use client";

import React from "react";
import { FileText, Folder, Plus, Search, Star, X } from "lucide-react";
import { useCommandPalette } from "@/app/hooks/useCommandPalette";
import { CommandPaletteProps, PaletteItem } from "@/app/types";

function renderItemIcon(item: PaletteItem): React.ReactNode {
  switch (item.iconName) {
    case "plus":
      return <Plus className="h-4 w-4" />;
    case "star":
      return <Star className="h-4 w-4" />;
    case "folder":
      return <Folder className="h-4 w-4" />;
    default:
      return <FileText className="h-4 w-4" />;
  }
}

const CommandPalette: React.FC<CommandPaletteProps> = ({
  notes,
  onOpenNote,
  onCreateNote,
  onShowFavorites,
  onOpenCategoriesManager,
}) => {
  const {
    isOpen,
    query,
    setQuery,
    activeIndex,
    setActiveIndex,
    inputRef,
    items,
    closePalette,
    executeItem,
  } = useCommandPalette({
    notes,
    onOpenNote,
    onCreateNote,
    onShowFavorites,
    onOpenCategoriesManager,
  });

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-100 flex items-start justify-center bg-slate-950/30 px-4 pt-[15vh]"
      onMouseDown={closePalette}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        className="w-full max-w-xl overflow-hidden rounded border border-slate-200 bg-white shadow-2xl"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search actions or notes by title and content..."
            className="h-14 min-w-0 flex-1 bg-transparent text-base text-slate-800 outline-none placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={closePalette}
            title="Close"
            className="cursor-pointer text-slate-400 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {items.length > 0 ? (
            <div className="space-y-1">
              {items.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => executeItem(item)}
                  className={`flex w-full cursor-pointer items-start gap-3 rounded px-3 py-3 text-left ${activeIndex === index ? "bg-slate-100" : "hover:bg-slate-50"}`}
                >
                  <span className={`mt-0.5 ${item.color || "text-slate-500"}`}>
                    {renderItemIcon(item)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-slate-800">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block truncate text-sm text-slate-500">
                      {item.description}
                    </span>
                  </span>
                  <span className="pt-0.5 text-xs text-slate-400">
                    {item.type === "note" ? "Note" : "Action"}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="px-3 py-8 text-center text-sm text-slate-500">
              No results found.
            </p>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-2 text-xs text-slate-400">
          <span>↑ ↓ To navigate · Enter to open</span>
          <span>Esc to close</span>
        </div>
      </section>
    </div>
  );
};

export default CommandPalette;
