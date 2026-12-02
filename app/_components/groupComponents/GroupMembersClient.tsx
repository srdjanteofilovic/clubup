"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Search,
  Plus,
  Users,
  UserCheck,
  CalendarDays,
  MoreHorizontal,
  ChevronDown,
  X,
  Mail,
  Phone,
  UserRound,
  SlidersHorizontal,
  Download,
  Clock3,
  Dumbbell,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";
import Link from "next/link";

type MemberStatus = "Aktivan" | "Na pauzi" | "Neaktivan";

type Member = {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinedAt: string;
  status: MemberStatus;
};

const initialMembers: Member[] = [
  {
    id: "1",
    name: "Marko Petrović",
    email: "marko@example.com",
    phone: "+387 65 123 456",
    joinedAt: "12.09.2026.",
    status: "Aktivan",
  },
  {
    id: "2",
    name: "Nikola Jovanović",
    email: "nikola@example.com",
    phone: "+387 66 234 567",
    joinedAt: "15.09.2026.",
    status: "Aktivan",
  },
  {
    id: "3",
    name: "Luka Marković",
    email: "luka@example.com",
    phone: "+387 65 345 678",
    joinedAt: "18.09.2026.",
    status: "Na pauzi",
  },
  {
    id: "4",
    name: "Stefan Ilić",
    email: "stefan@example.com",
    phone: "+387 66 456 789",
    joinedAt: "20.09.2026.",
    status: "Aktivan",
  },
  {
    id: "5",
    name: "Filip Stanković",
    email: "filip@example.com",
    phone: "+387 65 567 890",
    joinedAt: "22.09.2026.",
    status: "Neaktivan",
  },
  {
    id: "6",
    name: "Andrej Nikolić",
    email: "andrej@example.com",
    phone: "+387 66 678 901",
    joinedAt: "25.09.2026.",
    status: "Aktivan",
  },
];

const statusStyles: Record<MemberStatus, string> = {
  Aktivan: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  "Na pauzi": "border-amber-500/20 bg-amber-500/10 text-amber-400",
  Neaktivan: "border-white/10 bg-white/[0.04] text-zinc-400",
};

