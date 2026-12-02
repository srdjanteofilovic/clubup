"use client";
import { useModal } from "@/app/_context/ModalContext";
import Modal from "../../ui/Modal";
import CreateMemberForm from "../Forms/CreateMemberForm";

type Groups = {
  id: number;
  name: string;
};

type AddMemberModalProps = { groups: Groups[] };

function AddMemberModal({ groups }: AddMemberModalProps) {
  const { closeModal } = useModal();

  return (
    <Modal
      title="Dodaj novog člana"
      description="Unesite podatke o novom članu."
      onClose={closeModal}
    >
      <CreateMemberForm groups={groups} />
    </Modal>
  );
}

export default AddMemberModal;
