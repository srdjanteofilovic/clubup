import { Building2, Users, UsersRound } from "lucide-react";

function ClubStatistics() {
  const statistics = [
    {
      label: "Ukupno klubova",
      value: "—",
      icon: Building2,
      iconStyle: "bg-primary-50 text-primary-600",
    },
    {
      label: "Članovi",
      value: "—",
      icon: Users,
      iconStyle: "bg-primary-50 text-primary-600",
    },
    {
      label: "Trenažne grupe",
      value: "—",
      icon: UsersRound,
      iconStyle: "bg-primary-50 text-primary-600",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {statistics.map((statistic) => {
        const Icon = statistic.icon;

        return (
          <div
            key={statistic.label}
            className="flex items-center gap-4 rounded-xl border border-gray-200/80 bg-white p-5"
          >
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${statistic.iconStyle}`}
            >
              <Icon size={21} />
            </div>

            <div>
              <p className="text-sm text-gray-500">{statistic.label}</p>
              <p className="mt-1 text-2xl font-semibold text-gray-900">
                {statistic.value}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default ClubStatistics;
