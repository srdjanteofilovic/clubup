import { useEffect, useState } from "react";

type useDebounceProps = {
  value: string;
  delay?: number;
};

function useDebounce({ value, delay = 500 }: useDebounceProps) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(id);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
