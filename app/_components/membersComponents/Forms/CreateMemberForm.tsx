"use client";
import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Medal, Plus, Ruler, Search, User } from "lucide-react";

import { CreateMemberFormSchema, MemberParentData } from "@/app/schema";
import { useModal } from "@/app/_context/ModalContext";
import { toast } from "sonner";

import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import InputField from "../../ui/InputField";
import ImageUpload from "../../ui/ImageUpload";
import DatePicker from "../../ui/DatePicker";
import PhoneInputField from "../../registerFormComponents/PhoneInput";

import CreateParentModal from "../Modals/CreateParentModal";
import ParentPreview from "../ParentPreview";

import { useParams, useRouter } from "next/navigation";
import { Select } from "../../landing/Select";
import SearchParentsModal from "../Modals/SearchParentsModal";

type FormInput = z.input<typeof CreateMemberFormSchema>;
type FormOutput = z.output<typeof CreateMemberFormSchema>;

const MAX_PARENTS = 2;

type Groups = {
  id: number;
  name: string;
};

type CreateMemberFormProps = {
  groups: Groups[];
};

function CreateMemberForm({ groups }: CreateMemberFormProps) {
  const { setDirty, openModal, closeModal } = useModal();

  const params = useParams<{ groupId: string }>();
  const groupIdParams = params.groupId;
  const router = useRouter();

  const {
    register,
    setValue,
    setError,
    handleSubmit,
    getValues,
    control,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(CreateMemberFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      dateOfBirth: undefined,
      phone: "",
      profilePicture: undefined,
      beltRank: "",
      height: 0,
      weight: 0,
      parents: [],
      groupId: groupIdParams,
    },
  });

  // Watch form values
  const profilePicture = useWatch({
    control,
    name: "profilePicture",
  });

  // Update profile picture
  function updateProfilePicture(value: FormInput["profilePicture"]) {
    setValue("profilePicture", value, {
      shouldDirty: true,
      shouldValidate: true,
    });
  }
  const groupId = useWatch({
    control,
    name: "groupId",
  });
  const parents =
    useWatch({
      control,
      name: "parents",
      defaultValue: [],
    }) ?? [];

  function onSelectParent(parentData: MemberParentData) {
    const latestParents = getValues("parents") ?? [];

    if (latestParents.length >= MAX_PARENTS) {
      return;
    }

    const alreadyExists = latestParents.some(
      (parent) => parent.id !== null && parent.id === parentData.id,
    );

    if (alreadyExists) {
      toast.error("Već imate tog roditelja");
      return;
    }

    updateParents([...latestParents, { ...parentData }]);
  }

  useEffect(() => {
    setDirty(isDirty);
  }, [isDirty, setDirty]);

  // Update parents
  function updateParents(value: FormInput["parents"]) {
    setValue("parents", value, {
      shouldDirty: true,
      shouldValidate: true,
    });
  }

  // Open parent modal for adding or editing
  function handleOpenCreateParentModal(index?: number) {
    const currentParents = getValues("parents") ?? [];

    if (index === undefined && currentParents.length >= MAX_PARENTS) {
      return;
    }

    const existingParentEmails = currentParents
      .filter((_, i) => i !== index)
      .map((parent) => parent.email.toLowerCase().trim());

    openModal(
      <CreateParentModal
        defaultValues={index !== undefined ? currentParents[index] : undefined}
        existingParentEmails={existingParentEmails}
        onSave={(parentData) => {
          const latestParents = getValues("parents") ?? [];

          const updatedParents =
            index !== undefined
              ? latestParents.map((parent, i) =>
                  i === index ? { ...parentData, id: parent.id } : parent,
                )
              : latestParents.length < MAX_PARENTS
                ? [...latestParents, { ...parentData, id: null }]
                : latestParents;

          updateParents(updatedParents);
        }}
      />,
    );
  }

  // Open search parent modal
  function handleOpenSearchParentModal() {
    const currentParents = getValues("parents") ?? [];

    if (currentParents.length >= MAX_PARENTS) {
      return;
    }

    openModal(
      <SearchParentsModal
        onSelectParent={onSelectParent}
        groupId={groupId ? Number(groupId) : null}
      />,
    );
  }

  // Remove parent
  function handleRemoveParent(index: number) {
    const updatedParents = parents.filter((_, i) => i !== index);
    updateParents(updatedParents);
  }

  async function OnSubmit(data: FormOutput) {
    try {
      const formData = new FormData();

      if (data.profilePicture) {
        formData.append("profilePicture", data.profilePicture);
      }

      formData.append("firstName", data.firstName);
      formData.append("lastName", data.lastName);
      formData.append("dateOfBirth", data.dateOfBirth.toISOString());
      formData.append("phone", data.phone ?? "");
      formData.append("groupId", String(data.groupId));
      formData.append("beltRank", data.beltRank);
      formData.append("height", String(data.height));
      formData.append("weight", String(data.weight));
      formData.append("parents", JSON.stringify(data.parents));

      const response = await fetch("/api/members", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        const message =
          typeof result.error === "string"
            ? result.error
            : "Provjerite unesene podatke.";

        toast.error(message);

        return;
      }

      if (response.ok) {
        toast.success("Član uspješno dodan");
      }

      closeModal(true);
      router.refresh();
    } catch (error) {
      console.error("MEMBER FORM ERROR:", error);

      setError("root.serverError", {
        type: "server",
        message: "Došlo je do greške prilikom dodavanja člana.",
      });
    }
  }

  return (
    <Form onSubmit={handleSubmit(OnSubmit)}>
      <div className="space-y-5 ">
        {/* Profile picture */}
        <section className="flex flex-col items-center">
          <ImageUpload
            value={profilePicture}
            onChange={updateProfilePicture}
            error={errors.profilePicture?.message}
          />
        </section>

        {/* Basic information */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
            <User size={18} className="text-primary" />
            <h3 className="text-sm font-semibold">Osnovni podaci</h3>
          </div>

          <FormRow>
            <InputField
              id="firstName"
              label="Ime"
              type="text"
              placeholder="Unesite ime"
              registration={register("firstName")}
              error={errors.firstName?.message}
            />

            <InputField
              id="lastName"
              label="Prezime"
              type="text"
              placeholder="Unesite prezime"
              registration={register("lastName")}
              error={errors.lastName?.message}
            />
          </FormRow>

          <FormRow>
            <Controller
              name="dateOfBirth"
              control={control}
              render={({ field }) => (
                <div className="w-full">
                  <label className="mb-2 block text-sm font-medium">
                    Datum rođenja
                  </label>
                  <DatePicker
                    value={field.value as Date | undefined}
                    onChange={field.onChange}
                    placeholder="DD.MM.GGGG."
                    error={errors.dateOfBirth?.message}
                  />
                </div>
              )}
            />

            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <PhoneInputField
                  id="phone"
                  label="Broj telefona"
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.phone?.message}
                />
              )}
            />
          </FormRow>
        </section>

        {/* Physical information */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
            <Ruler size={18} className="text-primary" />
            <h3 className="text-sm font-semibold">Fizičke karakteristike</h3>
          </div>

          <FormRow>
            <InputField
              id="height"
              label="Visina (cm)"
              type="number"
              min={0}
              placeholder="Npr. 175"
              registration={register("height", { valueAsNumber: true })}
              error={errors.height?.message}
            />

            <InputField
              id="weight"
              label="Težina (kg)"
              type="number"
              min={0}
              placeholder="Npr. 70"
              registration={register("weight", { valueAsNumber: true })}
              error={errors.weight?.message}
            />
          </FormRow>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
            <Medal size={18} className="text-primary" />
            <h3 className="text-sm font-semibold">Taekwondo informacije</h3>
          </div>
          <FormRow>
            <div>
              <Select
                id="groupId"
                label="Grupa"
                placeholder={"Izaberite grupu člana"}
                registration={register("groupId")}
                options={groups.map((group) => ({
                  label: group.name,
                  value: String(group.id),
                }))}
                error={errors.groupId?.message}
              />
            </div>

            <div>
              <label
                htmlFor="beltRank"
                className="mb-2 block text-sm font-medium"
              >
                Pojas
              </label>

              <select
                id="beltRank"
                {...register("beltRank")}
                className={`w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-primary-400 focus:ring-4 focus:ring-primary-500/10 lg:text-base ${
                  errors.beltRank
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-300 focus:border-primary-500"
                }`}
              >
                <option value="">Izaberite pojas</option>
                <option value="White Belt">Bijeli pojas</option>
                <option value="High White Belt">Viši bijeli pojas</option>
                <option value="Yellow Belt">Žuti pojas</option>
                <option value="High Yellow Belt">Viši žuti pojas</option>
                <option value="Green Belt">Zeleni pojas</option>
                <option value="High Green Belt">Viši zeleni pojas</option>
                <option value="Blue Belt">Plavi pojas</option>
                <option value="High Blue Belt">Viši plavi pojas</option>
                <option value="Red Belt">Crveni pojas</option>
                <option value="High Red Belt">Viši crveni pojas</option>
              </select>

              {errors.beltRank && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.beltRank.message}
                </p>
              )}
            </div>
          </FormRow>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <div className="flex items-center gap-2">
              <User size={18} className="text-primary" />
              <h3 className="text-sm font-semibold">Roditelji</h3>
            </div>
          </div>

          {errors.parents?.message && (
            <p className="text-xs text-destructive">{errors.parents.message}</p>
          )}

          {parents.length < MAX_PARENTS && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleOpenSearchParentModal()}
                className="group flex items-center gap-3 rounded-xl border border-border border-gray-300 bg-card p-2 text-left transition-all hover:border-primary/50 hover:bg-primary/[0.03] cursor-pointer"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                  <Search size={20} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground ">
                    Pronađi roditelja
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Izaberite postojeći roditeljski nalog.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleOpenCreateParentModal()}
                className="group flex items-center gap-3 rounded-xl border border-gray-300 border-primary/30 bg-primary/[0.04] p-2 text-left transition-all hover:border-primary hover:bg-primary/[0.08] cursor-pointer"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                  <Plus size={20} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    Kreiraj roditelja
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Dodajte novi roditeljski nalog.
                  </p>
                </div>
              </button>
            </div>
          )}

          {parents.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">
                  Dodani roditelji
                </p>

                <span className="text-xs text-muted-foreground">
                  {parents.length}/{MAX_PARENTS}
                </span>
              </div>

              <div className="space-y-3">
                {parents.map((parent, index) => (
                  <ParentPreview
                    key={index}
                    parent={parent}
                    onEdit={() => handleOpenCreateParentModal(index)}
                    onRemove={() => handleRemoveParent(index)}
                  />
                ))}
              </div>
            </div>
          )}
        </section>
        <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-4 mt-6">
          <button
            type="button"
            onClick={() => closeModal()}
            className="px-5 py-2.5 border border-gray-300 rounded-lg text-gray-700 cursor-pointer font-medium"
          >
            Otkaži
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex px-5 py-2.5 bg-primary-500 rounded-lg text-white cursor-pointer font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus />
            {isSubmitting ? "Dodavanje..." : "Dodaj člana"}
          </button>
        </div>
      </div>
    </Form>
  );
}

export default CreateMemberForm;
