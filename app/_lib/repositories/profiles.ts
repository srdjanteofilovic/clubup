import { hashPassword } from "@/app/utils/password";
import { supabaseAdmin } from "../supabase/admin";

type CreateProfileData = {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  password: string;
};

const supabase = supabaseAdmin;

export async function createProfile(data: CreateProfileData) {
  const passwordHash = await hashPassword(data.password);

  const { data: profile, error: errorProfiles } = await supabase
    .from("profiles")
    .insert({
      first_name: data.firstName,
      last_name: data.lastName,
      phone_number: data.phoneNumber,
      email: data.email,
      role: "manager",
      password_hash: passwordHash,
    })
    .select()
    .single();

  return { profile, errorProfiles };
}
