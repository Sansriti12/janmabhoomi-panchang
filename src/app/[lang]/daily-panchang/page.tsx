import type { Metadata } from "next";
import Link from "next/link";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { DailyPanchangPanel } from "@/components/panchang/DailyPanchangPanel";
import { CalendarDays, Sparkles, ArrowRight } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isGu = lang === "gu";
  return {
    title: isGu ? "આજનું દૈનિક પંચાંગ અને ચોઘડિયા" : "Today's Daily Panchang & Choghadiya",
    description: isGu
      ? "જન્મભૂમિ ખગોળસિદ્ધ પંચાંગ — આજની તિથિ, નક્ષત્ર, યોગ, કરણ, સૂર્યોદય-સૂર્યાસ્ત, રાહુ કાળ અને દિવસ-રાત્રિના શુભ ચોઘડિયા."
      : "Authentic Janmabhoomi Daily Panchang — today's Tithi, Nakshatra, Yoga, Karana, Sunrise/Sunset, Rahu Kaal, and Day & Night Choghadiya.",
  };
}

export default async function DailyPanchangPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "gu";
  const isGu = locale === "gu";

  return (
    <div className="container-wide py-6 sm:py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#016BB7]">
            {isGu ? "ખગોળસિદ્ધ સૂક્ષ્મ નિરયન પંચાંગ" : "Khagolsiddh Sukshma Nirayan Almanac"}
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] mt-1">
            {isGu ? "દૈનિક પંચાંગ અને શુભ ચોઘડિયા" : "Daily Panchang & Live Choghadiya"}
          </h1>
        </div>
        <Link
          href={`/${locale}/calendar`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#016BB7]/30 bg-white px-3.5 py-2 text-xs font-bold text-[#016BB7] hover:bg-[#F0F6FA]"
        >
          <CalendarDays className="h-4 w-4" />
          <span>{isGu ? "માસિક ગુજરાતી કેલેન્ડર જુઓ" : "View Monthly Gujarati Calendar"}</span>
        </Link>
      </div>

      <DailyPanchangPanel lang={locale} />

      {/* Conversion Banner to Paid Personalized Services */}
      <div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 via-white to-[#F0F6FA] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-800">
            <Sparkles className="h-4 w-4" />
            <span>{isGu ? "વ્યક્તિગત શુભ મુહૂર્ત કે કુંડળી જોઈએ છે?" : "Need a Personalized Muhurat or Kundli?"}</span>
          </div>
          <p className="text-sm text-slate-700">
            {isGu
              ? "લગ્ન, ઉપનયન, ગૃહારંભ કે નવજાત શિશુની નિરયન કુંડળી માટે સૌરાષ્ટ્ર ટ્રસ્ટના જ્યોતિષ વિભાગ દ્વારા પ્રમાણિત રિપોર્ટ મેળવો."
              : "Order an authentic Saurashtra Trust scholar-verified Janma Kundli, Lagna Melapak, or Shubh Muhurat report online."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <Link
            href={`/${locale}/kundli`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#016BB7] hover:bg-[#015a99] text-white px-4 py-2.5 text-xs font-bold"
          >
            <span>{isGu ? "કુંડળી બનાવો" : "Order Kundli"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`/${locale}/muhurat`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#016BB7] bg-white text-[#016BB7] hover:bg-[#F0F6FA] px-4 py-2.5 text-xs font-bold"
          >
            <span>{isGu ? "મુહૂર્ત સેવા" : "Muhurat Services"}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
