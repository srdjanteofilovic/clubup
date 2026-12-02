import { supabaseAdmin } from "../supabase/admin";

import { CreateGroupData } from "@/app/schema";

const supabase = supabaseAdmin;

export async function createGroup(data: CreateGroupData) {
  const { data: group, error: errorGroups } = await supabase
    .from("groups")
    .insert({ name: data.groupName, club_id: data.clubSelect })
    .select()
    .single();

  return { group, error: errorGroups };
}
