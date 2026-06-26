"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "@/components/Logo";

/**
 * Cinematic intro: the EM monogram reveals over matte black, a thin white
 * line draws across, then the panel lifts to reveal the page.
 */
export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const lenis = (
      window as unknown as { lenis?: { stop: () => void; start: () => void } }
    ).lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";

    const t = setTimeout(() => {
      setDone(true);
      document.body.style.overflow = "";
      lenis?.start();
    }, 2500);

    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, filter: "blur(12px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Logo size={72} />
          </motion.div>

          <motion.div
            className="mt-9 h-px bg-bone/70"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 180, opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.7, ease: "easeInOut" }}
          />
          <motion.span
            className="mt-5 text-[10px] uppercase tracking-widest3 text-ash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.7 }}
          >
            Galați
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
