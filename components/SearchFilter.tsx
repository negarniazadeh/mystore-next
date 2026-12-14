"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import PriceInput from "./PriceInput";

function SearchFilter() {
  const t = useTranslations("SearchFilter");
  const tCommon = useTranslations("Common");

  return (
    <aside className="flex w-full flex-col self-stretch rounded-2xl border border-cream-border bg-warm-white p-5 shadow-sm">
      {/* Header */}
      <div className="mb-6 flex items-center gap-2 border-b border-cream-border pb-4">
        <SlidersHorizontal className="h-5 w-5 text-orange" />

        <h2 className="text-base font-bold text-brown">
          {tCommon("productFilters")}
        </h2>
      </div>

      <form action="/store" method="GET" className="flex flex-1 flex-col">
        {/* Search */}
        <div className="mb-6">
          <label
            htmlFor="store-search"
            className="mb-2 block text-sm font-semibold text-brown"
          >
            {t("searchLabel")}
          </label>

          <div className="relative">
            <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-brown" />

            <input
              id="store-search"
              name="search"
              type="text"
              placeholder={t("searchPlaceholder")}
              className="w-full rounded-xl border border-cream-border bg-white py-3 ps-9 pe-3 text-start text-xs text-brown outline-none transition placeholder:text-muted-brown/70 focus:border-orange focus:ring-2 focus:ring-orange/10"
            />
          </div>
        </div>

        {/* Price Filter */}
        <div className="mb-6 rounded-xl border border-cream-border bg-orange/5 p-4">
          <h3 className="mb-4 text-sm font-bold text-brown">
            {t("priceRange")}
          </h3>

          <div className="space-y-4">
            <PriceInput
              id="minPrice"
              name="minPrice"
              label={t("minPrice")}
              placeholder={t("minPlaceholder")}
            />

            <PriceInput
              id="maxPrice"
              name="maxPrice"
              label={t("maxPrice")}
              placeholder={t("maxPlaceholder")}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto space-y-3">
          <button
            type="submit"
            className="w-full rounded-xl bg-orange px-4 py-3 text-sm font-bold text-white shadow-sm shadow-orange/20 transition hover:bg-orange/90 active:scale-[0.98]"
          >
            {t("apply")}
          </button>

          <Link
            href="/store"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-cream-border bg-white px-4 py-3 text-sm font-semibold text-brown transition hover:border-orange hover:bg-orange/5"
          >
            <RotateCcw className="h-4 w-4" />
            {t("clear")}
          </Link>
        </div>
      </form>
    </aside>
  );
}

export default SearchFilter;
