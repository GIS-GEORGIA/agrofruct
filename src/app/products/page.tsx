"use client";

import Link from "next/link";
import { ArrowRight, Calendar, Globe, TrendingUp } from "lucide-react";
import { products } from "@/data/products";
import { useApp } from "@/contexts/AppContext";

const emoji: Record<string, string> = {
  apples: "🍎", grapes: "🍇", mandarines: "🍊",
  walnuts: "🥜", cherries: "🍒", hazelnuts: "🌰",
};

const gradients: Record<string, string> = {
  apples:    "from-red-500/10 to-transparent",
  grapes:    "from-violet-500/10 to-transparent",
  mandarines:"from-orange-500/10 to-transparent",
  walnuts:   "from-amber-700/10 to-transparent",
  cherries:  "from-rose-500/10 to-transparent",
  hazelnuts: "from-yellow-700/10 to-transparent",
};

export default function ProductsPage() {
  const { lang, tr } = useApp();

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, var(--green-bg), transparent)" }} />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest mb-3 block" style={{ color: "var(--green)" }}>
            {tr("prod_page_label")}
          </span>
          <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
            {tr("prod_page_title")}
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-2)" }}>
            {tr("prod_page_sub")}
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="flex flex-col gap-10">
          {products.map((product) => (
            <div
              key={product.id}
              id={product.id}
              className={`rounded-3xl bg-gradient-to-br ${gradients[product.id] ?? ""} overflow-hidden border`}
              style={{ borderColor: "var(--card-border)", background: "var(--card)" }}
            >
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Info */}
                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-6xl">{emoji[product.id]}</span>
                    <div>
                      <h2 className="text-3xl font-bold" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
                        {lang === "ka" ? product.nameKa : product.name}
                      </h2>
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar className="w-3.5 h-3.5" style={{ color: "var(--green)" }} />
                        <span className="text-sm" style={{ color: "var(--green)" }}>
                          {lang === "ka" ? product.seasonKa : product.season}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="leading-relaxed mb-6" style={{ color: "var(--text-2)" }}>
                    {lang === "ka" ? product.descriptionKa : product.description}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="rounded-xl p-4 border" style={{ background: "var(--bg-2)", borderColor: "var(--card-border)" }}>
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="w-4 h-4" style={{ color: "var(--green)" }} />
                        <span className="text-xs uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>{tr("prod_volume")}</span>
                      </div>
                      <div className="font-bold text-xl" style={{ color: "var(--text)" }}>{product.annualVolume}</div>
                    </div>
                    <div className="rounded-xl p-4 border" style={{ background: "var(--bg-2)", borderColor: "var(--card-border)" }}>
                      <div className="flex items-center gap-2 mb-1">
                        <Globe className="w-4 h-4" style={{ color: "var(--green)" }} />
                        <span className="text-xs uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>{tr("prod_markets")}</span>
                      </div>
                      <div className="font-bold text-xl" style={{ color: "var(--text)" }}>{product.exportMarkets.length}+</div>
                    </div>
                  </div>

                  {/* Varieties */}
                  <div className="mb-4">
                    <p className="text-xs uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>{tr("prod_varieties")}</p>
                    <div className="flex flex-wrap gap-2">
                      {product.varieties.map((v) => (
                        <span key={v} className="text-xs px-2.5 py-1 rounded-full border" style={{ color: "var(--text-2)", background: "var(--bg-2)", borderColor: "var(--card-border)" }}>
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Export Markets */}
                  <div>
                    <p className="text-xs uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>{tr("prod_export")}</p>
                    <div className="flex flex-wrap gap-2">
                      {product.exportMarkets.map((m) => (
                        <span key={m} className="text-xs px-2.5 py-1 rounded-full border" style={{ color: "var(--green)", background: "var(--green-bg)", borderColor: "var(--green-border)" }}>
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Visual side */}
                <div className="hidden lg:flex items-center justify-center border-l p-10" style={{ background: "var(--bg-2)", borderColor: "var(--card-border)" }}>
                  <div className="text-center">
                    <div className="text-[120px] leading-none mb-4 filter drop-shadow-2xl">
                      {emoji[product.id]}
                    </div>
                    <p className="text-sm mb-2" style={{ color: "var(--text-muted)" }}>
                      {lang === "ka" ? "მომწოდებლის პოვნა →" : "Hover the map to find suppliers →"}
                    </p>
                    <Link href="/suppliers" className="inline-flex items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-70" style={{ color: "var(--green)" }}>
                      {tr("prod_find")} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
