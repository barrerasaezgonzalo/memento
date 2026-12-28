import { History } from "lucide-react";
import { useNotes } from "../../hooks/useNotes";

export function VersionsNotes() {
  const { selectedNote, noteVersion, selectVersion, setActiveModal } =
    useNotes();
  if (!selectedNote) return null;

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-slate-900/30 p-4 backdrop-blur-[1px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-confirm-dialog-title"
        className="w-full max-w-lg rounded-lg border border-slate-200 bg-white shadow-xl"
      >
        <div className="p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-violet-50 text-violet-600">
              <History className="h-5 w-5" />
            </div>

            <h3 className="text-base font-semibold text-slate-800">
              Note Versions
            </h3>
          </div>

          <div className="mt-4">
            {(noteVersion[selectedNote.id] ?? []).length <= 1 ? (
              <p className="py-8 text-center text-sm text-slate-500 font-bold">
                There are no previous versions of this note to compare.
              </p>
            ) : (
              <ul className="space-y-2 overflow-y-auto max-h-128">
                {(noteVersion[selectedNote.id] ?? []).map((version, index) => (
                  <li key={version.id}>
                    <button
                      type="button"
                      onClick={() => selectVersion(version)}
                      className="flex w-full cursor-pointer items-center justify-between rounded border border-slate-100 bg-slate-50 px-3 py-3 text-left transition-colors hover:border-slate-300 hover:bg-slate-100"
                    >
                      <span className="text-sm font-medium text-slate-700">
                        {index === 0
                          ? "Last version"
                          : `Version ${(noteVersion[selectedNote.id] ?? []).length - index}`}
                      </span>

                      <span className="text-sm text-slate-500">
                        {new Date(version.createdAt).toLocaleString("es-CL", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-slate-100 px-5 py-3">
          <button
            type="button"
            onClick={() => setActiveModal(null)}
            className="cursor-pointer rounded border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
