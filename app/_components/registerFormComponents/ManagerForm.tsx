"use client";

import { useState } from "react";
import type { UseFormRegister, FieldErrors, Control } from "react-hook-form";
import { Controller } from "react-hook-form";

import FormRow from "@/app/_components/ui/FormRow";
import InputField from "@/app/_components/ui/InputField";
import Label from "@/app/_components/ui/Label";
import { CreateFormData } from "../../schema";
import PasswordField from "./PasswordField";
import PhoneInputField from "./PhoneInput";

type ManagerFormProps = {
  register: UseFormRegister<CreateFormData>;
  errors: FieldErrors<CreateFormData>;
  control: Control<CreateFormData>;
  onNext: () => void;
};

function ManagerForm({ register, onNext, errors, control }: ManagerFormProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  return (
    <div className="space-y-5">
      {/* Ime + Prezime */}
      <FormRow>
        <InputField
          id="firstName"
          label="Ime"
          type="text"
          placeholder="Marko"
          registration={register("firstName")}
          error={errors?.firstName?.message}
        />

        <InputField
          id="lastName"
          label="Prezime"
          type="text"
          placeholder="Marković"
          registration={register("lastName")}
          error={errors?.lastName?.message}
        />
      </FormRow>

      <Controller
        name="phoneNumber"
        control={control}
        render={({ field }) => (
          <PhoneInputField
            id="phoneNumber"
            label="Telefon kluba"
            value={field.value}
            onChange={field.onChange}
            error={errors.phoneNumber?.message}
          />
        )}
      />

      {/* Email */}
      <InputField
        id="email"
        label="Email adresa"
        type="email"
        placeholder="marko@email.com"
        registration={register("email")}
        error={errors?.email?.message}
      />

      {/* Lozinka */}
      <PasswordField
        id="password"
        label="Lozinka"
        placeholder="Unesite lozinku"
        registration={register("password")}
        error={errors?.password?.message}
        isVisible={isPasswordVisible}
        onToggle={togglePasswordVisibility}
      />

      <p className="mt-2 text-xs text-gray-500">
        Lozinka treba da sadrži najmanje 8 karaktera.
      </p>

      {/* Potvrda lozinke */}
      <PasswordField
        id="confirmPassword"
        label="Potvrdite lozinku"
        placeholder="Ponovite lozinku"
        registration={register("confirmPassword")}
        error={errors?.confirmPassword?.message}
        isVisible={isPasswordVisible}
        onToggle={togglePasswordVisibility}
      />

      {/* Terms */}
      <div className="flex items-start gap-3 pt-1">
        <input
          id="terms"
          type="checkbox"
          className="mt-0.5 h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          {...register("terms")}
        />

        <Label htmlFor="terms">
          <span className="text-xs font-normal leading-5 text-gray-500">
            Prihvatam{" "}
            <a
              href="/terms"
              className="font-medium text-primary-600 hover:underline"
            >
              uslove korištenja
            </a>{" "}
            i{" "}
            <a
              href="/privacy"
              className="font-medium text-primary-600 hover:underline"
            >
              politiku privatnosti
            </a>
            .
          </span>

          {errors.terms && (
            <p className="text-xs text-red-500">{errors.terms.message}</p>
          )}
        </Label>
      </div>

      {/* Next */}
      <div className="pt-2">
        <button
          type="button"
          onClick={onNext}
          className="w-full cursor-pointer rounded-xl bg-primary-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-500/20 lg:text-base disabled:bg-primary-300"
        >
          Nastavi
          <span className="ml-2">→</span>
        </button>
      </div>
    </div>
  );
}

export default ManagerForm;
