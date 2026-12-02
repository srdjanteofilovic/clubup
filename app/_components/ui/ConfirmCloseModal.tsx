"use client";

import Modal from "./Modal";
import Button from "./Button";

type ConfirmCloseModalProps = {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

function ConfirmCloseModal({
  isOpen,
  onCancel,
  onConfirm,
}: ConfirmCloseModalProps) {
  if (!isOpen) return null;

  return (
    <Modal
      title="Nesačuvane promjene"
      description="Da li ste sigurni da želite napustiti ovu formu? Sve unesene promjene biće izgubljene."
      onClose={onCancel}
    >
      <div className="flex justify-end gap-3">
        <Button type="secondary" onClick={onCancel}>
          Ostani
        </Button>

        <Button type="danger" onClick={onConfirm}>
          Napusti formu
        </Button>
      </div>
    </Modal>
  );
}

export default ConfirmCloseModal;
