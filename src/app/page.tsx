"use client";

import Link from "next/link";
import { ArrowRight, Globe, Users, Award, TrendingUp } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import { products } from "@/data/products";
import { news } from "@/data/news";

const productEmoji: Record<string, string> = {
  apples: "🍎", grapes: "🍇", mandarines: "🍊",
  walnuts: "🥜", cherries: "🍒", hazelnuts: "🌰",
};

const productGradients: Record<string, string> = {
  apples:    "from-red-500/10 to-transparent",
  grapes:    "from-violet-500/10 to-transparent",
  mandarines:"from-orange-500/10 to-transparent",
  walnuts:   "from-amber-700/10 to-transparent",
  cherries:  "from-rose-500/10 to-transparent",
  hazelnuts: "from-yellow-700/10 to-transparent",
};

const partners = ["EU4Business", "EBRD", "GIZ", "World Bank", "Lidl", "Metro", "Aldi", "Selgros", "Edeka"];

export default function HomePage() {
  const { lang, tr } = useApp();

  const stats = [
    { label: tr("stat_members"),   value: "150+",     icon: Users },
    { label: tr("stat_countries"), value: "30+",      icon: Globe },
    { label: tr("stat_volume"),    value: "330K t",   icon: TrendingUp },
    { label: tr("stat_certs"),     value: "GAP/BRC",  icon: Award },
  ];

  return (
    <div className="overflow-hidden" style={{ background: "var(--bg)" }}>
      {/* ─── Hero ─── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 80% 50% at 50% -10%, var(--green-bg), transparent)",
          }}
        />
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full blur-3xl" style={{ background: "var(--green-bg)" }} />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl" style={{ background: "var(--green-bg)" }} />

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm mb-6"
            style={{ background: "var(--green-bg)", border: "1px solid var(--green-border)", color: "var(--green)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--green)" }} />
            {tr("hero_badge")}
          </div>

          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}
          >
            {tr("hero_title_1")}{" "}
            <span className="text-gradient">{tr("hero_title_2")}</span>
            {tr("hero_title_3") && <><br />{tr("hero_title_3")}</>}
          </h1>

          <p className="text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: "var(--text-2)" }}>
            {tr("hero_sub")}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/suppliers"
              className="flex items-center gap-2 font-semibold px-7 py-3.5 rounded-full transition-all"
              style={{ background: "var(--green)", color: "#fff" }}
            >
              {tr("hero_find")}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/vr-tour"
              className="flex items-center gap-2 font-semibold px-7 py-3.5 rounded-full border transition-all hover:opacity-80"
              style={{ borderColor: "var(--card-border)", color: "var(--text-2)", background: "var(--bg-2)" }}
            >
              🌐 {tr("hero_vr")}
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ color: "var(--text-muted)" }}>
          <span className="text-xs uppercase tracking-widest">{tr("hero_scroll")}</span>
          <div className="w-px h-8 bg-gradient-to-b" style={{ backgroundImage: "linear-gradient(var(--text-muted), transparent)" }} />
        </div>
      </section>

      {/* ─── Stats ─── */}
      <section className="py-16 border-y" style={{ background: "var(--bg-2)", borderColor: "var(--card-border)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="flex flex-col items-center text-center p-6 rounded-xl border transition-colors card-glow"
                style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
              >
                <Icon className="w-6 h-6 mb-3" style={{ color: "var(--green)" }} />
                <div className="text-3xl font-bold mb-1" style={{ color: "var(--text)" }}>{value}</div>
                <div className="text-sm" style={{ color: "var(--text-muted)" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── About ─── */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest mb-3 block" style={{ color: "var(--green)" }}>
              {tr("about_label")}
            </span>
            <h2 className="text-4xl font-bold mb-5 leading-tight" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
              {tr("about_title")}
            </h2>
            <p className="text-lg leading-relaxed mb-4" style={{ color: "var(--text-2)" }}>
              {tr("about_p1")}
            </p>
            <p className="leading-relaxed mb-8" style={{ color: "var(--text-muted)" }}>
              {tr("about_p2")}
            </p>
            <Link href="/about" className="inline-flex items-center gap-2 font-medium transition-opacity hover:opacity-70" style={{ color: "var(--green)" }}>
              {tr("about_link")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: tr("about_years"), value: "15+",    desc: tr("about_est") },
              { label: tr("about_ha"),    value: "40K+",   desc: tr("about_ha_sub") },
              { label: tr("about_markets"),value: "30+",   desc: tr("about_markets_s") },
              { label: tr("about_gap"),   value: "100+",   desc: tr("about_gap_s") },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl p-5 border card-glow transition-all"
                style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
              >
                <div className="text-2xl font-bold mb-1" style={{ color: "var(--green)" }}>{item.value}</div>
                <div className="text-sm font-medium" style={{ color: "var(--text)" }}>{item.label}</div>
                <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Products ─── */}
      <section className="py-24" style={{ background: "var(--bg-2)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-widest mb-3 block" style={{ color: "var(--green)" }}>
              {tr("prod_label")}
            </span>
            <h2 className="text-4xl font-bold" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
              {tr("prod_title")}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <Link
                key={p.id}
                href={`/products#${p.id}`}
                className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${productGradients[p.id] || ""} border p-6 card-glow transition-all duration-300`}
                style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
              >
                <div className="text-5xl mb-4">{productEmoji[p.id]}</div>
                <h3 className="text-xl font-bold mb-1" style={{ color: "var(--text)" }}>
                  {lang === "ka" ? p.nameKa : p.name}
                </h3>
                <p className="text-sm mb-3 line-clamp-2" style={{ color: "var(--text-muted)" }}>
                  {lang === "ka" ? p.descriptionKa : p.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs px-3 py-1 rounded-full border" style={{ color: "var(--text-muted)", borderColor: "var(--card-border)", background: "var(--bg-2)" }}>
                    {lang === "ka" ? p.seasonKa : p.season}
                  </span>
                  <span className="text-sm font-medium" style={{ color: "var(--green)" }}>{p.annualVolume}</span>
                </div>
                <ArrowRight className="absolute top-5 right-5 w-4 h-4 opacity-30 group-hover:opacity-100 group-hover:translate-x-1 transition-all" style={{ color: "var(--green)" }} />
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 font-medium px-6 py-3 rounded-full border transition-opacity hover:opacity-70"
              style={{ borderColor: "var(--card-border)", color: "var(--text-2)", background: "var(--card)" }}
            >
              {tr("prod_view_all")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── VR CTA ─── */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div
            className="relative overflow-hidden rounded-3xl p-10 lg:p-14 border"
            style={{ background: "var(--green-bg)", borderColor: "var(--green-border)" }}
          >
            <div className="absolute top-0 right-0 w-72 h-72 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" style={{ background: "var(--green-bg)" }} />
            <div className="relative grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--green)" }}>
                  {tr("vr_label")}
                </div>
                <h2 className="text-4xl font-bold mb-4 leading-tight" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
                  {tr("vr_title_1")}<br />{tr("vr_title_2")}
                </h2>
                <p className="leading-relaxed mb-6" style={{ color: "var(--text-2)" }}>
                  {tr("vr_sub")}
                </p>
                <Link
                  href="/vr-tour"
                  className="inline-flex items-center gap-2 font-semibold px-7 py-3.5 rounded-full transition-all"
                  style={{ background: "var(--green)", color: "#fff" }}
                >
                  {tr("vr_btn")} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {["კახური ბაღი", "იმერეთის ბაღი", "აჭარის ციტრუსი", "სამეგრელოს თხილი"].map((name, i) => (
                  <div
                    key={name}
                    className="rounded-xl p-4 text-center border transition-colors hover:opacity-80"
                    style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
                  >
                    <div className="text-3xl mb-2">{["🌳", "🍇", "🍊", "🌰"][i]}</div>
                    <div className="text-sm font-medium" style={{ color: "var(--text)" }}>{name}</div>
                    <div className="text-xs mt-1" style={{ color: "var(--green)" }}>360° →</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── News ─── */}
      <section className="py-24" style={{ background: "var(--bg-2)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest mb-2 block" style={{ color: "var(--green)" }}>
                {tr("news_label")}
              </span>
              <h2 className="text-3xl font-bold" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
                {tr("news_title")}
              </h2>
            </div>
            <Link href="/news" className="hidden sm:flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-70" style={{ color: "var(--green)" }}>
              {tr("news_all")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.slice(0, 3).map((item) => (
              <article
                key={item.id}
                className="rounded-2xl p-6 border card-glow transition-all group"
                style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="text-xs font-medium px-2.5 py-1 rounded-full border"
                    style={{ background: "var(--green-bg)", color: "var(--green)", borderColor: "var(--green-border)" }}
                  >
                    {lang === "ka" ? item.categoryKa : item.category}
                  </span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {new Date(item.date).toLocaleDateString(lang === "ka" ? "ka-GE" : "en-GB", {
                      day: "2-digit", month: "short", year: "numeric",
                    })}
                  </span>
                </div>
                <h3 className="font-semibold text-base leading-snug mb-2 group-hover:opacity-70 transition-opacity line-clamp-2" style={{ color: "var(--text)" }}>
                  {lang === "ka" ? item.titleKa : item.title}
                </h3>
                <p className="text-sm line-clamp-3 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {lang === "ka" ? item.excerptKa : item.excerpt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Partners ─── */}
      <section className="py-16 border-t" style={{ borderColor: "var(--card-border)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-center text-sm uppercase tracking-widest mb-8" style={{ color: "var(--text-muted)" }}>
            {tr("partners_label")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {partners.map((name) => (
              <div
                key={name}
                className="rounded-lg px-5 py-2.5 text-sm font-medium border transition-opacity hover:opacity-70"
                style={{ background: "var(--bg-2)", borderColor: "var(--card-border)", color: "var(--text-muted)" }}
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
