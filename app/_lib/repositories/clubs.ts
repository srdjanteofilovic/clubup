import { supabaseAdmin } from "../supabase/admin";

type CreateClubData = {
  clubName: string;
  city: string;
  address: string;
  clubEmail: string;
  managerId: string;
};

const supabase = supabaseAdmin;

export async function createClub(data: CreateClubData) {
  const { data: club, error: errorClubs } = await supabase
    .from("clubs")
    .insert({
      name: data.clubName,
      city: data.city,
      address: data.address,
      email: data.clubEmail,
      manager_id: data.managerId,
    })
    .select()
    .single();

  return { club, error: errorClubs };
}
