import React from "react";
import { notFound } from "next/navigation";
import { isValidLocale, Locale } from "@/lib/i18n/config";
import { ThemeProvider } from "@/lib/context/ThemeContext";
import { CartOrdersProvider } from "@/lib/context/CartOrdersContext";
import { Header } from "@/components/layout/Header";
import { PublicationStrip } from "@/components/layout/PublicationStrip";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";

export function generateStaticParams() {
  return [{ lang: "gu" }, { lang: "en" }];
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }
  const locale: Locale = lang;

  return (
    <ThemeProvider>
      <CartOrdersProvider>
        <Header lang={locale} />
        <PublicationStrip lang={locale} />
        <main className="flex-1">{children}</main>
        <Footer lang={locale} />
        <CartDrawer lang={locale} />
      </CartOrdersProvider>
    </ThemeProvider>
  );
}
