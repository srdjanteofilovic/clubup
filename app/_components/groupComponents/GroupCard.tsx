import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Users,
  Dumbbell,
} from "lucide-react";

type GroupCardProps = {
  group: {
    id: number;
    name: string;
    clubName?: string;
    category?: string;
    memberCount?: number;
    trainingTime?: string;
    trainingDays?: string;
  };
};

function GroupCard({ group }: GroupCardProps) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg">
      {/* Decorative header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-blue-50 p-5">
        <div className="absolute -right-8 -top-10 size-32 rounded-full border-[20px] border-primary-100/50" />

        <div className="relative flex items-start justify-between gap-3">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary-600 text-white shadow-md shadow-primary-600/20">
            <Dumbbell size={26} strokeWidth={1.8} />
          </div>

          <span className="max-w-[60%] truncate rounded-full border border-primary-100 bg-white/90 px-3 py-1.5 text-xs font-semibold text-primary-700">
            {group.category || "Trening grupa"}
          </span>
        </div>

        <div className="relative mt-5 min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-primary-600">
            Grupa #{group.id}
          </p>

          <h2 className="mt-1 line-clamp-2 min-h-14 text-xl font-bold leading-7 text-gray-900">
            {group.name}
          </h2>

          {group.clubName && (
            <p className="mt-1 truncate text-sm text-gray-500">
              {group.clubName}
            </p>
          )}
        </div>
      </div>

      {/* Group information */}
      <div className="flex flex-1 flex-col p-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="min-w-0 rounded-xl bg-gray-50 p-3">
            <Users size={19} className="mb-3 text-primary-600" />

            <p className="text-xl font-bold text-gray-900">
              {group.memberCount ?? "—"}
            </p>

            <p className="mt-1 text-xs text-gray-500">Članova</p>
          </div>

          <div className="min-w-0 rounded-xl bg-gray-50 p-3">
            <CalendarDays size={19} className="mb-3 text-primary-600" />

            <p className="truncate text-sm font-semibold text-gray-900">
              {group.trainingDays || "Nije uneseno"}
            </p>

            <p className="mt-1 text-xs text-gray-500">Dani treninga</p>
          </div>
        </div>

        <div className="mt-4 flex min-w-0 items-center gap-3 rounded-xl border border-gray-100 px-3 py-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            <Clock3 size={18} />
          </div>

          <div className="min-w-0">
            <p className="text-xs text-gray-500">Termin treninga</p>
            <p className="mt-0.5 truncate text-sm font-semibold text-gray-800">
              {group.trainingTime || "Termin nije definisan"}
            </p>
          </div>
        </div>

        <div className="mt-5 border-t border-gray-100 pt-4">
          <Link
            href={`/groups/${group.id}`}
            className="flex w-full items-center justify-between gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-700"
          >
            <span>Otvori grupu</span>

            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default GroupCard;
