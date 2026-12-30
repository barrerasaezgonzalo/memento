import { Folder, Hash, Pencil, Trash } from "lucide-react";
import { useNotes } from "../../hooks/useNotes";
import { useCategories } from "@/app/hooks/useCategories";

export function CategoriesManager() {
  const { setActiveModal } = useNotes();
  const {
    categories,
    handleEditItem,
    cancelEditingItem,
    editingItem,
    handleAddItem,
    handleSaveItem,
    newItemName,
    setNewItemName,
    handleDeleteItem,
    categoryError,
    clearCategoryError,
  } = useCategories();

  return (
    <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl z-50">
      <div className="flex items-start gap-3 p-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-violet-50 text-violet-600">
          <Folder className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <h3
            id="ai-confirm-dialog-title"
            className="text-base font-semibold text-slate-800"
          >
            Categories Manager
          </h3>
          <p className="mb-4 text-sm text-slate-500">
            Organize your notes with custom categories.
          </p>
          <div className="mt-1 text-sm text-slate-500">
            <form
              onSubmit={editingItem ? handleSaveItem : handleAddItem}
              className="flex items-start gap-2"
            >
              <div className="flex flex-col  w-full">
                <input
                  type="text"
                  value={newItemName}
                  onChange={(e) => {
                    setNewItemName(e.target.value);
                    if (categoryError) {
                      clearCategoryError();
                    }
                  }}
                  placeholder={editingItem ? "Edit name..." : "New category..."}
                  className="min-w-0 flex-1 rounded border border-slate-100 bg-slate-50 px-3 py-2 text-sm text-slate-700 outline-none transition-all focus:border-slate-400 focus:bg-white focus:ring-2 focus:ring-slate-200 capitalize"
                />
                {categoryError && (
                  <p className="mt-1.5 text-xs text-red-600">{categoryError}</p>
                )}
              </div>
              <button
                type="submit"
                className="cursor-pointer rounded bg-violet-500 px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-violet-600"
              >
                {editingItem ? "Save" : "Add"}
              </button>

              {editingItem && (
                <button
                  type="button"
                  onClick={cancelEditingItem}
                  className="cursor-pointer rounded border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
                >
                  Cancel
                </button>
              )}
            </form>

            <ul className="mt-4 max-h-128 space-y-1.5 overflow-y-auto">
              {categories.map((category) => (
                <li
                  key={category.id}
                  className="flex items-center justify-between rounded border border-slate-100 bg-slate-50 px-3 py-2"
                >
                  <span className="flex min-w-0 items-center gap-2 truncate text-sm font-medium text-slate-700 capitalize">
                    <Hash className="h-3.5 w-3.5 shrink-0 " />
                    {category.name}
                  </span>

                  <div className="ml-2 flex shrink-0 items-center gap-1">
                    {category.name !== "uncategorized" &&
                      category.name !== "reference" && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleEditItem(category)}
                            title={`Editar ${category.name}`}
                            className="cursor-pointer rounded p-1 text-slate-400 transition-colors hover:text-slate-600"
                          >
                            <Pencil size={20} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteItem(category)}
                            title={`Eliminar ${category.name}`}
                            className="cursor-pointer rounded p-1 text-slate-400 transition-colors hover:text-red-500"
                          >
                            <Trash size={20} />
                          </button>
                        </>
                      )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2 border-t border-slate-100 px-5 py-3">
        <button
          type="button"
          onClick={() => setActiveModal(null)}
          className="cursor-pointer rounded border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
        >
          Close
        </button>
      </div>
    </div>
  );
}
