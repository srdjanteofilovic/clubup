import { supabaseAdmin } from "../supabase/admin";

type CreateClubData = {
  clubName: string;
  city: string;
  address: string;
  clubEmail: string;
  managerId: string;
};

const supabase = supabaseAdmin;

export async function createEditClub(data: CreateClubData, id?: number) {
  const clubData = {
    name: data.clubName,
    city: data.city,
    address: data.address,
    email: data.clubEmail,
    manager_id: data.managerId,
  };

  if (!id) {
    const { data: club, error } = await supabase
      .from("clubs")
      .insert(clubData)
      .select()
      .single();

    return { club, error };
  }

  const { data: club, error } = await supabase
    .from("clubs")
    .update(clubData)
    .eq("id", id)
    .eq("manager_id", data.managerId)
    .select()
    .single();

  return { club, error };
}
