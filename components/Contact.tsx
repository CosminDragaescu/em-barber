"use client";

import Link from "next/link";
import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { SITE, LEGAL } from "@/lib/site";
import { Reveal, MaskReveal } from "@/components/motion";
import Logo from "@/components/Logo";
import MapEmbed from "@/components/MapEmbed";

const socials = [
  { icon: Instagram, label: "Instagram", href: SITE.instagram },
  { icon: MessageCircle, label: "WhatsApp", href: SITE.whatsapp },
  { icon: Facebook, label: "Facebook", href: SITE.facebook },
];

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
          {/* Google Maps — click to load (fără cookies până la consimțământ) */}
          <Reveal>
            <MapEmbed query={SITE.mapsQuery} />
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

        {/* Identitate firmă (cerință legală — Legea 365/2002) */}
        <div className="mt-16 border-t border-white/10 pt-8 text-[11px] leading-relaxed text-ash/60">
          {LEGAL.businessName} · CUI {LEGAL.cui} · {LEGAL.regCom}
          <br />
          Sediu: {LEGAL.registeredOffice}
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-6 border-t border-white/10 py-8 text-[10px] uppercase tracking-widest2 text-ash/60 sm:flex-row">
          <Logo size={13} />
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="/confidentialitate" className="transition-colors hover:text-bone">
              Confidențialitate
            </Link>
            <Link href="/termeni" className="transition-colors hover:text-bone">
              Termeni
            </Link>
            <span>© {new Date().getFullYear()} EM Barber · {SITE.city}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
