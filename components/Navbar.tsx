"use client";

import { Suspense, useState } from "react";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { ShoppingBag, UserRound, Menu, X } from "lucide-react";
import Cookies from "js-cookie";

import { Link, usePathname } from "@/i18n/navigation";
import { LOCALE_COOKIE_NAME } from "@/i18n/routing";

import { useShoppingCartContext } from "@/contex/ShoppingCartContext";
import ThemeToggle from "./ThemeToggle";

function NavbarContent() {
  const pathname = usePathname();
  const locale = useLocale();
  const format = useFormatter();

  const isHomePage = pathname === "/";
  const t = useTranslations("Navbar");

  const { totalItemCart } = useShoppingCartContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const totalItems = totalItemCart();

  const nextLocale = locale === "fa" ? "en" : "fa";

  const navLinks = [
    { id: 1, href: "/", title: t("home") },
    { id: 2, href: "/store", title: t("store") },
  ];

  const handleLanguageChange = () => {
    // The locale cookie is the source of truth for prefixless routing.
    // A full reload clears the URL-keyed router cache so every route
    // renders in the newly selected language without changing the URL.
    Cookies.set(LOCALE_COOKIE_NAME, nextLocale, {
      path: "/",
      sameSite: "lax",
      expires: 365,
    });

    setIsMenuOpen(false);

    window.location.reload();
  };

  return (
    <nav
      className={`z-50 px-4 md:px-7 ${
        isHomePage
          ? "fixed inset-x-0 top-0 bg-transparent backdrop-blur-md"
          : "sticky top-0 border-b border-cream-border bg-warm-white/95 shadow-sm backdrop-blur-md"
      }`}
    >
      <div className="flex h-20 items-center justify-between md:h-24">
        {/* Mobile Hamburger */}
        <div className="flex flex-1 justify-start md:hidden">
          <button
            type="button"
            aria-label={isMenuOpen ? t("closeMenu") : t("openMenu")}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className={`flex size-10 items-center justify-center rounded-full transition-colors ${
              isHomePage
                ? "text-white hover:bg-white/15"
                : "text-brown hover:bg-cream"
            }`}
          >
            {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* Logo */}
        <div className="flex flex-1 justify-center md:justify-start">
          <Link href="/" className="flex flex-col items-center md:items-start">
            <span
              className={`text-2xl font-extrabold tracking-widest md:text-3xl ${
                isHomePage ? "text-white" : "text-brown"
              }`}
            >
              LOGO<span className="text-orange">.</span>
            </span>

            <span
              className={`mt-1 hidden text-[9px] tracking-[3px] md:block ${
                isHomePage ? "text-white/75" : "text-muted-brown"
              }`}
            >
              Lorem ipsum dolor
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.id}
                href={item.href}
                className={`relative py-3 text-sm font-bold transition-colors duration-300 ${
                  isActive
                    ? "text-orange"
                    : isHomePage
                      ? "text-white hover:text-orange"
                      : "text-brown hover:text-orange"
                }`}
              >
                {item.title}

                {isActive && (
                  <span className="absolute bottom-0 inset-s-0 h-0.5 w-full rounded-full bg-orange" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Action Icons */}
        <div
          className={`flex flex-1 items-center justify-end gap-3 md:gap-5 ${
            isHomePage ? "text-white" : "text-brown"
          }`}
        >
          <ThemeToggle />

          {/* Language Switcher */}
          <button
            type="button"
            onClick={handleLanguageChange}
            aria-label={t(
              locale === "fa" ? "switchToEnglish" : "switchToPersian",
            )}
            title={t(locale === "fa" ? "switchToEnglish" : "switchToPersian")}
            className="flex size-9 items-center justify-center rounded-full border border-current/20 text-xs font-extrabold transition-colors hover:border-orange hover:text-orange"
          >
            {nextLocale === "en" ? "EN" : "فا"}
          </button>

          {/* Account - Desktop */}
          <Link
            href="/login"
            aria-label={t("account")}
            className="hidden transition-colors hover:text-orange md:block"
          >
            <UserRound size={21} strokeWidth={1.7} />
          </Link>

          {/* Shopping Cart */}
          <Link
            href="/cart"
            aria-label={t("cartAria", { count: totalItems })}
            className={`relative flex size-10 items-center justify-center rounded-full transition-all duration-300 md:size-11 ${
              pathname === "/cart"
                ? "bg-orange text-white"
                : isHomePage
                  ? "bg-white/15 text-white hover:bg-orange hover:text-white"
                  : "bg-cream text-brown hover:bg-orange hover:text-white"
            }`}
          >
            <ShoppingBag size={21} strokeWidth={1.8} />

            {totalItems > 0 && (
              <span className="absolute -inset-e-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange px-1 text-[10px] font-bold text-white">
                {totalItems > 99
                  ? `${format.number(99)}+`
                  : format.number(totalItems)}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className={`rounded-b-2xl border-t px-2 py-3 shadow-lg backdrop-blur-xl md:hidden ${
            isHomePage
              ? "border-white/20 bg-black/40"
              : "border-cream-border bg-warm-white/95"
          }`}
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`rounded-lg px-4 py-3 text-sm font-bold transition-colors ${
                    isHomePage
                      ? isActive
                        ? "bg-white/15 text-orange"
                        : "text-white hover:bg-white/10 hover:text-orange"
                      : isActive
                        ? "bg-cream text-orange"
                        : "text-brown hover:bg-cream hover:text-orange"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}

            <Link
              href="/login"
              onClick={() => setIsMenuOpen(false)}
              className={`flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-bold transition-colors ${
                isHomePage
                  ? "text-white hover:bg-white/10 hover:text-orange"
                  : "text-brown hover:bg-cream hover:text-orange"
              }`}
            >
              <UserRound size={19} />
              {t("account")}
            </Link>

            {/* Language Switcher - Mobile */}
            <button
              type="button"
              onClick={handleLanguageChange}
              className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-bold transition-colors ${
                isHomePage
                  ? "text-white hover:bg-white/10 hover:text-orange"
                  : "text-brown hover:bg-cream hover:text-orange"
              }`}
            >
              <span>
                {t(locale === "fa" ? "switchToEnglish" : "switchToPersian")}
              </span>
              <span className="flex items-center justify-center ">
                {nextLocale === "en" ? "EN" : "فا"}
              </span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

function Navbar() {
  return (
    <Suspense fallback={<nav className="h-20 bg-warm-white md:h-24" />}>
      <NavbarContent />
    </Suspense>
  );
}

export default Navbar;
