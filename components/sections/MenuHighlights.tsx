"use client";

import Link from "next/link";
import { HIGHLIGHTS } from "@/data/cafe-data";

const TAG_COLORS: Record<string, string> = {
  Bestseller: "#a855f7",
  "Chef's Pick": "#6366f1",
  "Must Try": "#ec4899",
  "Fan Favorite": "#8b5cf6",
  Classic: "#64748b",
  New: "#06b6d4",
  Loaded: "#f59e0b",
  Popular: "#10b981",
};

export function MenuHighlights() {
  return (
    <section
      id="menu-highlights"
      className="py-24 px-6 max-w-[1100px] mx-auto"
    >
      <div className="text-center mb-14">
        <p className="text-violet-500 text-[13px] font-semibold tracking-[0.3em] uppercase mb-3">
          Fan Favorites
        </p>
        <h2 className="font-outfit font-extrabold text-[clamp(28px,5vw,42px)] tracking-[-0.02em]">
          What&apos;s Good
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {HIGHLIGHTS.map((item, i) => (
          <div
            key={i}
            className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 flex flex-col gap-3 transition-all hover:border-violet-500/30 hover:shadow-[0_8px_40px_rgba(124,58,237,0.08)] hover:-translate-y-1"
          >
            <div className="flex justify-between items-start">
              <span
                className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                style={{
                  background: `${TAG_COLORS[item.tag] || "#a855f7"}22`,
                  color: TAG_COLORS[item.tag] || "#a855f7",
                }}
              >
                {item.tag}
              </span>
              <span className="font-outfit font-bold text-lg text-violet-200">
                ₹{item.price}
              </span>
            </div>
            <h3 className="font-outfit font-bold text-[17px]">{item.name}</h3>
            <p className="text-zinc-500 text-[13px] leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          href="/menu"
          className="inline-flex items-center bg-gradient-to-br from-violet-600 to-indigo-500 text-white py-3.5 px-9 rounded-full font-semibold transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(124,58,237,0.4)]"
        >
          View Full Menu
        </Link>
      </div>
    </section>
  );
}
