import ClubCard from "@/app/_components/clubComponents/ClubCard";
import { auth } from "@/app/_lib/auth";

import { getClubs } from "../../_lib/data-service";
import { redirect } from "next/navigation";

async function ClubsList() {
  const session = await auth();

  if (!session?.user?.profileId) {
    redirect("/signin");
  }

  const { clubs, error } = await getClubs(session.user.profileId);

  if (error) {
    throw new Error("Greška pri učitavanju klubova.");
  }

  return (
    <div className="grid min-h-[60vh] content-center grid-cols-[repeat(auto-fit,minmax(min(100%,320px),380px))] justify-center gap-5">
      {clubs?.map((club) => (
        <ClubCard key={club.id} club={club} />
      ))}
    </div>
  );
}

export default ClubsList;
