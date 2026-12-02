import { supabaseAdmin } from "./admin";

export default async function getUserDb(email: string) {
  const { data, error } = await supabaseAdmin
    .from("profiles")
    .select("id,email,password_hash")
    .eq("email", email)
    .maybeSingle();

  if (error) {
    console.error(error);
    return null;
  }

  if (!data) {
    return null;
  }

  return data;
}
