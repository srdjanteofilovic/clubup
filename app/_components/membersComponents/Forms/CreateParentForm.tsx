"use client";

import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import FormRow from "../../ui/FormRow";
import InputField from "../../ui/InputField";
import {
  CreateParentData,
  CreateParentSchema,
  MemberParentData,
} from "@/app/schema";
import PhoneInputField from "../../registerFormComponents/PhoneInput";
import Form from "../../ui/Form";
import { useModal } from "@/app/_context/ModalContext";
import { useEffect } from "react";
import { Plus } from "lucide-react";

type ParentProps = {
  onSave: (data: CreateParentData) => void;
  defaultValues?: CreateParentData;
  existingParentEmails: string[];
};

function CreateParentForm({
  onSave,
  defaultValues,
  existingParentEmails,
}: ParentProps) {
  const { setDirty, closeModal } = useModal();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<CreateParentData>({
    resolver: zodResolver(CreateParentSchema),
    defaultValues: defaultValues ?? {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
    },
    mode: "onChange",
  });
  useEffect(() => {
    setDirty(isDirty);
  }, [isDirty, setDirty]);

  const email =
    useWatch({
      control,
      name: "email",
    }) ?? "";

  const isDuplicateEmail = existingParentEmails.some(
    (existingEmail) =>
      existingEmail.toLowerCase().trim() === email.toLowerCase().trim(),
  );

  function handleSave(data: CreateParentData) {
    if (isDuplicateEmail) return;

    onSave(data);
  }

  return (
    <Form onSubmit={handleSubmit(handleSave)}>
      <FormRow>
        <InputField
          id="firstName"
          label="Ime"
          type="text"
          placeholder="Unesite ime roditelja"
          registration={register("firstName")}
          error={errors.firstName?.message}
        />

        <InputField
          id="lastName"
          label="Prezime"
          type="text"
          placeholder="Unesite prezime roditelja"
          registration={register("lastName")}
          error={errors.lastName?.message}
        />
      </FormRow>

      <FormRow>
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <PhoneInputField
              id="phone"
              label="Broj telefona roditelja"
              value={field.value}
              onChange={field.onChange}
              error={errors.phone?.message}
            />
          )}
        />

        <InputField
          id="email"
          label="Email"
          type="email"
          placeholder="Unesite email roditelja"
          registration={register("email")}
          error={
            errors.email?.message ??
            (isDuplicateEmail
              ? "Ovaj email već pripada drugom roditelju."
              : undefined)
          }
        />
      </FormRow>

      <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-4 mt-6 ">
        <button
          type="button"
          onClick={() => closeModal()}
          className="p-3.5 border border-gray-300 rounded-2xl text-gray-700 cursor-pointer font-medium hover:bg-gray-100 transition-colors duration-300"
        >
          Otkaži
        </button>
        <button
          className="flex gap-2  p-3.5 bg-primary-500 rounded-2xl text-white cursor-pointer hover:bg-primary-700 transition-colors duration-300"
          type="submit"
        >
          Sačuvaj roditelja <Plus width={19} />
        </button>
      </div>
    </Form>
  );
}

export default CreateParentForm;
