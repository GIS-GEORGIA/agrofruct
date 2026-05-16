"use client";

import { useEffect, useRef } from "react";

const OFFICE_LAT = 41.716908;
const OFFICE_LNG = 44.778705;

type LeafletMap = { remove: () => void };

export default function OfficeMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    let cancelled = false;

    import("leaflet").then((L) => {
      if (cancelled || !containerRef.current) return;

      // თუ container უკვე initialized-ია — გავასუფთავოთ
      const el = containerRef.current as HTMLElement & { _leaflet_id?: number };
      if (el._leaflet_id) delete el._leaflet_id;

      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl:       "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl:     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      const map = L.map(containerRef.current, {
        center: [OFFICE_LAT, OFFICE_LNG],
        zoom: 16,
        scrollWheelZoom: false,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      const icon = L.divIcon({
        html: `<div style="
          background:#16a34a;width:36px;height:36px;
          border-radius:50% 50% 50% 0;transform:rotate(-45deg);
          border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.3)
        "></div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        className: "",
      });

      L.marker([OFFICE_LAT, OFFICE_LNG], { icon })
        .addTo(map)
        .bindPopup(
          `<div style="font-family:sans-serif;padding:4px">
            <strong style="font-size:14px">GeoFruct</strong><br/>
            <span style="color:#6b7280;font-size:12px">გრიბოედოვის ქ. 7, თბილისი</span>
          </div>`,
          { offset: [0, -30] }
        )
        .openPopup();

      mapRef.current = map;
    });

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <>
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      <div ref={containerRef} style={{ height: "100%", width: "100%", borderRadius: "inherit" }} />
    </>
  );
}
