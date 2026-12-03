import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert } from "lucide-react";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import Form from "../ui/Form";
import FormRow from "../ui/FormRow";
import InputField from "../ui/InputField";

import { useModal } from "@/app/_context/ModalContext";
import { CreateClubFormData, CreateClubFormSchema } from "@/app/schema";
import { toast } from "sonner";

type CreateClubFormProps = {
  clubToEdit?: {
    id: number;
    name: string;
    city: string;
    address: string;
    email: string;
  };
};

function CreateClubForm({ clubToEdit }: CreateClubFormProps) {
  const router = useRouter();
  const { closeModal, openModal, setDirty } = useModal();

  const editId = clubToEdit?.id;

  const editValues = {
    clubName: clubToEdit?.name ?? "",
    city: clubToEdit?.city ?? "",
    address: clubToEdit?.address ?? "",
    clubEmail: clubToEdit?.email ?? "",
  };

  const isEditSession = Boolean(editId);

  console.log(clubToEdit);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isDirty },
  } = useForm<CreateClubFormData>({
    resolver: zodResolver(CreateClubFormSchema),
    defaultValues: editValues,
  });

  useEffect(() => {
    setDirty(isDirty);
  }, [isDirty, setDirty]);

  async function onSubmit(data: CreateClubFormData) {
    const response = await fetch("/api/clubs", {
      method: isEditSession ? "PATCH" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(isEditSession ? { ...data, id: editId } : data),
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
      if (response.status === 409) {
        toast.error(result.error);
        return;
      }
    }

    if (response.ok) {
      toast.success(
        isEditSession ? "Klub uspješno izmijenjen" : "Klub uspješno dodan",
      );

      closeModal(true);
      router.refresh();
    }
    closeModal(true);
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
          {isEditSession ? "Sačuvaj promjene" : "Dodaj klub +"}
        </button>
      </div>
    </Form>
  );
}

export default CreateClubForm;
