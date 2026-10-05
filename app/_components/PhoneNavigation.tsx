"use client";

import Link from "next/link";
import { useState } from "react";

export default function PhoneNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-2xl"
        aria-label="Toggle menu"
      >
        ☰
      </button>

      {isOpen && (
        <nav className="absolute right-4 top-16 bg-white shadow-lg rounded-lg p-6">
          <ul className="flex flex-col gap-5 text-lg">
            <li>
              <Link href="#about" onClick={() => setIsOpen(false)}>
                About
              </Link>
            </li>

            <li>
              <Link href="#features" onClick={() => setIsOpen(false)}>
                Features
              </Link>
            </li>

            <li>
              <Link href="#pricing" onClick={() => setIsOpen(false)}>
                Pricing
              </Link>
            </li>

            <li>
              <Link href="#faq" onClick={() => setIsOpen(false)}>
                FAQ
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
