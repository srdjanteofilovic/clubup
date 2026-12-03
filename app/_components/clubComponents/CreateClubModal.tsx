"use client";

import { useModal } from "@/app/_context/ModalContext";
import Modal from "../ui/Modal";

import CreateClubForm from "./CreateClubForm";
import { CreateClubFormData } from "@/app/schema";

type CreateClubModalProps = {
  clubToEdit?: {
    id: number;
    name: string;
    city: string;
    address: string;
    email: string;
  };
};

function CreateClubModal({ clubToEdit }: CreateClubModalProps) {
  const { closeModal } = useModal();

  return (
    <Modal
      title="Dodaj novi klub"
      description="Unesite podatke o novom klubu."
      onClose={closeModal}
    >
      <CreateClubForm clubToEdit={clubToEdit} />
    </Modal>
  );
}

export default CreateClubModal;
