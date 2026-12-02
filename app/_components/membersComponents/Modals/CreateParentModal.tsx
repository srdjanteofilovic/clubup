import { useModal } from "@/app/_context/ModalContext";
import Modal from "../../ui/Modal";
import CreateParentForm from "../Forms/CreateParentForm";
import { CreateParentData } from "@/app/schema";

type ParentModalProps = {
  onSave: (data: CreateParentData) => void;
  defaultValues?: CreateParentData;
  existingParentEmails: string[];
};

function CreateParentModal({
  onSave,

  defaultValues,
  existingParentEmails,
}: ParentModalProps) {
  const { closeModal } = useModal();

  function handleSave(data: CreateParentData) {
    onSave(data);

    closeModal(true);
  }

  return (
    <Modal
      title="Dodaj roditelja"
      description="Unesite podatke o roditelju"
      onClose={closeModal}
    >
      <div className="flex flex-col">
        <div className="pt-4 mb-3  border-gray-100">
          {" "}
          <p>Roditelj nema nalog?</p>
        </div>
        <CreateParentForm
          onSave={handleSave}
          defaultValues={defaultValues}
          existingParentEmails={existingParentEmails}
        />
      </div>
    </Modal>
  );
}

export default CreateParentModal;
