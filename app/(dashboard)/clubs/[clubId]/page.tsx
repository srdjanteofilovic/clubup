import Image from "next/image";
import taekwondoFight from "@/public/taekwondo_fight.jpg";
import logo from "@/public/logo.png";

import {
  Activity,
  Award,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Dumbbell,
  MapPin,
  MoreHorizontal,
  Plus,
  TrendingUp,
  UserPlus,
  Users,
  UserRound,
  Pencil,
} from "lucide-react";

// TODOERROR replace all comments with english version

// REPLACE HARDCODEC ARRAYS [DATA] WIHT REAL DATA FROM DATABASE
const statistics = [
  {
    title: "Ukupno članova",
    value: "95",
    change: "+3",
    description: "u odnosu na prošli mjesec",
    icon: Users,
    color: "bg-blue-500",
    trend: "up",
  },
  {
    title: "Seniori",
    value: "21",
    change: "+1",
    description: "u odnosu na prošli mjesec",
    icon: UserRound,
    color: "bg-violet-500",
    trend: "up",
  },
  {
    title: "Mladi članovi",
    value: "74",
    change: "+2",
    description: "u odnosu na prošli mjesec",
    icon: Users,
    color: "bg-cyan-500",
    trend: "up",
  },
  {
    title: "Aktivni treninzi",
    value: "4",
    change: "Danas",
    description: "planirana treninga",
    icon: CalendarDays,
    color: "bg-emerald-500",
    trend: "neutral",
  },
];

const trainings = [
  {
    name: "Djeca (početnici)",
    time: "18:30 – 19:30",
    group: "Mlađi / Početnici",
    status: "U toku",
    color: "bg-emerald-500",
  },
  {
    name: "Omladina i seniori",
    time: "19:30 – 21:00",
    group: "Napredni nivo",
    status: "Sljedeći",
    color: "bg-blue-500",
  },
  {
    name: "Takmičarska grupa",
    time: "21:00 – 22:00",
    group: "Takmičari",
    status: "Kasnije",
    color: "bg-violet-500",
  },
];

const groups = [
  {
    name: "Djeca (početnici)",
    count: 32,
    percentage: 33.7,
    color: "bg-blue-500",
  },
  {
    name: "Djeca (napredni)",
    count: 28,
    percentage: 29.5,
    color: "bg-violet-500",
  },
  {
    name: "Omladina",
    count: 18,
    percentage: 18.9,
    color: "bg-cyan-500",
  },
  {
    name: "Seniori",
    count: 17,
    percentage: 17.9,
    color: "bg-amber-400",
  },
];

const members = [
  {
    name: "Luka Petrović",
    age: 12,
    group: "Početnici",
    date: "Danas",
    initials: "LP",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Mateo Jovanović",
    age: 16,
    group: "Napredni",
    date: "Juče",
    initials: "MJ",
    color: "bg-violet-100 text-violet-700",
  },
  {
    name: "Ana Kovačević",
    age: 14,
    group: "Početnici",
    date: "16.10.",
    initials: "AK",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Nikola Ristić",
    age: 18,
    group: "Seniori",
    date: "15.10.",
    initials: "NR",
    color: "bg-emerald-100 text-emerald-700",
  },
];

const activities = [
  {
    title: "Novi član se pridružio klubu",
    description: "Luka Petrović · Početnici",
    time: "Danas, 10:24",
    icon: UserPlus,
  },
  {
    title: "Završen trening",
    description: "Omladina i seniori",
    time: "Danas, 09:12",
    icon: CheckCircle2,
  },
  {
    title: "Ažuriran raspored treninga",
    description: "Subota, 18.10.2026.",
    time: "Juče, 16:45",
    icon: CalendarDays,
  },
  {
    title: "Novi član se pridružio klubu",
    description: "Mateo Jovanović · Napredni",
    time: "Juče, 12:10",
    icon: Users,
  },
];

//TODOERROR CREATE FUNCTION FOR GROUP SECTION HEADING
function SectionHeading({ title, action }: { title: string; action?: string }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <h3 className="text-base font-semibold text-slate-900">{title}</h3>

      {action && (
        <button className="flex shrink-0 items-center gap-1 text-sm font-medium text-blue-600 transition hover:text-blue-800">
          {action}
          <ChevronRight size={16} />
        </button>
      )}
    </div>
  );
}

