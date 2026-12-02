"use server";

import { searchParent as searchParentRepo } from "@/app/_lib/data-service";

export async function searchParent(groupId: number, searchText: string) {
  if (!groupId || !searchText.trim()) {
    return {
      parents: [],
      parentsError: null,
    };
  }

  return searchParentRepo(groupId, searchText);
}
