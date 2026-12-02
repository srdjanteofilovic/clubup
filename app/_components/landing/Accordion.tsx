"use client";

import { useState } from "react";
import AccordionItem from "./AccordionItem";

function Accordion() {
  const [openId, setOpenId] = useState<null | number>(null);

  function onOpen(id: number) {
    setOpenId((curId) => (curId === id ? null : id));
  }

  const faqs = [
    {
      id: 0,
      title: "Šta je Club Up?",
      answer:
        "Club Up je aplikacija za jednostavnije upravljanje sportskim klubom. Na jednom mjestu možete pratiti članove, grupe, članarine i svakodnevne aktivnosti kluba.",
    },
    {
      id: 1,
      title: "Da li moram ručno unositi sve članove?",
      answer:
        "Ne. Ako već imate evidenciju članova u Excelu ili CSV fajlu, možete je jednostavno uvesti u Club Up i izbjeći ručni unos. \nAko ne želite sami da prebacujete podatke, možemo vam pomoći da postojeću evidenciju pripremimo i unesemo u vaš Club Up nalog.",
    },
    {
      id: 2,
      title: "Kome je Club Up namijenjen?",
      answer:
        "Club Up je namijenjen trenerima, menadžerima i vlasnicima sportskih klubova koji žele imati bolji pregled članova, grupa i članarina bez vođenja više tabela i papira.",
    },
    {
      id: 3,
      title: "Mogu li upravljati članovima i grupama?",
      answer:
        "Da. Možete kreirati grupe, dodavati članove, uređivati njihove podatke i imati pregled članova unutar svake grupe.",
    },
    {
      id: 4,
      title: "Mogu li pratiti članarine?",
      answer:
        "Da. Za svakog člana možete pratiti status članarine i imati jasan pregled ko je uplatio članarinu, a ko još nije.",
    },
    {
      id: 5,
      title: "Mogu li imati više trenera u jednom klubu?",
      answer:
        "Da. Klub može imati više trenera, a trenerima možete dodijeliti grupe kojima upravljaju.",
    },
    {
      id: 6,
      title: "Da li mogu pristupiti aplikaciji sa telefona?",
      answer:
        "Da. Club Up je dizajniran tako da možete koristiti aplikaciju na računaru, tabletu ili telefonu.",
    },
    {
      id: 7,
      title: "Da li su podaci mog kluba sigurni?",
      answer:
        "Podaci su zaštićeni odgovarajućim kontrolama pristupa tako da korisnici mogu pristupati samo podacima za koje imaju dozvolu.",
    },
    {
      id: 8,
      title: "Da li mogu koristiti Club Up za više klubova?",
      answer:
        "Club Up je dizajniran tako da svaki klub ima svoj odvojeni prostor i podatke. Mogućnosti zavise od vašeg korisničkog plana.",
    },
  ];

  return (
    <div>
      <ul>
        {faqs.map((question) => (
          <AccordionItem
            id={question.id}
            openId={openId}
            onOpen={onOpen}
            title={question.title}
            answer={question.answer}
            key={question.id}
          />
        ))}
      </ul>
    </div>
  );
}

export default Accordion;
