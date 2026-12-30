"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { ModalType, Note, NoteVersion } from "../types";
import {
  createNote,
  getNotes,
  updateNote,
  deleteNote,
} from "../services/Notes";
import { useAuth } from "../hooks/useAuth";
import { createNoteVersion, getNoteVersions } from "../services/NoteVersions";

interface NotesContextValue {
  notes: Note[];
  setNotes: Dispatch<SetStateAction<Note[]>>;
  selectedNote: Note | null;
  setSelectedNote: Dispatch<SetStateAction<Note | null>>;
  selectedCategory: string;
  setSelectedCategory: Dispatch<SetStateAction<string>>;
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
  noteVersion: Record<string, NoteVersion[]>;
  setNoteVersion: Dispatch<SetStateAction<Record<string, NoteVersion[]>>>;
  showFavoritesOnly: boolean;
  setShowFavoritesOnly: Dispatch<SetStateAction<boolean>>;
  filteredNotes: Note[];
  handleNoteChange: (changes: Partial<Note>, save?: boolean) => Promise<void>;
  saveCurrentVersion: () => Promise<void>;
  handleOpenVersions: () => Promise<void>;
  resetNoteState: () => void;
  handleSelectNote: (note: Note) => Promise<void>;
  handleGoHome: () => Promise<void>;
  handleImproveWithAi: () => void;
  activeModal: ModalType;
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  selectedVersion: NoteVersion | null;
  setSelectedVersion: Dispatch<SetStateAction<NoteVersion | null>>;
  originalContent: { noteId: string; content: string } | null;
  setOriginalContent: Dispatch<
    SetStateAction<{ noteId: string; content: string } | null>
  >;
  showingDiff: boolean;
  setShowingDiff: Dispatch<SetStateAction<boolean>>;
  handleOpenCategoriesManager: () => void;
  handleDisconnect: () => void;
  handleRestoreOriginal: () => void;
  handleRestoreVersion: () => void;
  handleCreateNote: () => Promise<void>;
  handleConfirmImproveWithAi: () => Promise<void>;
  selectVersion: (version: NoteVersion) => void;
  handleDownload: () => void;
  noteToDelete: Note | null;
  setNoteToDelete: Dispatch<SetStateAction<Note | null>>;
  handleDeleteNote: () => void;
  confirmDeleteNote: () => Promise<void>;
  isSaving: boolean;
  saveError: string | null;
  clearSaveError: () => void;
}

export const NotesContext = createContext<NotesContextValue | undefined>(
  undefined,
);

interface NotesProviderProps {
  children: ReactNode;
}

const isNoteBlank = (note: Pick<Note, "title" | "content">): boolean => {
  const cleanTitle = note.title.trim();
  const cleanContent = note.content.replace(/<[^>]*>/g, "").trim();
  const isDefaultTitle =
    cleanTitle === "" || /^nueva nota\d*$/i.test(cleanTitle);
  return isDefaultTitle && cleanContent === "";
};
const isDraftNote = (noteId: string | number | null | undefined): boolean =>
  String(noteId ?? "").startsWith("draft-");

