"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

/**
 * "Click to load" Google Maps. Nothing from Google loads (and no Google
 * cookies are set) until the user explicitly taps — so the site needs no
 * cookie-consent banner.
 */
export default function MapEmbed({ query }: { query: string }) {
  const [loaded, setLoaded] = useState(false);
  const q = encodeURIComponent(query);

  return (
    <div className="relative aspect-[16/10] w-full max-w-[440px] overflow-hidden rounded-xl border border-white/10">
      {loaded ? (
        <iframe
          title="Locație EM Barber pe Google Maps"
          src={`https://www.google.com/maps?q=${q}&z=15&output=embed`}
          className="h-full w-full"
          style={{ filter: "invert(0.92) hue-rotate(180deg) grayscale(0.4) contrast(0.95)" }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <button
          onClick={() => setLoaded(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_50%_40%,#1c1c21,#0e0e10)] text-center"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-bone transition-colors group-hover:border-white/40">
            <MapPin className="h-5 w-5" strokeWidth={1.5} />
          </span>
          <span className="text-[11px] uppercase tracking-widest2 text-bone">
            Apasă pentru a încărca harta
          </span>
          <span className="max-w-[240px] text-[10px] leading-relaxed text-ash/70">
            Harta folosește Google Maps. Apăsând, ești de acord cu încărcarea
            conținutului Google.
          </span>
        </button>
      )}

      <a
        href={`https://www.google.com/maps/search/?api=1&query=${q}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 bg-ink/80 px-3 py-1.5 text-[10px] uppercase tracking-widest2 text-bone backdrop-blur-sm transition-colors hover:text-white"
      >
        Deschide în Maps
      </a>
    </div>
  );
}
