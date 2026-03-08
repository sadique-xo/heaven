import { CAFE } from "@/data/cafe-data";

export function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 max-w-[960px] mx-auto"
    >
      <div className="grid grid-cols-1 gap-12">
        <div>
          <p className="text-violet-500 text-[13px] font-semibold tracking-[0.3em] uppercase mb-3">
            Our Story
          </p>
          <h2 className="font-outfit font-extrabold text-[clamp(28px,5vw,42px)] tracking-[-0.02em] mb-5">
            Where Luxury Meets
            <br />
            <span className="bg-gradient-to-br from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              Nightlife
            </span>
          </h2>
          <p className="text-zinc-500 text-[15px] max-w-[480px] leading-relaxed">
            {CAFE.about}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CAFE.stats.map((s, i) => (
            <div
              key={i}
              className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-7 text-center transition-all hover:border-violet-500/30 hover:shadow-[0_8px_40px_rgba(124,58,237,0.08)] hover:-translate-y-1"
            >
              <div className="font-outfit font-black text-3xl text-violet-200">
                {s.number}
              </div>
              <div className="text-zinc-500 text-[13px] mt-1.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
