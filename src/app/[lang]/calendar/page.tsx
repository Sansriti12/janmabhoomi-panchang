import type { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { MonthlyCalendarClient } from "@/components/panchang/MonthlyCalendarClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isGu = lang === "gu";
  return {
    title: isGu ? "ગુજરાતી કેલેન્ડર અને તહેવારો ૨૦૨૬-૨૭" : "Gujarati Calendar & Festivals 2026–27",
    description: isGu
      ? "વિક્રમ સંવત ૨૦૮૩ માસિક ગુજરાતી કેલેન્ડર — એકાદશી, પૂનમ, અમાસ, વ્રત અને જાહેર રજાઓ."
      : "Vikram Samvat 2083 Monthly Gujarati Calendar — Ekadashi, Poonam, Amavasya, Vrat & Festivals.",
  };
}

export default async function CalendarPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "gu";
  const isGu = locale === "gu";

  return (
    <div className="container-wide py-6 sm:py-8 space-y-5">
      <div>
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#016BB7]">
          {isGu ? "વિક્રમ સંવત ૨૦૮૩" : "Vikram Samvat 2083"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] mt-1">
          {isGu ? "ગુજરાતી પંચાંગ કેલેન્ડર અને તહેવારો" : "Gujarati Panchang Calendar & Festivals"}
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          {isGu
            ? "એકાદશી, પૂનમ, અમાસ, ધનુર્માસ, ઉત્તરાયણ અને તમામ મુખ્ય વ્રત-ઉત્સવોની સચોટ તારીખો."
            : "Accurate dates for Ekadashi, Poonam, Amavasya, Dhanurmas, Uttarayan, and all major Gujarati festivals."}
        </p>
      </div>

      <MonthlyCalendarClient lang={locale} />
    </div>
  );
}
