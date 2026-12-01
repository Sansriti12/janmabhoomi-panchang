import type { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "gu" ? "ગોપનીયતા નીતિ" : "Privacy Policy" };
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "gu";
  const isGu = locale === "gu";

  return (
    <div className="container-wide py-8 max-w-3xl space-y-4">
      <h1 className="text-2xl font-black text-[#1F2937]">
        {isGu ? "ગોપનીયતા નીતિ (Privacy Policy)" : "Privacy Policy"}
      </h1>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 text-sm text-slate-700 leading-relaxed">
        <p>
          {isGu
            ? "સૌરાષ્ટ્ર ટ્રસ્ટ તમારી વ્યક્તિગત અને જન્મ સંબંધિત માહિતીની ગોપનીયતાનું સંપૂર્ણ સન્માન કરે છે. તમારું નામ, જન્મ વિગત, સરનામું, ઈમેઈલ અને ફોન નંબરનો ઉપયોગ માત્ર તમારો પંચાંગ/જ્યોતિષ રિપોર્ટ તૈયાર કરવા અને ડિલિવરી કરવા માટે જ થાય છે."
            : "Saurashtra Trust respects the strict confidentiality of your personal and birth details. Your name, birth data, address, email, and phone number are used solely to prepare and deliver your requested Panchang/Jyotish report."}
        </p>
        <p>
          {isGu
            ? "અમે તમારી વ્યક્તિગત માહિતી કોઈ પણ તૃતીય પક્ષને વેચતા કે વહેંચતા નથી."
            : "We never sell, rent, or share your personal or family astrology data with third parties."}
        </p>
      </div>
    </div>
  );
}
