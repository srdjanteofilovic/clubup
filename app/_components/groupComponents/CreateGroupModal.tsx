"use client";

import GroupForm from "@/app/_components/groupComponents/GroupForm";

import { CreateGroupData } from "@/app/schema";

type Club = {
  id: number;
  name: string;
};

type CreateGroupModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateGroupData) => void | Promise<void>;
  clubs: Club[];
};

function CreateGroupModal({
  isOpen,
  onClose,
  onSubmit,
  clubs,
}: CreateGroupModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-group-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2
              id="create-group-title"
              className="text-xl font-semibold text-gray-900"
            >
              Dodaj novu grupu
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Unesi naziv grupe koju želiš kreirati.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Zatvori popup"
            className="text-2xl leading-none text-gray-400 transition hover:text-gray-700"
          >
            &times;
          </button>
        </div>

        <GroupForm clubs={clubs} onSubmit={onSubmit} onCancel={onClose} />
      </div>
    </div>
  );
}

export default CreateGroupModal;
