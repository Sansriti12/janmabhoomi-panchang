import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { RashifalHubClient } from "@/components/rashifal/RashifalHubClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isGu = lang === "gu";
  return {
    title: isGu
      ? "આજનું રાશિફળ — દૈનિક, સાપ્તાહિક અને વાર્ષિક (વિ. સં. ૨૦૮૩)"
      : "Rashifal — Daily, Weekly & Yearly Horoscope (VS 2083)",
    description: isGu
      ? "મેષ થી મીન તમામ ૧૨ રાશીઓનું દૈનિક, સાપ્તાહિક અને વિક્રમ સંવત ૨૦૮૩ વાર્ષિક રાશિફળ."
      : "Authentic Daily, Weekly, and Vikram Samvat 2083 Yearly Gujarati Rashifal for all 12 zodiac signs.",
  };
}

export default async function RashifalPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "gu";
  const isGu = locale === "gu";

  return (
    <div className="container-wide py-6 sm:py-8 space-y-6">
      <div>
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#016BB7]">
          {isGu ? "જન્મભૂમિ જ્યોતિષ ભવિષ્યફળ" : "Janmabhoomi Vedic Horoscope"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] mt-1 font-gujarati">
          {isGu
            ? "દૈનિક, સાપ્તાહિક અને વાર્ષિક રાશિફળ (સંવત ૨૦૮૩)"
            : "Daily, Weekly & Yearly Rashifal (Vikram Samvat 2083)"}
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          {isGu
            ? "તમારી જન્મ રાશી પસંદ કરો અને કારકિર્દી, નાણાકીય, આરોગ્ય તથા પરિવાર માટે શુભ માર્ગદર્શન મેળવો."
            : "Select your Moon sign (Rashi) for daily, weekly, and Vikram Samvat 2083 guidance."}
        </p>
      </div>

      <Suspense fallback={null}>
        <RashifalHubClient lang={locale} />
      </Suspense>
    </div>
  );
}
