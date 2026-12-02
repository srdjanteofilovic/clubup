"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";
import {
  Building2,
  Calendar,
  MapPin,
  Users,
  ArrowRight,
  UserRound,
  LucideEdit,
} from "lucide-react";
import AvatarStack from "../landing/AvatarStack";
import { useActionModal } from "@/app/_context/ActionModalContext";
import { useState } from "react";
import ActionsModal from "../ui/ActionsModal";
import { useModal } from "@/app/_context/ModalContext";
import CreateClubModal from "./CreateClubModal";

type ClubCardProps = {
  club: {
    id: number;
    name: string;
    city: string;
    address: string;
    email: string;
  };
};

function ClubCard({ club }: ClubCardProps) {
  const { openModal, closeModal } = useModal();

  const { activeModalId, openActionModal, closeActionModal } = useActionModal();
  const [isActionsOpen, setIsActionsOpen] = useState(false);

  function handleOpenActions() {
    setIsActionsOpen((prev) => !prev);
  }

  return (
    <div className="w-full min-w-0 rounded-xl bg-white p-4 shadow-xl/10">
      {/* Club header */}
      <div className="flex justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-primary-50 p-2">
            <Image
              src={logo}
              alt={`Logo kluba ${club.name}`}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="truncate text-lg font-bold text-gray-900">
              TKD {club.name}
            </h2>

            <div className="mt-1 flex items-start gap-1.5 text-sm text-gray-500">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span className="line-clamp-2">
                {club.city}
                {club.address && `, ${club.address}`}
              </span>
            </div>
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() =>
              activeModalId === club.id
                ? closeActionModal()
                : openActionModal(club.id)
            }
          >
            <LucideEdit
              width={22}
              height={22}
              className={`hover:stroke-gray-400 cursor-pointer transition-all duration-300 active:stroke-gray-400 ${activeModalId === club.id ? "text-gray-400" : ""}`}
            />
          </button>

          {activeModalId === club.id && (
            <ActionsModal
              onEdit={() => {
                openModal(<CreateClubModal clubToEdit={club} />);
                closeActionModal();
                // edit
              }}
              onDelete={() => {
                closeActionModal();
                // delete
              }}
              onClose={closeActionModal}
            />
          )}
        </div>
      </div>

      {/* Statistics */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="flex min-w-0 flex-col items-center rounded-xl bg-gray-50 px-2 py-4 text-center">
          <Users className="mb-2 h-5 w-5 text-primary-600" />
          <span className="text-xl font-bold text-gray-900">109</span>
          <span className="mt-1 text-xs text-gray-500">Članova</span>
        </div>

        <div className="flex min-w-0 flex-col items-center rounded-xl bg-gray-50 px-2 py-4 text-center">
          <Building2 className="mb-2 h-5 w-5 text-primary-600" />
          <span className="text-xl font-bold text-gray-900">3</span>
          <span className="mt-1 text-xs text-gray-500">Grupe</span>
        </div>

        <div className="flex min-w-0 flex-col items-center rounded-xl bg-gray-50 px-2 py-4 text-center">
          <UserRound className="mb-2 h-5 w-5 text-primary-600" />
          <span className="text-xl font-bold text-gray-900">3</span>
          <span className="mt-1 text-xs text-gray-500">Trenera</span>
        </div>
      </div>

      {/* Club details */}
      <div className="mt-5 space-y-3 border-t border-gray-100 pt-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 shrink-0 text-gray-400" />
          <span>Osnovan 2021. godine</span>
        </div>

        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
          <span>{club.address || club.city}</span>
        </div>
      </div>

      {/* Coaches */}
      <div className="mt-5 flex flex-col items-start justify-start gap-3">
        <AvatarStack
          members={[
            { id: "1", name: "Marko Marković" },
            { id: "2", name: "Petar Petrović" },
            { id: "3", name: "Nikola Nikolić" },
            { id: "4", name: "Ana Anić" },
            { id: "5", name: "Jovan Jović" },
          ]}
          max={3}
        />
      </div>

      {/* Action */}
      <div className="mt-6 border-t border-gray-100 pt-4">
        <Link
          href={`/clubs/${club.id}`}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
        >
          Pristupi klubu
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export default ClubCard;
