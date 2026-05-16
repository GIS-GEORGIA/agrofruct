"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { MapPin, Play, Users, Leaf, ExternalLink, Search } from "lucide-react";
import { companies } from "@/data/companies";
import { useApp } from "@/contexts/AppContext";
import clsx from "clsx";

const CompanyMap = dynamic(() => import("@/components/CompanyMap"), { ssr: false });
const VRViewer = dynamic(() => import("@/components/VRViewer"), { ssr: false });

export default function VRTourClient() {
  const { lang, tr } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [vrActive, setVrActive] = useState(false);
  const [search, setSearch] = useState("");

  const selectedCompany = companies.find((c) => c.id === selectedId) ?? null;

  const filtered = companies.filter((c) => {
    const q = search.toLowerCase();
    const name = c.name.toLowerCase();
    const region = lang === "ka" ? c.regionKa.toLowerCase() : c.region.toLowerCase();
    const prods = (lang === "ka" ? c.productsKa : c.products).map((p) => p.toLowerCase());
    return name.includes(q) || region.includes(q) || prods.some((p) => p.includes(q));
  });

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest mb-2 block" style={{ color: "var(--green)" }}>
              {tr("vr_page_label")}
            </span>
            <h1 className="text-4xl font-bold" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
              {tr("vr_page_title")}
            </h1>
            <p className="mt-2 max-w-lg" style={{ color: "var(--text-muted)" }}>
              {tr("vr_page_sub")}
            </p>
          </div>
          <div className="text-sm" style={{ color: "var(--text-muted)" }}>
            <span className="font-semibold" style={{ color: "var(--text)" }}>{companies.length}</span>{" "}
            {tr("vr_available")}
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Company list */}
          <div className="lg:col-span-1 flex flex-col gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
              <input
                type="text"
                placeholder={tr("vr_search")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none transition-colors"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--card-border)",
                  color: "var(--text)",
                }}
              />
            </div>

            <div className="flex flex-col gap-3 max-h-[600px] overflow-y-auto pr-1">
              {filtered.map((company) => {
                const isSelected = company.id === selectedId;
                return (
                  <button
                    key={company.id}
                    onClick={() => setSelectedId(company.id)}
                    className="text-left rounded-xl border p-4 transition-all duration-200"
                    style={{
                      background: isSelected ? "var(--green-bg)" : "var(--card)",
                      borderColor: isSelected ? "var(--green)" : "var(--card-border)",
                    }}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <div className="font-semibold text-sm" style={{ color: "var(--text)" }}>{company.name}</div>
                        <div className="flex items-center gap-1 text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                          <MapPin className="w-3 h-3" />
                          {lang === "ka" ? company.regionKa : company.region}
                        </div>
                      </div>
                      {isSelected && (
                        <span className="text-xs px-2 py-0.5 rounded-full border shrink-0" style={{ background: "var(--green-bg)", color: "var(--green)", borderColor: "var(--green-border)" }}>
                          {tr("vr_selected")}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(lang === "ka" ? company.productsKa : company.products).slice(0, 3).map((p) => (
                        <span
                          key={p}
                          className="text-xs px-2 py-0.5 rounded-full border"
                          style={{ background: "var(--bg-2)", borderColor: "var(--card-border)", color: "var(--text-muted)" }}
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
              {filtered.length === 0 && (
                <div className="text-center py-8 text-sm" style={{ color: "var(--text-muted)" }}>No companies found</div>
              )}
            </div>
          </div>

          {/* Map + Detail */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* რუკა იმალება VR-ის დროს — Leaflet-ის z-index VRViewer-ზე მაღლა არ ჩანდეს */}
            <div
              className="rounded-2xl overflow-hidden border"
              style={{ height: "420px", borderColor: "var(--card-border)", visibility: vrActive ? "hidden" : "visible" }}
            >
              <CompanyMap companies={companies} selected={selectedId} onSelect={setSelectedId} />
            </div>

            {selectedCompany ? (
              <div className="rounded-2xl p-6 border animate-fade-up" style={{ background: "var(--card)", borderColor: "var(--card-border)" }}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                  <div>
                    <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
                      {selectedCompany.name}
                    </h2>
                    <div className="flex items-center gap-1 text-sm" style={{ color: "var(--text-muted)" }}>
                      <MapPin className="w-3.5 h-3.5" style={{ color: "var(--green)" }} />
                      {lang === "ka" ? selectedCompany.regionKa : selectedCompany.region}, საქართველო
                    </div>
                  </div>
                  <button
                    onClick={() => setVrActive(true)}
                    className="flex items-center gap-2.5 font-semibold px-6 py-3 rounded-xl transition-all shrink-0"
                    style={{ background: "var(--green)", color: "#fff" }}
                  >
                    <Play className="w-4 h-4 fill-white" />
                    {tr("vr_start")}
                  </button>
                </div>

                <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-2)" }}>
                  {lang === "ka" ? selectedCompany.descriptionKa : selectedCompany.description}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
                  {[
                    { label: tr("vr_founded"), value: selectedCompany.founded, icon: "📅" },
                    { label: tr("vr_area"),    value: `${selectedCompany.area} ha`, icon: "🌳" },
                    { label: tr("vr_products"),value: (lang === "ka" ? selectedCompany.productsKa : selectedCompany.products).length, icon: "🍎" },
                    { label: tr("vr_region"),  value: lang === "ka" ? selectedCompany.regionKa : selectedCompany.region, icon: "📍" },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl p-3 text-center border" style={{ background: "var(--bg-2)", borderColor: "var(--card-border)" }}>
                      <div className="text-xl mb-1">{stat.icon}</div>
                      <div className="font-semibold text-sm" style={{ color: "var(--text)" }}>{stat.value}</div>
                      <div className="text-xs" style={{ color: "var(--text-muted)" }}>{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {(lang === "ka" ? selectedCompany.productsKa : selectedCompany.products).map((p) => (
                    <span
                      key={p}
                      className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border"
                      style={{ background: "var(--green-bg)", color: "var(--green)", borderColor: "var(--green-border)" }}
                    >
                      <Leaf className="w-3 h-3" />{p}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 pt-4 border-t" style={{ borderColor: "var(--card-border)" }}>
                  {selectedCompany.phone && (
                    <a href={`tel:${selectedCompany.phone}`} className="text-sm flex items-center gap-1.5 transition-opacity hover:opacity-70" style={{ color: "var(--text-muted)" }}>
                      📞 {selectedCompany.phone}
                    </a>
                  )}
                  {selectedCompany.email && (
                    <a href={`mailto:${selectedCompany.email}`} className="text-sm flex items-center gap-1.5 transition-opacity hover:opacity-70" style={{ color: "var(--green)" }}>
                      ✉️ {selectedCompany.email}
                    </a>
                  )}
                  {selectedCompany.website && (
                    <a href={selectedCompany.website} target="_blank" rel="noopener noreferrer" className="text-sm flex items-center gap-1.5 transition-opacity hover:opacity-70" style={{ color: "var(--green)" }}>
                      <ExternalLink className="w-3 h-3" /> Website
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl p-10 text-center border" style={{ background: "var(--card)", borderColor: "var(--card-border)" }}>
                <div className="text-5xl mb-4">🗺️</div>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>{tr("vr_hint")}</p>
                <div className="flex items-center justify-center gap-6 mt-6 text-xs" style={{ color: "var(--text-muted)" }}>
                  <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" />{companies.length} {tr("vr_companies")}</span>
                  <span className="flex items-center gap-1.5"><Leaf className="w-3.5 h-3.5" />6 {tr("vr_types")}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />🇬🇪</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {vrActive && selectedCompany && (
        <VRViewer
          scenes={
            selectedCompany.scenes ?? [
              { url: selectedCompany.panoramaUrl, label: "Main View", labelKa: "მთავარი ხედი" },
            ]
          }
          companyName={selectedCompany.name}
          youtubeUrl={selectedCompany.youtubeUrl}
          hotspots={selectedCompany.hotspots}
          onClose={() => setVrActive(false)}
          lang={lang}
        />
      )}
    </div>
  );
}
