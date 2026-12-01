"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, Globe2 } from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import { ACTIVE_PUBLICATION_ID, PUBLICATIONS_LIST } from "@/lib/data/publications";

/**
 * Interactive Sister Publications Switcher Strip (Full-Width)
 * Identical to Janmabhoomi & Janmabhoomi Pravasi with Janmabhoomi Panchang active.
 */
export function PublicationStrip({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";

  return (
    <div
      aria-label={isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટના પ્રકાશનો" : "Saurashtra Trust Publications Network"}
      className="w-full bg-[#F0F6FA] border-b border-[#016BB7]/15"
    >
      <div className="container-wide py-1 flex items-center gap-2.5">
        <Link
          href={`/${lang}/publications`}
          className="hidden md:inline-flex items-center gap-1.5 shrink-0 text-[11px] font-extrabold uppercase tracking-wider text-[#016BB7] pr-3 border-r border-[#016BB7]/20 hover:underline"
        >
          <Globe2 className="h-3.5 w-3.5" />
          <span>{isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ" : "Saurashtra Trust"}</span>
        </Link>

        <div className="flex items-center lg:justify-between gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none snap-x snap-mandatory py-0.5 flex-1">
          {PUBLICATIONS_LIST.map((pub) => {
            const isCurrent = pub.id === ACTIVE_PUBLICATION_ID;
            const isExternal = pub.websiteUrl.startsWith("http");
            const displayLabel = pub.name[lang];

            const pillClass = `snap-start shrink-0 inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold whitespace-nowrap transition-all border ${
              isCurrent
                ? "bg-[#016BB7] text-white border-[#016BB7] shadow-2xs"
                : "bg-white text-[#1F2937] border-[#016BB7]/20 hover:border-[#016BB7] hover:text-[#016BB7] hover:bg-blue-50/40"
            }`;

            if (isExternal && !isCurrent) {
              return (
                <a
                  key={pub.id}
                  href={pub.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={pillClass}
                  title={`${displayLabel} — ${pub.tagline[lang]}`}
                >
                  <span>{displayLabel}</span>
                  <ExternalLink className="h-2.5 w-2.5 opacity-65 shrink-0" />
                </a>
              );
            }

            return (
              <Link
                key={pub.id}
                href={`/${lang}`}
                className={pillClass}
                title={`${displayLabel} — ${pub.tagline[lang]}`}
              >
                <span>{displayLabel}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
