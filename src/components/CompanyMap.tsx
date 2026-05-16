"use client";

import { useEffect, useRef } from "react";
import type { Company } from "@/data/companies";

type Props = { companies: Company[]; selected: string | null; onSelect: (id: string) => void; };

export default function CompanyMap({ companies, selected, onSelect }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapInstanceRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const markersRef = useRef<Record<string, any>>({});

  const makeIconHtml = (sel: boolean) =>
    `<div style="width:${sel?18:13}px;height:${sel?18:13}px;background:${sel?"#22c55e":"#16a34a"};border:2px solid ${sel?"#fff":"rgba(34,197,94,0.6)"};border-radius:50%;box-shadow:0 0 ${sel?10:4}px rgba(22,163,74,0.7);cursor:pointer;transition:all 0.2s"></div>`;

  useEffect(() => {
    if (!document.querySelector('link[href*="leaflet"]')) {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(css);
    }

    let cancelled = false;

    const init = async () => {
      if (!mapRef.current) return;
      const L = (await import("leaflet")).default;

      if (cancelled || !mapRef.current) return;

      // თუ container უკვე initialized-ია — გავასუფთავოთ
      const el = mapRef.current as HTMLElement & { _leaflet_id?: number };
      if (el._leaflet_id) delete el._leaflet_id;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl:       "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl:     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      // Georgia center: 42.0, 43.5, zoom 7
      const map = L.map(mapRef.current, { center: [42.0, 43.5], zoom: 7, zoomControl: true });

      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution: "© OpenStreetMap © CARTO", subdomains: "abcd", maxZoom: 19,
      }).addTo(map);

      mapInstanceRef.current = map;

      companies.forEach((c) => {
        const marker = L.marker([c.lat, c.lng], {
          icon: L.divIcon({ className: "", html: makeIconHtml(false), iconSize: [13, 13], iconAnchor: [6, 6] }),
          title: c.name,
        })
          .addTo(map)
          .bindTooltip(c.name, { permanent: false, direction: "top", className: "leaflet-tooltip-custom" })
          .on("click", () => onSelect(c.id));
        markersRef.current[c.id] = marker;
      });
    };

    init();
    return () => {
      cancelled = true;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markersRef.current = {};
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const update = async () => {
      if (!mapInstanceRef.current) return;
      const L = (await import("leaflet")).default;
      companies.forEach((c) => {
        const m = markersRef.current[c.id];
        if (!m) return;
        const sel = c.id === selected;
        const sz = sel ? 18 : 13;
        m.setIcon(L.divIcon({ className: "", html: makeIconHtml(sel), iconSize: [sz, sz], iconAnchor: [sz / 2, sz / 2] }));
        if (sel) mapInstanceRef.current.panTo([c.lat, c.lng], { animate: true, duration: 0.5 });
      });
    };
    update();
  }, [selected, companies]);

  return <div ref={mapRef} className="w-full h-full" />;
}
