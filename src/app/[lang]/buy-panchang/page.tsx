import type { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { BuyPanchangClient } from "@/components/services/BuyPanchangClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isGu = lang === "gu";
  return {
    title: isGu
      ? "વિક્રમ સંવત ૨૦૮૩ પંચાંગ ખરીદો (પ્રિન્ટ અને E-Panchang)"
      : "Buy Vikram Samvat 2083 Panchang (Print & Digital PDF)",
    description: isGu
      ? "જન્મભૂમિ ખગોળસિદ્ધ સૂક્ષ્મ નિરયન ભારતીય પંચાંગ (વિક્રમ સંવત ૨૦૮૩) પ્રિન્ટ પુસ્તિકા અને ડિજિટલ PDF ઓનલાઇન મંગાવો."
      : "Order the official Janmabhoomi Annual Print & Digital Panchang for Vikram Samvat 2083 online with India & worldwide delivery.",
  };
}

export default async function BuyPanchangPage({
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
          {isGu ? "વાર્ષિક સત્તાવાર પ્રકાશન — સૌરાષ્ટ્ર ટ્રસ્ટ" : "Official Annual Edition — Saurashtra Trust"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] mt-1 font-gujarati">
          {isGu
            ? "જન્મભૂમિ પંચાંગ — વિક્રમ સંવત ૨૦૮૩ ખરીદો"
            : "Order Janmabhoomi Panchang — Vikram Samvat 2083"}
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          {isGu
            ? "પ્રિન્ટ પુસ્તિકા (ભારત/વિદેશ) અથવા ડિજિટલ E-Panchang PDF પસંદ કરીને સીધા ઓનલાઇન ઓર્ડર કરો."
            : "Order the printed almanac (India or International) or instant Digital PDF directly on this portal."}
        </p>
      </div>

      <BuyPanchangClient lang={locale} />
    </div>
  );
}
