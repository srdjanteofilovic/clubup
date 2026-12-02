"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Form from "../ui/Form";
import InputField from "../ui/InputField";
import { CreateGroupData, GroupSchema } from "../../schema";
import { Select } from "../landing/Select";

type GroupFormProps = {
  clubs: {
    id: number;
    name: string;
  }[];
  onSubmit: (data: CreateGroupData) => void | Promise<void>;
  onCancel: () => void;
};

function GroupForm({ onSubmit, onCancel, clubs }: GroupFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateGroupData>({
    resolver: zodResolver(GroupSchema),
    defaultValues: {
      groupName: "",
    },
  });

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Select
        id="club"
        label="Klub"
        registration={register("clubSelect")}
        options={clubs.map((club) => ({
          label: club.name,
          value: String(club.id),
        }))}
        error={errors.clubSelect?.message}
      />

      <InputField
        id="groupName"
        label="Naziv grupe"
        type="text"
        placeholder="Npr. Početnici A"
        registration={register("groupName")}
        error={errors.groupName?.message}
      />

      <div className="flex justify-end gap-3 pt-4">
        <button type="button" onClick={onCancel}>
          Otkaži
        </button>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Dodavanje..." : "Dodaj grupu"}
        </button>
      </div>
    </Form>
  );
}

export default GroupForm;
