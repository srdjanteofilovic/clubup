import { ChevronDown, Search, SlidersHorizontal } from "lucide-react";

function MembersFilters() {
  return (
    <div className="px-5 py-4 flex justify-between items-center">
      <div>
        <p className="font-medium">
          Lista članova <br />
        </p>
        <span className="text-gray-500 text-sm">Prikazano 6 od 6 članova</span>
      </div>
      <div className="flex gap-2">
        <div className="flex h-10 min-w-0 items-center sm:w-72 rounded-lg border border-slate-200 bg-white px-3 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
          <Search size={17} className="shrink-0 text-slate-400" />

          <input
            placeholder="Ime, prezime, email..."
            className="h-full min-w-0 w-full bg-transparent pl-2 text-sm outline-none placeholder:text-slate-400"
          />
        </div>
        <button className="inline-flex h-10 border-slate-200 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-semibold transition  hover:bg-slate-50 text-slate-600">
          <SlidersHorizontal size={16} className="shrink-0 text-slate-600" />{" "}
          Filteri <ChevronDown size={15} className="shrink-0 text-slate-600" />
        </button>
      </div>
    </div>
  );
}

export default MembersFilters;
