"use client";

import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

import Label from "../ui/Label";

type PhoneInputFieldProps = {
  id: string;
  label: string;
  error?: string;
  value?: string;
  onChange: (value?: string) => void;
};

function PhoneInputField({
  id,
  label,
  value,
  onChange,
  error,
}: PhoneInputFieldProps) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>

      <PhoneInput
        id={id}
        international
        defaultCountry="BA"
        value={value}
        onChange={onChange}
        className={`phone-input w-full rounded-xl border bg-white text-sm text-gray-900 transition lg:text-base ${
          error
            ? "border-red-500"
            : "border-gray-300 hover:border-primary-400 focus-within:border-primary-500 focus-within:ring-4 focus-within:ring-primary-500/10"
        }`}
      />

      {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
    </div>
  );
}

export default PhoneInputField;