export function NotesProvider({ children }: NotesProviderProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const { user, loading } = useAuth();
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [noteVersion, setNoteVersion] = useState<Record<string, NoteVersion[]>>(
    {},
  );
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [selectedVersion, setSelectedVersion] = useState<NoteVersion | null>(
    null,
  );
  const [originalContent, setOriginalContent] = useState<{
    noteId: string;
    content: string;
  } | null>(null);
  const [showingDiff, setShowingDiff] = useState<boolean>(false);
  const [noteToDelete, setNoteToDelete] = useState<Note | null>(null);
  const selectedNoteRef = useRef<Note | null>(selectedNote);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const clearSaveError = useCallback(() => {
    setSaveError(null);
  }, []);

  selectedNoteRef.current = selectedNote;

  useEffect(() => {
    if (loading) return;
    if (!user?.id) {
      setNotes([]);
      setSelectedNote(null);
      return;
    }
    let active = true;
    const loadNotes = async () => {
      try {
        const data = await getNotes();
        if (active) {
          setNotes(data);
        }
      } catch (error) {
        setSaveError("Could not load notes.");
        console.error("Error loading notes:", error);
      }
    };
    loadNotes();
    return () => {
      active = false;
    };
  }, [user?.id, loading]);

  const resetNoteState = useCallback(() => {
    setOriginalContent(null);
    setSelectedVersion(null);
    setShowingDiff(false);
    setActiveModal(null);
  }, []);

  const persistOrDiscardNote = useCallback(
    async (note: Note): Promise<Note | null> => {
      if (!user) return note;
      if (isNoteBlank(note)) {
        setNotes((prev) => prev.filter((item) => item.id !== note.id));
        if (isDraftNote(note.id)) {
          return null;
        }
        try {
          await deleteNote(note.id);
        } catch (error) {
          console.error("Error deleting blank note:", error);
        }
        return null;
      }

      if (isDraftNote(note.id)) {
        const payload: Omit<Note, "id"> = {
          title: note.title,
          content: note.content,
          category: note.category,
          featured: note.featured,
          updatedAt: new Date().toISOString(),
        };
        try {
          const createdNote = await createNote(user.id, payload);
          setNotes((prev) =>
            prev.map((item) => (item.id === note.id ? createdNote : item)),
          );
          setSelectedNote((current) =>
            current?.id === note.id ? createdNote : current,
          );
          return createdNote;
        } catch (error) {
          setSaveError("Could not save changes. Your draft is still here.");
          console.error("Error creating note:", error);
          return note;
        }
      }

      try {
        await updateNote(note);
      } catch (error) {
        setSaveError("Could not save changes. Your draft is still here.");
        console.error("Error updating note:", error);
      }
      return note;
    },
    [user],
  );

  const handleSelectNote = useCallback(
    async (note: Note) => {
      const current = selectedNoteRef.current;
      if (current && current.id !== note.id) {
        await persistOrDiscardNote(current);
      }
      setSelectedNote(note);
      resetNoteState();
    },
    [persistOrDiscardNote, resetNoteState],
  );

  const handleGoHome = useCallback(async () => {
    const current = selectedNoteRef.current;
    if (current) {
      await persistOrDiscardNote(current);
    }
    resetNoteState();
    setSelectedNote(null);
    setSelectedCategory("all");
    setSearchQuery("");
    setShowFavoritesOnly(false);
  }, [persistOrDiscardNote, resetNoteState]);

  const handleNoteChange = useCallback(
    async (changes: Partial<Note>, save: boolean = true) => {
      const current = selectedNoteRef.current;
      if (!current) return;
      const updatedNote: Note = {
        ...current,
        ...changes,
        updatedAt: new Date().toISOString(),
      };
      setSelectedNote(updatedNote);
      setNotes((prev) =>
        prev.map((note) => (note.id === updatedNote.id ? updatedNote : note)),
      );
      if (!save) return;
      if (isDraftNote(updatedNote.id)) {
        if (!isNoteBlank(updatedNote)) {
          await persistOrDiscardNote(updatedNote);
        }
        return;
      }
      try {
        await updateNote(updatedNote);
      } catch (error) {
        console.error("Error updating note:", error);
      }
    },
    [persistOrDiscardNote],
  );

  const saveCurrentVersion = useCallback(async () => {
    const current = selectedNoteRef.current;
    if (!current || !user) return;
    if (isDraftNote(current.id) || isNoteBlank(current)) return;

    const versions = noteVersion[current.id] ?? [];
    if (versions[0]?.content === current.content) return;

    setSaveError(null);
    setIsSaving(true);

    try {
      await updateNote(current);
      await createNoteVersion(user.id, current.id, current.content);

      const version: NoteVersion = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        content: current.content,
        createdAt: new Date().toISOString(),
      };

      setNoteVersion((prev) => ({
        ...prev,
        [current.id]: [version, ...(prev[current.id] ?? [])],
      }));
    } catch (error) {
      console.error("Error guardando versión:", error);
      setSaveError("Could not save changes. Your draft is still here.");
    } finally {
      setIsSaving(false);
    }
  }, [noteVersion, user]);

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesCategory =
        selectedCategory === "all" || note.category === selectedCategory;
      const matchesSearch =
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFavorite = !showFavoritesOnly || note.featured;
      return matchesCategory && matchesSearch && matchesFavorite;
    });
  }, [notes, selectedCategory, searchQuery, showFavoritesOnly]);

  const handleOpenVersions = useCallback(async () => {
    const current = selectedNoteRef.current;
    if (!current || isDraftNote(current.id)) return;
    try {
      const versions = await getNoteVersions(current.id);
      setNoteVersion((prev) => ({ ...prev, [current.id]: versions }));
      setActiveModal("versions");
    } catch (error) {
      setSaveError("Could not load note versions.");
      console.error("Error cargando versiones:", error);
    }
  }, []);

  const handleImproveWithAi = useCallback(() => {
    if (!selectedNoteRef.current) return;
    resetNoteState();
    setActiveModal("aiConfirm");
  }, [resetNoteState]);

  const handleConfirmImproveWithAi = useCallback(async () => {
    const current = selectedNoteRef.current;
    if (!current) return;
    setOriginalContent({
      noteId: current.id,
      content: current.content,
    });
    setActiveModal(null);
    try {
      const response = await fetch("/api/improve-note", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: current.content,
        }),
      });
      if (!response.ok) {
        throw new Error("Error mejorando la nota");
      }
      const data: { content: string } = await response.json();
      await handleNoteChange({ content: data.content });
    } catch (error) {
      setSaveError("Could not improve the note. Your draft is still here.");
      console.error("Error mejorando nota:", error);
    }
  }, [handleNoteChange]);

  const handleCreateNote = useCallback(async () => {
    if (!user) return;
    const current = selectedNoteRef.current;
    if (current) {
      await persistOrDiscardNote(current);
    }
    resetNoteState();
    const draftNote: Note = {
      id: `draft-${Date.now()}`,
      title: "Nueva nota",
      content: "",
      category: "uncategorized",
      featured: false,
      updatedAt: new Date().toISOString(),
    };
    setNotes((prev) => [draftNote, ...prev]);
    setSelectedNote(draftNote);
  }, [persistOrDiscardNote, resetNoteState, user]);

  const handleRestoreOriginal = useCallback(() => {
    const current = selectedNoteRef.current;
    if (!current || !originalContent || originalContent.noteId !== current.id) {
      return;
    }
    const updatedNote: Note = {
      ...current,
      content: originalContent.content,
      updatedAt: new Date().toISOString(),
    };
    setSelectedNote(updatedNote);
    setNotes((prev) =>
      prev.map((note) => (note.id === updatedNote.id ? updatedNote : note)),
    );
    resetNoteState();
    if (!isDraftNote(updatedNote.id)) {
      void updateNote(updatedNote);
    }
  }, [originalContent, resetNoteState]);

  const handleDisconnect = useCallback(() => {
    setActiveModal("disconnect");
  }, []);

  const openHistoryDiff = useCallback((version: NoteVersion) => {
    setSelectedVersion(version);
    setShowingDiff(true);
  }, []);

  const selectVersion = useCallback(
    (version: NoteVersion) => {
      resetNoteState();
      openHistoryDiff(version);
    },
    [openHistoryDiff, resetNoteState],
  );

  const handleRestoreVersion = useCallback(() => {
    const current = selectedNoteRef.current;
    if (!current || !selectedVersion) return;
    const updatedNote: Note = {
      ...current,
      content: selectedVersion.content,
      updatedAt: new Date().toISOString(),
    };
    setSelectedNote(updatedNote);
    setNotes((prev) =>
      prev.map((note) => (note.id === updatedNote.id ? updatedNote : note)),
    );
    setSelectedVersion(null);
    setShowingDiff(false);
    if (!isDraftNote(updatedNote.id)) {
      void updateNote(updatedNote);
    }
  }, [selectedVersion]);

  const handleDownload = useCallback(() => {
    const current = selectedNoteRef.current;
    if (!current) return;
    const blob = new Blob([`${current.title}\n\n${current.content}`], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${current.title || "nota"}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, []);

  const handleOpenCategoriesManager = useCallback(() => {
    setActiveModal("admin-categories");
  }, []);

  const handleDeleteNote = useCallback(() => {
    if (selectedNoteRef.current) {
      setNoteToDelete(selectedNoteRef.current);
    }
  }, []);

  const confirmDeleteNote = useCallback(async () => {
    if (!noteToDelete) return;
    const target = noteToDelete;
    const remainingNotes = notes.filter((note) => note.id !== target.id);
    setNotes(remainingNotes);
    if (selectedNote?.id === target.id) {
      resetNoteState();
      setSelectedNote(remainingNotes[0] ?? null);
    }
    setNoteToDelete(null);
    if (!isDraftNote(target.id)) {
      try {
        await deleteNote(target.id);
      } catch (error) {
        setSaveError("Could not delete the note. Your draft is still here.");
        console.error("Error deleting note:", error);
      }
    }
  }, [noteToDelete, notes, resetNoteState, selectedNote?.id]);

  const value: NotesContextValue = {
    notes,
    setNotes,
    selectedNote,
    setSelectedNote,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    noteToDelete,
    setNoteToDelete,
    noteVersion,
    setNoteVersion,
    selectedVersion,
    setSelectedVersion,
    originalContent,
    setOriginalContent,
    showFavoritesOnly,
    setShowFavoritesOnly,
    filteredNotes,
    handleNoteChange,
    saveCurrentVersion,
    handleOpenVersions,
    resetNoteState,
    handleSelectNote,
    handleGoHome,
    handleOpenCategoriesManager,
    handleDisconnect,
    handleDeleteNote,
    handleRestoreOriginal,
    handleRestoreVersion,
    handleCreateNote,
    handleConfirmImproveWithAi,
    selectVersion,
    confirmDeleteNote,
    handleDownload,
    handleImproveWithAi,
    activeModal,
    setActiveModal,
    showingDiff,
    setShowingDiff,
    saveError,
    isSaving,
    clearSaveError,
  };

  return (
    <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
  );
}
