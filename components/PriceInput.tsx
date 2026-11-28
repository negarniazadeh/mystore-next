"use client";

import { formatPrice } from "@/helpers/formatPrice";
import { useState } from "react";

interface PriceInputProps {
  id: string;
  name: string;
  label: string;
  placeholder?: string;
}

function PriceInput({ id, name, label, placeholder }: PriceInputProps) {
  const [value, setValue] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setValue(formatPrice(e.target.value));
  }

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-brown"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode="numeric"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full rounded-xl border border-cream-border bg-white py-3 pr-3 pl-14 text-right text-xs text-brown outline-none transition placeholder:text-muted-brown/70 focus:border-orange focus:ring-2 focus:ring-orange/10"
        />

        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-brown">
          تومان
        </span>
      </div>

      <input type="hidden" name={name} value={value.replace(/,/g, "")} />
    </div>
  );
}

export default PriceInput;
