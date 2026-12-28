"use client";

import {
  createContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Dispatch, SetStateAction } from "react";
import { ModalType, Note, NoteVersion } from "../types";
import { createNote, getNotes, updateNote } from "../services/Notes";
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
  handleSelectNote: (note: Note) => void;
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
  handleConfirmImproveWithAi: () => void;
  selectVersion: (version: NoteVersion) => void;
  handleDownload: () => void;

  pendingNoteDelete: Note | null;
  setPendingNoteDelete: Dispatch<SetStateAction<Note | null>>;
  handleDeleteNote: () => void;
  confirmDeleteNote: () => void;
}

export const NotesContext = createContext<NotesContextValue | undefined>(
  undefined,
);

interface NotesProviderProps {
  children: ReactNode;
}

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
  4;
  const [showingDiff, setShowingDiff] = useState<boolean>(false);

  const [pendingNoteDelete, setPendingNoteDelete] = useState<Note | null>(null);

  // Carga las notas de Supabase cuando el usuario está autenticado.
  useEffect(() => {
    if (loading) return;
    if (!user?.id) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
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
        console.error("Error loading notes:", error);
      }
    };
    loadNotes();
    return () => {
      active = false;
    };
  }, [user?.id, loading]);

  // Limpia los estados temporales relacionados con la nota seleccionada.
  const resetNoteState = () => {
    setOriginalContent(null);
    setSelectedVersion(null);
    setActiveModal(null);
  };

  // Selecciona una nota y limpia los estados temporales anteriores.
  const handleSelectNote = (note: Note) => {
    setSelectedNote(note);
    resetNoteState();
  };

  // Actualiza los campos de la nota y opcionalmente guarda los cambios en Supabase.
  const handleNoteChange = async (
    changes: Partial<Note>,
    save: boolean = true,
  ) => {
    if (!selectedNote) return;
    const updatedNote = {
      ...selectedNote,
      ...changes,
    };
    setSelectedNote(updatedNote);
    setNotes((prev) =>
      prev.map((note) => (note.id === updatedNote.id ? updatedNote : note)),
    );
    if (save) {
      try {
        await updateNote(updatedNote);
      } catch (error) {
        console.error("Error updating note:", error);
      }
    }
  };

  // Guarda una nueva versión del contenido de la nota y actualiza su historial.
  const saveCurrentVersion = async () => {
    if (!selectedNote || !user) return;
    const versions = noteVersion[selectedNote.id] ?? [];
    if (versions[0]?.content === selectedNote.content) return;
    try {
      await createNoteVersion(user.id, selectedNote.id, selectedNote.content);
      const version: NoteVersion = {
        id: Date.now().toString(),
        content: selectedNote.content,
        createdAt: new Date().toISOString(),
      };
      setNoteVersion((prev) => ({
        ...prev,
        [selectedNote.id]: [version, ...(prev[selectedNote.id] ?? [])],
      }));
      await updateNote(selectedNote);
    } catch (error) {
      console.error("Error guardando versión:", error);
    }
  };

  // Filtra las notas según la categoría, búsqueda y favoritos seleccionados.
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

  // Carga el historial de versiones de la nota seleccionada y abre su modal.
  const handleOpenVersions = async () => {
    if (!selectedNote) return;
    try {
      const versions = await getNoteVersions(selectedNote.id);
      setNoteVersion((prev) => ({
        ...prev,
        [selectedNote.id]: versions,
      }));
      setActiveModal("versions");
    } catch (error) {
      console.error("Error cargando versiones:", error);
    }
  };

  // Prepara la nota seleccionada para iniciar el proceso de mejora con IA.
  const handleImproveWithAi = () => {
    if (!selectedNote) return;
    resetNoteState();
    setActiveModal("aiConfirm");
  };

  // Confirma la mejora de la nota con IA.
  const handleConfirmImproveWithAi = async () => {
    if (!selectedNote) return;
    setOriginalContent({
      noteId: selectedNote.id,
      content: selectedNote.content,
    });
    setActiveModal(null);
    try {
      const response = await fetch("/api/improve-note", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: selectedNote.content,
        }),
      });
      if (!response.ok) {
        throw new Error("Error mejorando la nota");
      }
      const data: { content: string } = await response.json();
      await handleNoteChange({ content: data.content });
    } catch (error) {
      console.error("Error mejorando nota:", error);
    }
  };

  // Crea una nueva nota.
  const handleCreateNote = async () => {
    if (!user) return;
    resetNoteState();
    const newCategory = "uncategorized";
    const newNote: Omit<Note, "id"> = {
      title: "Nueva nota",
      content: "",
      category: newCategory,
      featured: false,
      updatedAt: new Date().toISOString(),
    };
    try {
      const createdNote = await createNote(user.id, newNote);
      setNotes((prev) => [createdNote, ...prev]);
      setSelectedNote(createdNote);
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

  // Restaura el contenido original de la nota.
  const handleRestoreOriginal = () => {
    if (
      !selectedNote ||
      !originalContent ||
      originalContent.noteId !== selectedNote.id
    )
      return;
    const updatedNote = {
      ...selectedNote,
      content: originalContent.content,
    };
    setSelectedNote(updatedNote);
    setNotes((prev) =>
      prev.map((note) => (note.id === updatedNote.id ? updatedNote : note)),
    );
    resetNoteState();
  };

  // Maneja la desconexión del usuario.
  const handleDisconnect = () => {
    setActiveModal("disconnect");
  };

  // Selecciona una versión de la nota para comparar.
  const selectVersion = (version: NoteVersion) => {
    resetNoteState();
    openHistoryDiff(version);
  };

  // Abrir comparación
  const openHistoryDiff = (version: NoteVersion) => {
    setSelectedVersion(version);
    setShowingDiff(true);
  };

  // Restaura la versión seleccionada de la nota.
  const handleRestoreVersion = () => {
    if (!selectedNote || !selectedVersion) return;
    const updatedNote = {
      ...selectedNote,
      content: selectedVersion.content,
    };
    setSelectedNote(updatedNote);
    setNotes((prev) =>
      prev.map((note) => (note.id === updatedNote.id ? updatedNote : note)),
    );
    setSelectedVersion(null);
    setShowingDiff(false);
  };

  // Descarga el contenido de la nota seleccionada.
  const handleDownload = () => {
    if (!selectedNote) return;
    const blob = new Blob(
      [`${selectedNote.title}\n\n${selectedNote.content}`],
      { type: "text/plain;charset=utf-8" },
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${selectedNote.title || "nota"}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Abre el modal de configuración.
  const handleOpenCategoriesManager = () => {
    setActiveModal("admin-categories");
  };

  const handleDeleteNote = () => {
    if (selectedNote) {
      setPendingNoteDelete(selectedNote);
    }
  };

  const confirmDeleteNote = () => {
    if (!pendingNoteDelete) return;

    const remainingNotes = notes.filter(
      (note) => note.id !== pendingNoteDelete.id,
    );

    setNotes(remainingNotes);

    if (selectedNote?.id === pendingNoteDelete.id) {
      resetNoteState();
      setSelectedNote(remainingNotes[0] ?? null);
    }

    setPendingNoteDelete(null);
  };

  const value: NotesContextValue = {
    notes,
    setNotes,
    selectedNote,
    setSelectedNote,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    pendingNoteDelete,
    setPendingNoteDelete,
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
  };

  return (
    <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
  );
}
