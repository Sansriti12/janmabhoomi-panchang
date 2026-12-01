import type { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { KundliConfiguratorClient } from "@/components/services/KundliConfiguratorClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isGu = lang === "gu";
  return {
    title: isGu ? "જન્મ કુંડળી — નિરયન ગણિત અને ભાવફળ" : "Janma Kundli — Nirayan Ganit & Bhavfal",
    description: isGu
      ? "ભારત અને વિદેશમાં જન્મેલા બાળકો માટે જન્મભૂમિ પંચાંગની પ્રમાણિત નિરયન કુંડળી ઓનલાઇન મંગાવો (Rs. 649 થી શરૂ)."
      : "Order authentic Janmabhoomi Panchang Nirayan Kundli & Bhavfal for India and international births starting at Rs. 649/-.",
  };
}

export default async function KundliPage({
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
          {isGu ? "નિરયન જ્યોતિષ સેવા" : "Nirayan Jyotish Service"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] mt-1 font-gujarati">
          {isGu ? "જન્મ કુંડળી કન્ફિગરેટર (ભારત અને વિદેશ)" : "Janma Kundli Configurator (India & International)"}
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          {isGu
            ? "જન્મ સ્થળ અને રિપોર્ટ પ્રકાર પસંદ કરો — સ્પષ્ટ કિંમત, D.S.T. ઓટો-ડિટેક્શન અને ડિજિટલ PDF + પ્રિન્ટ વિકલ્પ સાથે."
            : "Select birth region and report type with live GST pricing, automatic D.S.T. city lookup, and Digital PDF or Printed Booklet delivery."}
        </p>
      </div>

      <KundliConfiguratorClient lang={locale} />
    </div>
  );
}
