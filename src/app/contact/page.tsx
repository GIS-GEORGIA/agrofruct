"use client";

import dynamic from "next/dynamic";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

const OfficeMap = dynamic(() => import("@/components/OfficeMap"), { ssr: false });

export default function ContactPage() {
  const { tr } = useApp();

  const infoBlocks = [
    {
      icon: MapPin,
      titleKey: "contact_address" as const,
      lines: ["გრიბოედოვის ქ. 7", "თბილისი 0108", "საქართველო"],
    },
    {
      icon: Phone,
      titleKey: "contact_phone" as const,
      lines: ["+995 32 212 34 56", "+995 599 12 34 56"],
    },
    {
      icon: Mail,
      titleKey: "contact_email" as const,
      lines: ["office@geofruct.ge", "export@geofruct.ge"],
    },
    {
      icon: Clock,
      titleKey: "contact_hours" as const,
      lines: [tr("contact_hours_v"), tr("contact_hours_w")],
    },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, var(--green-bg), transparent)" }}
        />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span
            className="text-sm font-semibold uppercase tracking-widest mb-3 block"
            style={{ color: "var(--green)" }}
          >
            {tr("contact_label")}
          </span>
          <h1
            className="text-5xl font-bold mb-4"
            style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}
          >
            {tr("contact_title")}
          </h1>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--text-2)" }}>
            {tr("contact_sub")}
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24 space-y-8">
        {/* Info blocks */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {infoBlocks.map(({ icon: Icon, titleKey, lines }) => (
            <div
              key={titleKey}
              className="rounded-2xl p-5 flex gap-4 border transition-colors"
              style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
                style={{ background: "var(--green-bg)", borderColor: "var(--green-border)" }}
              >
                <Icon className="w-5 h-5" style={{ color: "var(--green)" }} />
              </div>
              <div>
                <p
                  className="text-xs uppercase tracking-wide mb-1"
                  style={{ color: "var(--text-muted)" }}
                >
                  {tr(titleKey)}
                </p>
                {lines.map((line) => (
                  <p key={line} className="text-sm" style={{ color: "var(--text)" }}>
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Map */}
        <div
          className="rounded-3xl overflow-hidden border"
          style={{ height: 480, borderColor: "var(--card-border)" }}
        >
          <OfficeMap />
        </div>
      </section>
    </div>
  );
}
