import { ReactNode } from "react";

export interface Note {
  id: string;
  title: string;
  content: string;
  category: string;
  featured: boolean;
  updatedAt: string;
}

export interface DatabaseNote {
  id: string;
  user_id: string;
  title: string;
  content: string;
  category: string;
  featured: boolean;
  updated_at: string;
}

export interface Category {
  id: number;
  userId: string;
  name: string;
  createdAt: string;
}

export interface DatabaseCategory {
  id: number;
  user_id: string;
  name: string;
  created_at: string;
}

export type EditableItem = { type: "categories"; value: string; id: number };
export type NoteVersion = { id: string; content: string; createdAt: string };
export type ModalType =
  | "aiConfirm"
  | "admin-categories"
  | "disconnect"
  | "versions"
  | "delete-category"
  | null;

export interface ConfirmDialogProps {
  title: string;
  description: ReactNode;
  icon: ReactNode;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

interface PaletteNote {
  id: string;
  title: string;
  content: string;
}

export interface CommandPaletteProps {
  notes: PaletteNote[];
  onOpenNote: (noteId: string) => void;
  onCreateNote: () => void;
  onShowFavorites: () => void;
  onOpenCategoriesManager: () => void;
}

export type PaletteItem =
  | {
      id: string;
      type: "action";
      label: string;
      description: string;
      iconName: React.ReactNode;
      run: () => void;
      color?: string;
    }
  | {
      id: string;
      type: "note";
      label: string;
      description: string;
      iconName: React.ReactNode;
      run: () => void;
      color?: string;
    };
