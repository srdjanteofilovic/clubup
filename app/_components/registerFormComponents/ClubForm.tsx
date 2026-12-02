import type { FieldErrors, UseFormRegister } from "react-hook-form";

import FormRow from "../ui/FormRow";
import InputField from "../ui/InputField";
import { CreateFormData } from "../../schema";
import Loading from "../Loading";

type ClubFormProps = {
  register: UseFormRegister<CreateFormData>;
  onNext?: () => void;
  onPrev?: () => void;
  errors?: FieldErrors<CreateFormData>;
  isSubmitting: boolean;
};

function ClubForm({ onPrev, register, errors, isSubmitting }: ClubFormProps) {
  return (
    <div className=" relative overflow-hidden items-center block p-6 bg-neutral-primary-soft ">
      <div
        className={`space-y-5 ${isSubmitting ? "opacity-90 blur-xs" : "opacity-100 blur-0"}`}
      >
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
            disabled={isSubmitting}
            type="submit"
            // onClick={onNext}
            className="flex-1 cursor-pointer rounded-xl bg-primary-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-500/20 lg:text-base
          disabled:bg-primary-300 disabled:cursor-not-allowed
          "
          >
            {isSubmitting ? "Registracija..." : "Započnite besplatno"}
            <span className="ml-2">{isSubmitting ? "" : "→"}</span>
          </button>
        </div>
      </div>

      {isSubmitting && (
        <div>
          <Loading />
        </div>
      )}
    </div>
  );
}

export default ClubForm;
