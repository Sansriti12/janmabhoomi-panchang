import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, BookOpen, Globe2, ArrowRight } from "lucide-react";
import { Locale, isValidLocale } from "@/lib/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isGu = lang === "gu";
  return {
    title: isGu ? "અમારા વિશે — સૌરાષ્ટ્ર ટ્રસ્ટ અને જન્મભૂમિ પંચાંગ" : "About Janmabhoomi Panchang & Saurashtra Trust",
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "gu";
  const isGu = locale === "gu";

  return (
    <div className="container-wide py-8 space-y-6 max-w-4xl">
      <div>
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#016BB7]">
          {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ (સ્થાપના ૧૯૩૧)" : "Saurashtra Trust (Est. 1931)"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] mt-1 font-gujarati">
          {isGu ? "જન્મભૂમિ ખગોળસિદ્ધ સૂક્ષ્મ નિરયન ભારતીય પંચાંગ વિશે" : "About Janmabhoomi Khagolsiddh Panchang"}
        </h1>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 text-sm text-slate-700 leading-relaxed">
        <p>
          {isGu
            ? "સ્વાતંત્ર્ય સેનાની અમૃતલાલ શેઠ દ્વારા ૧૯૩૧માં સ્થાપિત સૌરાષ્ટ્ર ટ્રસ્ટ હેઠળ પ્રકાશિત 'જન્મભૂમિ પંચાંગ' છેલ્લા ૯ દાયકાથી ભારતીય ખગોળશાસ્ત્ર અને શુદ્ધ નિરયન ગણિતનું સર્વોચ્ચ પ્રમાણભૂત પ્રકાશન રહ્યું છે."
            : "Published under Saurashtra Trust (founded in 1931 by freedom fighter Amritlal Sheth), Janmabhoomi Khagolsiddh Sukshma Nirayan Bharatiya Panchang has served as the gold standard of Hindu astronomical precision for over nine decades."}
        </p>
        <p>
          {isGu
            ? "દેશ-વિદેશમાં વસતા ગુજરાતી પરિવારો માટે જન્મ કુંડળી, લગ્ન મેળાપક, શુભ મુહૂર્ત, ગ્રહણ, વ્રત-તહેવારો અને દૈનિક ચોઘડિયા માટે જન્મભૂમિ પંચાંગ અતૂટ વિશ્વાસનું પ્રતીક છે."
            : "Trusted by households, temples, and Jyotish scholars across Gujarat, Maharashtra, and the global Gujarati diaspora (UK, USA, Canada, East Africa, and Australia), our Mumbai Panchang office prepares every Kundli, Melapak, and Muhurat report using verified Nirayan calculations."}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="rounded-xl bg-[#F0F6FA] p-4 space-y-1">
            <ShieldCheck className="h-5 w-5 text-[#016BB7]" />
            <p className="font-extrabold text-[#1F2937] text-xs">{isGu ? "૯૦+ વર્ષનો વારસો" : "90+ Years Legacy"}</p>
            <p className="text-xs text-slate-600">{isGu ? "૧૯૩૪થી અવિરત પ્રકાશન" : "Continuous publication since 1934"}</p>
          </div>
          <div className="rounded-xl bg-[#F0F6FA] p-4 space-y-1">
            <BookOpen className="h-5 w-5 text-[#016BB7]" />
            <p className="font-extrabold text-[#1F2937] text-xs">{isGu ? "ખગોળસિદ્ધ ગણિત" : "Khagolsiddh Precision"}</p>
            <p className="text-xs text-slate-600">{isGu ? "સૂક્ષ્મ નિરયન ગણતરી પદ્ધતિ" : "Authentic Sukshma Nirayan ephemeris"}</p>
          </div>
          <div className="rounded-xl bg-[#F0F6FA] p-4 space-y-1">
            <Globe2 className="h-5 w-5 text-[#016BB7]" />
            <p className="font-extrabold text-[#1F2937] text-xs">{isGu ? "વૈશ્વિક પ્રવાસી સેવા" : "Global Diaspora Ready"}</p>
            <p className="text-xs text-slate-600">{isGu ? "D.S.T. અને આંતરરાષ્ટ્રીય ડિલિવરી" : "D.S.T. accuracy & worldwide dispatch"}</p>
          </div>
        </div>

        <div className="pt-3">
          <Link
            href={`/${locale}/kundli`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#016BB7] text-white px-5 py-2.5 text-xs font-bold hover:bg-[#015a99]"
          >
            <span>{isGu ? "અમારી જ્યોતિષ સેવાઓ જુઓ" : "Explore Our Jyotish Services"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
