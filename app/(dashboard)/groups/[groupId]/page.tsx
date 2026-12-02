import { GroupHeader } from "@/app/_components/groupComponents/GroupHeader";
import taekwondoFight from "@/public/taekwondo_fight.jpg";
import logo from "@/public/logo.png";
import MembersTable from "@/app/_components/membersComponents/MemberUi/MembersTable";
import { auth } from "@/app/_lib/auth";

import { getGroups } from "@/app/_lib/data-service";
import { redirect } from "next/navigation";

export default async function Page({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const session = await auth();

  if (!session?.user?.profileId) {
    redirect("/signin");
  }

  const { groups } = await getGroups(session.user.profileId);

  const { groupId } = await params;

  return (
    <main className="min-h-dvh bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <GroupHeader
          groupId={groupId}
          groupName="Mlađi kadeti"
          trainer="Goran"
          image={taekwondoFight}
          logo={logo}
          groups={groups}
        />
        <nav className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-3">
          {[
            "Pregled",
            "Članovi",
            "Treninzi",
            "Grupe",
            "Statistika",
            "Postavke",
          ].map((tab, index) => (
            <button
              key={tab}
              className={`shrink-0 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                index === 0
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:bg-white hover:text-slate-950"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
      <div className="mx-auto max-w-7xl space-y-6">
        <MembersTable />
      </div>
    </main>
  );
}
