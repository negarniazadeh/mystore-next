"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import SearchFilter from "@/components/SearchFilter";

interface StoreLayoutProps {
  children: React.ReactNode;
}

function StoreLayout({ children }: StoreLayoutProps) {
  const locale = useLocale();
  const t = useTranslations("Store");
  const tCommon = useTranslations("Common");
  const direction = locale === "fa" ? "rtl" : "ltr";
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  function toggleFilter() {
    setIsFilterOpen((prev) => !prev);
  }

  return (
    <div dir={direction}>
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <button
          type="button"
          onClick={toggleFilter}
          aria-expanded={isFilterOpen}
          aria-controls="store-filter"
          aria-label={isFilterOpen ? t("closeFilters") : t("openFilters")}
          className="flex items-center gap-2 rounded-lg border border-cream-border px-3 py-2 text-sm font-semibold text-brown transition hover:bg-orange/10"
        >
          <span aria-hidden="true">{isFilterOpen ? "−" : "+"}</span>
          <span>{tCommon("productFilters")}</span>
        </button>
      </div>

      {/* Products and Filter */}
      <div
        data-filter-open={isFilterOpen}
        className={`group/store-layout grid items-stretch gap-4 ${
          isFilterOpen
            ? "grid-cols-1 md:grid-cols-[250px_minmax(0,1fr)]"
            : "grid-cols-1"
        }`}
      >
        {isFilterOpen && (
          <div id="store-filter" className="self-stretch">
            <SearchFilter />
          </div>
        )}

        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}

export default StoreLayout;
