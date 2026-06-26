"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE } from "@/lib/site";
import Logo from "@/components/Logo";
import { scrollToHash } from "@/components/SmoothScroll";

const links = [
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    scrollToHash(href);
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 2.7 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled ? "bg-ink/70 py-4 backdrop-blur-xl" : "py-6"
      }`}
    >
      <nav className="mx-auto flex max-w-[100rem] items-center justify-between px-6 md:px-12">
        <a href="#top" onClick={(e) => handleNav(e, "#top")} aria-label={SITE.name}>
          <Logo size={15} />
        </a>

        <ul className="hidden items-center gap-12 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => handleNav(e, l.href)}
                className="group relative text-[11px] uppercase tracking-widest2 text-ash transition-colors hover:text-bone"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-bone transition-all duration-500 ease-premium group-hover:w-full" />
              </a>
            </li>
          ))}
          <li>
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] uppercase tracking-widest2 text-bone underline decoration-bone/30 underline-offset-[6px] transition-colors hover:decoration-bone"
            >
              Programează-te
            </a>
          </li>
        </ul>

        <button
          aria-label="Meniu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-6 w-7 flex-col items-end justify-center gap-[5px] md:hidden"
        >
          <span
            className={`h-px bg-bone transition-all duration-300 ${
              open ? "w-6 translate-y-[3px] rotate-45" : "w-7"
            }`}
          />
          <span
            className={`h-px bg-bone transition-all duration-300 ${
              open ? "w-6 -translate-y-[3px] -rotate-45" : "w-5"
            }`}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-6">
              {[...links, { href: SITE.bookingUrl, label: "Programează-te" }].map(
                (l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={
                        l.href.startsWith("#")
                          ? (e) => handleNav(e, l.href)
                          : () => setOpen(false)
                      }
                      target={l.href.startsWith("#") ? undefined : "_blank"}
                      rel={l.href.startsWith("#") ? undefined : "noopener noreferrer"}
                      className="block py-3 font-sans text-2xl font-light text-bone transition-colors hover:text-ash"
                    >
                      {l.label}
                    </a>
                  </li>
                )
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
