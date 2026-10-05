"use client";

interface AccordionItemProps {
  title: string;
  answer: string;
  id: number;
  openId: number | null;
  onOpen: (id: number) => void;
}

function AccordionItem({
  title,
  answer,
  id,
  openId,
  onOpen,
}: AccordionItemProps) {
  const isOpen = openId === id;

  return (
    <li className="border-b border-gray-200">
      <div className="flex items-center justify-between gap-6 py-4">
        <button
          onClick={() => onOpen(id)}
          aria-expanded={isOpen}
          aria-controls={`answer-${id}`}
          className="text-left "
        >
          <span className="cursor-pointer text-lg font-medium text-gray-900">
            {title}
          </span>
        </button>

        <button
          onClick={() => onOpen(id)}
          aria-expanded={isOpen}
          aria-controls={`answer-${id}`}
          className="shrink-0"
          aria-label={isOpen ? "Close answer" : "Open answer"}
        >
          <span
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gray-300 text-xl leading-none text-gray-600 transition-transform duration-300 ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          >
            <span className="-translate-y-px">{isOpen ? "−" : "+"}</span>
          </span>
        </button>
      </div>

      <div
        id={`answer-${id}`}
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="whitespace-pre-line pb-6 pr-14 text-base leading-7 text-gray-600">
            {answer}
          </p>
        </div>
      </div>
    </li>
  );
}

export default AccordionItem;
