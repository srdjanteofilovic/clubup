"use client";

import { useModal } from "@/app/_context/ModalContext";
import Modal from "../ui/Modal";

import CreateClubForm from "./CreateClubForm";
import { CreateClubFormData } from "@/app/schema";

type CreateClubModalProps = {
  club: CreateClubFormData;
};

function CreateClubModal({ club }: CreateClubModalProps) {
  const { closeModal } = useModal();

  return (
    <Modal
      title="Dodaj novi klub"
      description="Unesite podatke o novom klubu."
      onClose={closeModal}
    >
      <CreateClubForm clubToEdit={club} />
    </Modal>
  );
}

export default CreateClubModal;
