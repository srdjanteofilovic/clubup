"use client";

import LoginForm from "./LoginForm";
import illustratedClubup from "@/public/illustrated image of clubup.png";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { LoginFormData, LoginSchema } from "../../schema";
import { zodResolver } from "@hookform/resolvers/zod";

function LoginManager() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  return (
    <div
      className="
        grid
        md:min-h-225
        
        w-full
        max-w-400

        grid-cols-1
        overflow-hidden
        rounded-2xl
        bg-white
        shadow-2xl
        md:grid-cols-3
      "
    >
      {/* LEFT — Login */}
      <section className="flex flex-col justify-center p-8 sm:p-10 md:col-span-2">
        <div className="mx-auto w-full max-w-lg">
          {/* Header */}
          <div className="mb-8">
            <p className="text-sm font-semibold text-primary-600 lg:text-base">
              Dobro došli nazad
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Prijavite se
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
              Prijavite se na svoj ClubUp nalog i nastavite upravljati svojim
              klubom.
            </p>
          </div>

          {/* Form */}
          <LoginForm
            control={control}
            register={register}
            errors={errors}
            isDirty={isDirty}
            onSubmit={handleSubmit}
          />

          {/* Register */}
          <p className="mt-8 text-center text-sm text-gray-500">
            Nemate nalog?{" "}
            <a
              href="/register"
              className="font-semibold text-primary-600 transition hover:text-primary-700"
            >
              Kreirajte nalog
            </a>
          </p>
        </div>
      </section>

      <section
        className="
    relative
    hidden
    overflow-hidden
    bg-primary-500
    p-8
    text-white
    md:col-span-1
    md:flex
    md:flex-col
  "
      >
        {/* Decorative glow */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        {/* Brand */}
        <div className="relative z-10">
          <h2 className="text-2xl font-bold tracking-tight">ClubUp</h2>

          <p className="mt-1 text-sm text-white/65">
            Sve za vaš klub. Na jednom mjestu.
          </p>
        </div>

        {/* Main content */}
        <div className="relative z-10 flex flex-1 flex-col justify-center">
          <div className="text-center">
            <h3 className="text-xl font-semibold tracking-tight">
              Jednostavnije upravljajte klubom.
            </h3>

            <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-white/70">
              Članovi, grupe, treninzi i članarine — organizovani jednostavno i
              pregledno.
            </p>
          </div>

          {/* Illustration */}
          <div className="mt-6 flex justify-center">
            <Image
              src={illustratedClubup}
              alt="ClubUp aplikacija"
              className="
          w-full
          max-w-120
          scale-120
          object-contain
          drop-shadow-2xl
        "
            />
          </div>

          {/* Features */}
          <div className="mx-auto mt-6 w-full max-w-xs space-y-3">
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-bold">
                ✓
              </span>

              <span className="text-sm text-white/85">
                Upravljajte članovima i grupama
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-bold">
                ✓
              </span>

              <span className="text-sm text-white/85">
                Pratite članarine i uplate
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-bold">
                ✓
              </span>

              <span className="text-sm text-white/85">
                Sve informacije na jednom mjestu
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-bold">
                ✓
              </span>

              <span className="text-sm text-white/85">
                Komunikacija i obavještenja roditelja
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 mt-8 border-t border-white/10 pt-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] text-white/45">
              © {new Date().getFullYear()} ClubUp
            </p>

            <p className="text-[11px] text-white/45">Built for clubs.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LoginManager;
