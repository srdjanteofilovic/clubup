import GroupsList from "@/app/_components/groupComponents/GroupsList";
import CreateGroupButton from "@/app/_components/groupComponents/CreateGroupButton";
import { auth } from "@/app/_lib/auth";
import { redirect } from "next/navigation";
import { getClubs } from "@/app/_lib/data-service";
import { Layers3, Users, Dumbbell } from "lucide-react";
import { Suspense } from "react";
import Spinner from "@/app/_components/Spinner";

{
  /* TODOERROR */
}
{
  /* TODOERROR   CHANGE DESIGN OF PAGE  */
}
{
  /* TODOERROR */
}

export default async function Page() {
  const session = await auth();

  if (!session?.user?.profileId) {
    redirect("/signin");
  }

  const { clubs } = await getClubs(session.user.profileId);

  return (
    <main className="min-h-dvh bg-gray-50/60 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto w-full max-w-7xl">
        {/* Page header */}
        <header className="mb-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="relative p-5 sm:p-7 lg:p-8">
            <div className="absolute -right-12 -top-16 size-56 rounded-full bg-primary-50" />
            <div className="absolute right-24 top-16 size-20 rounded-full bg-blue-50" />

            <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="min-w-0">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1.5 text-xs font-semibold text-primary-700">
                  <Layers3 size={15} />
                  Organizacija treninga
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                  Trening grupe
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
                  Organizujte svoje grupe, pratite članove i držite raspored
                  treninga pod kontrolom.
                </p>
              </div>

              {/* TODOERROR */}
              {/* TODOERROR   USE MODALCONTEXT LOGIC FOR CREATE GROUP BUTTON  */}
              {/* TODOERROR */}
              <div className="relative shrink-0">
                <CreateGroupButton clubs={clubs} />
              </div>
            </div>

            <div className="relative mt-7 grid grid-cols-1 gap-3 border-t border-gray-100 pt-5 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-700">
                  <Layers3 size={22} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Sve grupe na jednom mjestu
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Pregled i upravljanje grupama
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Users size={22} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Organizovani treninzi
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Članovi i termini po grupama
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Groups list */}
        <section aria-label="Lista trening grupa">
          <div className="mb-5 flex items-center gap-2">
            <Dumbbell size={20} className="text-primary-600" />

            <h2 className="text-lg font-bold text-gray-900">Tvoje grupe</h2>
          </div>
          <Suspense fallback={<Spinner text={"Učitavanje grupa..."} />}>
            <GroupsList />
          </Suspense>
        </section>
      </div>
    </main>
  );
}
