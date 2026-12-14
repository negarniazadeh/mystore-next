import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

function HomePage() {
  const t = useTranslations("Home");
  const locale = useLocale();
  const direction = locale === "fa" ? "rtl" : "ltr";

  // The grid is intentionally LTR so the image composition always stays on
  // the left and the text column always stays on the right. Direction only
  // affects the inner text alignment.
  const headingSize =
    locale === "en"
      ? "text-[clamp(2rem,4vw,3.5rem)]"
      : "text-[clamp(2rem,5vw,4.25rem)]";

  return (
    <section className="relative isolate flex min-h-svh w-full items-center justify-center overflow-hidden bg-[#39291d]">
      {/* Full-bleed hero image: products stay on the left in both locales. */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-products.png"
          alt={t("heroAlt")}
          fill
          priority
          sizes="100vw"
          className="object-cover object-left"
        />
      </div>

      {/* Base contrast for the overlaid content. */}
      <div className="absolute inset-0 bg-black/30 dark:bg-black/40" />

      {/* Mobile/tablet: fade the image into the content without a solid panel. */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/20 xl:hidden" />

      {/* Desktop: darken the right-side negative space so the text stays
          readable while the product composition on the left remains visible. */}
      <div className="absolute inset-0 hidden bg-gradient-to-l from-black/55 via-black/20 to-transparent xl:block" />

      {/* Explicit grid: left side is reserved for the image composition,
          right side is the text column. The grid stays LTR in both locales. */}
      <div
        dir="ltr"
        className="relative z-10 mx-auto grid min-h-svh w-full max-w-7xl grid-cols-1 items-start gap-8 px-5 pt-32 pb-12 sm:px-8 md:px-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,470px)] xl:pt-28 xl:pb-16"
      >
        <div aria-hidden="true" className="hidden xl:block" />

        <div
          dir={direction}
          className="mx-auto w-full max-w-[560px] text-center xl:mx-0 xl:max-w-none xl:text-start"
        >
          <span className="mb-4 block text-xs font-bold tracking-wide text-[#f4e9d9] sm:text-sm">
            {t("eyebrow")}
          </span>

          <h1
            className={`mb-5 text-balance ${headingSize} leading-[1.4] font-extrabold tracking-tight text-[#fffdf8]`}
          >
            {t("titleLine1")}{" "}
            <br className="hidden xl:block" />
            {t("titleLine2")}{" "}
            <span className="block text-orange">{t("titleAccent")}</span>
          </h1>

          <p className="mx-auto mb-7 max-w-[500px] text-[clamp(0.875rem,1.3vw,1.125rem)] leading-8 text-[#f4e9d9] md:leading-9 xl:mx-0">
            {t("description")}
          </p>

          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center xl:justify-start">
            <Link
              href="/store"
              className="rounded-full bg-orange px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-dark md:py-4"
            >
              {t("browseProducts")}
            </Link>

            <Link
              href="/store"
              className="rounded-full border border-white/60 bg-white/10 px-8 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 md:py-4"
            >
              {t("visitStore")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePage;
