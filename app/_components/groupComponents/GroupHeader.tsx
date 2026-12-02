import Image, { type StaticImageData } from "next/image";
import { Download, MapPin, Plus, UserRound, Users } from "lucide-react";
import CreateButton from "../ui/CreateButton";
import AddMemberModal from "../membersComponents/Modals/AddMemberModal";

type Groups = {
  id: number;
  name: string;
};

type Props = {
  groupId: string;
  groupName: string;
  trainer: string;
  image: StaticImageData;
  logo: StaticImageData;
  groups: Groups[];
};
export function GroupHeader({
  groupId,
  groupName,
  trainer,
  image,
  logo,
  groups,
}: Props) {
  return (
    <section className="relative isolate overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[48%] md:block">
        <Image
          src={image}
          alt="Taekwondo trening"
          fill
          priority
          sizes="48vw"
          className="object-cover object-center grayscale-35"
        />
        <div className="absolute inset-0 bg-linear-to-r from-white via-white/90 to-white/15" />
        <div className="absolute inset-0 bg-linear-to-t from-white/30 to-transparent" />
      </div>
      <div className="relative flex min-h-63.75 flex-col justify-between gap-7 p-5 sm:p-7 lg:flex-row lg:items-center lg:p-8">
        <div className="max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex size-14.5 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
              <Image
                src={logo}
                alt="Logo kluba"
                width={48}
                height={48}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">
                TKD Klub Derventa
              </p>
              <div className="mt-1 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  <span className="size-1.5 rounded-full bg-emerald-500" />{" "}
                  Aktivna grupa
                </span>
                <span className="text-xs text-slate-400">ID: {groupId}</span>
              </div>
            </div>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            {groupName}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
            Upravljaj članovima grupe, njihovim podacima i statusom članstva na
            jednom mjestu.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2">
              <Users size={16} className="text-slate-400" /> Početna grupa
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-slate-400" /> Derventa
            </span>
            <span className="inline-flex items-center gap-2">
              <UserRound size={16} className="text-slate-400" /> {trainer}
            </span>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2 lg:self-end">
          {/* TODOERROR */}
          {/* TODOERROR  ADD FUNCTIONALITY FOR EXPORTING MEMBERS FILE*/}
          {/* TODOERROR */}

          <button className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white/90  px-4 py-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 cursor-pointer">
            <Download size={16} /> Izvezi članove
          </button>

          <CreateButton modal={<AddMemberModal groups={groups} />}>
            {" "}
            <Plus width={20} /> Dodaj člana
          </CreateButton>
        </div>
      </div>
    </section>
  );
}
