"use client";

import { useContext } from "react";
import { CategoriesContext } from "../providers/CategoriesContext";

export function useCategories() {
  const context = useContext(CategoriesContext);

  if (!context) {
    throw new Error(
      "useCategories debe utilizarse dentro de CategoriesProvider",
    );
  }

  return context;
}
