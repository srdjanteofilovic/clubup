import { supabaseAdmin } from "./supabase/admin";

const supabase = supabaseAdmin;

export async function getClubs(managerId: string) {
  const { data: clubs, error } = await supabase
    .from("clubs")
    .select("id, name, city, address, email")
    .eq("manager_id", managerId);

  if (error) {
    console.error(error);
    throw new Error("Clubs could not be loaded");
  }

  return { clubs, error };
}

export async function getGroups(managerId: string) {
  const { clubs, error: clubsError } = await getClubs(managerId);

  if (clubsError) {
    throw new Error("Clubs could not be loaded");
  }

  if (!clubs?.length) {
    return { groups: [], groupsError: null };
  }

  const clubIds = clubs.map((club) => club.id);

  const { data: groups, error: groupsError } = await supabase
    .from("groups")
    .select("*")
    .in("club_id", clubIds)
    .order("name");

  if (groupsError) {
    console.error(groupsError);
    throw new Error("Groups could not be loaded");
  }

  return { groups, groupsError };
}

export async function searchParent(groupId: number, searchText: string) {
  if (!searchText.trim()) {
    return { parents: [], parentsError: null };
  }

  // Find the club the group belongs to
  const { data: group, error: groupError } = await supabase
    .from("groups")
    .select("club_id")
    .eq("id", groupId)
    .single();

  if (groupError) {
    console.error(groupError);
    throw new Error("Grupa nije pronađena.");
  }

  // Find parents associated with members of that club
  const { data: relations, error: parentsError } = await supabase
    .from("member_parents")
    .select(
      `
      parent:profiles!member_parents_parent_id_fkey (
        id,
        first_name,
        last_name,
        email,
        phone_number,
        role
      ),
      member:members!member_parents_member_id_fkey!inner (
        club_id
      )
    `,
    )
    .eq("member.club_id", group.club_id);

  const search = searchText.trim().toLowerCase();

  const parents = (relations ?? [])
    .flatMap((relation) => relation.parent)
    .filter((parent) => {
      if (parent.role !== "parent") return false;

      return (
        parent.first_name?.toLowerCase().includes(search) ||
        parent.last_name?.toLowerCase().includes(search) ||
        parent.email?.toLowerCase().includes(search)
      );
    });

  // Removing duplicates
  const uniqueParents = [
    ...new Map(parents.map((parent) => [parent.id, parent])).values(),
  ];

  // Formating Parents

  const formatedParents = uniqueParents.map((parent) => ({
    id: parent.id,
    firstName: parent.first_name,
    lastName: parent.last_name,
    email: parent.email,
    phone: parent.phone_number,
  }));

  return {
    parents: formatedParents,
    parentsError: null,
  };
}
