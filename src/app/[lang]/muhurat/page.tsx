import type { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { MuhuratHubClient } from "@/components/services/MuhuratHubClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isGu = lang === "gu";
  return {
    title: isGu ? "શુભ મુહૂર્ત — લગ્ન, ઉપનયન અને કુંભ / ગૃહારંભ" : "Shubh Muhurat — Lagna, Upnayan & Gruharambh",
    description: isGu
      ? "જન્મભૂમિ પંચાંગ દ્વારા લગ્ન મુહૂર્ત, ઉપનયન મુહૂર્ત અને કુંભ/ગૃહારંભ માટે પ્રમાણિત શુભ તારીખો મેળવો."
      : "Order scholar-calculated auspicious dates for Lagna, Upnayan, and Kumbh/Gruharambh ceremonies.",
  };
}

export default async function MuhuratPage({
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
        <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
          {isGu ? "વ્યક્તિગત શુભ મુહૂર્ત" : "Personalized Auspicious Dates"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] mt-1 font-gujarati">
          {isGu ? "શુભ મુહૂર્ત સેવાઓ (લગ્ન • ઉપનયન • ગૃહારંભ)" : "Shubh Muhurat Hub (Lagna • Upnayan • Gruharambh)"}
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          {isGu
            ? "નીચેથી મુહૂર્તનો પ્રકાર પસંદ કરો — સ્પષ્ટ કિંમત, રાશી અને દિશા ડ્રોપડાઉન સાથે."
            : "Select your ceremony type below with transparent pricing and guided Rashi & Vastu direction selectors."}
        </p>
      </div>

      <MuhuratHubClient lang={locale} />
    </div>
  );
}
