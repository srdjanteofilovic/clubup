type CompletionStepProps = {
  onPrev: () => void;
};

function CompletionStep({ onPrev }: CompletionStepProps) {
  return (
    <div>
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-xl text-primary-600">
          ✓
        </div>

        <h3 className="mt-5 text-2xl font-semibold tracking-tight text-gray-900 lg:text-3xl">
          Vaš klub je spreman!
        </h3>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500 lg:text-base">
          Osnovne informacije su sačuvane. Sada možete započeti organizaciju
          kluba i sve držati na jednom mjestu.
        </p>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <h4 className="text-sm font-semibold text-gray-900">
            Dodajte prvu grupu
          </h4>

          <p className="mt-1 text-xs leading-5 text-gray-500">
            Kreirajte grupe i dodajte termine treninga.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <h4 className="text-sm font-semibold text-gray-900">
            Dodajte članove
          </h4>

          <p className="mt-1 text-xs leading-5 text-gray-500">
            Dodajte članove i povežite ih sa grupama.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <h4 className="text-sm font-semibold text-gray-900">
            Postavite članarine
          </h4>

          <p className="mt-1 text-xs leading-5 text-gray-500">
            Definišite članarine i pratite status uplata.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <h4 className="text-sm font-semibold text-gray-900">
            Pozovite trenere
          </h4>

          <p className="mt-1 text-xs leading-5 text-gray-500">
            Dodajte trenere i dodijelite im grupe.
          </p>
        </div>
      </div>

      <div className="mt-7">
        <button
          type="submit"
          className="w-full cursor-pointer rounded-xl bg-primary-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-500/20 lg:text-base"
        >
          Započnite besplatno
          <span className="ml-2">→</span>
        </button>

        <button
          type="button"
          onClick={onPrev}
          className="mt-3 w-full cursor-pointer rounded-xl bg-gray-100 px-4 py-3 text-sm font-medium text-gray-500 transition hover:bg-gray-200 hover:text-gray-700"
        >
          ← Nazad
        </button>

        <p className="mt-2 text-center text-xs text-gray-400">
          30 dana besplatno · Bez obaveze
        </p>
      </div>
    </div>
  );
}

export default CompletionStep;
