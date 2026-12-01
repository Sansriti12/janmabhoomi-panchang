import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { TrackOrderClient } from "@/components/orders/TrackOrderClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isGu = lang === "gu";
  return {
    title: isGu ? "ઓર્ડર ટ્રેક કરો" : "Track Your Order",
    description: isGu
      ? "જન્મભૂમિ પંચાંગની કુંડળી, મેળાપક અને મુહૂર્ત સેવાના ઓર્ડરનું લાઇવ સ્ટેટસ તપાસો."
      : "Track live status and download Digital PDFs for your Janmabhoomi Panchang Kundli, Melapak & Muhurat orders.",
  };
}

export default async function TrackOrderPage({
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
          {isGu ? "લાઇવ ઓર્ડર સ્ટેટસ" : "Live Order Status"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] mt-1 font-gujarati">
          {isGu ? "તમારો પંચાંગ સેવા ઓર્ડર ટ્રેક કરો" : "Track Your Panchang Service Order"}
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          {isGu
            ? "તમારા ઓર્ડર નંબર વડે કુંડળી, મેળાપક અથવા મુહૂર્ત રિપોર્ટની સ્થિતિ જાણો."
            : "Check the preparation & dispatch status of your Kundli, Melapak, or Muhurat report."}
        </p>
      </div>

      <Suspense fallback={<div className="p-6 text-sm text-slate-500">Loading...</div>}>
        <TrackOrderClient lang={locale} />
      </Suspense>
    </div>
  );
}
