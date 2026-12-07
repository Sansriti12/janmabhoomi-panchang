"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, MapPin, Phone, Mail } from "lucide-react";
import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  TelegramIcon,
} from "@/components/shared/SocialIcons";
import { Locale } from "@/lib/i18n/config";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { PreFooterAppStrip } from "@/components/shared/AppDownloadComponents";
import { getSisterPublications } from "@/lib/data/publications";
import { PRINT_PANCHANG_URL } from "@/components/layout/Header";

/**
 * Shared Janmabhoomi Group Footer adapted for Janmabhoomi Panchang
 * Includes working legal pages (Privacy Policy, Terms of Use, Refund Policy)
 */
export function Footer({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";
  const sisterPublications = getSisterPublications();

  return (
    <div className="mt-10">
      <PreFooterAppStrip lang={lang} />

      <footer
        style={{ backgroundColor: "#016BB7" }}
        className="border-t-2 border-[#016BB7] bg-[#016BB7] text-white"
      >
        <div className="container-wide py-5 sm:py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 pb-4 border-b border-white/20">
            {/* Col 1 (4 Cols): Heritage & Brand */}
            <div className="lg:col-span-4 space-y-2.5">
              <Link
                href={`/${lang}`}
                className="inline-block bg-white rounded-lg px-2.5 py-1.5 shadow-xs"
              >
                <BrandLogo compact />
              </Link>

              <p className="text-[11px] sm:text-xs text-white/90 leading-relaxed max-w-sm">
                {isGu
                  ? "૧૯૩૧માં સ્થાપિત સૌરાષ્ટ્ર ટ્રસ્ટનું પ્રમાણભૂત ખગોળસિદ્ધ સૂક્ષ્મ નિરયન ભારતીય પંચાંગ. છેલ્લા ૯ દાયકાથી ગુજરાત, ભારત અને વિશ્વભરના ગુજરાતી પરિવારો માટે કુંડળી, લગ્ન મેળાપક અને શુભ મુહૂર્તનો વિશ્વસનીય આધાર."
                  : "Published by Saurashtra Trust (est. 1931), Janmabhoomi Khagolsiddh Sukshma Nirayan Bharatiya Panchang has been the trusted astronomical almanac & Jyotish authority for Gujarati families worldwide for over 9 decades."}
              </p>

              <div className="flex items-center gap-1.5 pt-0.5">
                <a
                  href="https://facebook.com/janmabhoomigroup"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="rounded-full bg-white/15 p-2 hover:bg-white text-white hover:text-[#016BB7] transition-all"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://x.com/janmabhoomigroup"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="rounded-full bg-white/15 p-2 hover:bg-white text-white hover:text-[#016BB7] transition-all"
                >
                  <TwitterIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://instagram.com/janmabhoomigroup"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="rounded-full bg-white/15 p-2 hover:bg-white text-white hover:text-[#016BB7] transition-all"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://t.me/janmabhoomigroup"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="rounded-full bg-white/15 p-2 hover:bg-white text-white hover:text-[#016BB7] transition-all"
                >
                  <TelegramIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Col 2 (3 Cols): Panchang & Jyotish Links */}
            <div className="lg:col-span-3 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/25 pb-0.5 inline-block">
                {isGu ? "પંચાંગ અને સેવાઓ" : "Panchang & Services"}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-1.5 text-xs text-white/90 pt-0.5">
                <li>
                  <Link href={`/${lang}`} className="hover:text-white hover:underline">
                    {isGu ? "હોમ" : "Home"}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/daily-panchang`} className="hover:text-white hover:underline">
                    {isGu ? "દૈનિક પંચાંગ" : "Daily Panchang"}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/rashifal`} className="hover:text-white hover:underline">
                    {isGu ? "આજનું રાશિફળ" : "Rashifal (Horoscope)"}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/calendar`} className="hover:text-white hover:underline">
                    {isGu ? "ગુજરાતી કેલેન્ડર" : "Gujarati Calendar"}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/kundli`} className="hover:text-white hover:underline">
                    {isGu ? "જન્મ કુંડળી" : "Janma Kundli"}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/melapak`} className="hover:text-white hover:underline">
                    {isGu ? "લગ્ન મેળાપક" : "Lagna Melapak"}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/muhurat`} className="hover:text-white hover:underline">
                    {isGu ? "શુભ મુહૂર્ત" : "Shubh Muhurat"}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/tithi-rashi`} className="hover:text-white hover:underline">
                    {isGu ? "તિથિ અને રાશી" : "Tithi & Rashi"}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/my-orders`} className="hover:text-white hover:underline">
                    {isGu ? "મારા ઓર્ડર (PDF વૉલ્ટ)" : "My Orders (PDF Vault)"}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/track-order`} className="hover:text-white hover:underline">
                    {isGu ? "ઓર્ડર ટ્રેક કરો" : "Track Order"}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/about`} className="hover:text-white hover:underline">
                    {isGu ? "અમારા વિશે" : "About Us"}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/publications`} className="hover:text-white hover:underline">
                    {isGu ? "પ્રકાશનો" : "Publications"}
                  </Link>
                </li>
                <li className="sm:col-span-2 pt-1">
                  <Link
                    href={`/${lang}/buy-panchang`}
                    className="inline-flex items-center gap-1 rounded-md bg-white text-[#004E89] hover:bg-[#DCEEFF] px-2.5 py-1 font-extrabold transition-colors shadow-xs"
                  >
                    <span>{isGu ? "વિ. સં. ૨૦૮૩ પંચાંગ ખરીદો" : "Buy VS 2083 Print Panchang"}</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3 (2 Cols): Sister Publications */}
            <div className="lg:col-span-2 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/25 pb-0.5 inline-block">
                {isGu ? "અન્ય પ્રકાશનો" : "Other Publications"}
              </h3>
              <ul className="space-y-1 text-xs text-white/90 pt-0.5">
                {sisterPublications.map((pub) => (
                  <li key={pub.id}>
                    <a
                      href={pub.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white hover:underline inline-flex items-center gap-1"
                    >
                      <span>{pub.name[lang]}</span>
                      <ExternalLink className="h-3 w-3 text-white/60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4 (3 Cols): Corporate & Panchang Office */}
            <div className="lg:col-span-3 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/25 pb-0.5 inline-block">
                {isGu ? "પંચાંગ વિભાગ સંપર્ક" : "Panchang Office"}
              </h3>
              <div className="space-y-1.5 text-xs text-white/90 pt-0.5">
                <div className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-white/80" />
                  <span className="leading-relaxed">
                    {isGu
                      ? "જન્મભૂમિ ભવન, જન્મભૂમિ માર્ગ, ફોર્ટ, મુંબઈ - ૪૦૦ ૦૦૧, મહારાષ્ટ્ર."
                      : "Janmabhoomi Bhavan, Janmabhoomi Marg, Fort, Mumbai - 400 001, Maharashtra."}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-white/80" />
                  <span>+91 22 2287 0831 / 2287 3438</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-white/80" />
                  <a href="mailto:panchang@janmabhoominewspapers.com" className="hover:underline">
                    panchang@janmabhoominewspapers.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal / Copyright Bar — All Links Working */}
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/85">
            <div>
              {isGu
                ? "© ૨૦૨૬ સૌરાષ્ટ્ર ટ્રસ્ટ — જન્મભૂમિ પંચાંગ. સર્વાધિકાર સુરક્ષિત."
                : "© 2026 Saurashtra Trust — Janmabhoomi Panchang. All Rights Reserved."}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Link href={`/${lang}/terms`} className="hover:text-white hover:underline">
                {isGu ? "ઉપયોગની શરતો" : "Terms of Use"}
              </Link>
              <span className="text-white/40">•</span>
              <Link href={`/${lang}/privacy-policy`} className="hover:text-white hover:underline">
                {isGu ? "ગોપનીયતા નીતિ" : "Privacy Policy"}
              </Link>
              <span className="text-white/40">•</span>
              <Link href={`/${lang}/refund-policy`} className="hover:text-white hover:underline">
                {isGu ? "રિફંડ નીતિ" : "Refund Policy"}
              </Link>
              <span className="text-white/40">•</span>
              <Link href={`/${lang}/admin`} className="hover:text-white hover:underline font-bold">
                {isGu ? "સ્ટાફ એડમિન" : "Staff Admin"}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
