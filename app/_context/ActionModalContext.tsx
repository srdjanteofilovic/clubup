"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

type ActionModalContextType = {
  activeModalId: number | null;
  openActionModal: (id: number) => void;
  closeActionModal: () => void;
};

const ActionModalContext = createContext<ActionModalContextType | null>(null);

export function ActionModalProvider({ children }: { children: ReactNode }) {
  const [activeModalId, setActiveModalId] = useState<number | null>(null);

  const openActionModal = useCallback((id: number) => {
    setActiveModalId((currentId) => (currentId === id ? null : id));
  }, []);
  const closeActionModal = useCallback(() => {
    setActiveModalId(null);
  }, []);

  const value = useMemo(
    () => ({
      activeModalId,
      openActionModal,
      closeActionModal,
    }),
    [activeModalId, openActionModal, closeActionModal],
  );

  return (
    <ActionModalContext.Provider value={value}>
      {children}
    </ActionModalContext.Provider>
  );
}

export function useActionModal() {
  const context = useContext(ActionModalContext);

  if (!context) {
    throw new Error("useActionModal must be used inside ActionModalProvider");
  }

  return context;
}
