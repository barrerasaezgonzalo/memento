import { useCategories } from "@/app/hooks/useCategories";
import { useNotes } from "@/app/hooks/useNotes";
import { FileText, Folder, Plus, Star } from "lucide-react";

interface StatCard {
  label: string;
  value: number;
  icon: typeof FileText;
}

export function Welcome() {
  const { notes, handleSelectNote, handleCreateNote, setSelectedCategory } =
    useNotes();
  const { categories } = useCategories();

  const favoriteNotes = notes.filter((note) => note.featured);
  const recentNotes = [...notes]
    .sort((a, b) => {
      const timeA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
      const timeB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
      return timeB - timeA;
    })
    .slice(0, 3);

  const stats: StatCard[] = [
    { label: "Notes created", value: notes.length, icon: FileText },
    { label: "Favorites", value: favoriteNotes.length, icon: Star },
    { label: "Categories", value: categories.length, icon: Folder },
  ];

  return (
    <div className="flex flex-1 justify-center overflow-y-auto bg-[#f8f9fb] px-8 py-10">
      <div className="w-full max-w-5xl space-y-7">
        <div className="flex flex-col justify-between gap-4 rounded border border-slate-200 bg-white px-6 py-5 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Your ideas, in one place.
            </h1>
            <p className="text-sm text-slate-500">
              Capture, organize, and develop your thoughts without losing track.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCreateNote}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded bg-orange-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-orange-600"
          >
            <Plus size={17} />
            Create a note
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-4 rounded border border-slate-200 bg-white px-5 py-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-orange-50 text-orange-500">
                <Icon size={20} />
              </div>
              <div>
                <p className="text-xl font-semibold text-slate-900">{value}</p>
                <p className="text-xs font-medium text-slate-500">{label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">
              Recent notes
            </h2>
            {recentNotes.length > 0 && (
              <span className="text-xs text-slate-400">
                Last {recentNotes.length}
              </span>
            )}
          </div>

          {recentNotes.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {recentNotes.map((note) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => handleSelectNote(note)}
                  className="group flex w-full cursor-pointer flex-col justify-between gap-3 rounded border border-slate-200 bg-white p-4 text-left transition hover:border-orange-300 hover:bg-orange-50/30"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 rounded bg-slate-100 p-2 text-slate-500 transition group-hover:bg-orange-100 group-hover:text-orange-600">
                      <FileText size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-800">
                        {note.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                        {note.content || "No content yet"}
                      </p>
                    </div>
                  </div>
                  <span className="w-fit rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 capitalize">
                    {note.category}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded border border-dashed border-slate-200 bg-slate-50/70 px-6 py-10 text-center">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400">
                <FileText size={20} />
              </div>
              <h3 className="text-sm font-medium text-slate-800">
                You don&apos;t have any notes yet
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                This is a good time to start capturing your ideas.
              </p>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">Favorites</h2>
            <span className="text-xs text-slate-400">
              {favoriteNotes.length}{" "}
              {favoriteNotes.length === 1 ? "note" : "notes"}
            </span>
          </div>

          {favoriteNotes.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {favoriteNotes.slice(0, 6).map((note) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => handleSelectNote(note)}
                  className="group flex w-full cursor-pointer flex-col justify-between gap-3 rounded border border-slate-200 bg-white p-4 text-left transition hover:border-orange-300 hover:bg-orange-50/30"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 rounded-lg bg-orange-50 p-2 text-orange-500 transition group-hover:bg-orange-100">
                      <Star size={16} className="fill-orange-400" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-800">
                        {note.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                        {note.content || "No content yet"}
                      </p>
                    </div>
                  </div>
                  <span className="w-fit rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 capitalize">
                    {note.category}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="rounded border border-dashed border-slate-200 bg-slate-50/70 px-4 py-4 text-xs text-slate-500">
              Star a note to keep it here.
            </p>
          )}
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">Categories</h2>
            <span className="text-xs text-slate-400">{categories.length}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.name)}
                className="cursor-pointer rounded border border-slate-400 bg-slate-200 px-3.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-orange-300 hover:bg-orange-50/50 hover:text-orange-700 capitalize"
              >
                {category.name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className="cursor-pointer rounded border border-slate-400 bg-slate-200 px-3.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-orange-300 hover:bg-orange-50/50 hover:text-orange-700 capitalize"
            >
              All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
