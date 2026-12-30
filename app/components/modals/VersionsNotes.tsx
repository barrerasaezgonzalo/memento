import { History } from "lucide-react";
import { useNotes } from "../../hooks/useNotes";

export function VersionsNotes() {
  const { selectedNote, noteVersion, selectVersion, setActiveModal } =
    useNotes();
  if (!selectedNote) return null;
  const versions = noteVersion[selectedNote.id] ?? [];
  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-slate-900/30 p-4 backdrop-blur-[1px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-confirm-dialog-title"
        className="w-full max-w-lg rounded-lg border border-slate-200 bg-white shadow-xl"
      >
        <div className="flex items-start gap-3 p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-violet-50 text-violet-600">
            <History className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h3
              id="ai-confirm-dialog-title"
              className="text-base font-semibold text-slate-800"
            >
              Note versions
            </h3>

            <div className="mt-1 text-sm text-slate-500">
              {versions.length <= 1 ? (
                <p className="mb-4 text-sm text-slate-500">
                  There are no previous versions of this note to compare.
                </p>
              ) : (
                <>
                  <p className="mb-4 text-sm text-slate-500">
                    Choose a snapshot to preview the diff before restoring.
                  </p>
                  <ul className="max-h-128 space-y-2 overflow-y-auto pr-1">
                    {versions.map((version, index) => (
                      <li key={version.id}>
                        <button
                          type="button"
                          onClick={() => selectVersion(version)}
                          className="flex w-full cursor-pointer items-center justify-between rounded border border-slate-100 bg-slate-50 px-3 py-3 text-left transition-colors hover:border-slate-300 hover:bg-slate-100"
                        >
                          <span className="text-sm font-medium text-slate-700">
                            {index === 0
                              ? "Last version"
                              : `Version ${versions.length - index}`}
                          </span>

                          <span className="text-sm text-slate-500">
                            {new Date(version.createdAt).toLocaleString(
                              "es-CL",
                              {
                                dateStyle: "medium",
                                timeStyle: "short",
                              },
                            )}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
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
