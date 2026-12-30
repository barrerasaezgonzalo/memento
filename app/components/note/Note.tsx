import { useNotes } from "@/app/hooks/useNotes";
import { CircleCheck } from "lucide-react";
import { Buttons } from "./Buttons";
import { Input } from "./Input";
import { Metadata } from "./Metadata";

export function Note() {
  const { selectedNote, handleNoteChange } = useNotes();
  if (!selectedNote) return null;

  return (
    <div>
      <div className="flex items-center justify-between border-b border-slate-200 px-6 pt-2.5 pb-1.5">
        <div className="flex flex-1 items-center gap-3 overflow-hidden">
          <input
            type="text"
            value={selectedNote?.title ?? ""}
            onChange={(e) => handleNoteChange({ title: e.target.value })}
            placeholder="Título de la nota"
            className="min-w-0 flex-1 bg-transparent text-2xl font-medium text-slate-800 placeholder-slate-300 outline-none"
          />
          <p className={`text-sm flex items-center gap-1 text-emerald-700/70`}>
            <CircleCheck size={15} className="text-emerald-700/70" />
            <span>Saves automatically when you leave the field.</span>
          </p>
        </div>
        <Buttons />
      </div>
      <Metadata />
      <div className="h-[calc(100vh-45px)]">
        <Input />
      </div>
    </div>
  );
}
