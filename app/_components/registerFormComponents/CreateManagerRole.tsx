"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import illustratedImg from "@/public/illustrated image of clubup.png";
import { signInWithGoogle } from "@/app/_lib/actions/auth";

import StepProgress from "./StepProgress";
import StepHeader from "./StepHeader";
import ManagerForm from "./ManagerForm";
import ClubForm from "./ClubForm";
import CompletionStep from "./CompletionStep";
import Form from "@/app/_components/ui/Form";

import { type CreateFormData, CreateFormSchema } from "../../schema";

function CreateManagerRole() {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<CreateFormData>({
    resolver: zodResolver(CreateFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phoneNumber: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,

      clubName: "",
      city: "",
      clubEmail: "",
      address: "",
    },
  });

  async function handleNext() {
    if (currentStep === 1) {
      const isValid = await trigger([
        "firstName",
        "lastName",
        "phoneNumber",
        "email",
        "password",
        "confirmPassword",
        "terms",
      ]);

      if (!isValid) return;
    }

    if (currentStep === 2) {
      const isValid = await trigger([
        "clubName",
        "city",
        "clubEmail",
        "address",
      ]);

      if (!isValid) return;
    }

    if (currentStep < 3) {
      setCurrentStep((step) => step + 1);
    }
  }

  function handlePrev() {
    if (currentStep > 1) {
      setCurrentStep((step) => step - 1);
    }
  }

  async function onSubmit(data: CreateFormData) {
    setSubmitError("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.status === 409) {
        setSubmitError(result.error);
        setCurrentStep(1);
        return;
      }

      if (!res.ok) {
        setSubmitError(
          result.error || "Došlo je do greške prilikom registracije.",
        );
        return;
      }

      setCurrentStep(3);
    } catch {
      setSubmitError("Nije moguće povezati se sa serverom. Pokušajte ponovo.");
    }
  }

  return (
    <div
      className="
        grid
        min-h-200
        w-full
        max-w-400
        grid-cols-1
        overflow-hidden
        rounded-2xl
        bg-white
        shadow-2xl
        sm:min-h-225
        md:grid-cols-3
      "
    >
      {/* LEFT */}
      <section className="flex flex-col justify-center px-8 py-0 sm:p-10 md:col-span-2">
        <div className="mx-auto w-full max-w-lg">
          <StepProgress currentStep={currentStep} />

          <StepHeader currentStep={currentStep} />

          {submitError && (
            <p
              role="alert"
              className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {submitError}
            </p>
          )}

          <Form onSubmit={handleSubmit(onSubmit)}>
            {currentStep === 1 && (
              <ManagerForm
                control={control}
                register={register}
                errors={errors}
                onNext={handleNext}
              />
            )}

            {currentStep === 2 && (
              <ClubForm
                errors={errors}
                register={register}
                onPrev={handlePrev}
                isSubmitting={isSubmitting}
              />
            )}

            {currentStep === 3 && <CompletionStep />}
          </Form>

          {/* Login */}
          {currentStep === 1 && (
            <>
              <form action={signInWithGoogle}>
                <button type="submit">
                  <span>G</span>
                  Nastavi sa Googleom
                </button>
              </form>

              <p className="mt-7 text-center text-sm text-gray-500">
                Već imate nalog?{" "}
                <a
                  href="/login"
                  className="font-semibold text-primary-600 hover:underline"
                >
                  Prijavite se
                </a>
              </p>
            </>
          )}
        </div>
      </section>

      {/* RIGHT */}
      <section className="hidden bg-primary-500 p-18 text-white md:col-span-1 md:flex md:flex-col">
        <div>
          <h1 className="text-2xl font-bold tracking-tight lg:text-5xl">
            ClubUp
          </h1>

          <p className="mt-2 text-sm text-white/70 lg:text-lg">
            Sve za vaš klub. Na jednom mjestu.
          </p>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <Image
            src={illustratedImg}
            alt="Illustrated image of ClubUp"
            className="h-auto w-full"
          />
        </div>

        <div className="mt-auto">
          <p className="text-sm text-white/60">
            Jednostavno upravljanje. Više vremena za klub.
          </p>
        </div>
      </section>
    </div>
  );
}

export default CreateManagerRole;
