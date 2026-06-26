"use client";

import { motion } from "framer-motion";
import { SITE } from "@/lib/site";
import Logo from "@/components/Logo";
import MagneticButton from "@/components/MagneticButton";

export default function Hero() {
  return (
    <section className="relative h-full w-full overflow-hidden bg-ink">
      {/* ── Background video (footage de pe pista de drift) ── */}
      <div className="absolute inset-0">
        {/* Cinematic placeholder până pui /public/hero-bg.mp4 */}
        <div className="absolute inset-0 animate-kenburns bg-[radial-gradient(ellipse_at_50%_35%,#222226_0%,#141417_45%,#0c0c0e_100%)]" />
        <video
          className="absolute inset-0 h-full w-full object-cover grayscale"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={SITE.videoPoster ?? undefined}
        >
          <source src={SITE.videoSrc} type="video/mp4" />
        </video>

        {/* Overlay gradient: negru intens jos → transparent sus (video vizibil, text lizibil) */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 to-transparent" />
      </div>

      {/* ── Conținut ── */}
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.4, delay: 2.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Logo size={54} className="drop-shadow-[0_2px_30px_rgba(0,0,0,0.7)]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 3.3 }}
          className="mt-7 flex items-center gap-4 text-[10px] uppercase tracking-widest3 text-bone/60"
        >
          <span className="h-px w-8 bg-bone/40" />
          Frizerie premium · {SITE.city}
          <span className="h-px w-8 bg-bone/40" />
        </motion.div>

        {/* CTA principal — glassmorphism, focal point */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 3.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-11"
        >
          <MagneticButton
            href={SITE.bookingUrl}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/25 bg-white/10 px-10 py-4 text-sm font-medium uppercase tracking-widest2 text-bone shadow-[0_8px_40px_-12px_rgba(0,0,0,0.7)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-bone hover:text-ink hover:shadow-[0_0_45px_-6px_rgba(255,255,255,0.35)]"
          >
            <span className="relative z-10">Programează-te</span>
            <span className="relative z-10 transition-transform duration-500 ease-premium group-hover:translate-x-1">
              ↗
            </span>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
        className="absolute bottom-9 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest2 text-bone/50"
      >
        <motion.span
          animate={{ y: [0, 6, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="block"
        >
          Scroll ↓
        </motion.span>
      </motion.div>
    </section>
  );
}
