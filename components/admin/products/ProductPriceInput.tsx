"use client";

import { formatPrice } from "@/helpers/formatPrice";

interface ProductPriceInputProps {
  id: string;
  name: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  placeholder?: string;
}

function ProductPriceInput({
  id,
  name,
  label,
  value,
  onChange,
  placeholder,
}: ProductPriceInputProps) {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const rawValue = e.target.value.replace(/,/g, "");

    if (!/^\d*$/.test(rawValue)) return;

    onChange(rawValue === "" ? 0 : Number(rawValue));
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
          name={name}
          type="text"
          inputMode="numeric"
          value={value === 0 ? "" : formatPrice(String(value))}
          onChange={handleChange}
          placeholder={placeholder}
          required
          className="w-full rounded-lg border bg-background px-3 py-2 pl-14 text-right outline-none focus:ring-2 focus:ring-ring"
        />

        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
          تومان
        </span>
      </div>
    </div>
  );
}

export default ProductPriceInput;
