import Link from "next/link";
import { useFormatter, useTranslations } from "next-intl";

interface Props {
  currentPage: number;
  totalPages: number;
  prevPage: number | null;
  nextPage: number | null;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  basePath?: string;
}

function Pagination({
  currentPage,
  totalPages,
  prevPage,
  nextPage,
  search,
  minPrice,
  maxPrice,
  basePath = "/store",
}: Props) {
  const t = useTranslations("Pagination");
  const format = useFormatter();
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  const buttonStyle =
    "flex h-10 min-w-10 items-center justify-center rounded-xl border border-cream-border bg-warm-white px-3 text-sm font-semibold text-brown transition-all duration-300 hover:border-orange hover:bg-orange/10 hover:text-orange";

  function createPageUrl(page: number) {
    const params = new URLSearchParams();

    params.set("page", String(page));

    if (search) params.set("search", search);

    if (minPrice !== undefined) {
      params.set("minPrice", String(minPrice));
    }

    if (maxPrice !== undefined) {
      params.set("maxPrice", String(maxPrice));
    }

    return `${basePath}?${params.toString()}`;
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 py-10">
      {prevPage !== null && (
        <Link href={createPageUrl(prevPage)} className={`${buttonStyle} px-5`}>
          {t("previous")}
        </Link>
      )}

      <div className="flex items-center gap-2">
        {pages.map((page) => (
          <Link
            key={page}
            href={createPageUrl(page)}
            aria-current={currentPage === page ? "page" : undefined}
            className={
              currentPage === page
                ? "flex h-10 min-w-10 items-center justify-center rounded-xl border border-orange bg-orange px-3 text-sm font-bold text-white shadow-sm shadow-orange/20"
                : buttonStyle
            }
          >
            {format.number(page)}
          </Link>
        ))}
      </div>

      {nextPage !== null && (
        <Link href={createPageUrl(nextPage)} className={`${buttonStyle} px-5`}>
          {t("next")}
        </Link>
      )}
    </div>
  );
}

export default Pagination;
