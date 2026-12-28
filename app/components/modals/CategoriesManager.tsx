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
  } = useCategories();

  return (
    <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl z-50">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-violet-50 text-violet-600">
            <Folder className="h-5 w-5" />
          </div>

          <h3 className="text-base font-semibold text-slate-800">
            Categories Manager
          </h3>
        </div>
      </div>

      <div className="p-5">
        <form
          onSubmit={editingItem ? handleSaveItem : handleAddItem}
          className="flex gap-2"
        >
          <input
            type="text"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            placeholder={editingItem ? "Edit name..." : "New category..."}
            className="min-w-0 flex-1 rounded border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 outline-none transition-all focus:border-slate-400 focus:bg-white focus:ring-2 focus:ring-slate-200 capitalize"
          />

          <button
            type="submit"
            className="cursor-pointer rounded bg-indigo-500 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-indigo-600"
          >
            {editingItem ? "Save" : "Add"}
          </button>

          {editingItem && (
            <button
              type="button"
              onClick={cancelEditingItem}
              className="cursor-pointer rounded border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
          )}
        </form>

        <ul className="mt-4 max-h-60 space-y-1.5 overflow-y-auto">
          {categories.map((category) => (
            <li
              key={category.id}
              className="flex items-center justify-between rounded border border-slate-100 bg-slate-50 px-3 py-2"
            >
              <span className="flex min-w-0 items-center gap-2 truncate text-sm text-slate-700 capitalize">
                <Hash className="h-3.5 w-3.5 shrink-0 text-slate-400 " />
                {category.name}
              </span>

              <div className="ml-2 flex shrink-0 items-center gap-1">
                {category.name !== "uncategorized" && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleEditItem(category)}
                      title={`Editar ${category.name}`}
                      className="cursor-pointer rounded p-1 text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-700"
                    >
                      <Pencil size={20} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteItem(category)}
                      title={`Eliminar ${category.name}`}
                      className="cursor-pointer rounded p-1 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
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
