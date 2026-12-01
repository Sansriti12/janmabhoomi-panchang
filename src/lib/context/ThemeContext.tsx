"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ReaderTheme = "light" | "dark";

interface ThemeContextValue {
  theme: ReaderTheme;
  setTheme: (theme: ReaderTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ReaderTheme>("light");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("jbp_panchang_theme") as ReaderTheme | null;
      if (saved === "dark" || saved === "light") {
        setThemeState(saved);
        document.documentElement.setAttribute("data-reader-theme", saved);
      }
    } catch {}
  }, []);

  const setTheme = (next: ReaderTheme) => {
    setThemeState(next);
    try {
      localStorage.setItem("jbp_panchang_theme", next);
    } catch {}
    document.documentElement.setAttribute("data-reader-theme", next);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useReaderTheme() {
  return useContext(ThemeContext);
}
