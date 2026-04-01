import "@/app/globals.css";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ThreeBackground from "@/components/layout/ThreeBackground";

type Locale = "en" | "ar" | "fr";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const titles: Record<string, string> = {
    en: "S—ARCH Studio | Global Architecture & Design",
    ar: "استوديو S—ARCH | عمارة وتصميم عالمي",
    fr: "Studio S—ARCH | Architecture & Design Mondial",
  };
  return { title: titles[locale] ?? titles.en };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  const messages = await getMessages();
  const isRTL = locale === "ar";

  return (
    <html lang={locale} dir="ltr" className="dark" style={{ background: "#0E0C0B" }}>
      <body style={{ background: "#0E0C0B", color: "#E5E0D8" }}>
        <NextIntlClientProvider messages={messages}>
          <main style={{ position: "relative", zIndex: 2 }}>{children}</main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
