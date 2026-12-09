"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ShoppingBag,
  PackageSearch,
  BookOpen,
  ExternalLink,
  ScrollText,
  UserCircle2,
} from "lucide-react";
import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  TelegramIcon,
} from "@/components/shared/SocialIcons";
import { Locale } from "@/lib/i18n/config";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { ReaderComfortControls } from "@/components/layout/ReaderComfortControls";
import { useCartOrders } from "@/lib/context/CartOrdersContext";
import { ACTIVE_PUBLICATION_ID, PUBLICATIONS_LIST } from "@/lib/data/publications";
import { computeDynamicPanchang } from "@/lib/panchang/astronomyEngine";

interface HeaderProps {
  lang: Locale;
}

export function Header({ lang }: HeaderProps) {
  const pathname = usePathname();
  const isGu = lang === "gu";
  const { cart, setCartOpen } = useCartOrders();
  const [formattedDate, setFormattedDate] = useState<string>("");
  const [tithiBanner, setTithiBanner] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const todayIso = `${y}-${m}-${d}`;
    try {
      const p = computeDynamicPanchang(todayIso, "mumbai");
      setTithiBanner(`${p.vikramSamvat[lang]} • ${p.tithi[lang]}`);
    } catch {
      setTithiBanner(
        lang === "gu" ? "વિક્રમ સંવત ૨૦૮૩" : "Vikram Samvat 2083"
      );
    }
    try {
      if (lang === "gu") {
        setFormattedDate(
          new Intl.DateTimeFormat("gu-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          }).format(now)
        );
      } else {
        setFormattedDate(
          new Intl.DateTimeFormat("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          }).format(now)
        );
      }
    } catch {
      setFormattedDate(now.toDateString());
    }
  }, [lang]);

  useEffect(() => {
    if (mobileMenuOpen) {
      const orig = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = orig;
      };
    }
  }, [mobileMenuOpen]);

  const getSwitchedLocaleHref = (targetLocale: Locale) => {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split("/");
    if (segments.length > 1 && (segments[1] === "en" || segments[1] === "gu")) {
      segments[1] = targetLocale;
      return segments.join("/") || `/${targetLocale}`;
    }
    return `/${targetLocale}`;
  };

  const primaryNav = [
    { label: isGu ? "હોમ" : "Home", href: `/${lang}`, exact: true },
    { label: isGu ? "દૈનિક પંચાંગ" : "Daily Panchang", href: `/${lang}/daily-panchang` },
    { label: isGu ? "રાશિફળ" : "Rashifal", href: `/${lang}/rashifal` },
    { label: isGu ? "કેલેન્ડર" : "Calendar", href: `/${lang}/calendar` },
    { label: isGu ? "કુંડળી" : "Kundli", href: `/${lang}/kundli` },
    { label: isGu ? "મેળાપક" : "Melapak", href: `/${lang}/melapak` },
    { label: isGu ? "મુહૂર્ત" : "Muhurat", href: `/${lang}/muhurat` },
    { label: isGu ? "તિથિ અને રાશી" : "Tithi & Rashi", href: `/${lang}/tithi-rashi` },
    { label: isGu ? "પ્રકાશનો" : "Publications", href: `/${lang}/publications` },
  ];

  const isActive = (href: string, exact?: boolean) => {
    if (!pathname) return false;
    const cleanHref = href.split("#")[0];
    if (exact) return pathname === cleanHref;
    return pathname === cleanHref || pathname.startsWith(`${cleanHref}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#016BB7]/20 shadow-xs">
      {/* ROW 1 – TOP INFORMATION BAR (Official Janmabhoomi Brand Blue #016BB7) */}
      <div
        style={{ backgroundColor: "#016BB7" }}
        className="bg-[#016BB7] border-b border-white/20 text-white text-xs"
      >
        <div className="container-wide h-8 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 font-medium truncate">
            <span className="font-semibold text-white tracking-wide truncate">
              {formattedDate || (isGu ? "વિક્રમ સંવત ૨૦૮૩" : "Vikram Samvat 2083")}
            </span>
            {tithiBanner && (
              <>
                <span className="hidden md:inline-block text-white/40">|</span>
                <span className="hidden md:inline-block text-[11px] font-bold text-amber-200 font-gujarati">
                  {tithiBanner}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <ReaderComfortControls lang={lang} />
            <span className="h-3 w-px bg-white/25" />

            {/* Bilingual Toggle (ગુજરાતી / EN) */}
            <div
              className="inline-flex items-center gap-0.5 rounded bg-white/15 border border-white/25 p-0.5 text-[11px] font-bold"
              aria-label="Language switcher"
            >
              <Link
                href={getSwitchedLocaleHref("gu")}
                className={`font-gujarati transition-colors px-1.5 py-0.5 rounded-xs ${
                  lang === "gu"
                    ? "bg-white text-[#016BB7] shadow-2xs"
                    : "text-white/90 hover:bg-white/20"
                }`}
              >
                ગુજરાતી
              </Link>
              <Link
                href={getSwitchedLocaleHref("en")}
                className={`transition-colors px-1.5 py-0.5 rounded-xs ${
                  lang === "en"
                    ? "bg-white text-[#016BB7] shadow-2xs"
                    : "text-white/90 hover:bg-white/20"
                }`}
              >
                EN
              </Link>
            </div>

            <nav
              aria-label="Top utility links"
              className="hidden xl:flex items-center gap-3.5 font-semibold text-white/95"
            >
              <Link href={`/${lang}/about`} className="hover:text-white transition-colors">
                {isGu ? "અમારા વિશે" : "About Us"}
              </Link>
              <Link href={`/${lang}/my-orders`} className="hover:text-white transition-colors">
                {isGu ? "મારા ઓર્ડર" : "My Orders"}
              </Link>
              <Link href={`/${lang}/track-order`} className="hover:text-white transition-colors">
                {isGu ? "ઓર્ડર ટ્રેક" : "Track Order"}
              </Link>
            </nav>

            <span className="hidden lg:inline-block h-3.5 w-px bg-white/25" />

            <div className="hidden lg:flex items-center gap-2.5 text-white/95">
              <a
                href="https://facebook.com/janmabhoomigroup"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-white hover:scale-110 transition-all"
              >
                <FacebookIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://x.com/janmabhoomigroup"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="hover:text-white hover:scale-110 transition-all"
              >
                <TwitterIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://instagram.com/janmabhoomigroup"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-white hover:scale-110 transition-all"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://t.me/janmabhoomigroup"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="hover:text-white hover:scale-110 transition-all"
              >
                <TelegramIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ROW 2 – MAIN BRANDING HEADER */}
      <div className="bg-white">
        <div className="container-wide py-2.5 sm:py-3 flex items-center justify-between gap-3">
          <Link
            href={`/${lang}`}
            className="group flex items-center dark-logo-badge transition-colors"
            title="જન્મભૂમિ પંચાંગ - Janmabhoomi Panchang"
          >
            <BrandLogo />
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Customer Sign In / My Orders CTA */}
            <Link
              href={`/${lang}/my-orders`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#016BB7]/30 bg-white hover:bg-[#F0F6FA] text-[#016BB7] px-2.5 sm:px-3 py-1.5 text-xs font-bold transition-colors"
            >
              <UserCircle2 className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{isGu ? "લોગિન / મારા ઓર્ડર" : "Sign In / My Orders"}</span>
            </Link>

            {/* Track Order CTA */}
            <Link
              href={`/${lang}/track-order`}
              className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-[#016BB7]/30 bg-[#F0F6FA] hover:bg-[#016BB7] text-[#016BB7] hover:text-white px-2.5 sm:px-3 py-1.5 text-xs font-bold transition-colors"
            >
              <PackageSearch className="h-3.5 w-3.5" />
              <span>{isGu ? "ઓર્ડર ટ્રેક" : "Track Order"}</span>
            </Link>

            {/* Cart Button */}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-1.5 rounded-lg border border-[#016BB7]/30 bg-white hover:bg-[#F0F6FA] px-2.5 py-1.5 text-xs font-bold text-[#016BB7] transition-colors cursor-pointer"
              aria-label={isGu ? "કાર્ટ જુઓ" : "Open cart"}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden md:inline">{isGu ? "કાર્ટ" : "Cart"}</span>
              {cart.length > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B83232] px-1 text-[10px] font-extrabold text-white">
                  {cart.length}
                </span>
              )}
            </button>

            {/* Primary CTA: Buy Print Panchang VS 2083 (Native Page) */}
            <Link
              href={`/${lang}/buy-panchang`}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#016BB7] hover:bg-[#015a99] px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-bold text-white transition-colors shadow-xs shrink-0"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{isGu ? "પંચાંગ ૨૦૮૩ ખરીદો" : "Buy VS 2083 Panchang"}</span>
            </Link>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden inline-flex items-center justify-center rounded-lg p-1.5 text-[#016BB7] hover:bg-[#F0F6FA] border border-[#016BB7]/25 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ROW 3 – DESKTOP NAVIGATION BAR */}
      <div className="hidden lg:block bg-white border-t border-b border-[#016BB7]/20 shadow-2xs">
        <div className="container-wide">
          <nav
            aria-label="Primary Panchang navigation"
            className="flex items-center justify-between w-full h-10 text-[13px] xl:text-[14px] font-semibold"
          >
            {primaryNav.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative h-full flex items-center justify-center px-2 transition-colors whitespace-nowrap ${
                    active
                      ? "text-[#016BB7] font-bold"
                      : "text-[#1F2937] hover:text-[#016BB7]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="absolute bottom-0 left-1 right-1 h-0.5 bg-[#016BB7] rounded-full" />
                  )}
                </Link>
              );
            })}

            <Link
              href={`/${lang}/kundli`}
              className="inline-flex items-center gap-1 rounded-full bg-amber-600 hover:bg-amber-700 text-white px-3.5 py-1 text-xs font-extrabold tracking-wide whitespace-nowrap transition-colors shadow-xs shrink-0"
            >
              <ScrollText className="h-3.5 w-3.5" />
              <span>{isGu ? "કુંડળી બનાવો" : "Order Kundli"}</span>
            </Link>
          </nav>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/60 flex">
          <div className="w-4/5 max-w-sm bg-white h-full overflow-y-auto p-5 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <BrandLogo compact />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-slate-600 hover:text-[#016BB7] rounded-md"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="mt-3 space-y-1">
                {primaryNav.map((item) => {
                  const active = isActive(item.href, item.exact);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block px-3 py-2 rounded-md text-sm font-bold ${
                          active
                            ? "bg-[#016BB7] text-white"
                            : "text-[#1F2937] hover:bg-[#F0F6FA] hover:text-[#016BB7]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    href={`/${lang}/my-orders`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-sm font-semibold text-[#1F2937]/80 hover:bg-[#F0F6FA] hover:text-[#016BB7]"
                  >
                    {isGu ? "લોગિન / મારા ઓર્ડર (PDF વૉલ્ટ)" : "Sign In / My Orders (PDF Vault)"}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${lang}/track-order`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-sm font-semibold text-[#1F2937]/80 hover:bg-[#F0F6FA] hover:text-[#016BB7]"
                  >
                    {isGu ? "ઓર્ડર ટ્રેક કરો" : "Track Order"}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${lang}/about`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-sm font-semibold text-[#1F2937]/80 hover:bg-[#F0F6FA] hover:text-[#016BB7]"
                  >
                    {isGu ? "અમારા વિશે" : "About Us"}
                  </Link>
                </li>
              </ul>

              <div className="mt-4 pt-3 border-t border-slate-200">
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-[#016BB7] mb-2">
                  {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટના તમામ પ્રકાશનો" : "All 8 Saurashtra Trust Publications"}
                </p>
                <div className="space-y-1">
                  {PUBLICATIONS_LIST.map((pub) => {
                    const isCurrent = pub.id === ACTIVE_PUBLICATION_ID;
                    const isExternal = pub.websiteUrl.startsWith("http");
                    return (
                      <a
                        key={pub.id}
                        href={isCurrent ? `/${lang}` : pub.websiteUrl}
                        target={isExternal && !isCurrent ? "_blank" : undefined}
                        rel={isExternal && !isCurrent ? "noopener noreferrer" : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-3 py-1.5 rounded text-xs ${
                          isCurrent
                            ? "bg-blue-50 text-[#016BB7] font-bold"
                            : "text-gray-700 hover:bg-slate-50"
                        }`}
                      >
                        <span className="truncate">{pub.name[lang]}</span>
                        {isExternal && !isCurrent && (
                          <ExternalLink className="h-3 w-3 text-slate-400 shrink-0" />
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-2">
              <Link
                href={`/${lang}/buy-panchang`}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-[#016BB7] py-2 text-xs text-white font-bold"
              >
                <BookOpen className="h-4 w-4" />
                <span>{isGu ? "વિક્રમ સંવત ૨૦૮૩ પંચાંગ ખરીદો" : "Buy VS 2083 Print Panchang"}</span>
              </Link>
              <p className="text-center text-[11px] text-slate-500 font-medium">
                {isGu ? "જન્મભૂમિ પંચાંગ • સૌરાષ્ટ્ર ટ્રસ્ટ" : "Janmabhoomi Panchang • Saurashtra Trust"}
              </p>
            </div>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} aria-hidden="true" />
        </div>
      )}
    </header>
  );
}
