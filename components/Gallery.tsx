"use client";

import Image from "next/image";
import { GALLERY } from "@/lib/site";
import { RevealGroup, RevealItem, MaskReveal } from "@/components/motion";

// Varied aspect ratios → asymmetric masonry rhythm.
const ASPECTS = [
  "aspect-[3/4]",
  "aspect-[4/5]",
  "aspect-[1/1]",
  "aspect-[4/5]",
  "aspect-[3/4]",
  "aspect-[4/3]",
];

export default function Gallery() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden rounded-t-[2rem] border-t border-white/10 bg-ink px-6 pb-16 pt-16 shadow-[0_-30px_70px_-20px_rgba(0,0,0,0.85)] md:rounded-t-[2.5rem] md:px-12 md:pt-20">
      <div className="mx-auto max-w-[100rem]">
        {/* Header */}
        <h2 className="font-sans text-2xl font-semibold uppercase leading-[1.12] tracking-[0.04em] text-bone sm:text-4xl md:text-5xl">
          <MaskReveal lines={[<>Lucrări care</>, <>vorbesc singure</>]} />
        </h2>

        {/* Masonry grid (CSS columns) */}
        <RevealGroup className="mt-10 [column-gap:1rem] sm:columns-2 md:mt-14 md:columns-3">
          {GALLERY.map((item, i) => (
            <RevealItem key={item.label} className="mb-4 break-inside-avoid">
              <figure
                className={`group relative ${ASPECTS[i % ASPECTS.length]} overflow-hidden rounded-xl bg-carbon`}
              >
                <div className="absolute inset-0 overflow-hidden">
                  <div className="h-full w-full grayscale transition-transform duration-[400ms] ease-premium group-hover:scale-[1.05] group-hover:grayscale-0">
                    {item.src ? (
                      <Image
                        src={item.src}
                        alt={item.label}
                        fill
                        sizes="(max-width: 768px) 50vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,#222226,#0e0e10)]" />
                        <div
                          className="absolute inset-0 opacity-[0.06]"
                          style={{
                            backgroundImage:
                              "repeating-linear-gradient(135deg, rgba(255,255,255,0.6) 0, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 14px)",
                          }}
                        />
                      </>
                    )}
                  </div>
                </div>
                {/* hover scrim + caption */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-[10px] uppercase tracking-widest2 text-bone">
                  <span className="translate-y-3 opacity-0 transition-all duration-500 ease-premium group-hover:translate-y-0 group-hover:opacity-100">
                    {item.label}
                  </span>
                  <span className="translate-y-3 opacity-0 transition-all delay-75 duration-500 ease-premium group-hover:translate-y-0 group-hover:opacity-100">
                    ↗
                  </span>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mt-6 text-[10px] uppercase tracking-widest2 text-ash/50">
          Placeholder — trimite pozele tale și le pun aici (alb-negru)
        </p>
      </div>
    </section>
  );
}
