import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { MenuHighlights } from "@/components/sections/MenuHighlights";
import { Testimonials } from "@/components/sections/Testimonials";
import { Location } from "@/components/sections/Location";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200">
      <main>
        <Hero />
        <div
          className="h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, #7c3aed, #06b6d4, #7c3aed, transparent)",
          }}
        />
        <About />
        <div
          className="h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, #7c3aed, #06b6d4, #7c3aed, transparent)",
          }}
        />
        <MenuHighlights />
        <div
          className="h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, #7c3aed, #06b6d4, #7c3aed, transparent)",
          }}
        />
        <Testimonials />
        <div
          className="h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, #7c3aed, #06b6d4, #7c3aed, transparent)",
          }}
        />
        <Location />
        <div
          className="h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, #7c3aed, #06b6d4, #7c3aed, transparent)",
          }}
        />
        <Footer />
      </main>
    </div>
  );
}
