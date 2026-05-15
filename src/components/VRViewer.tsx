"use client";

import { useEffect, useRef, useState } from "react";
import { X, Maximize2, Minimize2, RotateCcw } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    pannellum: any;
  }
}

type VRViewerProps = {
  panoramaUrl: string;
  companyName: string;
  onClose: () => void;
};

export default function VRViewer({ panoramaUrl, companyName, onClose }: VRViewerProps) {
  const { tr } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const viewerRef = useRef<any>(null);
  const [loaded, setLoaded] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [scriptsReady, setScriptsReady] = useState(false);

  useEffect(() => {
    if (!document.querySelector('link[href*="pannellum"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css";
      document.head.appendChild(link);
    }
    if (!document.querySelector('script[src*="pannellum"]')) {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js";
      script.onload = () => setScriptsReady(true);
      document.body.appendChild(script);
    } else if (window.pannellum) {
      setScriptsReady(true);
    } else {
      const check = setInterval(() => {
        if (window.pannellum) { setScriptsReady(true); clearInterval(check); }
      }, 100);
      return () => clearInterval(check);
    }
  }, []);

  useEffect(() => {
    if (!scriptsReady || !containerRef.current) return;
    viewerRef.current = window.pannellum.viewer(containerRef.current, {
      type: "equirectangular",
      panorama: panoramaUrl,
      autoLoad: true,
      autoRotate: -2,
      compass: true,
      showControls: true,
      hfov: 100,
    });
    setLoaded(true);
    return () => {
      if (viewerRef.current) { try { viewerRef.current.destroy(); } catch (_) { /* noop */ } }
    };
  }, [scriptsReady, panoramaUrl]);

  return (
    <div
      className={`fixed z-50 flex flex-col shadow-2xl overflow-hidden ${fullscreen ? "inset-0 rounded-none" : "inset-4 sm:inset-8 lg:inset-16 rounded-2xl"}`}
      style={{ background: "#000", border: "1px solid var(--card-border)" }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 shrink-0 border-b" style={{ background: "rgba(0,0,0,0.8)", borderColor: "rgba(255,255,255,0.1)" }}>
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--green)" }} />
          <span className="text-white font-semibold text-sm">{companyName} — 360° VR Tour</span>
        </div>
        <div className="flex items-center gap-1">
          {loaded && (
            <button onClick={() => { viewerRef.current?.setPitch(0); viewerRef.current?.setYaw(0); viewerRef.current?.setHfov(100); }}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors" title={tr("vr_reset")}>
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
          <button onClick={() => setFullscreen(f => !f)}
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors" title={tr("vr_fullscreen")}>
            {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button onClick={onClose}
            className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-900/20 transition-colors" title={tr("vr_close")}>
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 relative">
        {!scriptsReady && (
          <div className="absolute inset-0 flex items-center justify-center bg-black">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-3" style={{ borderColor: "var(--green)", borderTopColor: "transparent" }} />
              <p className="text-gray-400 text-sm">{tr("vr_loading")}</p>
            </div>
          </div>
        )}
        <div ref={containerRef} className="w-full h-full" />
      </div>

      <div className="px-4 py-2.5 shrink-0 flex items-center justify-center gap-6 text-xs border-t" style={{ background: "rgba(0,0,0,0.6)", borderColor: "rgba(255,255,255,0.08)", color: "#888" }}>
        <span>{tr("vr_drag")}</span>
        <span>{tr("vr_scroll")}</span>
        <span>{tr("vr_gyro")}</span>
      </div>
    </div>
  );
}
