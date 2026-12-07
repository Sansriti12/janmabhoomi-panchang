import type { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { MyOrdersVaultClient } from "@/components/orders/MyOrdersVaultClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isGu = lang === "gu";
  return {
    title: isGu ? "મારા ઓર્ડર અને PDF વૉલ્ટ" : "My Orders & PDF Vault",
    description: isGu
      ? "તમારી તમામ જન્મ કુંડળી, મેળાપક, મુહૂર્ત અને વિક્રમ સંવત ૨૦૮૩ પંચાંગ ઓર્ડર અને PDF એક જ જગ્યાએ ડાઉનલોડ કરો."
      : "Access and download all your past Janmabhoomi Panchang Kundli, Melapak, Muhurat & VS 2083 PDFs in one place.",
  };
}

export default async function MyOrdersPage({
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
          {isGu ? "ગ્રાહક ખાતું" : "Customer Vault"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] mt-1 font-gujarati">
          {isGu ? "મારા ઓર્ડર અને PDF વૉલ્ટ" : "My Orders & Digital PDF Vault"}
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          {isGu
            ? "ઈમેઈલ OTP દ્વારા લોગિન કરીને તમારા પરિવારના તમામ જ્યોતિષ રિપોર્ટ અને GST રસીદો ગમે ત્યારે ડાઉનલોડ કરો."
            : "Sign in with a 6-digit email code to view all your family astrology reports and GST invoices anytime."}
        </p>
      </div>

      <MyOrdersVaultClient lang={locale} />
    </div>
  );
}
