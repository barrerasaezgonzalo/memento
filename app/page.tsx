"use client";
import { useNotes } from "./hooks/useNotes";
import { Aside } from "./components/aside/Aside";
import { CreateNote } from "./components/note/CreateNote";
import { NotesOverlays } from "./components/ui/NotesOverlays";
import { Note } from "./components/note/Note";
import { Welcome } from "./components/ui/Welcome";
import { useAuth } from "./hooks/useAuth";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const NotesManager: React.FC = () => {
  const { selectedNote } = useNotes();
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user === null) {
      router.replace("/login");
    }
  }, [user, loading, router]);
  if (loading || !user) {
    return null;
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f4f5f7] font-sans text-slate-700">
      <div className="flex min-h-0 min-w-0 flex-1 h-full w-full flex-col overflow-hidden bg-white shadow-sm">
        <div className="flex min-h-0 min-w-0 flex-1 overflow-hidden">
          <Aside />
          <main className="relative flex min-h-0 min-w-0 flex-1 flex-col">
            {selectedNote ? <Note /> : <Welcome />}
            <CreateNote />
          </main>
        </div>
      </div>
      <div className="pointer-events-none fixed inset-0 z-50">
        <div className="pointer-events-auto">
          <NotesOverlays />
        </div>
      </div>
    </div>
  );
};
export default NotesManager;
