import { useForm } from "react-hook-form";
import Form from "../ui/Form";
import FormRow from "../ui/FormRow";
import InputField from "../ui/InputField";
import { CreateClubFormData, CreateClubFormSchema } from "@/app/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { CircleAlert } from "lucide-react";
import { useModal } from "@/app/_context/ModalContext";
import { useEffect } from "react";

type CreateClubFormProps = {
  club: CreateClubFormData;
};

function CreateClubForm({ club }: CreateClubFormProps) {
  const router = useRouter();
  const { closeModal, openModal, setDirty } = useModal();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isDirty },
  } = useForm<CreateClubFormData>({
    resolver: zodResolver(CreateClubFormSchema),
    defaultValues: {
      clubName: "",
      city: "",
      clubEmail: "",
      address: "",
    },
  });

  useEffect(() => {
    setDirty(isDirty);
  }, [isDirty, setDirty]);

  async function onSubmit(data: CreateClubFormData) {
    const response = await fetch("/api/clubs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (response.status === 409) {
      setError("root.serverError", {
        type: String(response.status),
        message: result.error,
      });
      return;
    }

    if (!response.ok) {
      setError("root.serverError", {
        type: String(response.status),
        message: result.error || "Došlo je do greške.",
      });
      return;
    }

    closeModal();
    router.refresh();
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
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
      {errors.root?.serverError && (
        <div className="flex gap-1 items-center -mt-4 pl-2 text-sm">
          <CircleAlert className="text-red-600" width={19} />
          <p className=" text-red-600">{errors.root.serverError.message}</p>
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 cursor-pointer rounded-xl bg-primary-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-500/20 lg:text-base
          disabled:bg-primary-300 disabled:cursor-not-allowed
          "
        >
          Dodaj klub +
        </button>
      </div>
    </Form>
  );
}

export default CreateClubForm;
