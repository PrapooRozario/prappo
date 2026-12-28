"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

interface LocationMapProps {
  lat: number;
  lng: number;
  zoom?: number;
  label?: string;
}

export function LocationMap({ lat, lng, zoom = 12, label }: LocationMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let map: import("leaflet").Map | null = null;
    let cancelled = false;

    (async () => {
      try {
        const L = (await import("leaflet")).default;
        if (cancelled || !el) return;

        map = L.map(el, {
          center: [lat, lng],
          zoom,
          zoomControl: false,
          scrollWheelZoom: false,
          dragging: false,
          doubleClickZoom: false,
          touchZoom: false,
          keyboard: false,
          attributionControl: false,
        });

        L.tileLayer(
          "https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png",
          { maxZoom: 19, subdomains: "abcd" }
        ).addTo(map);

        const pin = L.divIcon({
          className: "",
          html: `<div style="width:12px;height:12px;border-radius:9999px;background:#3B82F6;border:2px solid #F0F5FC;box-shadow:0 0 18px rgba(59,130,246,0.85);"></div>`,
          iconSize: [12, 12],
          iconAnchor: [6, 6],
        });

        L.marker([lat, lng], { icon: pin, title: label, keyboard: false }).addTo(map);
      } catch {
        // Fallback grid surface stays visible if Leaflet fails to load
      }
    })();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [lat, lng, zoom, label]);

  return (
    <div className="relative h-full w-full editorial-surface bg-[#081226]">
      <div
        ref={containerRef}
        className="absolute inset-0 h-full w-full"
        aria-label={label}
      />
    </div>
  );
}
