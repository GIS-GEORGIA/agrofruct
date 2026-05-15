"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

export default function Footer() {
  const { tr } = useApp();

  const footerLinks = [
    {
      title: tr("footer_assoc"),
      links: [
        { label: tr("nav_about"),      href: "/about" },
        { label: tr("footer_members"), href: "/suppliers" },
        { label: tr("nav_news"),       href: "/news" },
        { label: tr("nav_contact"),    href: "/contact" },
      ],
    },
    {
      title: tr("nav_products"),
      links: [
        { label: tr("nav_apples"),     href: "/products#apples" },
        { label: tr("nav_grapes"),     href: "/products#grapes" },
        { label: tr("nav_mandarines"), href: "/products#mandarines" },
        { label: tr("nav_cherries"),   href: "/products#cherries" },
        { label: tr("nav_walnuts"),    href: "/products#walnuts" },
      ],
    },
    {
      title: tr("footer_services"),
      links: [
        { label: tr("nav_suppliers"),      href: "/suppliers" },
        { label: tr("nav_vr"),             href: "/vr-tour" },
        { label: tr("footer_membership"),  href: "/about#membership" },
        { label: tr("footer_certs"),       href: "/about#certs" },
      ],
    },
  ];

  return (
    <footer
      className="border-t mt-auto"
      style={{ background: "var(--bg-2)", borderColor: "var(--card-border)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                style={{ background: "var(--green)" }}
              >
                <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
              <div>
                <div className="font-bold text-base leading-tight" style={{ color: "var(--text)" }}>
                  GEOFRUCT
                </div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {tr("footer_assoc_name")}
                </div>
              </div>
            </Link>

            <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
              {tr("footer_desc")}
            </p>

            <div className="space-y-2 text-sm" style={{ color: "var(--text-muted)" }}>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--green)" }} />
                <span>გრიბოედოვის ქ. 7, თბილისი 0108, საქართველო</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" style={{ color: "var(--green)" }} />
                <a href="tel:+995322123456" className="hover:opacity-70 transition-opacity">+995 32 212 34 56</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" style={{ color: "var(--green)" }} />
                <a href="tel:+995599123456" className="hover:opacity-70 transition-opacity">+995 599 12 34 56</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" style={{ color: "var(--green)" }} />
                <a href="mailto:office@geofruct.ge" className="hover:opacity-70 transition-opacity">
                  office@geofruct.ge
                </a>
              </div>
            </div>

            {/* Social — plain links */}
            <div className="flex items-center gap-3 mt-5">
              {[
                { label: "FB",  title: "Facebook",  href: "#" },
                { label: "IG",  title: "Instagram", href: "#" },
                { label: "YT",  title: "YouTube",   href: "#" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  title={s.title}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-colors hover:opacity-70"
                  style={{
                    background: "var(--bg-3)",
                    borderColor: "var(--card-border)",
                    color: "var(--text-muted)",
                  }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4
                className="font-semibold text-sm mb-4 uppercase tracking-wider"
                style={{ color: "var(--text)" }}
              >
                {group.title}
              </h4>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-opacity hover:opacity-60"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderColor: "var(--card-border)" }}
        >
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © {new Date().getFullYear()} GeoFruct. {tr("footer_rights")}
          </p>
          <div
            className="text-xs px-3 py-1 rounded border"
            style={{
              color: "var(--text-muted)",
              borderColor: "var(--card-border)",
              background: "var(--bg-3)",
            }}
          >
            🇬🇪 Made in Georgia
          </div>
        </div>
      </div>
    </footer>
  );
}
