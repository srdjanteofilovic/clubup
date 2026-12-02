import Sidebar from "@/app/_components/landing/Sidebar";
import { ModalProvider } from "../_context/ModalContext";
import { Toaster } from "sonner";
import { ActionModalProvider } from "../_context/ActionModalContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <main className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden bg-gray-50">
        <ModalProvider>
          <ActionModalProvider>{children}</ActionModalProvider>
        </ModalProvider>
        <Toaster position="top-right" richColors />
      </main>
    </div>
  );
}
