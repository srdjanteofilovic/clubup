import { ReactNode } from "react";

export type PaymentStatus = "plaćeno" | "nije plaćeno" | "dugovanje";

export type Member = {
  id: number;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  belt: string;
  status: "Aktivan" | "Na pauzi";
  paymentStatus: PaymentStatus;
  parentContact: string;
  joinedAt: string;
  height: number;
  weight: number;
  image?: string;
};

export type ModalProps = {
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
};
