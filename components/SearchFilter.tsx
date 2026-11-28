import Link from "next/link";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import PriceInput from "./PriceInput";

function SearchFilter() {
  return (
    <aside className="flex h-full min-h-107.5 w-full flex-col rounded-2xl border border-cream-border bg-warm-white p-5 shadow-sm">
      {/* Header */}
      <div className="mb-6 flex items-center gap-2 border-b border-cream-border pb-4">
        <SlidersHorizontal className="h-5 w-5 text-orange" />

        <h2 className="text-base font-bold text-brown">فیلتر محصولات</h2>
      </div>

      <form action="/store" method="GET" className="flex flex-1 flex-col">
        {/* Search */}
        <div className="mb-6">
          <label
            htmlFor="store-search"
            className="mb-2 block text-sm font-semibold text-brown"
          >
            جستجوی محصول
          </label>

          <div className="relative">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-brown" />

            <input
              id="store-search"
              name="search"
              type="text"
              placeholder="نام محصول را وارد کنید..."
              className="w-full rounded-xl border border-cream-border bg-white py-3 pr-9 pl-3 text-right text-xs text-brown outline-none transition placeholder:text-muted-brown/70 focus:border-orange focus:ring-2 focus:ring-orange/10"
            />
          </div>
        </div>

        {/* Price Filter */}
        <div className="mb-6 rounded-xl border border-cream-border bg-orange/5 p-4">
          <h3 className="mb-4 text-sm font-bold text-brown">محدوده قیمت</h3>

          <div className="space-y-4">
            <PriceInput
              id="minPrice"
              name="minPrice"
              label="حداقل قیمت"
              placeholder="مثلاً 10,000,000"
            />

            <PriceInput
              id="maxPrice"
              name="maxPrice"
              label="حداکثر قیمت"
              placeholder="مثلاً 50,000,000"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto space-y-3">
          <button
            type="submit"
            className="w-full rounded-xl bg-orange px-4 py-3 text-sm font-bold text-white shadow-sm shadow-orange/20 transition hover:bg-orange/90 active:scale-[0.98]"
          >
            اعمال فیلتر
          </button>

          <Link
            href="/store"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-cream-border bg-white px-4 py-3 text-sm font-semibold text-brown transition hover:border-orange hover:bg-orange/5"
          >
            <RotateCcw className="h-4 w-4" />
            پاک کردن فیلترها
          </Link>
        </div>
      </form>
    </aside>
  );
}

export default SearchFilter;
