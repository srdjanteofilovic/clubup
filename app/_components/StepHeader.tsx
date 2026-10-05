type StepHeaderProps = {
  currentStep: number;
};

function StepHeader({ currentStep }: StepHeaderProps) {
  return (
    <div className="mb-8">
      {currentStep === 1 && (
        <>
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900 lg:text-3xl">
            Kreirajte svoj nalog
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500 lg:text-base">
            Unesite osnovne podatke za vaš administratorski nalog.
          </p>
        </>
      )}

      {currentStep === 2 && (
        <>
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900 lg:text-3xl">
            Postavite svoj klub
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500 lg:text-base">
            Unesite osnovne informacije o klubu kojim želite da upravljate.
          </p>
        </>
      )}
    </div>
  );
}

export default StepHeader;
