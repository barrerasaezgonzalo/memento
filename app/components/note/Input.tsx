import { useNotes } from "@/app/hooks/useNotes";
import { diffLines } from "diff";

export function Input() {
  const {
    originalContent,
    selectedNote,
    handleRestoreOriginal,
    handleNoteChange,
    saveCurrentVersion,
    selectedVersion,
    handleRestoreVersion,
    noteVersion,
  } = useNotes();

  if (!selectedNote) return null;

  return (
    <div className="h-full flex-1 overflow-y-auto border border-slate-300 p-2">
      {originalContent?.noteId === selectedNote.id && (
        <div className="space-y-4 mr-4">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 ">
            <div className="pl-3">
              <h3 className="text-base font-semibold text-slate-800">
                Ai improved version
              </h3>
            </div>
            <div className="flex flex-col">
              <button
                type="button"
                onClick={handleRestoreOriginal}
                className="cursor-pointer rounded bg-indigo-500 px-3 mb-2 py-2 text-sm font-medium text-slate-200 hover:bg-indigo-600"
              >
                Back to original
              </button>
              <p className="text-xs text-slate-500 ">
                Reverts to the version before AI improvements.
              </p>
            </div>
          </div>
        </div>
      )}

      {selectedVersion ? (
        <div className="space-y-4 mr-4">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 ">
            <div>
              <h3 className="text-base font-semibold text-slate-800">
                Comparing versions
              </h3>
              <p className="text-xs">
                {" "}
                Versión{" "}
                {(noteVersion[selectedNote.id] ?? []).findIndex(
                  (version) => version.id === selectedVersion.id,
                ) + 1}{" "}
                el{" "}
                {new Date(selectedVersion.createdAt).toLocaleString("es-CL", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
            </div>
            <div className="flex flex-col">
              <button
                type="button"
                onClick={handleRestoreVersion}
                className="cursor-pointer rounded bg-indigo-500 mb-2 px-3  py-2 text-sm font-medium text-slate-200 hover:bg-indigo-600"
              >
                Restore version
              </button>
              <p className="text-xs text-slate-500 ">
                Restoring will replace the current note content.
              </p>
            </div>
          </div>

          <div className="space-y-1 font-mono text-sm">
            {diffLines(selectedVersion.content, selectedNote.content).map(
              (part, index) => {
                const lines = part.value.replace(/\n$/, "").split("\n");
                const isRemoved = part.removed === true;
                const isAdded = part.added === true;
                return lines.map((line, lineIndex) => (
                  <div
                    key={`${index}-${lineIndex}`}
                    className="whitespace-pre-wrap border-l-4 px-3 py-2"
                    style={
                      isRemoved
                        ? {
                            backgroundColor: "#fee2e2",
                            borderLeftColor: "#dc2626",
                            color: "#7f1d1d",
                          }
                        : isAdded
                          ? {
                              backgroundColor: "#dcfce7",
                              borderLeftColor: "#16a34a",
                              color: "#14532d",
                            }
                          : {
                              backgroundColor: "#f8fafc",
                              borderLeftColor: "#cbd5e1",
                              color: "#475569",
                            }
                    }
                  >
                    <span className="mr-2 select-none font-bold">
                      {isRemoved ? "−" : isAdded ? "+" : " "}
                    </span>
                    {line || " "}
                  </div>
                ));
              },
            )}
          </div>
        </div>
      ) : (
        <div className="relative h-full">
          <textarea
            value={selectedNote.content}
            onChange={(e) =>
              handleNoteChange({ content: e.target.value }, false)
            }
            onBlur={saveCurrentVersion}
            placeholder="Start writing..."
            className="h-full w-full resize-none border-none bg-white p-3 pr-28 pb-14 text-base text-slate-700 outline-none"
          />
        </div>
      )}
    </div>
  );
}
