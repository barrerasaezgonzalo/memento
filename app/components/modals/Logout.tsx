import { useNotes } from "@/app/hooks/useNotes";
import { LogOut } from "lucide-react";

export function Logout() {
  const { handleDisconnect } = useNotes();

  return (
    <div className="border-t border-slate-200 p-3">
      <button
        type="button"
        onClick={handleDisconnect}
        className="cursor-pointer flex items-center justify-start gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-red-50 hover:text-red-600 border border-slate-300"
      >
        <LogOut className="h-5 w-5" />
        <span>Logout</span>
      </button>
    </div>
  );
}
