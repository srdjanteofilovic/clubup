type StepProgressProps = {
  currentStep: number;
};

const steps = [
  {
    number: "01",
    title: "Kreirajte svoj nalog",
  },
  {
    number: "02",
    title: "Kreirajte svoj klub",
  },
  {
    number: "03",
    title: "Upravljajte klubom",
  },
];

function StepProgress({ currentStep }: StepProgressProps) {
  return (
    <nav aria-label="Progress" className="mb-10">
      <ol className="flex items-center">
        {steps.map((step, index) => {
          const isCompleted = currentStep > index + 1;
          const isCurrent = currentStep === index + 1;

          return (
            <li
              key={step.title}
              className="flex flex-1 items-center last:flex-none"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition ${
                    isCompleted
                      ? "bg-primary-600 text-white"
                      : isCurrent
                        ? "border-2 border-primary-600 bg-white text-primary-600"
                        : "border border-gray-300 bg-white text-gray-400"
                  }`}
                >
                  {isCompleted ? "✓" : step.number}
                </span>

                <span
                  className={`hidden text-sm font-medium sm:block ${
                    isCurrent
                      ? "text-gray-900"
                      : isCompleted
                        ? "text-primary-600"
                        : "text-gray-400"
                  }`}
                >
                  {step.title}
                </span>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={`mx-4 h-px flex-1 transition ${
                    currentStep > index + 1 ? "bg-primary-600" : "bg-gray-200"
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default StepProgress;
