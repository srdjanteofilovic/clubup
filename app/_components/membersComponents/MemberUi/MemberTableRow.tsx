import { Ellipsis } from "lucide-react";
import type { Member, PaymentStatus } from "@/app/types";

const paymentStatusStyles: Record<PaymentStatus, string> = {
  plaćeno: "bg-green-100 text-green-700 border border-green-300",
  "nije plaćeno": "bg-yellow-100 text-yellow-700 border border-yellow-300",
  dugovanje: "bg-red-100 text-red-700 border border-red-300",
};

type MemberTableRowPorps = {
  member: Member;
  onClick: () => void;
};

const memberInitials = (member: Member) =>
  `${member.firstName[0] ?? ""}${member.lastName[0] ?? ""}`.toUpperCase();

const TaekwondoBeltSVG = ({
  beltColor = "#000000",
  width = 48,
  height = 48,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://w3.org"
  >
    {/* Prikaz uvijenog/vezanog pojasa */}
    <path
      d="M8 32C8 28 20 24 32 24C44 24 56 28 56 32C56 36 44 40 32 40C20 40 8 36 8 32Z"
      fill={beltColor}
      stroke="#333"
      strokeWidth="2"
    />
    <path
      d="M26 38L22 54M38 38L42 54"
      stroke={beltColor}
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

function MemberTableRow({ member, onClick }: MemberTableRowPorps) {
  return (
    <tr
      className="cursor-pointer"
      title="Otvori detaljan prikaz člana"
      onClick={onClick}
    >
      {/* Image, full name and date of birth column */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700 ring-1 ring-blue-100">
            {memberInitials(member)}
          </div>
          <div>
            <p className="font-semibold text-slate-900">
              {member.firstName} {member.lastName}
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              {" "}
              Rođen/a:{" "}
              {new Date(member.dateOfBirth).toLocaleDateString("sr-Latn", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
      </td>

      {/* Parent contact column */}
      <td className="px-4 py-4">
        <p className="text-sm text-slate-700">{member.parentContact}</p>
      </td>

      {/* Member status */}
      <td className="px-4 py-4">
        <div className="space-y-1">
          <p className="text-sm text-slate-500">{member.status}</p>
        </div>
      </td>

      {/* Belt column */}
      <td className="px-4 py-4">
        <span className="inline-flex rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-sm font-medium text-slate-600">
          {member.belt}
        </span>
      </td>

      {/* Payment status column */}
      <td className="px-4 py-4">
        <p
          className={`inline-flex rounded-full px-3 py-1 text-sm font-medium  ${
            paymentStatusStyles[member.paymentStatus]
          }`}
        >
          {member.paymentStatus}
        </p>
      </td>

      {/* Member edit button colum */}
      <td className="px-4 py-4 text-right cursor-default">
        <button
          title={"Uredi člana"}
          className=" cursor-pointer  inline-flex size-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          {/* Plavi pojas */}
          <Ellipsis size={19} />
        </button>
      </td>
    </tr>
  );
}

export default MemberTableRow;
