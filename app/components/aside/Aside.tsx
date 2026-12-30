import { Filters } from "./Filters";
import { Search } from "./Search";
import { Notes } from "./Notes";
import { Logout } from "../modals/Logout";
import { Tabs } from "./Tabs";
import Link from "next/link";
import { useNotes } from "@/app/hooks/useNotes";
import Image from "next/image";
import { Dock } from "../ui/Dock";
import { SaveErrorToast } from "../ui/SaveErrorToast";

export function Aside() {
  const {
    resetNoteState,
    setSelectedNote,
    setSelectedCategory,
    setSearchQuery,
    setShowFavoritesOnly,
    saveError,
  } = useNotes();

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-[#f5f6f8]">
      <div className="mx-4 flex shrink-0 items-center gap-2">
        <Link
          href={"/"}
          onClick={() => {
            resetNoteState();
            setSelectedNote(null);
            setSelectedCategory("all");
            setSearchQuery("");
            setShowFavoritesOnly(false);
          }}
        >
          <Image
            src="/logo.png"
            alt="Memento Capture what matters"
            width={150}
            height={50}
            className="mr-2 flex items-center object-contain py-4"
          />
        </Link>
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
      </div>
      <div className="flex shrink-0 flex-col space-y-4 px-4">
        <Search />
        <Filters />
        <Tabs />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto pt-6">
        <Notes />
      </div>
      <div className="flex shrink-0 items-center justify-between border-t border-slate-200 px-4 py-3">
        <Logout />
        <div className="relative shrink-0">
          <Dock />
        </div>
      </div>
      {saveError && <SaveErrorToast />}
    </aside>
  );
}
