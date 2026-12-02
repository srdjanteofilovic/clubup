import { supabaseAdmin } from "../supabase/admin";
import type { MemberParentData } from "@/app/schema";

type CreateMemberData = {
  firstName: string;
  lastName: string;
  dateOfBirth: Date | null;
  phone?: string;
  profilePicture: string | null;
  beltRank: string;
  height: number | null;
  weight: number | null;
  groupId: number;
  managerId: string;
  parents: MemberParentData[];
};

const supabase = supabaseAdmin;

export async function createMember(data: CreateMemberData) {
  const { data: result, error } = await supabase.rpc(
    "create_member_with_parents",
    {
      p_manager_id: data.managerId,
      p_group_id: data.groupId,
      p_profile_picture: data.profilePicture,
      p_member: {
        firstName: data.firstName,
        lastName: data.lastName,
        dateOfBirth: data.dateOfBirth?.toISOString().split("T")[0] ?? null,
        phone: data.phone ?? "",
        beltRank: data.beltRank,
        height: data.height,
        weight: data.weight,
      },
      p_parents: data.parents,
    },
  );

  if (error) {
    return { member: null, error };
  }

  return {
    member: result?.member ?? null,
    error: null,
  };
}