//TODOERROR CREATE FUNCTION FOR GROUP SECTION STATE CARDS
function StatCard({ item }: { item: (typeof statistics)[number] }) {
  const Icon = item.icon;

  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5">
      <div className="flex items-start gap-3">
        <div
          className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${item.color}`}
        >
          <Icon size={22} className="text-white" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm text-slate-500">{item.title}</p>

          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900">
              {item.value}
            </span>

            {item.trend === "up" ? (
              <span className="flex items-center gap-0.5 text-xs font-semibold text-emerald-600">
                <TrendingUp size={14} />
                {item.change}
              </span>
            ) : (
              <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                {item.change}
              </span>
            )}
          </div>

          <p className="mt-1 text-xs leading-5 text-slate-500">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}

//TODOERROR CREATE FUNCTION FOR STATISTICS CHART
function AttendanceChart() {
  const points =
    "0,120 38,94 76,106 114,82 152,90 190,59 228,74 266,45 304,66 342,38 380,52 418,22 456,34 494,8";

  return (
    <div className="mt-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-3xl font-bold text-slate-900">78%</p>
          <p className="mt-1 text-sm text-slate-500">
            Prosječna posjećenost treninga
          </p>
        </div>

        <div className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
          <span className="inline-flex items-center gap-1">
            <TrendingUp size={15} />
            +6,4%
          </span>
        </div>
      </div>

      <div className="w-full">
        <svg
          viewBox="0 0 510 165"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Ilustrativni grafikon posjećenosti treninga"
        >
          <defs>
            <linearGradient id="attendance-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[25, 60, 95, 130].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="500"
              y2={y}
              stroke="#E2E8F0"
              strokeDasharray="4 5"
            />
          ))}

          <polygon
            points={`0,145 ${points} 494,145`}
            fill="url(#attendance-fill)"
          />

          <polyline
            points={points}
            fill="none"
            stroke="#3B82F6"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.split(" ").map((point, index) => {
            const [cx, cy] = point.split(",").map(Number);

            return <circle key={index} cx={cx} cy={cy} r="3" fill="#2563EB" />;
          })}
        </svg>
      </div>

      <div className="mt-2 flex justify-between text-xs text-slate-400">
        <span>16.09.</span>
        <span>23.09.</span>
        <span>30.09.</span>
        <span>07.10.</span>
        <span>14.10.</span>
      </div>
    </div>
  );
}

//TODOERROR CREATE FUNCTION FOR GROUP STATISTICS
function GroupBreakdown() {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-5">
        <div
          className="relative size-28 shrink-0 rounded-full sm:size-32"
          style={{
            background:
              "conic-gradient(#3B82F6 0% 33.7%, #8B5CF6 33.7% 63.2%, #06B6D4 63.2% 82.1%, #FBBF24 82.1% 100%)",
          }}
        >
          <div className="absolute inset-3 flex flex-col items-center justify-center rounded-full bg-white">
            <span className="text-2xl font-bold text-slate-900">95</span>
            <span className="text-xs text-slate-500">članova</span>
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-3">
          {groups.map((group) => (
            <div key={group.name} className="flex items-center gap-2">
              <span
                className={`size-2.5 shrink-0 rounded-full ${group.color}`}
              />

              <span className="min-w-0 flex-1 truncate text-xs text-slate-600 sm:text-sm">
                {group.name}
              </span>

              <span className="text-sm font-semibold text-slate-900">
                {group.count}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {groups.map((group) => (
          <div key={group.name}>
            <div className="mb-1 flex justify-between text-xs text-slate-500">
              <span>{group.name}</span>
              <span>{group.percentage}%</span>
            </div>

            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${group.color}`}
                style={{ width: `${group.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

async function Page({ params }: { params: Promise<{ clubId: string }> }) {
  const { clubId } = await params;

  return (
    <main className="min-h-dvh bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto w-full max-w-[1600px] space-y-6">
        {/* CLUBS HEADER  */}

        <section className="relative isolate overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* BACKGROUND FOR HEADER */}
          <div className="absolute inset-y-0 right-0 -z-10 w-1/2">
            <Image
              src={taekwondoFight}
              // Change alt attribute
              alt="Taekwondo borba"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[50%_30%] grayscale"
            />

            <div className="absolute inset-0 bg-linear-to-r from-white via-white/90 to-white/20" />
          </div>

          {/* Left side  */}
          {/* Informations about current club: Club logo, name, etc  */}
          <div className="relative flex flex-col gap-5 p-5 sm:p-7 lg:flex-row lg:items-center lg:gap-8 lg:p-8">
            <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:size-32">
              <Image
                src={logo}
                alt="Logo TKD Klub Derventa"
                className="h-full w-full object-contain"
                priority
              />
            </div>

            <div className="min-w-0 flex-1 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                  TKD Klub Derventa
                </h1>
                <BadgeCheck
                  size={25}
                  className="shrink-0 fill-blue-600 text-white"
                />
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-600">
                <span className="flex items-center gap-2">
                  <Award size={18} className="text-blue-600" />
                  Taekwondo
                </span>

                <span className="flex items-center gap-2">
                  <MapPin size={18} className="text-blue-600" />
                  Derventa, BiH
                </span>

                <span className="flex items-center gap-2">
                  <CalendarDays size={18} className="text-blue-600" />
                  Osnovan 1983.
                </span>
              </div>

              {/* Club Descritption */}
              <p className="max-w-2xl text-sm leading-6 text-slate-600">
                TKD Klub Derventa je jedan od najstarijih taekwondo klubova u
                Bosni i Hercegovini. Ponosni smo na našu tradiciju, rezultate i
                posvećenost razvoju mladih sportista.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  Aktivan klub
                </span>

                <span className="text-sm text-slate-500">
                  ID kluba: {clubId}
                </span>
              </div>
            </div>
            {/* //////////////////////////////////////// */}
            {/* ADD DELETE BUTTON AND ITS FUNCTIONALITY */}
            {/* ADD FUNCTIONALITY TO EDIT BUTTON  */}
            {/* //////////////////////////////////////// */}
            <button className="flex shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 lg:self-start">
              <Pencil size={17} />
              Uredi klub
            </button>
          </div>
        </section>

        {/* NAVIGATION SECTION */}
        {/* ADD Links to navigation tabs  TODOERROR*/}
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

        {/* STATISTIKE */}
        {/* TODOERROR ADD real statistics about members, clubs and groups */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statistics.map((item) => (
            <StatCard key={item.title} item={item} />
          ))}
        </section>

        {/* GLAVNI RED */}

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-12">
          {/* POSJEĆENOST */}

          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Activity size={21} />
                </div>

                <div>
                  <h2 className="font-semibold text-slate-900">
                    Posjećenost treninga
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Pregled dolazaka članova
                  </p>
                </div>
              </div>

              <button className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-600 hover:bg-slate-50">
                Posljednjih 30 dana
                <ChevronRight size={14} />
              </button>
            </div>

            <AttendanceChart />

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
              <div>
                <p className="text-xs text-slate-500">Prosječno prisutnih</p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  28 članova
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Evidentirani treninzi</p>
                <p className="mt-1 text-xl font-bold text-slate-900">42</p>
              </div>
            </div>
          </div>

          {/* RASPORED */}

          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-3">
            <SectionHeading title="Raspored treninga" action="Pogledaj sve" />

            <div className="space-y-0">
              {trainings.map((training) => (
                <div
                  key={training.name}
                  className="border-b border-slate-100 py-4 first:pt-0 last:border-0 last:pb-0"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-1.5 size-2.5 shrink-0 rounded-full ${training.color}`}
                    />

                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-semibold text-slate-800">
                        {training.name}
                      </h4>

                      <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-600">
                        <Clock3 size={14} />
                        {training.time}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {training.group}
                      </p>

                      <span
                        className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                          training.status === "U toku"
                            ? "bg-emerald-50 text-emerald-700"
                            : training.status === "Sljedeći"
                              ? "bg-blue-50 text-blue-700"
                              : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {training.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
              <CalendarDays size={17} />
              Otvori raspored
            </button>
          </div>

          {/* BRZE AKCIJE */}

          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-3">
            <SectionHeading title="Brze akcije" />

            <div className="space-y-3">
              <button className="flex w-full items-center gap-3 rounded-xl bg-blue-600 p-3.5 text-left text-white transition hover:bg-blue-700">
                <UserPlus size={20} />
                <span className="flex-1 text-sm font-semibold">
                  Dodaj člana
                </span>
                <Plus size={17} />
              </button>

              <button className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-3.5 text-left text-slate-700 transition hover:bg-slate-50">
                <CalendarDays size={20} className="text-blue-600" />
                <span className="flex-1 text-sm font-medium">
                  Unesi trening
                </span>
                <ChevronRight size={16} />
              </button>

              <button className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-3.5 text-left text-slate-700 transition hover:bg-slate-50">
                <Users size={20} className="text-blue-600" />
                <span className="flex-1 text-sm font-medium">
                  Pregled članova
                </span>
                <ChevronRight size={16} />
              </button>

              <button className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-3.5 text-left text-slate-700 transition hover:bg-slate-50">
                <Dumbbell size={20} className="text-blue-600" />
                <span className="flex-1 text-sm font-medium">
                  Upravljaj grupama
                </span>
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="mt-5 rounded-xl bg-blue-50 p-4">
              <div className="flex items-center gap-2 text-blue-700">
                <Activity size={18} />
                <span className="text-sm font-semibold">Savjet za trenera</span>
              </div>

              <p className="mt-2 text-xs leading-5 text-blue-800">
                Redovno evidentiraj prisustvo kako bi statistike posjećenosti
                bile što preciznije.
              </p>
            </div>
          </div>
        </section>

        {/* DONJI RED */}

        <section className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-3">
          {/* GRUPE */}

          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionHeading title="Grupe po uzrastu" action="Pogledaj sve" />

            <GroupBreakdown />

            <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Upravljaj grupama
              <ChevronRight size={16} />
            </button>
          </div>

          {/* NEDAVNI ČLANOVI */}

          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionHeading title="Nedavni članovi" action="Pogledaj sve" />

            <div className="space-y-1">
              {members.map((member) => (
                <div
                  key={member.name}
                  className="flex items-center gap-3 rounded-lg px-2 py-3 transition hover:bg-slate-50"
                >
                  <div
                    className={`flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${member.color}`}
                  >
                    {member.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      {member.name}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {member.age} godina · {member.group}
                    </p>
                  </div>

                  <span className="shrink-0 text-xs text-slate-400">
                    {member.date}
                  </span>

                  <button
                    aria-label={`Opcije za člana ${member.name}`}
                    className="text-slate-400 hover:text-slate-700"
                  >
                    <MoreHorizontal size={19} />
                  </button>
                </div>
              ))}
            </div>

            <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <Users size={17} />
              Svi članovi
            </button>
          </div>

          {/* AKTIVNOSTI */}

          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2 2xl:col-span-1">
            <SectionHeading
              title="Najnovije aktivnosti"
              action="Pogledaj sve"
            />

            <div className="space-y-1">
              {activities.map((activity, index) => {
                const Icon = activity.icon;

                return (
                  <div
                    key={`${activity.title}-${index}`}
                    className="flex gap-3 rounded-lg px-2 py-3 transition hover:bg-slate-50"
                  >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold leading-5 text-slate-800">
                        {activity.title}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {activity.description}
                      </p>

                      <p className="mt-2 text-xs text-slate-400">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl border border-dashed border-slate-200 p-4">
              <div className="flex items-center gap-2 text-slate-700">
                <CheckCircle2 size={18} className="text-emerald-600" />
                <span className="text-sm font-medium">Klub je ažuriran</span>
              </div>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Ovdje će se prikazivati najvažnije promjene u klubu.
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER */}

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 py-4 text-xs text-slate-500">
          <span>ClubUp · Upravljanje sportskim klubom</span>
        </footer>
      </div>
    </main>
  );
}

export default Page;
