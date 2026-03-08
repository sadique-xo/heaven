import { Star } from "lucide-react";
import { REVIEWS } from "@/data/cafe-data";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 px-6 max-w-[1100px] mx-auto"
    >
      <div className="text-center mb-14">
        <p className="text-violet-500 text-[13px] font-semibold tracking-[0.3em] uppercase mb-3">
          Reviews
        </p>
        <h2 className="font-outfit font-extrabold text-[clamp(28px,5vw,42px)] tracking-[-0.02em]">
          What People Say
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {REVIEWS.map((r, i) => (
          <div
            key={i}
            className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-7 transition-all hover:border-violet-500/30 hover:shadow-[0_8px_40px_rgba(124,58,237,0.08)] hover:-translate-y-1"
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: r.rating }, (_, j) => (
                <Star
                  key={j}
                  className="w-3.5 h-3.5 fill-amber-500 text-amber-500"
                />
              ))}
            </div>
            <p className="text-sm leading-relaxed text-zinc-300 mb-5">
              &quot;{r.text}&quot;
            </p>
            <div className="flex justify-between items-center">
              <div className="font-semibold text-sm">{r.name}</div>
              <span className="text-[11px] text-zinc-500 px-2.5 py-0.5 rounded-full border border-white/[0.06]">
                {r.source}
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center mt-8 text-zinc-500 text-sm">
        4.3★ on Google & Justdial (500+ reviews)
      </p>
    </section>
  );
}
