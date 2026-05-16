"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { news } from "@/data/news";
import { useApp } from "@/contexts/AppContext";

const categoryColorMap: Record<string, { bg: string; text: string; border: string }> = {
  Export:        { bg: "rgba(59,130,246,0.15)",  text: "#60a5fa", border: "rgba(59,130,246,0.3)"  },
  Events:        { bg: "rgba(168,85,247,0.15)",  text: "#c084fc", border: "rgba(168,85,247,0.3)"  },
  International: { bg: "rgba(6,182,212,0.15)",   text: "#22d3ee", border: "rgba(6,182,212,0.3)"   },
  Certification: { bg: "rgba(34,197,94,0.15)",   text: "#4ade80", border: "rgba(34,197,94,0.3)"   },
  Education:     { bg: "rgba(249,115,22,0.15)",  text: "#fb923c", border: "rgba(249,115,22,0.3)"  },
  Technology:    { bg: "rgba(236,72,153,0.15)",  text: "#f472b6", border: "rgba(236,72,153,0.3)"  },
};

const defaultCatColor = { bg: "var(--bg-2)", text: "var(--text-muted)", border: "var(--card-border)" };

export default function NewsPage() {
  const { lang, tr } = useApp();

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, var(--green-bg), transparent)" }} />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest mb-3 block" style={{ color: "var(--green)" }}>
            {tr("news_page_label")}
          </span>
          <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
            {tr("news_page_title")}
          </h1>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--text-2)" }}>
            {tr("news_page_sub")}
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24">
        {/* Featured */}
        <div className="mb-8">
          {news.slice(0, 1).map((item) => {
            const colors = categoryColorMap[item.category] ?? defaultCatColor;
            return (
              <Link
                key={item.id}
                href={`/news/${item.id}`}
                className="group block rounded-3xl p-8 card-glow transition-all border hover:opacity-90"
                style={{ background: "var(--card)", borderColor: "var(--green-border)" }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-medium px-3 py-1 rounded-full border" style={{ background: colors.bg, color: colors.text, borderColor: colors.border }}>
                    {lang === "ka" ? item.categoryKa : item.category}
                  </span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {new Date(item.date).toLocaleDateString(lang === "ka" ? "ka-GE" : "en-GB", {
                      day: "2-digit", month: "long", year: "numeric",
                    })}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full border" style={{ background: "var(--green-bg)", color: "var(--green)", borderColor: "var(--green-border)" }}>
                    {tr("news_latest")}
                  </span>
                </div>
                <h2 className="text-2xl font-bold mb-3 leading-snug" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
                  {lang === "ka" ? item.titleKa : item.title}
                </h2>
                <p className="leading-relaxed mb-4" style={{ color: "var(--text-2)" }}>
                  {lang === "ka" ? item.excerptKa : item.excerpt}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium group-hover:gap-2 transition-all" style={{ color: "var(--green)" }}>
                  {lang === "ka" ? "სრულად წაკითხვა" : "Read more"} <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Rest */}
        <div className="grid sm:grid-cols-2 gap-5">
          {news.slice(1).map((item) => {
            const colors = categoryColorMap[item.category] ?? defaultCatColor;
            return (
              <Link
                key={item.id}
                href={`/news/${item.id}`}
                className="group block rounded-2xl p-6 card-glow transition-all border hover:opacity-90"
                style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full border" style={{ background: colors.bg, color: colors.text, borderColor: colors.border }}>
                    {lang === "ka" ? item.categoryKa : item.category}
                  </span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {new Date(item.date).toLocaleDateString(lang === "ka" ? "ka-GE" : "en-GB", {
                      day: "2-digit", month: "short", year: "numeric",
                    })}
                  </span>
                </div>
                <h3 className="font-semibold text-base leading-snug mb-2 transition-opacity group-hover:opacity-70" style={{ color: "var(--text)" }}>
                  {lang === "ka" ? item.titleKa : item.title}
                </h3>
                <p className="text-sm line-clamp-3 leading-relaxed mb-3" style={{ color: "var(--text-muted)" }}>
                  {lang === "ka" ? item.excerptKa : item.excerpt}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-medium group-hover:gap-2 transition-all" style={{ color: "var(--green)" }}>
                  {lang === "ka" ? "სრულად" : "Read more"} <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
