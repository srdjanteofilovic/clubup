import Image from "next/image";
import ScrollToTopButton from "../_components/landing/ScrollToTopButton";

import bgLargeDevices from "@/public/hero_background_pc.png";
import bgPhone from "@/public/hero_background_phone_v2.png";
import aboutUsImg from "@/public/about_us_img2.png";
import step1 from "@/public/step_1_img.png";

import Button from "../_components/ui/Button";

import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CalendarDays,
  Check,
  CirclePlay,
  CircleUser,
  CreditCard,
  HandCoins,
  MessagesSquare,
  Rocket,
  Settings,
  ShieldUser,
  Trophy,
  UserGroup,
  UserRound,
  Users,
  SquareChartGantt,
  TvMinimalIcon,
} from "lucide-react";

import Accordion from "../_components/landing/Accordion";

export default function Page() {
  const features = [
    {
      icon: ShieldUser,
      title: "Upravljanje članovima",
      description:
        "Čuvajte podatke o članovima, pratite njihove statuse i imajte pregled evidencije kluba.",
    },
    {
      icon: Users,
      title: "Grupe i treninzi",
      description:
        "Organizujte članove po grupama i jednostavno pratite raspored i aktivnosti.",
    },
    {
      icon: HandCoins,
      title: "Članarine",
      description:
        "Pratite uplate i status članarina bez papira, tabela i ručnog pretraživanja.",
    },

    {
      icon: CalendarCheck,
      title: "Događaji",
      description:
        "Organizujte događaje i držite važne aktivnosti kluba preglednim i dostupnim.",
    },

    {
      icon: MessagesSquare,
      title: "Obavještenja",
      description:
        "Dijelite važne informacije sa članovima i roditeljima na jednom mjestu.",
    },
    {
      icon: Settings,
      title: "Pregled kluba",
      description:
        "Na jednom mjestu pratite najvažnije podatke i aktivnosti koje su bitne za svakodnevni rad.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Kreirajte klub",
      description:
        "Unesite osnovne podatke i postavite svoj klub za nekoliko minuta.",
    },
    {
      number: "02",
      title: "Dodajte članove",
      description:
        "Dodajte članove ručno ili uvezite postojeće podatke putem CSV fajla.",
    },
    {
      number: "03",
      title: "Organizujte klub",
      description:
        "Kreirajte grupe, dodajte trenere i organizujte treninge i aktivnosti.",
    },
    {
      number: "04",
      title: "Upravljajte na jednom mjestu",
      description:
        "Pratite članarine, događaje, obavještenja i ostale važne informacije kluba.",
    },
  ];

  const pricingPlans = [
    {
      name: "Početni",
      icon: CircleUser,
      description:
        "Za manje klubove koji žele jednostavan početak bez nepotrebne administracije.",
      price: "€19",
      priceSuffix: "/ mjesečno",
      features: [
        "1 klub",
        "Do 100 članova",
        "Do 4 grupe",
        "Evidencija članarina",
        "Osnovni dashboard",
        "Podrška",
      ],
      popular: false,
      button: "Započnite besplatno",
    },
    {
      name: "Premium",
      icon: Rocket,
      description:
        "Za klubove kojima treba više prostora, funkcija i bolji pregled svakodnevnog rada.",
      price: "€49",
      priceSuffix: "/ mjesečno",
      features: [
        "Sve iz Početnog plana",
        "Više grupa",
        "Obavještenja",
        "Komunikacija u grupama",
        "Napredni izvještaji",
        "Napredne funkcije",
      ],
      popular: true,
      button: "Započnite besplatno",
    },
    {
      name: "Enterprise",
      icon: Building2,
      description:
        "Za veće klubove i organizacije kojima su potrebne prilagođene mogućnosti i podrška.",
      price: "Po dogovoru",
      priceSuffix: "/ mjesečno",
      features: [
        "Prilagođena rješenja",
        "Više klubova",
        "Napredna administracija",
        "Dodatne mogućnosti",
        "Prioritetna podrška",
        "Prilagođena ponuda",
      ],
      popular: false,
      button: "Kontaktirajte nas",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* ===================================================== */}
      {/* HERO */}
      {/* ===================================================== */}

      <section className="relative min-h-[calc(100svh-112px)] overflow-hidden bg-black sm:pt-25 md:h-dvh md:min-h-160 mt-28 md:mt-0">
        {/* Desktop / tablet background */}
        <Image
          src={bgLargeDevices}
          fill
          quality={80}
          className="z-0 hidden object-cover object-[center_90%] sm:block"
          alt="Club Up aplikacija za upravljanje klubom"
          priority
        />

        {/* Mobile background */}
        <Image
          src={bgPhone}
          fill
          quality={80}
          className="z-0 object-cover object-[35%_center] sm:hidden"
          alt="Club Up aplikacija za upravljanje klubom"
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 z-1 bg-black/30" />

        {/* Content */}
        <div className="relative z-10 flex min-h-[calc(100svh-112px)] items-start px-5 pb-28 pt-20 sm:px-8 sm:pb-32 sm:pt-24 md:h-full md:min-h-0 md:items-center md:px-10 md:pb-0 md:pt-0 lg:px-16">
          <div className="w-full max-w-200">
            <span className="mb-5 block text-base font-semibold text-white sm:mb-6 sm:text-lg md:text-xl">
              Sve za vaš klub. Na jednom mjestu.
            </span>

            <h1 className="max-w-200 text-[2.35rem] font-bold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.5rem]">
              Jednostavnije upravljajte klubom.
              <br />
              <span className="text-primary-500">
                Više vremena za ono što je važno.
              </span>
            </h1>

            <p className="mt-6 max-w-162.5 text-base leading-relaxed text-white/90 sm:mt-8 sm:text-xl md:text-[1.35rem]">
              Upravljajte članovima, grupama, članarinama, treninzima i
              događajima iz jedne jednostavne aplikacije.
            </p>

            <div className="mt-7 flex flex-col items-start gap-3 sm:mt-9 sm:flex-row sm:gap-4">
              <Button>
                Započnite besplatno
                <ArrowRight
                  size={21}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Button>

              <a
                href="#product"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-white px-5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-gray-900"
              >
                Pogledajte kako radi
                <CirclePlay size={20} />
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75">
              <span>✓ 30 dana besplatno</span>
              <span>✓ Bez kartice</span>
              <span>✓ Jednostavno postavljanje</span>
            </div>
          </div>
        </div>

        {/* Feature bar */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 bg-primary-600 px-2 py-2.5 sm:gap-x-3 sm:py-3 md:gap-10 md:px-6 md:py-4">
            <div className="flex items-center gap-1.5 md:gap-2">
              <Building2 className="h-4 w-4 text-white md:h-7 md:w-7" />
              <span className="md:hidden text-sm font-medium text-white md:text-xl">
                Klub
              </span>
              <span className="hidden md:block text-sm font-medium text-white md:text-xl">
                Oranizacija kluba
              </span>
            </div>

            <span className="text-base text-white/50 md:text-2xl">•</span>

            <div className="flex items-center gap-1.5 md:gap-2">
              <Users className="h-4 w-4 text-white md:h-7 md:w-7" />
              <span className="text-sm font-medium text-white md:text-xl">
                Grupe
              </span>
            </div>

            <span className="text-base text-white/50 md:text-2xl">•</span>

            <div className="flex items-center gap-1.5 md:gap-2">
              <CreditCard className="h-4 w-4 text-white md:h-7 md:w-7" />
              <span className="text-sm font-medium text-white md:text-xl">
                Članarine
              </span>
            </div>

            <span className="text-base text-white/50 md:text-2xl">•</span>

            <div className="flex items-center gap-1.5 md:gap-2">
              <CalendarCheck className="h-4 w-4 text-white md:h-7 md:w-7" />
              <span className="text-sm font-medium text-white md:text-xl">
                Treninzi
              </span>
            </div>

            <span className="hidden text-2xl text-white/50 xl:block">•</span>

            <div className="hidden items-center gap-2 xl:flex">
              <Trophy className="h-7 w-7 text-white" />
              <span className="text-xl font-medium text-white">Takmičenja</span>
            </div>

            <span className="hidden text-2xl text-white/50 xl:block">•</span>

            <div className="hidden items-center gap-2 xl:flex">
              <TvMinimalIcon className="h-7 w-7 text-white" />
              <span className="text-xl font-medium text-white">
                Live Prenos
              </span>
            </div>

            <span className="hidden text-2xl text-white/50 xl:block">•</span>

            <div className="hidden items-center gap-2 xl:flex">
              <MessagesSquare className="h-7 w-7 text-white" />
              <span className="text-xl font-medium text-white">
                Obavještenja
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* ABOUT */}
      {/* ===================================================== */}

      <section id="about" className="bg-white py-20 md:py-28">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:gap-16">
          {/* Slika */}
          <div className="order-1 md:order-2 ">
            <Image
              src={aboutUsImg}
              quality={80}
              alt="Club Up upravljanje sportskim klubom"
              className="w-full  md:scale-x-[-1] "
            />
          </div>

          {/* Tekst */}
          <div className="order-2 md:order-1">
            <span className="inline-flex rounded-full bg-primary-50 px-3 py-1.5 text-sm font-semibold text-primary-700">
              Za svakodnevni rad kluba
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              Manje administracije.
              <br />
              Više vremena za klub.
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-600 md:text-lg">
              Club Up objedinjuje podatke i zadatke koje svakodnevno obavljate u
              klubu, tako da manje vremena trošite na administraciju, a više na
              članove, treninge i razvoj kluba.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <SquareChartGantt className="mt-1 h-9 w-9 shrink-0 text-primary-600" />

                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Sve pregledno
                  </h3>

                  <p className="mt-1 leading-6 text-gray-600">
                    Važni podaci o članovima, grupama i aktivnostima dostupni su
                    bez traženja po tabelama.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Settings className="mt-1 h-9 w-9 shrink-0 text-primary-600" />

                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Manje ručnog rada
                  </h3>

                  <p className="mt-1 leading-6 text-gray-600">
                    Organizujte svakodnevne zadatke na jednom mjestu i smanjite
                    nepotrebnu administraciju.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <UserGroup className="mt-1 h-9 w-9 shrink-0 text-primary-600" />

                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Fokus na klub
                  </h3>

                  <p className="mt-1 leading-6 text-gray-600">
                    Više vremena ostaje za članove, treninge i ono što je zaista
                    važno.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9">
              <Button>
                Započnite besplatno
                <ArrowRight
                  size={21}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* PRODUCT SHOWCASE */}
      {/* ===================================================== */}

      <section
        id="product"
        className="relative overflow-hidden bg-[#061525] py-20 md:py-28"
      >
        <div className="pointer-events-none absolute -right-40 top-1/2 h-100 w-100 -translate-y-1/2 rounded-full bg-primary-600/20 blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-16">
          <div className="max-w-xl">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary-400">
              Pogledajte aplikaciju
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Jasna slika o klubu.
              <br />U svakom trenutku.
            </h2>

            <p className="mt-5 max-w-lg text-base leading-7 text-white/65 sm:text-lg">
              Dashboard vam daje brz pregled najvažnijih informacija, bez
              potrebe da prolazite kroz više različitih tabela i evidencija.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-0">
              <div className="sm:border-r sm:border-white/10 sm:pr-5">
                <p className="text-2xl font-bold text-white">Članovi</p>
                <p className="mt-1 text-xs text-white/50">
                  Brz pregled evidencije
                </p>
              </div>

              <div className="sm:border-r sm:border-white/10 sm:px-5">
                <p className="text-2xl font-bold text-white">Grupe</p>
                <p className="mt-1 text-xs text-white/50">
                  Organizacija treninga
                </p>
              </div>

              <div className="sm:border-r sm:border-white/10 sm:px-5">
                <p className="text-2xl font-bold text-white">Uplate</p>
                <p className="mt-1 text-xs text-white/50">Pregled članarina</p>
              </div>

              <div className="sm:pl-5">
                <p className="text-2xl font-bold text-white">Događaji</p>
                <p className="mt-1 text-xs text-white/50">Važne aktivnosti</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2 shadow-2xl shadow-black/30 backdrop-blur-sm sm:p-3">
              <Image
                src="/dashboardPreview.png"
                alt="Club Up dashboard"
                width={1400}
                height={850}
                quality={90}
                className="h-auto w-full rounded-xl"
              />
            </div>

            <div className="absolute -bottom-5 -right-3 hidden rounded-xl border border-white/10 bg-white px-5 py-4 shadow-2xl sm:block md:-right-6">
              <p className="text-xs font-medium text-gray-500">Brzi pristup</p>

              <div className="mt-2 space-y-1.5">
                {[
                  "Članovi",
                  "Grupe",
                  "Članarine",
                  "Događaji",
                  "Obavještenja",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm font-medium text-gray-800"
                  >
                    <Check className="h-3.5 w-3.5 text-primary-600" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* FEATURES */}
      {/* ===================================================== */}

      <section id="features" className="bg-gray-50 py-20 md:py-28">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full bg-primary-50 px-3 py-1.5 text-sm font-semibold text-primary-700">
              Mogućnosti Club Up-a
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              Sve što vam treba za organizovan klub.
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600 md:text-lg">
              Od evidencije članova do članarina, grupa i događaja — ključne
              funkcije kluba objedinjene su u jednom sistemu.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-gray-900">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex justify-center">
            <Button>
              Započnite besplatno
              <ArrowRight
                size={21}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Button>
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* HOW IT WORKS */}
      {/* ===================================================== */}

      <section id="how-it-works" className="bg-white py-20 md:py-28">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-primary-50 px-3 py-1.5 text-sm font-semibold text-primary-700">
              Kako Club Up radi
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              Postavite klub i počnite za nekoliko minuta.
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600 md:text-lg">
              Jednostavan početak bez komplikovanog podešavanja i dugog unosa
              podataka.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl border border-gray-200 bg-gray-50 p-6"
              >
                <span className="text-4xl font-bold text-primary-600">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-semibold text-gray-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 md:items-center">
            <Image
              src={step1}
              alt="Postavljanje Club Up aplikacije"
              className="w-full rounded-2xl"
            />

            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-primary-600">
                Brz početak
              </span>

              <h3 className="mt-3 text-2xl font-bold text-gray-900 md:text-3xl">
                Prenesite postojeće podatke i nastavite tamo gdje ste stali.
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                Ako već vodite evidenciju u Excelu ili drugoj tabeli, članove
                možete pripremiti i uvesti putem CSV fajla, umjesto da sve
                podatke unosite od početka.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <Check className="h-5 w-5 shrink-0 text-primary-600" />
                <span className="text-sm text-gray-700">
                  Manje ručnog unosa
                </span>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <Check className="h-5 w-5 shrink-0 text-primary-600" />
                <span className="text-sm text-gray-700">
                  Jednostavniji prelazak na digitalnu evidenciju
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* PRICING */}
      {/* ===================================================== */}

      <section id="pricing" className="bg-gray-50 py-20 md:py-28">
        <div className="mx-auto w-full max-w-6xl px-6">
          {/* Header */}
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary-700">
              Paketi
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              Jednostavni paketi. Bez skrivenih troškova.
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Odaberite paket koji odgovara veličini i potrebama vašeg kluba. 30
              dana besplatno, bez obaveze.
            </p>
          </div>

          {/* Pricing cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-3 md:items-stretch">
            {pricingPlans.map((plan) => {
              const Icon = plan.icon;

              if (plan.popular) {
                return (
                  <div
                    key={plan.name}
                    className="flex w-full flex-col md:-my-4"
                  >
                    {/* Najpopularnije */}
                    <div className="rounded-t-2xl bg-primary-700 py-3 text-center text-sm font-semibold text-white">
                      Najpopularnije
                    </div>

                    {/* Premium card */}
                    <div className="flex flex-1 flex-col rounded-b-2xl border-2 border-primary-700 bg-white p-7 shadow-xl md:p-8">
                      {/* Icon */}
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50">
                        <Icon className="h-6 w-6 text-primary-600" />
                      </div>

                      {/* Name */}
                      <h3 className="mt-5 text-xl font-bold text-gray-900">
                        {plan.name}
                      </h3>

                      {/* Description */}
                      <p className="mt-2 min-h-14 text-sm leading-6 text-gray-600">
                        {plan.description}
                      </p>

                      {/* Price */}
                      <div className="mt-6 border-b border-gray-200 pb-5">
                        <span className="text-4xl font-black text-gray-900">
                          {plan.price}
                        </span>

                        {plan.priceSuffix && (
                          <span className="ml-1 text-sm text-gray-500">
                            {plan.priceSuffix}
                          </span>
                        )}
                      </div>

                      {/* Features */}
                      <ul className="mt-6 flex flex-1 flex-col gap-3">
                        {plan.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm text-gray-700"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />

                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Button */}
                      <div className="mt-8">
                        <Button className="group w-full justify-center">
                          {plan.button}

                          <ArrowRight
                            size={20}
                            className="transition-transform duration-200 group-hover:translate-x-1"
                          />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={plan.name}
                  className="my-0 flex w-full flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-sm md:my-4"
                >
                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>

                  {/* Name */}
                  <h3 className="mt-5 text-xl font-bold text-gray-900">
                    {plan.name}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 min-h-14 text-sm leading-6 text-gray-600">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mt-6 border-b border-gray-200 pb-5">
                    <span className="text-4xl font-black text-gray-900">
                      {plan.price}
                    </span>

                    {plan.priceSuffix && (
                      <span className="ml-1 text-sm text-gray-500">
                        {plan.priceSuffix}
                      </span>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="mt-6 flex flex-1 flex-col gap-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-gray-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Button */}
                  <div className="mt-8">
                    <Button
                      type="outline"
                      className="group w-full justify-center"
                    >
                      {plan.button}

                      <ArrowRight
                        size={20}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom note */}
          <p className="mt-10 text-center text-sm text-gray-500">
            30 dana besplatno · Bez kartice · Potpuni pristup
          </p>
        </div>
      </section>

      {/* ===================================================== */}
      {/* FAQ */}
      {/* ===================================================== */}

      <section id="faq" className="bg-white py-20 md:py-28">
        <div className="mx-auto w-full max-w-4xl px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary-700">
              FAQ
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              Imate pitanja?
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Pronađite odgovore na najčešća pitanja o Club Up-u i načinu
              korištenja aplikacije.
            </p>
          </div>

          <Accordion />
        </div>
      </section>

      {/* ===================================================== */}
      {/* FINAL CTA */}
      {/* ===================================================== */}

      <section className="relative overflow-hidden bg-primary-700 py-20 md:py-28">
        <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-black/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-white/70">
            Vrijeme je za jednostavniji način rada
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Spremni za jednostavnije upravljanje klubom?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
            Kreirajte svoj Club Up nalog i organizujte svakodnevni rad kluba na
            jednom mjestu.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button type="secondary">
              Započnite besplatno
              <ArrowRight
                size={21}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Button>
          </div>

          <p className="mt-5 text-sm text-white/60">
            30 dana besplatno · Bez kartice · Bez obaveze
          </p>
        </div>
      </section>

      {/* ===================================================== */}
      {/* FOOTER */}
      {/* ===================================================== */}

      <footer className="bg-[#061525] text-white">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-16">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <h3 className="text-2xl font-bold">Club Up</h3>

              <p className="mt-3 max-w-sm leading-6 text-white/60">
                Jednostavnije upravljanje klubom. Više vremena za ono što je
                važno.
              </p>
            </div>

            <div>
              <h4 className="font-semibold">Proizvod</h4>

              <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
                <a
                  href="#features"
                  className="transition-colors hover:text-white"
                >
                  Mogućnosti
                </a>

                <a
                  href="#how-it-works"
                  className="transition-colors hover:text-white"
                >
                  Kako radi
                </a>

                <a
                  href="#pricing"
                  className="transition-colors hover:text-white"
                >
                  Paketi
                </a>

                <a href="#faq" className="transition-colors hover:text-white">
                  FAQ
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold">Club Up</h4>

              <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
                <a href="#about" className="transition-colors hover:text-white">
                  O aplikaciji
                </a>

                <a
                  href="#product"
                  className="transition-colors hover:text-white"
                >
                  Pregled aplikacije
                </a>

                <a
                  href="#pricing"
                  className="transition-colors hover:text-white"
                >
                  Cijene
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold">Kontakt</h4>

              <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
                <a href="#" className="transition-colors hover:text-white">
                  Kontaktirajte nas
                </a>

                <a href="#" className="transition-colors hover:text-white">
                  Uslovi korištenja
                </a>

                <a href="#" className="transition-colors hover:text-white">
                  Politika privatnosti
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6">
            <p className="text-sm text-white/40">
              © 2026 Club Up. Sva prava zadržana.
            </p>
          </div>
        </div>
      </footer>
      <ScrollToTopButton />
    </main>
  );
}
