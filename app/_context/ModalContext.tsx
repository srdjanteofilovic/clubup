"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";

import ConfirmCloseModal from "../_components/ui/ConfirmCloseModal";

type ModalItem = {
  id: number;
  content: ReactNode;
  isDirty: boolean;
};

type ModalContextType = {
  openModal: (modal: ReactNode) => void;
  closeModal: (force?: boolean) => void;
  updateModalDirty: (id: number, dirty: boolean) => void;
};

const ModalContext = createContext<ModalContextType | null>(null);
const ModalInstanceContext = createContext<number | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [modals, setModals] = useState<ModalItem[]>([]);
  const [showConfirmClose, setShowConfirmClose] = useState(false);
  const nextId = useRef(0);

  const openModal = useCallback((modal: ReactNode) => {
    const id = nextId.current++;

    setModals((prev) => [...prev, { id, content: modal, isDirty: false }]);
  }, []);

  const closeModal = useCallback(
    (force = false) => {
      const currentModal = modals[modals.length - 1];

      if (!currentModal) return;

      if (currentModal.isDirty && !force) {
        setShowConfirmClose(true);
        return;
      }

      setShowConfirmClose(false);
      setModals((prev) => prev.slice(0, -1));
    },
    [modals],
  );

  const forceClose = useCallback(() => {
    setShowConfirmClose(false);
    setModals((prev) => prev.slice(0, -1));
  }, []);

  const updateModalDirty = useCallback((id: number, dirty: boolean) => {
    setModals((prev) =>
      prev.map((modal) =>
        modal.id === id ? { ...modal, isDirty: dirty } : modal,
      ),
    );
  }, []);

  return (
    <ModalContext.Provider value={{ openModal, closeModal, updateModalDirty }}>
      {children}

      {modals.map((modal) => (
        <ModalInstanceContext.Provider key={modal.id} value={modal.id}>
          <div className="contents">{modal.content}</div>
        </ModalInstanceContext.Provider>
      ))}

      {showConfirmClose && (
        <ConfirmCloseModal
          isOpen={showConfirmClose}
          onCancel={() => setShowConfirmClose(false)}
          onConfirm={forceClose}
        />
      )}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  const modalId = useContext(ModalInstanceContext);

  if (!context) {
    throw new Error("useModal must be used inside ModalProvider");
  }

  const setDirty = useCallback(
    (dirty: boolean) => {
      if (modalId === null) return;

      context.updateModalDirty(modalId, dirty);
    },
    [context.updateModalDirty, modalId],
  );

  return {
    openModal: context.openModal,
    closeModal: context.closeModal,
    setDirty,
  };
}
