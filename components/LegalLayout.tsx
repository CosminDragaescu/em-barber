import Link from "next/link";
import Logo from "@/components/Logo";

export default function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-ink px-6 py-14 md:px-12">
      <div className="mx-auto max-w-3xl">
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <Link href="/" aria-label="EM Barber">
            <Logo size={15} />
          </Link>
          <Link
            href="/"
            className="text-[11px] uppercase tracking-widest2 text-ash transition-colors hover:text-bone"
          >
            ← Înapoi la site
          </Link>
        </header>

        <h1 className="mt-12 font-sans text-3xl font-semibold uppercase tracking-[0.03em] text-bone sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-[11px] uppercase tracking-widest2 text-ash">
          Ultima actualizare: {updated}
        </p>

        <div
          className="mt-10 space-y-5 text-sm leading-relaxed text-bone/75 [&_a]:text-bone [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-2 [&_h2]:mt-10 [&_h2]:text-xs [&_h2]:uppercase [&_h2]:tracking-widest2 [&_h2]:text-ash [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-bone"
        >
          {children}
        </div>

        <footer className="mt-16 border-t border-white/10 pt-6 text-[11px] text-ash/50">
          Acest document este un model informativ și nu constituie consultanță
          juridică. Pentru conformitate deplină, verifică-l cu un specialist.
        </footer>
      </div>
    </main>
  );
}
