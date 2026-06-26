import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Grain from "@/components/Grain";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";

/**
 * Stacking-panel layout: each section is sticky and the next slides up over
 * it with a rounded top edge — the "page flips to the next" feel on scroll.
 */
export default function Home() {
  return (
    <SmoothScroll>
      <Preloader />
      <Grain />
      <Navbar />
      <main className="relative bg-ink">
        <div className="sticky top-0 z-[1] h-[100svh] overflow-hidden">
          <Hero />
        </div>
        <div className="sticky top-0 z-[2]">
          <Gallery />
        </div>
        <div className="sticky top-0 z-[3]">
          <Reviews />
        </div>
        <div className="relative z-[4]">
          <Contact />
        </div>
      </main>
    </SmoothScroll>
  );
}
