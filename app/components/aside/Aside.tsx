import { Filters } from "./Filters";
import { Search } from "./Search";
import { Notes } from "./Notes";
import { Logout } from "../modals/Logout";
import { Tabs } from "./Tabs";
import Link from "next/link";
import { useNotes } from "@/app/hooks/useNotes";
import Image from "next/image";

export function Aside() {
  const {
    resetNoteState,
    setSelectedNote,
    setSelectedCategory,
    setSearchQuery,
    setShowFavoritesOnly,
  } = useNotes();

  return (
    <aside className="flex w-64  shrink-0 flex-col border-r border-slate-200 bg-[#f5f6f8]">
      <div className="flex items-center gap-2 mx-4">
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
      <div className="space-y-4 py- 8 flex flex-col px-4">
        <Search />
        <Filters />
        <Tabs />
      </div>
      <Notes />
      <Logout />
    </aside>
  );
}
