import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { CAFE } from "@/data/cafe-data";

export function Footer() {
  return (
    <footer className="pt-16 pb-8 px-6 border-t border-white/[0.04]">
      <div className="max-w-[1000px] mx-auto">
        <div className="flex justify-between items-start flex-wrap gap-10 mb-12">
          <div>
            <div className="flex items-baseline gap-1.5 mb-3">
              <span className="font-outfit font-black text-2xl bg-gradient-to-br from-violet-200 to-violet-600 bg-clip-text text-transparent">
                HEAVEN
              </span>
              <span className="text-[11px] text-zinc-600 font-medium tracking-[0.2em]">
                LOUNGE & BAR
              </span>
            </div>
            <p className="text-zinc-600 text-sm max-w-[280px]">
              Elevate Your Night. Sip. Vibe. Repeat.
            </p>
          </div>
          <div className="flex gap-5 items-center">
            <a
              href={CAFE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 transition-colors hover:text-violet-200"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href={CAFE.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 transition-colors hover:text-violet-200"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href={CAFE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 transition-colors hover:text-green-500"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div
          className="h-px mb-6"
          style={{
            background: "linear-gradient(90deg, transparent, #7c3aed, #06b6d4, #7c3aed, transparent)",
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
  );
}
