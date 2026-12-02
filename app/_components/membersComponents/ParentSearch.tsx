"use client";

import { searchParent } from "@/app/_lib/actions/parentActions";
import { MemberParentData } from "@/app/schema";
import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import ParentSearchPreview from "./ParentSearchPreview";
import useDebounce from "@/app/_hooks/useDebounce";

type ParentSearchProps = {
  groupId: number | null;
  onSelectParent: (parent: MemberParentData) => void;
  isSearchDirty: (hasText: boolean) => void;
};

function ParentSearch({
  groupId,
  onSelectParent,
  isSearchDirty,
}: ParentSearchProps) {
  const [searchText, setSearchText] = useState<string>("");
  const [searchedParents, setSearchedParents] = useState<MemberParentData[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const debouncedSearchValue = useDebounce({
    value: searchText,
  });

  function handleParentsSearch(value: string) {
    setSearchText(value);
    setSearchedParents([]);

    isSearchDirty(value.trim().length > 0);
  }

  useEffect(() => {
    let ignore = false;

    async function fetchParents() {
      const search = searchText.trim();
      const debouncedSearch = debouncedSearchValue.trim();

      if (!search) {
        setSearchedParents([]);
        setIsLoading(false);
        return;
      }

      if (search !== debouncedSearch) {
        setIsLoading(true);
        return;
      }

      if (groupId === null) {
        setSearchedParents([]);
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setSearchedParents([]);

        const { parents } = await searchParent(groupId, debouncedSearch);

        if (ignore) return;

        setSearchedParents(parents);
      } catch (error) {
        if (!ignore) {
          console.error("SEARCH ERROR:", error);
          setSearchedParents([]);
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    fetchParents();

    return () => {
      ignore = true;
    };
  }, [searchText, debouncedSearchValue, groupId]);

  function handleOnDeleteSearchClick() {
    setSearchText("");
    setSearchedParents([]);
    setIsLoading(false);
    isSearchDirty(false);
  }

  return (
    <div className="relative my-5">
      <input
        type="text"
        value={searchText}
        onChange={(e) => handleParentsSearch(e.target.value)}
        placeholder="Pronađi roditelja..."
        className="w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-primary-400 focus:ring-4 focus:ring-primary-500/10 lg:text-base"
      />

      {searchText.trim() && (
        <div className="absolute z-50 mt-1 w-full overflow-hidden rounded-md border bg-white shadow-lg">
          <div className="max-h-60 overflow-y-auto">
            {isLoading && (
              <p className="p-3 text-sm text-gray-700">Pretraga...</p>
            )}

            {!isLoading &&
              searchedParents.length > 0 &&
              searchedParents.map((parent) => (
                <ParentSearchPreview
                  key={parent.id}
                  searchedParent={parent}
                  onSelectParent={onSelectParent}
                />
              ))}

            {!isLoading &&
              searchText.trim() === debouncedSearchValue.trim() &&
              searchedParents.length === 0 && (
                <p className="p-3 text-sm text-gray-500">
                  Nema pronađenih roditelja.
                </p>
              )}
          </div>
        </div>
      )}
      {searchText.trim().length > 0 ? (
        <button
          type="button"
          onClick={handleOnDeleteSearchClick}
          className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
          aria-label="Obriši pretragu"
          title="Obriši pretragu"
        >
          <X className="hover:stroke-primary-500 transition-colors delay-50" />
        </button>
      ) : (
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          <Search />
        </div>
      )}
    </div>
  );
}

export default ParentSearch;
