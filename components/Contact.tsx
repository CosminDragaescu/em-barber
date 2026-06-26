"use client";

import { Instagram, Facebook, MessageCircle, MapPin } from "lucide-react";
import { SITE } from "@/lib/site";
import { Reveal, MaskReveal } from "@/components/motion";
import Logo from "@/components/Logo";

const socials = [
  { icon: Instagram, label: "Instagram", href: SITE.instagram },
  { icon: MessageCircle, label: "WhatsApp", href: SITE.whatsapp },
  { icon: Facebook, label: "Facebook", href: SITE.facebook },
];

const mapsQuery = encodeURIComponent(SITE.mapsQuery);

export default function Contact() {
  return (
    <footer
      id="contact"
      className="relative min-h-[100svh] overflow-hidden rounded-t-[2rem] border-t border-white/10 bg-ink px-6 pt-16 shadow-[0_-30px_70px_-20px_rgba(0,0,0,0.8)] md:rounded-t-[2.5rem] md:px-12 md:pt-20"
    >
      <div className="mx-auto max-w-[100rem]">
        {/* Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 className="font-sans text-2xl font-semibold uppercase leading-[1.12] tracking-[0.04em] text-bone sm:text-4xl md:text-5xl">
            <MaskReveal lines={[<>Te așteptăm</>, <>în {SITE.city}</>]} />
          </h2>
        </div>

        {/* Map + info */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Google Maps (dark, monochrome) */}
          <Reveal>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-[16/10] w-full max-w-[440px] overflow-hidden rounded-xl border border-white/10"
            >
              <iframe
                title="Locație EM Barber pe Google Maps"
                src={`https://www.google.com/maps?q=${mapsQuery}&z=15&output=embed`}
                className="pointer-events-none h-full w-full"
                style={{ filter: "invert(0.92) hue-rotate(180deg) grayscale(0.4) contrast(0.95)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-ink/80 px-3 py-1.5 text-[10px] uppercase tracking-widest2 text-bone backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5" /> Deschide în Maps
              </span>
            </a>
          </Reveal>

          {/* Details */}
          <div className="flex flex-col justify-between gap-10">
            <div className="grid gap-10 sm:grid-cols-2">
              <Reveal>
                <h3 className="text-[10px] uppercase tracking-widest2 text-ash">
                  Locație
                </h3>
                <p className="mt-4 leading-relaxed text-bone/85">
                  {SITE.address}
                </p>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="mt-3 block text-sm text-ash transition-colors hover:text-bone"
                >
                  {SITE.phone}
                </a>
              </Reveal>

              <Reveal delay={0.08}>
                <h3 className="text-[10px] uppercase tracking-widest2 text-ash">
                  Program
                </h3>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {SITE.hours.map((h) => (
                    <li
                      key={h.day}
                      className="flex justify-between gap-4 text-bone/85"
                    >
                      <span>{h.day}</span>
                      <span className="text-ash">{h.value}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <h3 className="text-[10px] uppercase tracking-widest2 text-ash">
                Social
              </h3>
              <div className="mt-4 flex gap-5">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="text-ash transition-colors hover:text-bone"
                  >
                    <s.icon className="h-5 w-5" strokeWidth={1.4} />
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 self-start border-b border-bone/30 pb-2 text-sm uppercase tracking-widest2 text-bone transition-colors hover:border-bone"
              >
                Programează-te pe Mero
                <span className="transition-transform duration-500 ease-premium group-hover:translate-x-2">
                  ↗
                </span>
              </a>
            </Reveal>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/10 py-8 text-[10px] uppercase tracking-widest2 text-ash/60 sm:flex-row">
          <Logo size={13} />
          <p>
            © {new Date().getFullYear()} EM Barber · {SITE.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
