import Link from "next/link";
import { MapPin, ChevronDown } from "lucide-react";
import { CAFE } from "@/data/cafe-data";

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 pt-24 pb-20"
    >
      {/* Background glows */}
      <div
        className="absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full blur-[120px] opacity-15 pointer-events-none bg-violet-600"
        aria-hidden
      />
      <div
        className="absolute -bottom-24 -right-24 w-[500px] h-[500px] rounded-full blur-[120px] opacity-15 pointer-events-none bg-cyan-500"
        aria-hidden
      />
      <div
        className="absolute top-[30%] right-[20%] w-[300px] h-[300px] rounded-full blur-[120px] opacity-[0.08] pointer-events-none bg-pink-500"
        aria-hidden
      />

      <div className="text-center max-w-[720px] relative z-10">
        <div className="inline-block px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-xs font-semibold text-violet-200 tracking-[0.2em] uppercase mb-6">
          Rooftop · Ranchi
        </div>

        <h1 className="font-outfit font-black text-[clamp(48px,10vw,88px)] leading-[0.95] tracking-[-0.03em] mb-5">
          <span className="bg-gradient-to-br from-white via-violet-200 to-violet-600 bg-clip-text text-transparent">
            HEAVEN
          </span>
        </h1>

        <p className="text-[clamp(16px,3vw,22px)] text-zinc-400 font-normal mb-10 leading-relaxed">
          {CAFE.tagline}
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-gradient-to-br from-violet-600 to-indigo-500 text-white py-3.5 px-8 rounded-full font-semibold text-[15px] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(124,58,237,0.4)]"
          >
            View Menu
          </Link>
          <a
            href={CAFE.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-transparent text-violet-200 border border-violet-500/40 py-3.5 px-8 rounded-full font-semibold text-[15px] transition-all hover:bg-violet-500/10 hover:border-violet-500 hover:-translate-y-0.5"
          >
            <MapPin className="w-4 h-4" />
            Get Directions
          </a>
        </div>

        <div className="mt-12 flex justify-center gap-10 flex-wrap">
          {CAFE.stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-outfit font-black text-2xl bg-gradient-to-br from-violet-200 to-cyan-500 bg-clip-text text-transparent">
                {s.number}
              </div>
              <div className="text-zinc-500 text-[13px] font-medium mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600 animate-bounce">
        <span className="text-[11px] tracking-[0.2em] uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </section>
  );
}