export default function GroupMembersClient({ groupId }: { groupId: string }) {
  const [members, setMembers] = useState(initialMembers);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Svi članovi");
  const [showModal, setShowModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [menuMemberId, setMenuMemberId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const filteredMembers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return members.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query) ||
        member.phone.includes(query);

      const matchesFilter =
        filter === "Svi članovi" || member.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [members, search, filter]);

  const activeCount = members.filter(
    (member) => member.status === "Aktivan",
  ).length;

  const pausedCount = members.filter(
    (member) => member.status === "Na pauzi",
  ).length;

  function addMember(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newMember: Member = {
      id: crypto.randomUUID(),
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      joinedAt: new Intl.DateTimeFormat("sr-Latn", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }).format(new Date()),
      status: "Aktivan",
    };

    setMembers((previous) => [newMember, ...previous]);
    setSearch("");
    setFilter("Svi članovi");
    setForm({ name: "", email: "", phone: "" });
    setShowModal(false);
  }

  function deleteMember(member: Member) {
    const confirmed = window.confirm(
      `Da li želiš ukloniti člana ${member.name} iz prikaza?`,
    );

    if (!confirmed) return;

    setMembers((previous) => previous.filter((item) => item.id !== member.id));
    setMenuMemberId(null);
    setSelectedMember(null);
  }

  return (
    <main className="min-h-dvh bg-[#0C0D10] p-4 text-white sm:p-6 lg:p-8">
      <div className="mx-auto max-w-375 space-y-7">
        {/* Navigacija */}
        <div className="flex items-center gap-3 text-sm">
          <Link
            href="/groups"
            className="flex items-center gap-2 text-zinc-500 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Grupe
          </Link>

          <span className="text-zinc-700">/</span>
          <span className="text-zinc-300">Detalji grupe</span>
        </div>

        {/* Header */}
        <section className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
          <div className="flex items-start gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-[#556BF6]/20 bg-[#556BF6]/10 text-[#8290FF]">
              <Dumbbell size={26} />
            </div>

            <div className="min-w-0">
              <div className="mb-2 flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Pioniri A
                </h1>

                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
                  Aktivna grupa
                </span>
              </div>

              <p className="text-sm text-zinc-500">
                Taekwondo · Uzrast 10–14 godina · ID: {groupId}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-400">
                <span className="flex items-center gap-2">
                  <UserRound size={15} />
                  Trener: Goran
                </span>
                <span className="flex items-center gap-2">
                  <CalendarDays size={15} />
                  Ponedjeljak, srijeda i petak
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#556BF6] px-4 py-3 text-sm font-medium transition hover:bg-[#465be0]"
            >
              <Plus size={18} />
              Dodaj člana
            </button>

            <button
              onClick={() => {
                const csv = [
                  "Ime,Email,Telefon,Status,Datum uclanjenja",
                  ...filteredMembers.map((member) =>
                    [
                      member.name,
                      member.email,
                      member.phone,
                      member.status,
                      member.joinedAt,
                    ]
                      .map((value) => `"${value.replace(/"/g, '""')}"`)
                      .join(","),
                  ),
                ].join("\n");

                const blob = new Blob(["\uFEFF" + csv], {
                  type: "text/csv;charset=utf-8;",
                });
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = "clanovi-grupe.csv";
                link.click();
                URL.revokeObjectURL(url);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#15171C] px-4 py-3 text-sm text-zinc-300 transition hover:bg-[#1C1F26]"
            >
              <Download size={17} />
              Izvezi listu
            </button>
          </div>
        </section>

        {/* Statistike */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Ukupno članova"
            value={members.length}
            subtitle="Članovi ove grupe"
            icon={<Users size={20} />}
            iconClass="bg-[#556BF6]/10 text-[#8290FF]"
          />

          <StatCard
            title="Aktivni članovi"
            value={activeCount}
            subtitle="Trenutno aktivni"
            icon={<UserCheck size={20} />}
            iconClass="bg-emerald-500/10 text-emerald-400"
          />

          <StatCard
            title="Na pauzi"
            value={pausedCount}
            subtitle="Privremeno odsutni"
            icon={<Clock3 size={20} />}
            iconClass="bg-amber-500/10 text-amber-400"
          />

          <StatCard
            title="Kapacitet grupe"
            value={`${members.length}/20`}
            subtitle={
              members.length >= 20
                ? "Grupa je popunjena"
                : `${20 - members.length} slobodnih mjesta`
            }
            icon={<Users size={20} />}
            iconClass="bg-violet-500/10 text-violet-400"
          />
        </section>

        {/* Podaci o grupi */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_300px]">
          <div className="rounded-2xl border border-white/[0.07] bg-[#14161B] p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-semibold">Informacije o grupi</h2>
                <p className="mt-1 text-sm text-zinc-500">
                  Osnovni podaci i raspored
                </p>
              </div>

              <button
                onClick={() =>
                  window.alert(
                    "Uređivanje grupe ćemo povezati s formom za izmjenu podataka.",
                  )
                }
                className="rounded-lg border border-white/10 p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white"
                aria-label="Uredi grupu"
              >
                <Pencil size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <InfoItem label="Naziv grupe" value="Pioniri A" />
              <InfoItem label="Sport" value="Taekwondo" />
              <InfoItem label="Uzrast" value="10–14 godina" />
              <InfoItem label="Glavni trener" value="Goran" />
              <InfoItem label="Termini treninga" value="Pon. / Sri. / Pet." />
              <InfoItem label="Vrijeme" value="18:30 – 19:30" />
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-[#14161B] p-5 sm:p-6">
            <h2 className="font-semibold">Popunjenost grupe</h2>
            <p className="mt-1 text-sm text-zinc-500">Trenutni broj članova</p>

            <div className="mt-7 flex items-end justify-between">
              <span className="text-3xl font-semibold">
                {members.length}
                <span className="text-lg text-zinc-600"> / 20</span>
              </span>
              <span className="text-sm text-zinc-400">
                {Math.min(100, Math.round((members.length / 20) * 100))}%
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/6">
              <div
                className="h-full rounded-full bg-[#556BF6] transition-all"
                style={{
                  width: `${Math.min(100, (members.length / 20) * 100)}%`,
                }}
              />
            </div>

            <p className="mt-4 text-xs leading-5 text-zinc-500">
              Kapacitet grupe je 20 članova. Dodavanje novih članova može se
              ograničiti kada se kapacitet popuni.
            </p>
          </div>
        </section>

        {/* Tabela članova */}
        <section className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#14161B]">
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] p-5 sm:p-6 xl:flex-row xl:items-center">
            <div>
              <h2 className="text-lg font-semibold">Članovi grupe</h2>
              <p className="mt-1 text-sm text-zinc-500">
                Pregled i upravljanje članovima ove grupe
              </p>
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#556BF6] px-4 py-2.5 text-sm font-medium transition hover:bg-[#465be0] xl:hidden"
            >
              <Plus size={17} />
              Dodaj člana
            </button>
          </div>

          <div className="flex flex-col gap-3 border-b border-white/[0.07] p-4 sm:flex-row sm:items-center sm:p-5">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Pretraži ime, email ili telefon..."
                className="w-full rounded-xl border border-white/8 bg-[#0C0D10] py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-zinc-600 focus:border-[#556BF6]/60"
              />
            </div>

            <div className="relative sm:w-48">
              <SlidersHorizontal
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
              />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-white/8 bg-[#0C0D10] py-3 pl-10 pr-9 text-sm text-zinc-300 outline-none focus:border-[#556BF6]/60"
              >
                <option>Svi članovi</option>
                <option>Aktivan</option>
                <option>Na pauzi</option>
                <option>Neaktivan</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500"
              />
            </div>

            <span className="whitespace-nowrap text-sm text-zinc-500">
              {filteredMembers.length} rezultata
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-190 text-left">
              <thead>
                <tr className="border-b border-white/6 text-xs uppercase tracking-wider text-zinc-500">
                  <th className="px-6 py-4 font-medium">Član</th>
                  <th className="px-5 py-4 font-medium">Kontakt</th>
                  <th className="px-5 py-4 font-medium">Učlanjen</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 text-right font-medium">Akcije</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5">
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="transition hover:bg-white/2">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/6 bg-[#20232B] text-sm font-semibold text-zinc-300">
                          {member.name
                            .split(" ")
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join("")
                            .toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-zinc-200">
                            {member.name}
                          </p>
                          <p className="mt-1 text-xs text-zinc-600">
                            ID: {member.id.slice(0, 8)}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-zinc-300">
                        {member.email || "—"}
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">
                        {member.phone || "—"}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-zinc-400">
                      {member.joinedAt}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-medium ${statusStyles[member.status]}`}
                      >
                        <span className="size-1.5 rounded-full bg-current" />
                        {member.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="relative flex justify-end">
                        <button
                          onClick={() =>
                            setMenuMemberId((current) =>
                              current === member.id ? null : member.id,
                            )
                          }
                          aria-label={`Akcije za ${member.name}`}
                          className="rounded-lg p-2 text-zinc-500 transition hover:bg-white/6 hover:text-white"
                        >
                          <MoreHorizontal size={19} />
                        </button>

                        {menuMemberId === member.id && (
                          <div className="absolute right-0 top-10 z-20 w-48 rounded-xl border border-white/10 bg-[#1B1E25] p-1.5 shadow-2xl">
                            <button
                              onClick={() => {
                                setSelectedMember(member);
                                setMenuMemberId(null);
                              }}
                              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm text-zinc-300 hover:bg-white/6"
                            >
                              <Eye size={15} />
                              Detalji člana
                            </button>
                            <button
                              onClick={() => {
                                setForm({
                                  name: member.name,
                                  email: member.email,
                                  phone: member.phone,
                                });
                                setSelectedMember(member);
                                setMenuMemberId(null);
                              }}
                              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm text-zinc-300 hover:bg-white/6"
                            >
                              <Pencil size={15} />
                              Uredi podatke
                            </button>
                            <button
                              onClick={() => deleteMember(member)}
                              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm text-red-400 hover:bg-red-500/10"
                            >
                              <Trash2 size={15} />
                              Ukloni iz prikaza
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredMembers.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-16 text-center">
                      <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-white/4 text-zinc-500">
                        <Users size={22} />
                      </div>
                      <p className="mt-4 font-medium text-zinc-300">
                        Nema pronađenih članova
                      </p>
                      <p className="mt-1 text-sm text-zinc-500">
                        Pokušaj promijeniti pretragu ili filter.
                      </p>
                      <button
                        onClick={() => {
                          setSearch("");
                          setFilter("Svi članovi");
                        }}
                        className="mt-4 text-sm text-[#8290FF] hover:text-white"
                      >
                        Poništi filtere
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-2 border-t border-white/6 px-5 py-4 text-xs text-zinc-500 sm:flex-row sm:items-center">
            <span>
              Prikazano {filteredMembers.length} od {members.length} članova
            </span>
            <span>Grupa · Pioniri A</span>
          </div>
        </section>
      </div>

      {/* Modal za dodavanje člana */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
        >
          <div className="my-auto w-full max-w-lg rounded-2xl border border-white/10 bg-[#15171C] shadow-2xl">
            <div className="flex items-start justify-between border-b border-white/[0.07] p-5 sm:p-6">
              <div>
                <h2 className="text-lg font-semibold">Dodaj novog člana</h2>
                <p className="mt-1 text-sm text-zinc-500">
                  Unesi osnovne podatke člana grupe.
                </p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                aria-label="Zatvori modal"
                className="rounded-lg p-2 text-zinc-500 hover:bg-white/6 hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={addMember} className="space-y-5 p-5 sm:p-6">
              <div>
                <label
                  htmlFor="member-name"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Ime i prezime <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <UserRound
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
                  />
                  <input
                    id="member-name"
                    required
                    autoFocus
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Npr. Marko Petrović"
                    className="w-full rounded-xl border border-white/8 bg-[#0C0D10] py-3 pl-10 pr-4 text-sm outline-none placeholder:text-zinc-600 focus:border-[#556BF6]/70"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="member-email"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Email adresa
                </label>
                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
                  />
                  <input
                    id="member-email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="ime@email.com"
                    className="w-full rounded-xl border border-white/8 bg-[#0C0D10] py-3 pl-10 pr-4 text-sm outline-none placeholder:text-zinc-600 focus:border-[#556BF6]/70"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="member-phone"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Broj telefona
                </label>
                <div className="relative">
                  <Phone
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
                  />
                  <input
                    id="member-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+387 65 123 456"
                    className="w-full rounded-xl border border-white/8 bg-[#0C0D10] py-3 pl-10 pr-4 text-sm outline-none placeholder:text-zinc-600 focus:border-[#556BF6]/70"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-[#556BF6]/15 bg-[#556BF6]/6 p-3.5">
                <div className="flex gap-3">
                  <Users size={18} className="mt-0.5 shrink-0 text-[#8290FF]" />
                  <p className="text-xs leading-5 text-zinc-400">
                    Član će biti prikazan kao aktivan. Podaci o roditelju,
                    datumu rođenja i članarini mogu se dodati u proširenu formu
                    za upis.
                  </p>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-300 transition hover:bg-white/4"
                >
                  Odustani
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#556BF6] px-5 py-3 text-sm font-medium transition hover:bg-[#465be0]"
                >
                  <Plus size={17} />
                  Dodaj člana
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal za detalje / uređivanje */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-md rounded-2xl border border-white/10 bg-[#15171C] p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-12 items-center justify-center rounded-xl bg-[#556BF6]/10 font-semibold text-[#8290FF]">
                  {selectedMember.name
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase()}
                </div>
                <div>
                  <h2 className="font-semibold">{selectedMember.name}</h2>
                  <p className="mt-1 text-xs text-zinc-500">
                    Član grupe Pioniri A
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedMember(null);
                  setForm({ name: "", email: "", phone: "" });
                }}
                className="rounded-lg p-2 text-zinc-500 hover:bg-white/6 hover:text-white"
                aria-label="Zatvori"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <InfoItem label="Email" value={selectedMember.email || "—"} />
              <InfoItem label="Telefon" value={selectedMember.phone || "—"} />
              <InfoItem
                label="Datum učlanjenja"
                value={selectedMember.joinedAt}
              />
              <div>
                <p className="mb-2 text-xs text-zinc-500">Status</p>
                <span
                  className={`inline-flex rounded-full border px-2.5 py-1.5 text-xs ${statusStyles[selectedMember.status]}`}
                >
                  {selectedMember.status}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedMember(null);
                setForm({ name: "", email: "", phone: "" });
              }}
              className="mt-6 w-full rounded-xl border border-white/10 py-3 text-sm text-zinc-300 hover:bg-white/4"
            >
              Zatvori
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon,
  iconClass,
}: {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ReactNode;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#14161B] p-5 transition hover:border-white/12">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-zinc-500">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight">{value}</p>
        </div>
        <div
          className={`flex size-11 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>
      </div>
      <p className="mt-3 text-xs text-zinc-500">{subtitle}</p>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="mb-1.5 text-xs text-zinc-500">{label}</p>
      <p className="text-sm font-medium text-zinc-200">{value}</p>
    </div>
  );
}
