import type { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { MelapakFormClient } from "@/components/services/MelapakFormClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isGu = lang === "gu";
  return {
    title: isGu ? "લગ્ન મેળાપક (કુંડળી મિલાન)" : "Lagna Melapak (Marriage Horoscope Matching)",
    description: isGu
      ? "વર અને કન્યાની જન્મ વિગતો આધારે જન્મભૂમિ પંચાંગનો પ્રમાણિત લગ્ન મેળાપક રિપોર્ટ (Rs. 885/-)."
      : "Order scholar-verified Lagna Melapak & Ashtakoot Guna Milan report from Janmabhoomi Panchang (Rs. 885/-).",
  };
}

export default async function MelapakPage({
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
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#B83232]">
          {isGu ? "વિવાહ ગુણ મિલાન" : "Marriage Compatibility"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] mt-1 font-gujarati">
          {isGu ? "લગ્ન મેળાપક | Lagna Melapak" : "Lagna Melapak — Marriage Horoscope Matching"}
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          {isGu
            ? "વરરાજા અને કન્યાની જન્મ તારીખ, સમય અને સ્થળ દાખલ કરો. સ્પષ્ટ કિંમત અને S.T./D.S.T. સપોર્ટ સહિત."
            : "Enter Groom & Bride birth details with full S.T./D.S.T. support and transparent GST pricing."}
        </p>
      </div>

      <MelapakFormClient lang={locale} />
    </div>
  );
}
