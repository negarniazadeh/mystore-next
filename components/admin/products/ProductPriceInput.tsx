"use client";

import { formatPrice } from "@/helpers/formatPrice";
import { useTranslations } from "next-intl";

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
  const tCommon = useTranslations("Common");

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
          className="w-full rounded-lg border bg-background px-3 py-2 pe-14 text-start outline-none focus:ring-2 focus:ring-ring"
        />

        <span className="absolute end-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
          {tCommon("currency")}
        </span>
      </div>
    </div>
  );
}

export default ProductPriceInput;
