"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ChevronDown, Sun, Moon } from "lucide-react";
import clsx from "clsx";
import { useApp } from "@/contexts/AppContext";

export default function Header() {
  const pathname = usePathname();
  const { lang, setLang, theme, toggleTheme, tr } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navItems = [
    { label: tr("nav_home"),      href: "/" },
    { label: tr("nav_about"),     href: "/about" },
    {
      label: tr("nav_products"),
      href: "/products",
      children: [
        { label: tr("nav_apples"),     href: "/products#apples" },
        { label: tr("nav_grapes"),     href: "/products#grapes" },
        { label: tr("nav_mandarines"), href: "/products#mandarines" },
        { label: tr("nav_cherries"),   href: "/products#cherries" },
        { label: tr("nav_walnuts"),    href: "/products#walnuts" },
        { label: tr("nav_dried"),      href: "/products#hazelnuts" },
      ],
    },
    { label: tr("nav_suppliers"), href: "/suppliers" },
    { label: tr("nav_vr"),        href: "/vr-tour", highlight: true },
    { label: tr("nav_news"),      href: "/news" },
    { label: tr("nav_contact"),   href: "/contact" },
  ];

  const isDark = theme === "dark";

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors duration-300"
      style={{ background: "var(--header-bg)", borderColor: "var(--header-border)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
              style={{ background: "var(--green)" }}
            >
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
            </div>
            <div>
              <div className="font-bold text-sm leading-tight tracking-wide" style={{ color: "var(--text)" }}>
                GEO
              </div>
              <div className="font-bold text-sm leading-tight tracking-widest" style={{ color: "var(--green)" }}>
                FRUCT
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.href)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={clsx(
                    "flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    pathname === item.href ? "font-semibold" : "hover:opacity-70"
                  )}
                  style={{
                    color: item.highlight
                      ? "var(--green)"
                      : pathname === item.href
                      ? "var(--green)"
                      : "var(--text-2)",
                    background: item.highlight ? "var(--green-bg)" : undefined,
                    border: item.highlight ? "1px solid var(--green-border)" : undefined,
                    borderRadius: item.highlight ? "6px" : undefined,
                  }}
                >
                  {item.label}
                  {item.children && <ChevronDown className="w-3 h-3 opacity-60" />}
                </Link>

                {/* Dropdown */}
                {item.children && activeDropdown === item.href && (
                  <div
                    className="absolute top-full left-0 mt-1 w-48 rounded-lg shadow-xl py-1 z-50"
                    style={{
                      background: "var(--card)",
                      border: "1px solid var(--card-border)",
                      boxShadow: "var(--shadow-lg)",
                    }}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm transition-colors hover:opacity-70"
                        style={{ color: "var(--text-2)" }}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Language switcher */}
            <div
              className="hidden sm:flex items-center rounded-md overflow-hidden border"
              style={{ borderColor: "var(--card-border)" }}
            >
              {(["ka", "en"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className="px-2.5 py-1 text-xs font-bold uppercase transition-colors"
                  style={{
                    background: lang === l ? "var(--green)" : "transparent",
                    color: lang === l ? "#fff" : "var(--text-muted)",
                  }}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border transition-colors hover:opacity-70"
              style={{ borderColor: "var(--card-border)", color: "var(--text-2)" }}
              title={isDark ? tr("theme_light") : tr("theme_dark")}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Mobile burger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg transition-colors"
              style={{ color: "var(--text-2)" }}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t"
          style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
        >
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-md text-sm font-medium transition-colors"
                style={{
                  color: pathname === item.href ? "var(--green)" : "var(--text-2)",
                  background: pathname === item.href ? "var(--green-bg)" : undefined,
                }}
              >
                {item.label}
              </Link>
            ))}

            {/* Mobile lang + theme */}
            <div
              className="flex items-center gap-3 pt-3 mt-2 border-t"
              style={{ borderColor: "var(--card-border)" }}
            >
              {(["ka", "en"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className="px-3 py-1 rounded text-xs font-bold uppercase"
                  style={{
                    background: lang === l ? "var(--green)" : "var(--bg-2)",
                    color: lang === l ? "#fff" : "var(--text-muted)",
                  }}
                >
                  {l}
                </button>
              ))}
              <button
                onClick={toggleTheme}
                className="p-1.5 rounded border"
                style={{ borderColor: "var(--card-border)", color: "var(--text-muted)" }}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
