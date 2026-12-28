import { useCategories } from "@/app/hooks/useCategories";
import { useNotes } from "@/app/hooks/useNotes";
import { ChevronDown, Folder } from "lucide-react";

export function Filters() {
  const { selectedCategory, setSelectedCategory } = useNotes();
  const { categories } = useCategories();

  return (
    <div className="relative">
      <h2 className="text-xs mb-2 cursor-pointer font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1">
        <Folder size={15} /> Categories{" "}
      </h2>
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="w-full cursor-pointer appearance-none rounded border border-slate-400 bg-white px-3 py-2 pr-8 text-sm font-medium text-slate-500 shadow-sm outline-none transition-all focus:border-slate-400 focus:ring-2 focus:ring-slate-200 capitalize"
      >
        <option value="all">All</option>
        {categories.map((category) => (
          <option key={category.id} value={category.name}>
            {category.name}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 translate-y-1 text-slate-400" />
    </div>
  );
}
