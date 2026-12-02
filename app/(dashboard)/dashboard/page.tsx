import { redirect } from "next/navigation";
import { auth } from "@/app/_lib/auth";
import { supabaseAdmin } from "@/app/_lib/supabase/admin";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user?.profileId) {
    redirect("/signin");
  }

  const { data: club, error } = await supabaseAdmin
    .from("clubs")
    .select("id")
    .eq("manager_id", session.user.profileId);

  if (error) {
    console.error("Supabase error:", error);
    throw new Error(error.message);
  }

  if (!club) {
    redirect("/clubs");
  }

  return <div>ClubUp dashboard</div>;
}
