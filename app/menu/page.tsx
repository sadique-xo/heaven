"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { CAFE, MENU } from "@/data/cafe-data";
import { TypeIndicator } from "@/components/TypeIndicator";

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState(Object.keys(MENU)[0]);

  return (
    <div className="min-h-screen">
      <section className="pt-24 pb-20">
        <div className="text-center px-6 mb-10">
          <p className="text-violet-500 text-[13px] font-semibold tracking-[0.3em] uppercase mb-3">
            The Full Spread
          </p>
          <h2 className="font-outfit font-extrabold text-[clamp(28px,5vw,42px)] tracking-[-0.02em]">
            Our Menu
          </h2>
          <p className="text-zinc-500 text-[15px] max-w-[480px] mx-auto mt-3">
            Multicuisine · Sushi · Oriental · North Indian · Thai · Pizzas · Bar
            Bites
          </p>
        </div>

        {/* Sticky category tabs */}
        <div className="sticky top-0 z-20 bg-zinc-950/92 backdrop-blur-xl py-4 mb-8">
          <div className="flex gap-2 overflow-x-auto px-6 max-w-[1100px] mx-auto scrollbar-hide">
            {Object.keys(MENU).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-5 py-2 rounded-full text-[13px] font-medium whitespace-nowrap transition-all ${
                  activeTab === cat
                    ? "bg-gradient-to-br from-violet-600 to-indigo-500 text-white border-transparent"
                    : "bg-transparent text-zinc-400 border border-white/[0.08] hover:text-zinc-200 hover:border-violet-500/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu items */}
        <div className="max-w-[800px] mx-auto px-6">
          <h3 className="font-outfit font-bold text-2xl mb-2 text-violet-200">
            {activeTab}
          </h3>
          <div
            className="h-0.5 w-12 rounded-sm mb-6"
            style={{
              background: "linear-gradient(90deg, #7c3aed, #06b6d4)",
            }}
          />
          {MENU[activeTab].map((item, i) => (
            <div
              key={i}
              className="flex justify-between items-start py-4 border-b border-white/[0.04] transition-colors hover:bg-violet-500/5 px-2 -mx-2 rounded"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <TypeIndicator type={item.type} />
                  <span className="font-semibold text-[15px]">{item.name}</span>
                </div>
                <p className="text-zinc-500 text-[13px]">{item.desc}</p>
              </div>
              <div className="font-outfit font-bold text-[15px] text-violet-200 whitespace-nowrap ml-4">
                {item.price}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <a
            href={CAFE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-br from-violet-600 to-indigo-500 text-white py-3.5 px-9 rounded-full font-semibold text-[15px] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(124,58,237,0.4)]"
          >
            <MessageCircle className="w-5 h-5" />
            Order via WhatsApp
          </a>
          <div className="mt-4">
            <a
              href={CAFE.zomato}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 text-[13px] hover:text-zinc-400"
            >
              or order on Zomato →
            </a>
          </div>
        </div>
      </section>

      {/* Footer for menu page */}
      <footer className="pt-16 pb-8 px-6 border-t border-white/[0.04]">
        <div className="max-w-[1000px] mx-auto">
          <div
            className="h-px mb-6"
            style={{
              background:
                "linear-gradient(90deg, transparent, #7c3aed, #06b6d4, #7c3aed, transparent)",
            }}
          />
          <div className="flex justify-between items-center flex-wrap gap-3 text-xs text-zinc-700">
            <span>© 2025 Heaven - Lounge & Bar. All rights reserved.</span>
            <span>
              Created by{" "}
              <a
                href="https://sadique.co"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-500 font-semibold hover:underline"
              >
                Sadique
              </a>{" "}
              (sadique.co)
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
