"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { X, Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut, Video } from "lucide-react";
import type { Scene, Hotspot } from "@/data/companies";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    pannellum: any;
  }
}

type VRViewerProps = {
  scenes: Scene[];
  companyName: string;
  youtubeUrl?: string;
  hotspots?: Hotspot[];
  onClose: () => void;
  lang: string;
};

export default function VRViewer({
  scenes, companyName, youtubeUrl, hotspots, onClose, lang,
}: VRViewerProps) {
  const containerRef   = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const viewerRef      = useRef<any>(null);
  const [loaded,        setLoaded]        = useState(false);
  const [fullscreen,    setFullscreen]    = useState(false);
  const [scriptsReady,  setScriptsReady]  = useState(false);
  const [currentScene,  setCurrentScene]  = useState(0);
  const [showYoutube,   setShowYoutube]   = useState(false);

  /* ── Load pannellum CSS + JS ── */
  useEffect(() => {
    if (!document.querySelector('link[href*="pannellum"]')) {
      const link = document.createElement("link");
      link.rel  = "stylesheet";
      link.href = "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css";
      document.head.appendChild(link);
    }
    if (!document.querySelector('script[src*="pannellum"]')) {
      const s = document.createElement("script");
      s.src     = "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js";
      s.onload  = () => setScriptsReady(true);
      document.body.appendChild(s);
    } else if (window.pannellum) {
      setScriptsReady(true);
    } else {
      const t = setInterval(() => { if (window.pannellum) { setScriptsReady(true); clearInterval(t); } }, 100);
      return () => clearInterval(t);
    }
  }, []);

  /* ── Init / reinit viewer when scene changes ── */
  const initViewer = useCallback(() => {
    if (!scriptsReady || !containerRef.current) return;
    if (viewerRef.current) {
      try { viewerRef.current.destroy(); } catch (_) { /* noop */ }
      viewerRef.current = null;
    }
    setLoaded(false);

    const scene = scenes[currentScene];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const hs = (hotspots ?? []).map((h): any => ({
      pitch: h.pitch,
      yaw:   h.yaw,
      type:  "info",
      text:  lang === "ka" ? h.textKa : h.text,
    }));

    viewerRef.current = window.pannellum.viewer(containerRef.current, {
      type:         "equirectangular",
      panorama:     scene.url,
      autoLoad:     true,
      autoRotate:   -2,
      compass:      true,
      showControls: false,   // ვიყენებთ custom controls
      hfov:         100,
      hotSpots:     hs,
    });

    viewerRef.current.on("load", () => setLoaded(true));
  }, [scriptsReady, currentScene, scenes, hotspots, lang]);

  useEffect(() => {
    initViewer();
    return () => {
      if (viewerRef.current) {
        try { viewerRef.current.destroy(); } catch (_) { /* noop */ }
        viewerRef.current = null;
      }
    };
  }, [initViewer]);

  /* ── Controls ── */
  const reset   = () => { viewerRef.current?.setPitch(0); viewerRef.current?.setYaw(0); viewerRef.current?.setHfov(100); };
  const zoomIn  = () => { if (viewerRef.current) viewerRef.current.setHfov(Math.max(30,  viewerRef.current.getHfov() - 10)); };
  const zoomOut = () => { if (viewerRef.current) viewerRef.current.setHfov(Math.min(120, viewerRef.current.getHfov() + 10)); };

  /* ── YouTube embed URL ── */
  const youtubeEmbed = youtubeUrl
    ? youtubeUrl.replace("watch?v=", "embed/").replace("youtu.be/", "www.youtube.com/embed/") + "?autoplay=1"
    : "";

  const iconBtn = "p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-30";

  return (
    /* z-[9999] — Leaflet-ის z-index-ზე (~700) მაღლა */
    <div
      className={`fixed z-[9999] flex flex-col shadow-2xl overflow-hidden ${
        fullscreen ? "inset-0 rounded-none" : "inset-4 sm:inset-8 lg:inset-16 rounded-2xl"
      }`}
      style={{ background: "#000", border: "1px solid rgba(255,255,255,0.1)" }}
    >
      {/* ── Top bar ── */}
      <div
        className="flex items-center justify-between px-4 py-3 shrink-0 border-b"
        style={{ background: "rgba(0,0,0,0.85)", borderColor: "rgba(255,255,255,0.08)" }}
      >
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#22c55e" }} />
          <span className="text-white font-semibold text-sm">{companyName} — 360° VR Tour</span>
          {scenes.length > 1 && (
            <span className="text-xs text-gray-500">
              {currentScene + 1}/{scenes.length} · {lang === "ka" ? scenes[currentScene].labelKa : scenes[currentScene].label}
            </span>
          )}
        </div>
        <div className="flex items-center gap-0.5">
          {youtubeUrl && (
            <button onClick={() => setShowYoutube(true)} className="p-2 rounded-lg transition-colors hover:bg-red-900/30" title="YouTube">
              <Video className="w-5 h-5" style={{ color: "#ff0000" }} />
            </button>
          )}
          <button onClick={reset}    disabled={!loaded} className={iconBtn} title={lang === "ka" ? "ხედის განახლება" : "Reset view"}>
            <RotateCcw className="w-4 h-4" />
          </button>
          <button onClick={zoomIn}   disabled={!loaded} className={iconBtn} title={lang === "ka" ? "გადიდება" : "Zoom in"}>
            <ZoomIn className="w-4 h-4" />
          </button>
          <button onClick={zoomOut}  disabled={!loaded} className={iconBtn} title={lang === "ka" ? "დაპატარავება" : "Zoom out"}>
            <ZoomOut className="w-4 h-4" />
          </button>
          <button onClick={() => setFullscreen(f => !f)} className={iconBtn} title={lang === "ka" ? "სრული ეკრანი" : "Fullscreen"}>
            {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button onClick={onClose} className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-900/20 transition-colors" title={lang === "ka" ? "დახურვა" : "Close"}>
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Panorama ── */}
      <div className="flex-1 relative">
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-black z-10">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-3"
                style={{ borderColor: "#16a34a", borderTopColor: "transparent" }} />
              <p className="text-gray-400 text-sm">{lang === "ka" ? "VR ვიუერის ჩატვირთვა…" : "Loading VR viewer…"}</p>
            </div>
          </div>
        )}
        <div ref={containerRef} className="w-full h-full" />
      </div>

      {/* ── Photo strip ── */}
      {scenes.length > 1 && (
        <div
          className="shrink-0 px-3 py-2.5 flex items-center gap-2 overflow-x-auto border-t"
          style={{ background: "rgba(0,0,0,0.85)", borderColor: "rgba(255,255,255,0.08)" }}
        >
          {scenes.map((scene, i) => (
            <button
              key={i}
              onClick={() => setCurrentScene(i)}
              className="shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all relative"
              style={{
                borderColor: i === currentScene ? "#22c55e" : "rgba(255,255,255,0.15)",
                opacity:     i === currentScene ? 1 : 0.55,
              }}
            >
              {scene.thumbnail ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={scene.thumbnail} alt={scene.label} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-center px-1"
                  style={{ background: "rgba(22,163,74,0.15)", fontSize: 10, color: i === currentScene ? "#22c55e" : "#9ca3af" }}>
                  {lang === "ka" ? scene.labelKa : scene.label}
                </div>
              )}
              {i === currentScene && (
                <div className="absolute inset-x-0 bottom-0 h-0.5" style={{ background: "#22c55e" }} />
              )}
            </button>
          ))}
        </div>
      )}

      {/* ── Bottom hints ── */}
      <div
        className="px-4 py-2 shrink-0 flex items-center justify-center gap-6 text-xs border-t"
        style={{ background: "rgba(0,0,0,0.7)", borderColor: "rgba(255,255,255,0.06)", color: "#666" }}
      >
        <span>🖱️ {lang === "ka" ? "გადაათრიეთ სანახავად" : "Drag to look around"}</span>
        <span>🔍 {lang === "ka" ? "Scroll გასადიდებლად" : "Scroll to zoom"}</span>
        <span>📱 {lang === "ka" ? "გიროსკოპი მხარდაჭერილია" : "Gyroscope supported"}</span>
      </div>

      {/* ── YouTube modal ── */}
      {showYoutube && (
        <div
          className="absolute inset-0 z-20 flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.88)" }}
          onClick={() => setShowYoutube(false)}
        >
          <div className="relative w-full max-w-3xl mx-6" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowYoutube(false)}
              className="absolute -top-10 right-0 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src={youtubeEmbed}
                className="w-full h-full"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
