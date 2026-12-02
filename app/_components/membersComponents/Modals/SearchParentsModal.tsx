import { useModal } from "@/app/_context/ModalContext";

import { MemberParentData } from "@/app/schema";

import ParentSearch from "../ParentSearch";
import Modal from "../../ui/Modal";

type SearchParentProps = {
  groupId: number | null;
  onSelectParent: (parentData: MemberParentData) => void;
};

function SearchParentsModal({ groupId, onSelectParent }: SearchParentProps) {
  const { closeModal, setDirty } = useModal();

  return (
    <div>
      <Modal
        title="Pronadji roditelja"
        description="Pronadjite već postojećeg roditelja"
        onClose={closeModal}
      >
        {" "}
        <div>
          <p>Pronađite postojećeg roditelja</p>
        </div>
        <ParentSearch
          isSearchDirty={setDirty}
          onSelectParent={onSelectParent}
          groupId={groupId}
        />
      </Modal>
    </div>
  );
}

export default SearchParentsModal;
