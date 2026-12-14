import Link from "next/link";
import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <div className="store-theme flex min-h-svh flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-2xl font-extrabold text-brown">{t("title")}</h1>

      <p className="text-sm leading-7 text-muted-brown">
        {t("description")}
      </p>

      <Link
        href="/"
        className="rounded-xl bg-orange px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-caramel"
      >
        {t("backHome")}
      </Link>
    </div>
  );
}
