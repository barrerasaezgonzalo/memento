import { useNotes } from "@/app/hooks/useNotes";
import { Sparkles } from "lucide-react";

export function AiConfirm() {
  const { setActiveModal, handleConfirmImproveWithAi } = useNotes();

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-slate-900/30 p-4 backdrop-blur-[1px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-confirm-dialog-title"
        className="w-full max-w-sm rounded-lg border border-slate-200 bg-white shadow-xl"
      >
        <div className="flex items-start gap-3 p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-violet-50 text-violet-600">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h3
              id="ai-confirm-dialog-title"
              className="text-base font-semibold text-slate-800"
            >
              Improve text with AI?
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              You can improve the text as many times as you like. Each
              improvement will preserve the previous version, allowing you to
              retrieve it.
            </p>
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
          <button
            type="button"
            onClick={handleConfirmImproveWithAi}
            className="cursor-pointer rounded bg-violet-500 px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-violet-600"
          >
            Improve
          </button>
        </div>
      </div>
    </div>
  );
}
