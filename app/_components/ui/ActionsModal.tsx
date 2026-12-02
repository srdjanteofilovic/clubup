"use client";

import { useEffect, useRef } from "react";
import { Edit, Trash } from "lucide-react";

type ActionsModalProps = {
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
};

export default function ActionsModal({
  onEdit,
  onDelete,
  onClose,
}: ActionsModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    function handleMouseDown(e: MouseEvent) {
      if (!modalRef.current?.contains(e.target as Node)) onClose();
    }

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("mousedown", handleMouseDown);
    return () => {
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("mousedown", handleMouseDown);
    };
  }, [onClose]);

  return (
    <div
      ref={modalRef}
      className="absolute right-0 top-6 z-50 mt-0 w-40 rounded-xl border border-gray-100 bg-white p-2 shadow-xl "
    >
      <button
        onClick={onEdit}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer transition-all duration-300"
      >
        <Edit size={16} className="" />
        Edit
      </button>

      <button
        onClick={onDelete}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer transition-all duration-300"
      >
        <Trash size={16} />
        Delete
      </button>
    </div>
  );
}
