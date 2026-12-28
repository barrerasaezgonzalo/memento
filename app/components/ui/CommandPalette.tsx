"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { FileText, Plus, Search, Folder, Star, X } from "lucide-react";

interface PaletteNote {
  id: string;
  title: string;
  content: string;
}

interface CommandPaletteProps {
  notes: PaletteNote[];
  onOpenNote: (noteId: string) => void;
  onCreateNote: () => void;
  onShowFavorites: () => void;
  onOpenCategoriesManager: () => void;
}

type PaletteItem =
  | {
      id: string;
      type: "action";
      label: string;
      description: string;
      icon: React.ReactNode;
      run: () => void;
    }
  | {
      id: string;
      type: "note";
      label: string;
      description: string;
      icon: React.ReactNode;
      run: () => void;
    };

const CommandPalette: React.FC<CommandPaletteProps> = ({
  notes,
  onOpenNote,
  onCreateNote,
  onShowFavorites,
  onOpenCategoriesManager,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [query, setQuery] = useState<string>("");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const actions: PaletteItem[] = [
      {
        id: "create",
        type: "action",
        label: "Nueva nota",
        description: "Crear una nota",
        icon: <Plus className="h-4 w-4" />,
        run: onCreateNote,
      },
      {
        id: "favorites",
        type: "action",
        label: "Ver favoritas",
        description: "Filtrar notas favoritas",
        icon: <Star className="h-4 w-4" />,
        run: onShowFavorites,
      },
      {
        id: "admin-categories",
        type: "action",
        label: "Categories Manager",
        description: "Administrar categorías",
        icon: <Folder className="h-4 w-4" />,
        run: onOpenCategoriesManager,
      },
    ];

    const matchingActions = actions.filter((item) =>
      `${item.label} ${item.description}`
        .toLocaleLowerCase()
        .includes(normalizedQuery),
    );

    const matchingNotes: PaletteItem[] = notes
      .filter((note) =>
        `${note.title} ${note.content}`
          .toLocaleLowerCase()
          .includes(normalizedQuery),
      )
      .map((note) => {
        const content = note.content.replace(/\s+/g, " ").trim();
        const matchIndex = content.toLocaleLowerCase().indexOf(normalizedQuery);
        const snippet =
          normalizedQuery && matchIndex >= 0
            ? `…${content.slice(Math.max(0, matchIndex - 35), matchIndex + 85)}…`
            : content.slice(0, 110);

        return {
          id: `note-${note.id}`,
          type: "note",
          label: note.title.trim() || "Sin título",
          description: snippet || "Sin contenido",
          icon: <FileText className="h-4 w-4" />,
          run: () => onOpenNote(note.id),
        };
      });

    return [...matchingActions, ...matchingNotes];
  }, [
    query,
    notes,
    onOpenNote,
    onCreateNote,
    onShowFavorites,
    onOpenCategoriesManager,
  ]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen(true);
        setQuery("");
        setActiveIndex(0);
      }

      if (!isOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((current) =>
          Math.min(current + 1, Math.max(items.length - 1, 0)),
        );
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((current) => Math.max(current - 1, 0));
      } else if (event.key === "Enter" && items[activeIndex]) {
        event.preventDefault();
        items[activeIndex].run();
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, items, activeIndex]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-100 flex items-start justify-center bg-slate-950/30 px-4 pt-[15vh]"
      onMouseDown={() => setIsOpen(false)}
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
            placeholder="Buscar acciones o notas por título y contenido..."
            className="h-14 min-w-0 flex-1 bg-transparent text-base text-slate-800 outline-none placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            title="Cerrar"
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
                  onClick={() => {
                    item.run();
                    setIsOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-start gap-3 rounded px-3 py-3 text-left ${activeIndex === index ? "bg-slate-100" : "hover:bg-slate-50"}`}
                >
                  <span className="mt-0.5 text-slate-500">{item.icon}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-slate-800">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block truncate text-sm text-slate-500">
                      {item.description}
                    </span>
                  </span>
                  <span className="pt-0.5 text-xs text-slate-400">
                    {item.type === "note" ? "Nota" : "Acción"}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="px-3 py-8 text-center text-sm text-slate-500">
              No se encontraron resultados.
            </p>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-2 text-xs text-slate-400">
          <span>↑ ↓ para navegar · Enter para abrir</span>
          <span>Esc para cerrar</span>
        </div>
      </section>
    </div>
  );
};

export default CommandPalette;
