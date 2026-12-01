import type { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: lang === "gu" ? "પંચાંગ ઓફિસ એડમિન ડેશબોર્ડ" : "Panchang Office Admin Fulfillment Dashboard",
  };
}

export default async function AdminPage({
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
          {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ — આંતરિક પોર્ટલ" : "Saurashtra Trust — Internal Staff Portal"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] mt-1 font-gujarati">
          {isGu ? "જન્મભૂમિ પંચાંગ ઓર્ડર ફુલફિલમેન્ટ ડેશબોર્ડ" : "Janmabhoomi Panchang Order Fulfillment Dashboard"}
        </h1>
      </div>

      <AdminDashboardClient lang={locale} />
    </div>
  );
}
