"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import type { ModalProps } from "@/app/types";

function Modal({ onClose, title, description, children }: ModalProps) {
  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm"
      onClick={() => onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="modal-content my-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{title}</h2>

            {description && (
              <p className="mt-1 text-xs font-medium text-slate-400">
                {description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => onClose()}
            aria-label="Zatvori modal"
            className="rounded-lg p-2 text-slate-400 transition cursor-pointer hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={20} />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}

export default Modal;
