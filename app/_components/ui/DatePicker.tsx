"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import { CalendarDays } from "lucide-react";
import "react-day-picker/style.css";

type DatePickerProps = {
  value?: Date;
  onChange: (date: Date | undefined) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
};

function DatePicker({
  value,
  onChange,
  placeholder = "Izaberite datum",
  error,
  disabled = false,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [month, setMonth] = useState(value ?? new Date());
  const containerRef = useRef<HTMLDivElement>(null);

  // Close the calendar when clicking outside or pressing Escape
  const closeCalendar = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        closeCalendar();
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") closeCalendar();
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [closeCalendar]);

  function handleOpen() {
    if (disabled) return;

    setMonth(value ?? new Date());
    setIsOpen((prev) => !prev);
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <div
        onClick={handleOpen}
        className={`flex w-full items-center rounded-lg border ${
          error ? "border-red-500" : "border-gray-300"
        } ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
      >
        <input
          type="text"
          readOnly
          disabled={disabled}
          value={value ? format(value, "dd.MM.yyyy.") : ""}
          placeholder={placeholder}
          className="w-full cursor-pointer bg-transparent px-4 py-3.5 outline-none disabled:cursor-not-allowed"
        />

        <CalendarDays size={18} className="mr-3 shrink-0 text-primary-600" />
      </div>

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}

      {isOpen && !disabled && (
        <div className="absolute left-0 top-full z-50 mt-2 rounded-xl border border-gray-200 bg-white p-3 shadow-xl">
          <DayPicker
            mode="single"
            selected={value}
            month={month}
            onMonthChange={setMonth}
            onSelect={(date) => {
              onChange(date);
              closeCalendar();
            }}
            captionLayout="dropdown"
            startMonth={new Date(1960, 0)}
            endMonth={new Date()}
            navLayout="after"
            disabled={{ after: new Date() }}
            className="date-picker"
          />
        </div>
      )}
    </div>
  );
}

export default DatePicker;
