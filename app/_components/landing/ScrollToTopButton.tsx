"use client";

import { useEffect, useState } from "react";

function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  function handleShowButton() {
    if (window.scrollY > 500) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  useEffect(() => {
    window.addEventListener("scroll", handleShowButton);

    return () => {
      window.removeEventListener("scroll", handleShowButton);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label="Vrati se na vrh"
      className={`fixed bottom-6 right-6 z-50 flex items-center justify-center p-3
      text-white bg-gray-800 rounded-full shadow-lg
      transition-all duration-500 ease-out cursor-pointer
      hover:scale-110 hover:-translate-y-1
      ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-10 scale-50 pointer-events-none"
      }`}
      onClick={scrollToTop}
    >
      <svg
        className="w-8 h-8"
        fill="currentColor"
        viewBox="0 0 32 32"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M17.504 26.025l.001-14.287 6.366 6.367L26 15.979 15.997 5.975 6 15.971 8.129 18.1l6.366-6.368v14.291z" />
      </svg>
    </button>
  );
}

export default ScrollToTopButton;
