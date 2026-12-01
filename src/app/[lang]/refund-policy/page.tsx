import type { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "gu" ? "રિફંડ અને રદ કરવાની નીતિ" : "Refund & Cancellation Policy" };
}

export default async function RefundPolicyPage({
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
        {isGu ? "રિફંડ અને રદ કરવાની નીતિ (Refund Policy)" : "Refund & Cancellation Policy"}
      </h1>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 text-sm text-slate-700 leading-relaxed">
        <p>
          {isGu
            ? "કુંડળી, લગ્ન મેળાપક, શુભ મુહૂર્ત અને તિથિ રિપોર્ટ વ્યક્તિગત રીતે તૈયાર કરવામાં આવતી સેવાઓ હોવાથી એકવાર જ્યોતિષ ગણતરી શરૂ થઈ ગયા પછી ઓર્ડર રદ કે રિફંડ થઈ શકશે નહીં."
            : "Because Kundli, Lagna Melapak, Shubh Muhurat, and Tithi reports are custom-prepared by our Jyotish scholars, cancellations or refunds are not possible once calculation has commenced."}
        </p>
        <p>
          {isGu
            ? "જો ડુપ્લિકેટ પેમેન્ટ થયું હોય અથવા ટેકનિકલ ખામીના કારણે રકમ કપાઈ હોય, તો ૭ કામકાજના દિવસોમાં panchang@janmabhoominewspapers.com પર સંપર્ક કરવાથી સંપૂર્ણ રિફંડ પ્રક્રિયા કરવામાં આવશે."
            : "In case of duplicate payment or technical billing error, please contact panchang@janmabhoominewspapers.com within 7 working days for a full refund."}
        </p>
      </div>
    </div>
  );
}
