import type { ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import Label from "./Label";
import { min } from "date-fns";

type InputFieldProps = {
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  type?: string;
  placeholder?: string;
  error?: string;
  rightElement?: ReactNode;
  min?: number;
};

function InputField({
  id,
  label,
  registration,
  type = "text",
  placeholder,
  error,
  rightElement,
  min = 50,
}: InputFieldProps) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>

      <div className="relative">
        <input
          min={min}
          id={id}
          type={type}
          placeholder={placeholder}
          className={`w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-primary-400 focus:ring-4 focus:ring-primary-500/10 lg:text-base ${
            error
              ? "border-red-500 focus:border-red-500"
              : "border-gray-300 focus:border-primary-500"
          } ${rightElement ? "pr-12" : ""}`}
          {...registration}
        />

        {rightElement}
      </div>

      {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
    </div>
  );
}

export default InputField;
