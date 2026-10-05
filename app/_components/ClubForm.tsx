import type { FieldErrors, UseFormRegister } from "react-hook-form";

import FormRow from "./FormRow";
import InputField from "./InputField";
import { CreateFormData } from "../schema";

type ClubFormProps = {
  register: UseFormRegister<CreateFormData>;
  onNext: () => void;
  onPrev: () => void;
  errors?: FieldErrors<CreateFormData>;
};

function ClubForm({ onNext, onPrev, register, errors }: ClubFormProps) {
  return (
    <div className="space-y-5">
      {/* Naziv kluba */}
      <InputField
        id="clubName"
        label="Naziv kluba"
        type="text"
        placeholder="Taekwondo klub ClubUp"
        registration={register("clubName")}
        error={errors?.clubName?.message}
      />

      {/* Grad + adresa */}
      <FormRow>
        <InputField
          id="city"
          label="Grad"
          type="text"
          placeholder="Derventa"
          registration={register("city")}
          error={errors?.city?.message}
        />

        <InputField
          id="address"
          label="Adresa"
          type="text"
          placeholder="Ulica i broj"
          registration={register("address")}
          error={errors?.address?.message}
        />
      </FormRow>
      <InputField
        id="clubEmail"
        label="Email kluba"
        type="email"
        placeholder="info@vas-klub.ba"
        registration={register("clubEmail")}
        error={errors?.clubEmail?.message}
      />

      {/* Buttons */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onPrev}
          className="w-1/2 cursor-pointer rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 focus:outline-none focus:ring-4 focus:ring-gray-200 lg:text-base"
        >
          ← Nazad
        </button>

        <button
          type="button"
          onClick={onNext}
          className="flex-1 cursor-pointer rounded-xl bg-primary-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-500/20 lg:text-base"
        >
          Nastavi
          <span className="ml-2">→</span>
        </button>
      </div>
    </div>
  );
}

export default ClubForm;
