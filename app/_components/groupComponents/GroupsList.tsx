import { auth } from "@/app/_lib/auth";
import { redirect } from "next/navigation";
import { getGroups } from "@/app/_lib/data-service";
import GroupCard from "@/app/_components/groupComponents/GroupCard";

async function GroupsList() {
  const session = await auth();

  if (!session?.user?.profileId) {
    redirect("/signin");
  }

  const { groups, groupsError } = await getGroups(session.user.profileId);

  if (groupsError) {
    throw new Error("Greška pri učitavanju grupa.");
  }

  if (!groups?.length) {
    return (
      <div className="flex min-h-40 items-center justify-center rounded-xl border border-dashed border-gray-300 p-6 text-center">
        <p className="text-sm text-gray-500">
          Još nemaš nijednu grupu. Dodaj svoju prvu grupu.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),380px))] justify-center gap-5">
      {groups.map((group) => (
        <GroupCard key={group.id} group={group} />
      ))}
    </div>
  );
}

export default GroupsList;
