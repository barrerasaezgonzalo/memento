"use client";

import { createContext, useEffect, useState, type ReactNode } from "react";
import type { Dispatch, SetStateAction } from "react";
import { Category, EditableItem } from "../types";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../services/Categories";
import { useAuth } from "../hooks/useAuth";
import { useNotes } from "../hooks/useNotes";

interface CategoriesContextValue {
  categories: Category[];
  setCategories: Dispatch<SetStateAction<Category[]>>;
  editingItem: EditableItem | null;
  setEditingItem: Dispatch<SetStateAction<EditableItem | null>>;
  newItemName: string;
  setNewItemName: Dispatch<SetStateAction<string>>;
  categoryError: string | null;
  clearCategoryError: () => void;
  handleSaveItem: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
  handleAddItem: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
  handleEditItem: (item: Category) => void;
  cancelEditingItem: () => void;
  handleDeleteItem: (item: Category) => void;
  handleConfirmDeleteItem: () => Promise<void>;
  deletingItem: Category | null;
  setDeletingItem: Dispatch<SetStateAction<Category | null>>;
}

export const CategoriesContext = createContext<
  CategoriesContextValue | undefined
>(undefined);

interface CategoriesProviderProps {
  children: ReactNode;
}

export function CategoriesProvider({ children }: CategoriesProviderProps) {
  const { user, loading } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [editingItem, setEditingItem] = useState<EditableItem | null>(null);
  const [newItemName, setNewItemName] = useState<string>("");
  const [categoryError, setCategoryError] = useState<string | null>(null);
  const [deletingItem, setDeletingItem] = useState<Category | null>(null);
  const { setActiveModal, setNotes, setSelectedNote } = useNotes();

  const clearCategoryError = () => {
    setCategoryError(null);
  };

  useEffect(() => {
    if (loading) return;
    if (!user?.id) {
      setCategories([]);
      return;
    }
    let active = true;
    const loadCategories = async () => {
      try {
        const data = await getCategories(user.id);
        if (active) {
          setCategories(data);
        }
      } catch (error) {
        console.error("Error loading notes:", error);
      }
    };
    loadCategories();
    return () => {
      active = false;
    };
  }, [user?.id, loading]);

  const handleEditItem = (item: Category) => {
    if (item.name === "uncategorized") return;

    setCategoryError(null);
    setEditingItem({
      type: "categories",
      value: item.name,
      id: item.id,
    });

    setNewItemName(item.name);
  };

  const handleAddItem = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!user?.id) return;

    const trimmed = newItemName.trim().toLowerCase();
    if (!trimmed) {
      setCategoryError("Enter a category name.");
      return;
    }

    const exists = categories.some(
      (item) => item.name.toLowerCase() === trimmed,
    );

    if (exists) {
      setCategoryError("Category already exists.");
      return;
    }

    setCategoryError(null);

    try {
      const newCategory = await createCategory(user.id, trimmed);
      setCategories((prev) => [...prev, newCategory]);
      setNewItemName("");
    } catch (error) {
      console.error("Error creating category:", error);
      setCategoryError("Could not create category.");
    }
  };

  const cancelEditingItem = () => {
    setEditingItem(null);
    setNewItemName("");
    setCategoryError(null);
  };

  const handleSaveItem = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!editingItem || !user?.id) return;

    const trimmed = newItemName.trim().toLowerCase();
    if (!trimmed) {
      setCategoryError("Enter a category name.");
      return;
    }

    const exists = categories.some(
      (item) =>
        item.id !== editingItem.id && item.name.toLowerCase() === trimmed,
    );

    if (exists) {
      setCategoryError("Category already exists.");
      return;
    }

    setCategoryError(null);

    try {
      await updateCategory(editingItem.id, user.id, trimmed);

      setCategories((prev) =>
        prev.map((item) =>
          item.id === editingItem.id ? { ...item, name: trimmed } : item,
        ),
      );

      cancelEditingItem();
    } catch (error) {
      console.error("Error updating category:", error);
      setCategoryError("Could not update category.");
    }
  };

  const handleDeleteItem = (item: Category) => {
    if (item.name === "uncategorized") return;
    setCategoryError(null);
    setDeletingItem(item);
    setActiveModal("delete-category");
  };

  const handleConfirmDeleteItem = async () => {
    if (!deletingItem || !user?.id) return;

    try {
      await deleteCategory(deletingItem.id, user.id);

      setNotes((prev) =>
        prev.map((note) =>
          note.category === deletingItem.name
            ? { ...note, category: "uncategorized" }
            : note,
        ),
      );

      setSelectedNote((prev) =>
        prev?.category === deletingItem.name
          ? { ...prev, category: "uncategorized" }
          : prev,
      );

      setCategories((prev) =>
        prev.filter((item) => item.id !== deletingItem.id),
      );

      setDeletingItem(null);
    } catch (error) {
      console.error("Error deleting category:", error);
      setCategoryError("Could not delete category.");
    }
  };

  const value: CategoriesContextValue = {
    categories,
    setCategories,
    editingItem,
    setEditingItem,
    newItemName,
    setNewItemName,
    categoryError,
    clearCategoryError,
    handleEditItem,
    handleAddItem,
    handleSaveItem,
    cancelEditingItem,
    deletingItem,
    setDeletingItem,
    handleDeleteItem,
    handleConfirmDeleteItem,
  };

  return (
    <CategoriesContext.Provider value={value}>
      {children}
    </CategoriesContext.Provider>
  );
}
