import ClubStatistics from "@/app/_components/clubComponents/ClubStatistics";
import ClubFilters from "@/app/_components/clubComponents/ClubFilters";
import ClubFooter from "@/app/_components/clubComponents/ClubFooter";
import ClubsList from "@/app/_components/clubComponents/ClubsList";
import { Suspense } from "react";
import Spinner from "@/app/_components/Spinner";
import CreateButton from "@/app/_components/ui/CreateButton";
import CreateClubModal from "@/app/_components/clubComponents/CreateClubModal";

async function Page() {
  return (
    <div className="min-h-screen w-full bg-gray-50">
      <div className="mx-auto flex min-h-screen w-full max-w-350 flex-col gap-8 p-6 lg:p-10">
        {/* Header */}
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-primary-600">ORGANIZACIJA</p>

            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900">
              Moji klubovi
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Upravljajte svojim klubovima na jednom mjestu.
            </p>
          </div>

          <CreateButton modal={<CreateClubModal />}>Dodaj klub +</CreateButton>
        </header>

        {/* Statistics */}
        <ClubStatistics />

        {/* Clubs */}
        <section className="flex flex-col  gap-5">
          <div className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Svi klubovi
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Izaberite klub za pregled grupa i članova.
              </p>
            </div>

            <ClubFilters />
          </div>

          {
            <Suspense fallback={<Spinner text={"Učitavanje klubova..."} />}>
              <ClubsList />
            </Suspense>

            // TODOERROR
            // TODOERROR Add functionalies for case if there is no clubs yet
            // TODOERROR
            // <div className="flex flex-col items-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
            //   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-gray-500">
            //     <Building2 size={23} />
            //   </div>
            //   <h3 className="mt-4 font-semibold text-gray-900">
            //     Još nemate nijedan klub
            //   </h3>
            //   <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
            //     Kreirajte prvi klub kako biste na jednom mjestu organizovali
            //     grupe, trenere i članove.
            //   </p>
            //   <div className="mt-5">
            //     <Button>
            //       <Plus size={18} />
            //       Kreiraj klub
            //     </Button>
            //   </div>
            // </div>
          }
        </section>

        {/* Footer stays at the bottom */}

        <div className="mt-auto">
          <ClubFooter />
        </div>
      </div>
    </div>
  );
}

export default Page;
