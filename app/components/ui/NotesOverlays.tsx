import { LogOut, Trash } from "lucide-react";
import { VersionsNotes } from "../modals/VersionsNotes";
import { AiConfirm } from "../modals/AiConfirm";
import ConfirmDialog from "./ConfirmDialog";
import { useNotes } from "../../hooks/useNotes";
import CommandPalette from "./CommandPalette";
import { CategoriesManager } from "../modals/CategoriesManager";
import { useAuth } from "@/app/hooks/useAuth";
import { useCategories } from "@/app/hooks/useCategories";
export function NotesOverlays() {
  const {
    selectedNote,
    activeModal,
    setActiveModal,
    pendingNoteDelete,
    setPendingNoteDelete,
    confirmDeleteNote,
    notes,
    handleSelectNote,
    handleCreateNote,
    setShowFavoritesOnly,
    handleOpenCategoriesManager,
  } = useNotes();
  const { user, logout } = useAuth();
  const { handleConfirmDeleteItem, setDeletingItem, deletingItem } =
    useCategories();

  const handleLogout = async () => {
    try {
      if (user) {
        await logout();
      }
      setActiveModal(null);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      {activeModal === "aiConfirm" && <AiConfirm />}

      {activeModal === "versions" && selectedNote && <VersionsNotes />}

      {activeModal === "disconnect" && (
        <ConfirmDialog
          title="Close session?"
          description="Are you sure you want to sign out?"
          icon={<LogOut className="h-5 w-5" />}
          confirmLabel="Logout"
          onCancel={() => setActiveModal(null)}
          onConfirm={handleLogout}
        />
      )}

      {activeModal === "admin-categories" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 p-4 backdrop-blur-[1px]">
          <CategoriesManager />
        </div>
      )}

      {activeModal === "delete-category" && deletingItem && (
        <ConfirmDialog
          title="Delete category?"
          description="Are you sure you want to delete this category?"
          icon={<Trash className="h-5 w-5" />}
          confirmLabel="Delete"
          onCancel={() => {
            setDeletingItem(null);
            setActiveModal(null);
          }}
          onConfirm={handleConfirmDeleteItem}
        />
      )}

      {pendingNoteDelete && (
        <ConfirmDialog
          title="¿Eliminar nota?"
          description={
            <>
              ¿Estás seguro de que deseas eliminar{" "}
              <span className="font-medium text-slate-700">
                {pendingNoteDelete.title || "esta nota"}
              </span>
              ? Esta acción no se puede deshacer.
            </>
          }
          icon={<Trash className="h-5 w-5" />}
          confirmLabel="Eliminar"
          onCancel={() => setPendingNoteDelete(null)}
          onConfirm={confirmDeleteNote}
        />
      )}

      <CommandPalette
        notes={notes}
        onOpenNote={(noteId) => {
          const note = notes.find((item) => item.id === noteId);
          if (note) handleSelectNote(note);
        }}
        onCreateNote={handleCreateNote}
        onShowFavorites={() => setShowFavoritesOnly(true)}
        onOpenCategoriesManager={handleOpenCategoriesManager}
      />
    </>
  );
}
