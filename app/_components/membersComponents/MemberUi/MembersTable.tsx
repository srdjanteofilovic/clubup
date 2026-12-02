"use client";

import Table from "../../ui/Table";
import TableBody from "../../ui/TableBody";
import TableHeadRow from "../../ui/TableHeadRow";
import MembersFilters from "../Modals/MembersFilters";
import MemberTableRow from "./MemberTableRow";
import { Member } from "@/app/types";
import { MemberModalDetails } from "./MemberModalDetails";
import { useModal } from "@/app/_context/ModalContext";

const members: Member[] = [
  {
    id: 1,
    firstName: "Marko",
    lastName: "Marković",
    dateOfBirth: "2012-03-15",
    joinedAt: "2022-09-01",
    height: 148,
    weight: 39,
    belt: "Žuti pojas",
    status: "Aktivan",
    paymentStatus: "plaćeno",
    parentContact: "+387 60 000 0001",
  },
  {
    id: 2,
    firstName: "Nikola",
    lastName: "Petrović",
    dateOfBirth: "2010-07-22",
    joinedAt: "2023-02-15",
    height: 162,
    weight: 52,
    belt: "Zeleni pojas",
    status: "Aktivan",
    paymentStatus: "nije plaćeno",
    parentContact: "+387 60 000 0002",
  },
  {
    id: 3,
    firstName: "Luka",
    lastName: "Jovanović",
    dateOfBirth: "2014-11-08",
    joinedAt: "2024-09-10",
    height: 137,
    weight: 32,
    belt: "Bijeli pojas",
    status: "Na pauzi",
    paymentStatus: "dugovanje",
    parentContact: "+387 60 000 0003",
  },
  {
    id: 4,
    firstName: "Stefan",
    lastName: "Ilić",
    dateOfBirth: "2009-05-19",
    joinedAt: "2021-10-05",
    height: 175,
    weight: 65,
    belt: "Plavi pojas",
    status: "Aktivan",
    paymentStatus: "plaćeno",
    parentContact: "+387 60 000 0004",
  },
  {
    id: 5,
    firstName: "Aleksandar",
    lastName: "Stanković",
    dateOfBirth: "2008-01-27",
    joinedAt: "2020-03-12",
    height: 181,
    weight: 76,
    belt: "Crveni pojas",
    status: "Aktivan",
    paymentStatus: "dugovanje",
    parentContact: "+387 60 000 0005",
  },
  {
    id: 6,
    firstName: "Mihajlo",
    lastName: "Đurić",
    dateOfBirth: "2013-09-12",
    joinedAt: "2023-11-20",
    height: 145,
    weight: 37,
    belt: "Žuti pojas",
    status: "Na pauzi",
    paymentStatus: "nije plaćeno",
    parentContact: "+387 60 000 0006",
  },
  {
    id: 7,
    firstName: "Nemanja",
    lastName: "Simić",
    dateOfBirth: "2011-06-04",
    joinedAt: "2022-04-18",
    height: 158,
    weight: 48,
    belt: "Zeleni pojas",
    status: "Aktivan",
    paymentStatus: "plaćeno",
    parentContact: "+387 60 000 0007",
  },
  {
    id: 8,
    firstName: "Vuk",
    lastName: "Nikolić",
    dateOfBirth: "2015-02-18",
    joinedAt: "2025-01-15",
    height: 132,
    weight: 29,
    belt: "Bijeli pojas",
    status: "Aktivan",
    paymentStatus: "nije plaćeno",
    parentContact: "+387 60 000 0008",
  },
  {
    id: 9,
    firstName: "Filip",
    lastName: "Kovačević",
    dateOfBirth: "2010-12-30",
    joinedAt: "2021-06-07",
    height: 168,
    weight: 57,
    belt: "Plavi pojas",
    status: "Aktivan",
    paymentStatus: "dugovanje",
    parentContact: "+387 60 000 0009",
  },
  {
    id: 10,
    firstName: "David",
    lastName: "Milošević",
    dateOfBirth: "2012-08-25",
    joinedAt: "2024-01-22",
    height: 151,
    weight: 43,
    belt: "Žuti pojas",
    status: "Aktivan",
    paymentStatus: "plaćeno",
    parentContact: "+387 60 000 0010",
  },
];

export default function MembersTable() {
  const { openModal } = useModal();

  function handleSelectedMember(member: Member) {
    openModal(<MemberModalDetails member={member} />);
  }
  return (
    <>
      <div className="mt-10  rounded-xl border border-slate-200 bg-white text-left  hidden overflow-x-auto md:block">
        <MembersFilters />
        <Table>
          <TableHeadRow style="bg-gray-50 text-gray-600 border-y border-gray-100">
            <th className="px-5 py-3 ">Član</th>
            <th className="px-5 py-3 ">Kontakt roditelja</th>
            <th className="px-5 py-3">Status člana</th>
            <th className="px-5 py-3">Pojas</th>
            <th className="px-5 py-3">Članarina</th>
            <th className="px-5 py-3 text-right">Uredi</th>
          </TableHeadRow>

          <TableBody>
            {members.map((member) => (
              <MemberTableRow
                key={member.id}
                onClick={() => handleSelectedMember(member)}
                member={member}
              />
            ))}
          </TableBody>
        </Table>

        {/* <div className="flex flex-col items-center px-5 py-16 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <Search size={21} />
        </div>
        <h3 className="mt-4 font-semibold text-slate-900">
          Nema pronađenih članova
        </h3>
        <p className="mt-1 max-w-sm text-sm text-slate-500">
          Pokušaj sa drugim pojmom ili promijeni odabrane filtere.
        </p>
        <button className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700">
          Poništi pretragu
        </button>
      </div> */}
      </div>
    </>
  );
}
