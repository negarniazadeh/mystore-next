import type { Metadata } from "next";
import type { ReactNode } from "react";

import "../globals.css";

import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";

import ShoppingCartContextProvider from "@/contex/ShoppingCartContext";
import ThemeProvider from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";
import { routing } from "@/i18n/routing";

import localFont from "next/font/local";
import { Geist } from "next/font/google";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

const dana = localFont({
  src: [
    {
      path: "../fonts/dana/DanaFaNum-Black.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/dana/DanaFaNum-Bold.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/dana/DanaFaNum-ExtraBlack.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-dana",
  display: "swap",
});

const iranYekan = localFont({
  src: [
    {
      path: "../fonts/iran-yekan/IRANYekanXFaNum-Bold.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/iran-yekan/IRANYekanXFaNum-Regular.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-iran-yekan",
  display: "swap",
});

interface RootLayoutProps {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
}

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  const direction = locale === "fa" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={direction}
      className={cn("font-sans", geist.variable)}
      suppressHydrationWarning
    >
      <body className={`${dana.variable} ${iranYekan.variable}`}>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>
            <ShoppingCartContextProvider>
              {children}
            </ShoppingCartContextProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
