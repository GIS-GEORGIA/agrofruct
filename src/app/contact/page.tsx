"use client";

import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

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
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, var(--green-bg), transparent)" }} />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest mb-3 block" style={{ color: "var(--green)" }}>
            {tr("contact_label")}
          </span>
          <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
            {tr("contact_title")}
          </h1>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--text-2)" }}>
            {tr("contact_sub")}
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Info */}
          <div className="lg:col-span-2 space-y-5">
            {infoBlocks.map(({ icon: Icon, titleKey, lines }) => (
              <div key={titleKey} className="rounded-2xl p-5 flex gap-4 border transition-colors" style={{ background: "var(--card)", borderColor: "var(--card-border)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border" style={{ background: "var(--green-bg)", borderColor: "var(--green-border)" }}>
                  <Icon className="w-5 h-5" style={{ color: "var(--green)" }} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide mb-1" style={{ color: "var(--text-muted)" }}>{tr(titleKey)}</p>
                  {lines.map((line) => (
                    <p key={line} className="text-sm" style={{ color: "var(--text)" }}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-3 rounded-2xl p-7 border" style={{ background: "var(--card)", borderColor: "var(--card-border)" }}>
            <h2 className="font-bold text-xl mb-6" style={{ color: "var(--text)" }}>{tr("contact_send")}</h2>
            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-1.5" style={{ color: "var(--text-muted)" }}>{tr("contact_fname")}</label>
                  <input
                    type="text"
                    className="w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
                    placeholder={tr("contact_fname_ph")}
                    style={{ background: "var(--bg-2)", border: "1px solid var(--card-border)", color: "var(--text)" }}
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1.5" style={{ color: "var(--text-muted)" }}>{tr("contact_lname")}</label>
                  <input
                    type="text"
                    className="w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
                    placeholder={tr("contact_lname_ph")}
                    style={{ background: "var(--bg-2)", border: "1px solid var(--card-border)", color: "var(--text)" }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm mb-1.5" style={{ color: "var(--text-muted)" }}>{tr("contact_email")}</label>
                <input
                  type="email"
                  className="w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
                  placeholder="name@company.com"
                  style={{ background: "var(--bg-2)", border: "1px solid var(--card-border)", color: "var(--text)" }}
                />
              </div>

              <div>
                <label className="block text-sm mb-1.5" style={{ color: "var(--text-muted)" }}>{tr("contact_subj")}</label>
                <select
                  className="w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
                  style={{ background: "var(--bg-2)", border: "1px solid var(--card-border)", color: "var(--text)" }}
                >
                  <option value="">{tr("contact_select")}</option>
                  <option value="sourcing">{tr("contact_sourcing")}</option>
                  <option value="membership">{tr("contact_membership")}</option>
                  <option value="partnership">{tr("contact_partnership")}</option>
                  <option value="media">{tr("contact_media")}</option>
                  <option value="other">{tr("contact_other")}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm mb-1.5" style={{ color: "var(--text-muted)" }}>{tr("contact_message")}</label>
                <textarea
                  rows={5}
                  className="w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors resize-none"
                  placeholder={tr("contact_placeholder")}
                  style={{ background: "var(--bg-2)", border: "1px solid var(--card-border)", color: "var(--text)" }}
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 font-semibold py-3.5 rounded-xl transition-all duration-200"
                style={{ background: "var(--green)", color: "#fff" }}
              >
                <Send className="w-4 h-4" />
                {tr("contact_send")}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
