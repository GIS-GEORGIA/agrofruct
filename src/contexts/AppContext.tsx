"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { Lang } from "@/lib/translations";
import t from "@/lib/translations";

type Theme = "light" | "dark";

type AppContextType = {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  toggleTheme: () => void;
  tr: (key: keyof typeof t) => string;
};

const AppContext = createContext<AppContextType>({
  lang: "ka",
  setLang: () => {},
  theme: "light",
  toggleTheme: () => {},
  tr: (key) => t[key]["ka"],
});

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ka");
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLang = (localStorage.getItem("lang") as Lang) || "ka";
    const savedTheme = (localStorage.getItem("theme") as Theme) || "light";
    setLangState(savedLang);
    setTheme(savedTheme);
    applyTheme(savedTheme);
    setMounted(true);
  }, []);

  const applyTheme = (t: Theme) => {
    document.documentElement.setAttribute("data-theme", t);
  };

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  };

  const toggleTheme = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
    applyTheme(next);
  };

  const tr = (key: keyof typeof t) => t[key][lang];

  // Prevent flash before hydration
  if (!mounted) return null;

  return (
    <AppContext.Provider value={{ lang, setLang, theme, toggleTheme, tr }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
