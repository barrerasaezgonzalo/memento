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
export type PendingDelete = {
  type: "categories";
  value: string;
  affectedNotes: number;
};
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
