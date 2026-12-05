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
    title: lang === "gu" ? "પંચાંગ ઓફિસ એડમિન પેનલ" : "Janmabhoomi Panchang Admin Panel",
  };
}

export default async function AdminPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "gu";

  return (
    <div className="container-wide py-5 sm:py-6">
      <AdminDashboardClient lang={locale} />
    </div>
  );
}
