"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import type { Member } from "@/app/types";
import {
  UserRound,
  Phone,
  CalendarDays,
  Award,
  CreditCard,
  Pencil,
  CheckCircle2,
  Clock,
  Users,
  ChevronLeft,
  ChevronRight,
  Ruler,
  Weight,
} from "lucide-react";
import Modal from "../../ui/Modal";
import { useModal } from "@/app/_context/ModalContext";

type MemberModalDetailsProp = {
  member: Member;

  onEdit?: (member: Member) => void;
};

// Demo payment data - will be replaced with Supabase data
const paymentHistory: Record<number, number[]> = {
  2025: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  2026: [1, 2, 3, 4, 5, 6, 7, 9],
};

const months = [
  "Januar",
  "Februar",
  "Mart",
  "April",
  "Maj",
  "Jun",
  "Jul",
  "Avgust",
  "Septembar",
  "Oktobar",
  "Novembar",
  "Decembar",
];

export function MemberModalDetails({
  member,

  onEdit,
}: MemberModalDetailsProp) {
  const { closeModal } = useModal();

  const currentDate = new Date();

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1;

  // Get membership date
  const joinedAt = member.joinedAt;

  const joiningDate = joinedAt ? new Date(`${joinedAt}T00:00:00`) : null;

  const hasValidJoiningDate =
    joiningDate !== null && !Number.isNaN(joiningDate.getTime());

  const joiningYear = hasValidJoiningDate
    ? joiningDate.getFullYear()
    : currentYear;

  const joiningMonth = hasValidJoiningDate
    ? joiningDate.getMonth() + 1
    : currentMonth;

  // Initialize selected year and month page
  const [selectedYear, setSelectedYear] = useState(currentYear);

  const [pageIndex, setPageIndex] = useState(() => {
    const firstMonth = currentYear === joiningYear ? joiningMonth : 1;

    const availableMonths = 12 - firstMonth + 1;

    return Math.max(0, Math.ceil(availableMonths / 3) - 1);
  });

  // Get the first and last available months for the selected year
  const firstAvailableMonth = selectedYear === joiningYear ? joiningMonth : 1;

  const lastAvailableMonth = 12;

  const availableMonthCount = Math.max(
    0,
    lastAvailableMonth - firstAvailableMonth + 1,
  );

  const maxPageIndex = Math.max(0, Math.ceil(availableMonthCount / 3) - 1);

  // Check whether month navigation should be disabled
  const isPreviousDisabled = pageIndex === 0 && selectedYear <= joiningYear;

  const isNextDisabled =
    pageIndex >= maxPageIndex && selectedYear >= currentYear;

  // Display three months at a time
  const displayedMonths = Array.from(
    {
      length: Math.min(3, Math.max(0, availableMonthCount - pageIndex * 3)),
    },
    (_, index) => {
      const month = firstAvailableMonth + pageIndex * 3 + index;

      return {
        month,
        name: months[month - 1],
      };
    },
  );

  // Navigate between years
  const handlePreviousYear = () => {
    if (selectedYear <= joiningYear) return;

    setSelectedYear((year) => year - 1);
    setPageIndex(0);
  };

  const handleNextYear = () => {
    if (selectedYear >= currentYear) return;

    setSelectedYear((year) => year + 1);
    setPageIndex(0);
  };

  // Navigate between three-month pages and years
  const handlePreviousMonths = () => {
    if (pageIndex > 0) {
      setPageIndex((page) => page - 1);
      return;
    }

    if (selectedYear > joiningYear) {
      const previousYear = selectedYear - 1;

      const previousFirstMonth =
        previousYear === joiningYear ? joiningMonth : 1;

      const previousLastMonth =
        previousYear === currentYear ? currentMonth : 12;

      const previousMonthCount = Math.max(
        0,
        previousLastMonth - previousFirstMonth + 1,
      );

      const previousMaxPage = Math.max(
        0,
        Math.ceil(previousMonthCount / 3) - 1,
      );

      setSelectedYear(previousYear);
      setPageIndex(previousMaxPage);
    }
  };

  const handleNextMonths = () => {
    if (pageIndex < maxPageIndex) {
      setPageIndex((page) => page + 1);
      return;
    }

    if (selectedYear < currentYear) {
      setSelectedYear((year) => year + 1);
      setPageIndex(0);
    }
  };

  // Get member initials
  const initials = `${member.firstName[0] ?? ""}${member.lastName[0] ?? ""}`;

  // Format dates
  const formatDate = (date?: string) => {
    if (!date) return "Nije uneseno";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Nije uneseno";
    }

    return parsedDate.toLocaleDateString("sr-Latn", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <Modal
      onClose={closeModal}
      title={`${member.firstName} ${member.lastName}`}
      description="ČLANOVI / PROFIL ČLANA"
    >
      <div className="max-h-[75vh] overflow-y-auto">
        {/* Member profile header */}
        <div className="flex flex-wrap items-center gap-4 pb-6">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#556BF6]/10 text-2xl font-bold text-[#556BF6]">
            {member.image ? (
              <img
                src={member.image}
                alt={`${member.firstName} ${member.lastName}`}
                className="h-full w-full object-cover"
              />
            ) : (
              initials
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm text-slate-500">Član kluba</p>

            <span
              className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                member.status === "Aktivan"
                  ? "bg-green-50 text-green-700"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {member.status}
            </span>
          </div>
        </div>

        <div className="space-y-7">
          {/* Basic information */}
          <section>
            <div className="mb-4 flex items-center gap-2">
              <UserRound size={17} className="text-[#556BF6]" />
              <h3 className="font-semibold text-slate-900">
                Osnovne informacije
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <InfoItem
                icon={<CalendarDays size={17} />}
                label="Datum rođenja"
                value={formatDate(member.dateOfBirth)}
              />

              <InfoItem
                icon={<CalendarDays size={17} />}
                label="Datum učlanjenja"
                value={
                  hasValidJoiningDate ? formatDate(joinedAt) : "Nije uneseno"
                }
              />

              <InfoItem
                icon={<Award size={17} />}
                label="Pojas"
                value={member.belt}
              />

              <InfoItem
                icon={<Ruler size={17} />}
                label="Visina"
                value={member.height ? `${member.height} cm` : "Nije uneseno"}
              />

              <InfoItem
                icon={<Weight size={17} />}
                label="Težina"
                value={member.weight ? `${member.weight} kg` : "Nije uneseno"}
              />

              <InfoItem
                icon={<Users size={17} />}
                label="ID člana"
                value={`#${member.id}`}
              />
            </div>
          </section>

          <div className="h-px bg-slate-100" />

          {/* Parent contact */}
          <section>
            <div className="mb-4 flex items-center gap-2">
              <Users size={17} className="text-[#556BF6]" />
              <h3 className="font-semibold text-slate-900">
                Kontakt roditelja
              </h3>
            </div>

            <InfoItem
              icon={<Phone size={17} />}
              label="Kontakt"
              value={member.parentContact || "Nije uneseno"}
            />
          </section>

          <div className="h-px bg-slate-100" />

          {/* Membership history */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CreditCard size={18} className="text-[#556BF6]" />
                <h3 className="font-semibold text-slate-900">
                  Istorija članarina
                </h3>
              </div>

              <div className="flex items-center gap-2 rounded-lg border border-slate-200 p-1">
                <button
                  onClick={handlePreviousYear}
                  disabled={selectedYear <= joiningYear}
                  className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronLeft size={17} />
                </button>

                <span className="min-w-12 text-center text-sm font-bold text-slate-900">
                  {selectedYear}.
                </span>

                <button
                  onClick={handleNextYear}
                  disabled={selectedYear >= currentYear}
                  className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>

            <div className="mb-4 flex gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                Plaćeno
              </div>

              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                Nije plaćeno
              </div>

              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                Budući mjesec
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePreviousMonths}
                disabled={isPreviousDisabled}
                className="shrink-0 rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="grid min-w-0 flex-1 grid-cols-3 gap-2">
                {displayedMonths.map(({ month, name }) => {
                  const isPaid = (paymentHistory[selectedYear] ?? []).includes(
                    month,
                  );

                  const isFutureMonth =
                    selectedYear > currentYear ||
                    (selectedYear === currentYear && month > currentMonth);

                  return (
                    <div
                      key={`${selectedYear}-${month}`}
                      className={`flex min-w-0 items-center justify-between gap-1 rounded-xl border px-2 py-3 ${
                        isPaid
                          ? "border-green-200 bg-green-50 text-green-700"
                          : isFutureMonth
                            ? "border-slate-200 bg-slate-50 text-slate-400"
                            : "border-red-200 bg-red-50 text-red-600"
                      }`}
                    >
                      <span className="truncate text-sm font-medium">
                        {name}
                      </span>

                      {isPaid ? (
                        <CheckCircle2 size={17} className="shrink-0" />
                      ) : isFutureMonth ? (
                        <CalendarDays size={17} className="shrink-0" />
                      ) : (
                        <Clock size={17} className="shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>

              <button
                onClick={handleNextMonths}
                disabled={isNextDisabled}
                className="shrink-0 rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {displayedMonths.length === 0 && (
              <p className="text-sm text-slate-400">
                Nema evidentiranih mjeseci.
              </p>
            )}
          </section>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-5 flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
        <button
          onClick={closeModal}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
        >
          Zatvori
        </button>

        {onEdit && (
          <button
            onClick={() => onEdit(member)}
            className="flex items-center gap-2 rounded-xl bg-[#556BF6] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4559df]"
          >
            <Pencil size={16} />
            Uredi člana
          </button>
        )}
      </div>
    </Modal>
  );
}

type InfoItemProps = {
  icon: ReactNode;
  label: string;
  value: string;
};

function InfoItem({ icon, label, value }: InfoItemProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-slate-400">{icon}</div>

      <div className="min-w-0">
        <p className="text-xs text-slate-400">{label}</p>

        <p className="mt-1 wrap-break-word text-sm font-medium text-slate-800">
          {value}
        </p>
      </div>
    </div>
  );
}

export default MemberModalDetails;
