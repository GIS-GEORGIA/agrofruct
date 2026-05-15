"use client";

import { MapPin, Phone, Mail, Leaf } from "lucide-react";
import { companies } from "@/data/companies";
import { useApp } from "@/contexts/AppContext";

export default function SuppliersPage() {
  const { lang, tr } = useApp();

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, var(--green-bg), transparent)" }} />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest mb-3 block" style={{ color: "var(--green)" }}>
            {tr("sup_label")}
          </span>
          <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
            {tr("sup_title")}
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-2)" }}>
            {tr("sup_sub")}
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {tr("sup_showing")}{" "}
            <span className="font-semibold" style={{ color: "var(--text)" }}>{companies.length}</span>{" "}
            {tr("sup_verified")}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {companies.map((company) => (
            <div
              key={company.id}
              className="rounded-2xl p-6 card-glow transition-all duration-300 group border"
              style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-lg" style={{ color: "var(--text)" }}>
                    {company.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                    <MapPin className="w-3.5 h-3.5" style={{ color: "var(--green)" }} />
                    {lang === "ka" ? company.regionKa : company.region}
                  </div>
                </div>
                <div className="rounded-lg px-2.5 py-1 text-xs font-medium shrink-0 border" style={{ background: "var(--green-bg)", color: "var(--green)", borderColor: "var(--green-border)" }}>
                  {company.area} ha
                </div>
              </div>

              {/* Description */}
              <p className="text-sm leading-relaxed mb-4 line-clamp-3" style={{ color: "var(--text-muted)" }}>
                {lang === "ka" ? company.descriptionKa : company.description}
              </p>

              {/* Products */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {(lang === "ka" ? company.productsKa : company.products).map((p) => (
                  <span key={p} className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border" style={{ color: "var(--text-2)", background: "var(--bg-2)", borderColor: "var(--card-border)" }}>
                    <Leaf className="w-2.5 h-2.5" style={{ color: "var(--green)" }} />
                    {p}
                  </span>
                ))}
              </div>

              {/* Stats row */}
              <div className="flex items-center gap-4 text-xs mb-4 pb-4 border-b" style={{ color: "var(--text-muted)", borderColor: "var(--card-border)" }}>
                <span>{tr("sup_est")} {company.founded}</span>
                <span>•</span>
                <span>{company.products.length} {tr("vr_products")}</span>
              </div>

              {/* Contact */}
              <div className="space-y-1.5">
                {company.phone && (
                  <a href={`tel:${company.phone}`} className="flex items-center gap-2 text-xs transition-opacity hover:opacity-70" style={{ color: "var(--text-muted)" }}>
                    <Phone className="w-3 h-3 shrink-0" style={{ color: "var(--green)" }} />
                    {company.phone}
                  </a>
                )}
                {company.email && (
                  <a href={`mailto:${company.email}`} className="flex items-center gap-2 text-xs transition-opacity hover:opacity-70" style={{ color: "var(--green)" }}>
                    <Mail className="w-3 h-3 shrink-0" style={{ color: "var(--green)" }} />
                    {company.email}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
