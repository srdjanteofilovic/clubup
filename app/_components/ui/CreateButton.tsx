"use client";
import { ReactNode } from "react";
import Button from "./Button";
import { useModal } from "@/app/_context/ModalContext";

type CreateButtonProps = {
  children: ReactNode;
  modal: ReactNode;
};

function CreateButton({ children, modal }: CreateButtonProps) {
  const { openModal } = useModal();

  return <Button onClick={() => openModal(modal)}>{children}</Button>;
}

export default CreateButton;
