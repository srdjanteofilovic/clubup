import InputField from "../ui/InputField";
import { UseFormRegisterReturn } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";

type PasswordProps = {
  id: string;
  label: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  error?: string;
  isVisible: boolean;
  onToggle: () => void;
};

function PasswordField({
  id,
  label,
  placeholder,
  registration,
  error,
  isVisible,
  onToggle,
}: PasswordProps) {
  return (
    <InputField
      id={id}
      label={label}
      type={isVisible ? "text" : "password"}
      placeholder={placeholder}
      registration={registration}
      error={error}
      rightElement={
        <button
          type="button"
          onClick={onToggle}
          aria-label={isVisible ? "Sakrij lozinku" : "Prikaži lozinku"}
          className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition-colors hover:text-primary-500 focus:outline-none focus-visible:text-primary-500"
        >
          {isVisible ? (
            <EyeOff size={19} aria-hidden="true" />
          ) : (
            <Eye size={19} aria-hidden="true" />
          )}
        </button>
      }
    />
  );
}

export default PasswordField;
