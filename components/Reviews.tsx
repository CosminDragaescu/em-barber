"use client";

import { Star } from "lucide-react";
import { REVIEWS, RATING, SITE } from "@/lib/site";
import { Reveal, RevealGroup, RevealItem, MaskReveal } from "@/components/motion";

export default function Reviews() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden rounded-t-[2rem] border-t border-white/10 bg-carbon px-6 py-20 shadow-[0_-30px_70px_-20px_rgba(0,0,0,0.85)] md:rounded-t-[2.5rem] md:px-12 md:py-24">
      <div className="mx-auto w-full max-w-[100rem]">
        {/* Header: title + aggregate rating */}
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-sans text-2xl font-semibold uppercase leading-[1.12] tracking-[0.04em] text-bone sm:text-4xl md:text-5xl">
              <MaskReveal lines={[<>Ce spun</>, <>clienții</>]} />
            </h2>
          </div>

          <Reveal delay={0.1}>
            <div className="flex items-end gap-5">
              <span className="font-sans text-5xl font-semibold leading-none tracking-tight text-bone md:text-6xl">
                {RATING.score}
              </span>
              <div className="pb-1">
                <div className="flex gap-1 text-bone">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-2 text-[11px] uppercase tracking-widest2 text-ash">
                  {RATING.count} evaluări
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Masonry of unequal cards, staggered reveal */}
        <RevealGroup className="mt-14 [column-gap:1rem] sm:columns-2 lg:columns-3">
          {REVIEWS.map((r, i) => (
            <RevealItem key={i} className="mb-4 break-inside-avoid">
              <figure className="rounded-2xl border border-white/10 bg-onyx/60 p-7 transition-colors duration-300 hover:border-white/25">
                <div className="flex gap-1 text-bone">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3 w-3 fill-current" strokeWidth={0} />
                  ))}
                </div>
                <blockquote className="mt-5 text-[15px] leading-relaxed text-bone/90">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-6 text-[11px] uppercase tracking-widest2 text-ash">
                  {r.name}
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal>
          <a
            href={SITE.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-3 text-[11px] uppercase tracking-widest2 text-ash transition-colors hover:text-bone"
          >
            Vezi toate recenziile pe Mero
            <span className="transition-transform duration-500 ease-premium group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
