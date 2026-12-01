"use client";

import React from "react";
import { Sun, Moon } from "lucide-react";
import { useReaderTheme, ReaderTheme } from "@/lib/context/ThemeContext";
import { Locale } from "@/lib/i18n/config";

export function ReaderComfortControls({ lang }: { lang: Locale }) {
  const { theme, setTheme } = useReaderTheme();
  const isGu = lang === "gu";

  const themes: Array<{
    key: ReaderTheme;
    labelEn: string;
    labelGu: string;
    icon: React.ReactNode;
  }> = [
    { key: "light", labelEn: "Light Theme", labelGu: "લાઇટ થીમ", icon: <Sun className="h-3 w-3" /> },
    { key: "dark", labelEn: "Dark Theme", labelGu: "ડાર્ક થીમ", icon: <Moon className="h-3 w-3" /> },
  ];

  return (
    <div
      className="flex items-center text-[11px]"
      role="radiogroup"
      aria-label={isGu ? "થીમ પસંદ કરો" : "Select theme"}
    >
      <div className="inline-flex items-center rounded bg-white/15 border border-white/25 p-0.5 gap-0.5">
        {themes.map((item) => {
          const active = theme === item.key;
          return (
            <button
              key={item.key}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setTheme(item.key)}
              title={isGu ? item.labelGu : item.labelEn}
              aria-label={isGu ? item.labelGu : item.labelEn}
              className={`inline-flex items-center justify-center rounded-xs px-1.5 py-0.5 transition-all cursor-pointer ${
                active
                  ? item.key === "dark"
                    ? "bg-slate-900 text-amber-300 shadow-2xs"
                    : "bg-white text-[#B83232] shadow-2xs"
                  : "text-white/85 hover:bg-white/20 hover:text-white"
              }`}
            >
              {item.icon}
            </button>
          );
        })}
      </div>
    </div>
  );
}
