"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CreateGroupModal from "@/app/_components/groupComponents/CreateGroupModal";
import { CreateGroupData } from "../../schema";

type Clubs = {
  id: number;
  name: string;
};

type CreateGroupButtonProps = {
  clubs: Clubs[];
};

function CreateGroupButton({ clubs }: CreateGroupButtonProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  async function handleCreateGroup(data: CreateGroupData) {
    const response = await fetch("/api/groups", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const text = await response.text();

    let result;

    try {
      result = text ? JSON.parse(text) : {};
    } catch {
      throw new Error("Server nije vratio validan JSON odgovor.");
    }

    if (!response.ok) {
      throw new Error(
        typeof result.error === "string"
          ? result.error
          : "Greška prilikom kreiranja grupe.",
      );
    }

    setIsOpen(false);
    router.refresh();
  }

  return (
    <>
      <button onClick={() => setIsOpen(true)}>+ Dodaj grupu</button>

      <CreateGroupModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleCreateGroup}
        clubs={clubs}
      />
    </>
  );
}

export default CreateGroupButton;
