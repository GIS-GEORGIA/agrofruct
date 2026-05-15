"use client";

import { Users, Target, Globe, Award, CheckCircle } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

const milestones = [
  { year: "2010", title: { ka: "ასოციაციის დაარსება",   en: "Association Founded"    }, desc: { ka: "GeoFruct დაარსდა 40 დამფუძნებელი წევრით, ვალდებული ქართული მეხილეობის განვითარებაზე.", en: "GeoFruct established with 40 founding members committed to modernising Georgian horticulture." } },
  { year: "2013", title: { ka: "პირველი EU ექსპორტი",    en: "First EU Export Deals"  }, desc: { ka: "კოლექტიური მარკეტინგის ძალისხმევამ გამოიღო ნაყოფი — ევროპულ სასურსათო ქსელებთან პირველი ხელშეკრულებები.", en: "Collective marketing efforts secured first major supply agreements with European retail chains." } },
  { year: "2016", title: { ka: "100 წევრი",               en: "100 Member Milestone"   }, desc: { ka: "ასოციაციამ 100 რეგისტრირებული წევრი შეაგროვა, 18 000 ჰა-ზე მეტი სერტიფიცირებული ბაღებით.", en: "Association reached 100 registered members, covering over 18,000 ha of certified orchards." } },
  { year: "2019", title: { ka: "GlobalG.A.P. კამპანია",   en: "GlobalG.A.P. Drive"     }, desc: { ka: "ერთობლივმა სერტიფიკაციის პროგრამამ 18 თვეში 80-ზე მეტ ფერმაში GlobalG.A.P. გამოიწვია.", en: "Joint certification programme resulted in 80+ farms achieving GlobalG.A.P. within 18 months." } },
  { year: "2022", title: { ka: "VR ტურის პლატფორმა",      en: "VR Tour Platform"       }, desc: { ka: "გაეშვა ვირტუალური ფერმის ტურების პირველი ვერსია, ქართული მეხილეობის საერთაშორისოდ გაცნობისთვის.", en: "Launched first iteration of virtual farm tours, showcasing Georgian horticulture internationally." } },
  { year: "2025", title: { ka: "150+ წევრი",              en: "150+ Members"           }, desc: { ka: "ასოციაცია 150-ზე მეტ კომპანიას წარმოადგენს, რომლებიც 30-ზე მეტ ქვეყანაში ექსპორტირებენ.", en: "Association now represents 150+ companies exporting to 30+ countries worldwide." } },
];

export default function AboutPage() {
  const { lang, tr } = useApp();

  const values = [
    { icon: Target, title: tr("v_quality"),   desc: tr("v_quality_d") },
    { icon: Globe,  title: tr("v_market"),    desc: tr("v_market_d") },
    { icon: Users,  title: tr("v_community"), desc: tr("v_community_d") },
    { icon: Award,  title: tr("v_cert"),      desc: tr("v_cert_d") },
  ];

  const missionItems = [
    tr("about_m1"), tr("about_m2"), tr("about_m3"), tr("about_m4"), tr("about_m5"),
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, var(--green-bg), transparent)" }} />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest mb-3 block" style={{ color: "var(--green)" }}>
            {tr("about_page_label")}
          </span>
          <h1 className="text-5xl font-bold mb-5" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
            {tr("about_page_title")}
          </h1>
          <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--text-2)" }}>
            {tr("about_page_sub")}
          </p>
        </div>
      </section>

      {/* Mission / Stats */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid lg:grid-cols-3 gap-6 mb-16">
          {[
            { value: "150+",   label: tr("stat_members"),   sub: lang === "ka" ? "2025 წელს" : "Active members in 2025" },
            { value: "30+",    label: tr("stat_countries"), sub: tr("about_markets_s") },
            { value: "40K ha", label: tr("about_ha"),       sub: tr("about_ha_sub") },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl p-8 text-center border transition-colors card-glow"
              style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
            >
              <div className="text-5xl font-bold mb-2" style={{ color: "var(--green)" }}>{s.value}</div>
              <div className="font-semibold text-lg mb-1" style={{ color: "var(--text)" }}>{s.label}</div>
              <div className="text-sm" style={{ color: "var(--text-muted)" }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Mission */}
        <div className="grid lg:grid-cols-2 gap-10 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-5" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
              {tr("about_mission_title")}
            </h2>
            <p className="leading-relaxed mb-4" style={{ color: "var(--text-2)" }}>
              {tr("about_p1")}
            </p>
            <p className="leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {tr("about_p2")}
            </p>
          </div>
          <div className="space-y-3">
            {missionItems.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-xl p-4 border" style={{ background: "var(--bg-2)", borderColor: "var(--card-border)" }}>
                <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--green)" }} />
                <span className="text-sm" style={{ color: "var(--text-2)" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
            {tr("about_values")}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl p-6 border card-glow transition-all" style={{ background: "var(--card)", borderColor: "var(--card-border)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 border" style={{ background: "var(--green-bg)", borderColor: "var(--green-border)" }}>
                  <Icon className="w-5 h-5" style={{ color: "var(--green)" }} />
                </div>
                <h3 className="font-semibold mb-2" style={{ color: "var(--text)" }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div id="membership">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}>
            {tr("about_journey")}
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px hidden lg:block" style={{ background: "var(--green-border)" }} />
            <div className="space-y-6">
              {milestones.map((m, i) => (
                <div key={m.year} className={`flex gap-6 items-start ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                  <div className={`hidden lg:flex flex-1 ${i % 2 === 0 ? "justify-end" : "justify-start"}`}>
                    <div className="rounded-2xl p-5 max-w-sm border transition-colors" style={{ background: "var(--card)", borderColor: "var(--card-border)" }}>
                      <div className="font-bold text-lg mb-1" style={{ color: "var(--green)" }}>{m.year}</div>
                      <div className="font-semibold mb-2" style={{ color: "var(--text)" }}>{lang === "ka" ? m.title.ka : m.title.en}</div>
                      <p className="text-sm" style={{ color: "var(--text-muted)" }}>{lang === "ka" ? m.desc.ka : m.desc.en}</p>
                    </div>
                  </div>
                  <div className="hidden lg:flex w-4 h-4 rounded-full mt-6 shrink-0 relative z-10 border-2" style={{ background: "var(--green)", borderColor: "var(--green-light)" }} />
                  <div className="flex-1 lg:hidden rounded-2xl p-5 border" style={{ background: "var(--card)", borderColor: "var(--card-border)" }}>
                    <div className="font-bold text-lg mb-1" style={{ color: "var(--green)" }}>{m.year}</div>
                    <div className="font-semibold mb-2" style={{ color: "var(--text)" }}>{lang === "ka" ? m.title.ka : m.title.en}</div>
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>{lang === "ka" ? m.desc.ka : m.desc.en}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
