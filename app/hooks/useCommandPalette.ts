"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CommandPaletteProps, PaletteItem } from "@/app/types";

interface UseCommandPaletteParams {
  notes: CommandPaletteProps["notes"];
  onOpenNote: CommandPaletteProps["onOpenNote"];
  onCreateNote: CommandPaletteProps["onCreateNote"];
  onShowFavorites: CommandPaletteProps["onShowFavorites"];
  onOpenCategoriesManager: CommandPaletteProps["onOpenCategoriesManager"];
}

interface ActionConfig {
  id: string;
  label: string;
  description: string;
  iconName: "plus" | "star" | "folder";
  color: string;
  run: () => void;
}

export function useCommandPalette({
  notes,
  onOpenNote,
  onCreateNote,
  onShowFavorites,
  onOpenCategoriesManager,
}: UseCommandPaletteParams) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [query, setQuery] = useState<string>("");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const openPalette = useCallback(() => {
    setIsOpen(true);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const closePalette = useCallback(() => {
    setIsOpen(false);
  }, []);

  const actionConfigs = useMemo<ActionConfig[]>(
    () => [
      {
        id: "create",
        label: "New note",
        description: "Create a note",
        iconName: "plus",
        color: "text-orange-400",
        run: onCreateNote,
      },
      {
        id: "favorites",
        label: "View favorites",
        description: "Filter favorite notes",
        iconName: "star",
        color: "text-orange-400",
        run: onShowFavorites,
      },
      {
        id: "admin-categories",
        label: "Categories Manager",
        description: "Manage categories",
        iconName: "folder",
        color: "text-orange-400",
        run: onOpenCategoriesManager,
      },
    ],
    [onCreateNote, onShowFavorites, onOpenCategoriesManager],
  );

  const items = useMemo<PaletteItem[]>(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();

    const matchingActions: PaletteItem[] = actionConfigs
      .filter((item) =>
        `${item.label} ${item.description}`
          .toLocaleLowerCase()
          .includes(normalizedQuery),
      )
      .map((item) => ({
        id: item.id,
        type: "action",
        label: item.label,
        description: item.description,
        iconName: item.iconName,
        color: item.color,
        run: item.run,
      }));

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
          label: note.title.trim() || "No title",
          description: snippet || "No content",
          iconName: "file",
          run: () => onOpenNote(note.id),
        };
      });

    return [...matchingActions, ...matchingNotes];
  }, [actionConfigs, notes, onOpenNote, query]);

  const executeItem = useCallback((item: PaletteItem) => {
    item.run();
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openPalette();
      }

      if (!isOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closePalette();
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
        executeItem(items[activeIndex]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, closePalette, executeItem, isOpen, items, openPalette]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  return {
    isOpen,
    query,
    setQuery,
    activeIndex,
    setActiveIndex,
    inputRef,
    items,
    openPalette,
    closePalette,
    executeItem,
  };
}
