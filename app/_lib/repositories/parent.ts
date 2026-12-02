import { supabaseAdmin } from "../supabase/admin";

type CreateParentData = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
};

const supabase = supabaseAdmin;

export async function createParent(data: CreateParentData) {
  const { data: parent, error: errorParents } = await supabase
    .from("profiles")
    .insert({
      first_name: data.firstName,
      last_name: data.lastName,
      phone_number: data.phoneNumber,
      email: data.email,
      role: "parent",
    })
    .select()
    .single();

  return { parent, errorParents };
}
