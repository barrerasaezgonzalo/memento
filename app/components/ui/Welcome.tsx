import { useCategories } from "@/app/hooks/useCategories";
import { useNotes } from "@/app/hooks/useNotes";
import { FileText, Folder, Plus, Star } from "lucide-react";

export function Welcome() {
  const { notes, handleSelectNote, handleCreateNote } = useNotes();
  const { categories } = useCategories();
  const favoritesCount = notes.filter((note) => note.featured).length;
  const recentNotes = [...notes]
    .sort(
      (a, b) =>
        new Date(b.updatedAt ?? "").getTime() -
        new Date(a.updatedAt ?? "").getTime(),
    )
    .slice(0, 3);

  return (
    <div className="flex flex-1 items-start justify-center overflow-y-auto p-8 pt-24">
      <div className="w-full max-w-5xl space-y-8">
        {/* Welcome header */}
        <div className="relative overflow-hidden rounded border border-slate-200 bg-slate-100 p-6">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-orange-200/40 blur-3xl" />

          <div className="relative space-y-5">
            <div className="space-y-2">
              <h1 className="text-4xl font-semibold tracking-tight text-slate-800">
                Tus ideas, en un solo lugar.
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-slate-500">
                Captura, organiza y desarrolla tus pensamientos. Todo lo que
                necesitas recordar, siempre a mano.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCreateNote}
              className="inline-flex cursor-pointer items-center gap-2 rounded bg-orange-400 px-4 py-2.5 text-sm font-medium text-slate-50 transition-all hover:scale-105 hover:bg-orange-500"
            >
              <Plus size={17} />
              Crear una nota
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-3 gap-4">
          <div className="flex items-center gap-4 rounded border border-slate-300 bg-white p-5">
            <div className="rounded bg-orange-50 p-3">
              <FileText className="text-orange-500" size={23} />
            </div>
            <div>
              <p className="text-2xl font-semibold text-slate-800">
                {notes.length}
              </p>
              <p className="text-sm text-slate-500">Notas creadas</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded border border-slate-300 bg-white p-5">
            <div className="rounded bg-orange-50 p-3">
              <Star className="text-orange-500" size={23} />
            </div>
            <div>
              <p className="text-2xl font-semibold text-slate-800">
                {favoritesCount}
              </p>
              <p className="text-sm text-slate-500">Favoritas</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded border border-slate-300 bg-white p-5">
            <div className="rounded bg-orange-50 p-3">
              <Folder className="text-orange-500" size={23} />
            </div>
            <div>
              <p className="text-2xl font-semibold text-slate-800">
                {categories.length}
              </p>
              <p className="text-sm text-slate-500">Categorías</p>
            </div>
          </div>
        </div>

        {/* Recent notes */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-slate-700">
                Notas recientes
              </h2>
            </div>

            {recentNotes.length > 0 && (
              <span className="text-sm text-slate-400">
                Últimas {recentNotes.length}
              </span>
            )}
          </div>

          {recentNotes.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 rounded border border-slate-300 bg-white px-4">
              {recentNotes.map((note) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => handleSelectNote(note)}
                  className="group flex w-full cursor-pointer items-start gap-3 py-4 text-left first:border-r border-slate-300"
                >
                  <div className="rounded bg-slate-100 p-2">
                    <FileText size={20} className="text-slate-400" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-700">
                      {note.title}
                    </p>
                    <p className="line-clamp-2 text-sm text-slate-400">
                      {note.content || "Sin contenido todavía"}
                    </p>
                    <p className="text-sm text-slate-600">{note.category}</p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded bg-white">
                <FileText size={23} className="text-slate-400" />
              </div>
              <h3 className="text-base font-medium text-slate-700">
                Todavía no tienes notas
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Este es un buen momento para empezar a capturar tus ideas.
              </p>
            </div>
          )}
        </div>

        <p className="text-center text-sm text-slate-400">
          Un espacio para pensar, crear y recordar.
        </p>
      </div>
    </div>
  );
}
