import type { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { TithiRashiHubClient } from "@/components/services/TithiRashiHubClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isGu = lang === "gu";
  return {
    title: isGu ? "તિથિ પરથી તારીખ, તારીખ પરથી તિથિ અને જન્મ રાશી" : "Tithi Conversion & Birth Rashi Lookup",
    description: isGu
      ? "વિક્રમ સંવત તિથિ પરથી અંગ્રેજી તારીખ, તારીખ પરથી તિથિ અને જન્મ રાશી ગણતરી (Rs. 177/-)."
      : "Official Vikram Samvat Tithi-to-Date conversion, Date-to-Tithi, and Janma Rashi lookup (Rs. 177/-).",
  };
}

export default async function TithiRashiPage({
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
        <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
          {isGu ? "તિથિ અને રાશી સેવા" : "Tithi & Rashi Lookup"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] mt-1 font-gujarati">
          {isGu ? "તિથિ ↔ તારીખ અને જન્મ રાશી ગણતરી" : "Tithi ↔ Date Conversion & Birth Rashi"}
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          {isGu
            ? "જન્મભૂમિ પંચાંગના પ્રમાણિત રેકોર્ડ આધારે સચોટ તિથિ, સંવત અને રાશી મેળવો (માત્ર Rs. 177/-)."
            : "Get official historical Tithi, Vikram Samvat, and Birth Rashi verification from Janmabhoomi Panchang records (Rs. 177/-)."}
        </p>
      </div>

      <TithiRashiHubClient lang={locale} />
    </div>
  );
}
