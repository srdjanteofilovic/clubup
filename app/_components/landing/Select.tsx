import { UseFormRegisterReturn } from "react-hook-form";
import Label from "../ui/Label";

type SelectOption = {
  label: string;
  value: string;
};

type SelectProps = {
  id: string;
  registration: UseFormRegisterReturn;
  options: SelectOption[];
  error?: string;
  label: string;
  placeholder?: string;
  defaultValue?: string;
};

export function Select({
  registration,
  options,
  id,
  error,
  label,
  placeholder = "",
  defaultValue,
}: SelectProps) {
  return (
    <>
      <Label htmlFor={id}>{label}</Label>

      <div className="relative">
        <select
          id={id}
          {...registration}
          defaultValue={defaultValue}
          className={`w-full rounded-xl border bg-white border-gray-300 px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-primary-400 focus:ring-4 focus:ring-primary-500/10 lg:text-base`}
        >
          <option className="bg-white text-red-700" value="" disabled>
            {placeholder}
          </option>

          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
      </div>
    </>
  );
}
