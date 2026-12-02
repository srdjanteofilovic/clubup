"use client";

import {
  signInWithGoogle,
  signInWithCredentials,
} from "../../_lib/actions/auth";
import Form from "../ui/Form";
import { LoginFormData } from "../../schema";
import {
  Control,
  FieldErrors,
  UseFormHandleSubmit,
  UseFormRegister,
} from "react-hook-form";
import { useState } from "react";
import PasswordField from "../registerFormComponents/PasswordField";
import InputField from "./../ui/InputField";

const SIGNIN_ERROR_URL = "/error";

type LoginFormProps = {
  callbackUrl?: string;
  register: UseFormRegister<LoginFormData>;
  errors: FieldErrors<LoginFormData>;
  control: Control<LoginFormData>;
  isDirty: boolean;
  onSubmit: UseFormHandleSubmit<LoginFormData>;
};

export default function LoginForm({
  callbackUrl,
  register,
  errors,
  onSubmit,
  isDirty,
}: LoginFormProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  async function handleLogin(data: LoginFormData) {
    await signInWithCredentials(data.email, data.password);
  }

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((prev) => !prev);
  };
  return (
    <div className="space-y-5">
      <Form action={signInWithGoogle}>
        <button
          type="submit"
          aria-label="Prijavi se putem Googlea"
          className="flex size-14 items-center justify-center rounded-xl border border-[#747775] bg-white transition-transform duration-300 ease-in-out hover:scale-110 hover:cursor-pointer hover:bg-[#f8faff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          <span className="flex size-10  shrink-0 items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              className="block size-full"
              aria-hidden="true"
            >
              <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
              />
              <path
                fill="#4285F4"
                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
              />
              <path
                fill="#FBBC05"
                d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
              />
              <path
                fill="#34A853"
                d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
              />
            </svg>
          </span>
        </button>
      </Form>

      <Form onSubmit={onSubmit(handleLogin)}>
        <InputField
          id="email"
          label="Email"
          type="email"
          placeholder="Unesite email"
          registration={register("email")}
          error={errors?.email?.message}
        />

        <PasswordField
          id="password"
          label="Lozinka"
          placeholder="Unesite lozinku"
          registration={register("password")}
          error={errors?.password?.message}
          isVisible={isPasswordVisible}
          onToggle={togglePasswordVisibility}
        />

        <div className="pt-2">
          <button
            disabled={!isDirty}
            type="submit"
            title={!isDirty ? "Morate unijeti podatke za prijavu." : ""}
            className="w-full cursor-pointer rounded-xl bg-primary-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-500/20 lg:text-base disabled:bg-primary-300 disabled:cursor-not-allowed"
          >
            Nastavi
            <span className="ml-2">→</span>
          </button>
        </div>
      </Form>
    </div>
  );
}
