"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle } from "lucide-react";
import { CAFE } from "@/data/cafe-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={cn(
          "fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-[900px] px-6 py-2.5 rounded-full transition-all duration-400 ease-out",
          scrolled
            ? "bg-zinc-950/85 backdrop-blur-xl border border-violet-500/20 shadow-[0_4px_30px_rgba(124,58,237,0.15),0_0_60px_rgba(6,182,212,0.05)]"
            : "bg-transparent"
        )}
      >
        <div className="flex justify-between items-center">
          <Link
            href="/"
            className="flex items-baseline gap-1.5 cursor-pointer"
          >
            <span className="font-outfit font-black text-xl bg-gradient-to-br from-violet-200 to-violet-600 bg-clip-text text-transparent">
              HEAVEN
            </span>
            <span className="text-[11px] text-zinc-500 font-medium tracking-[0.2em] uppercase">
              Lounge & Bar
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-7">
            <Link
              href="/#hero"
              className="text-zinc-400 hover:text-violet-200 text-sm font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              href="/menu"
              className="text-zinc-400 hover:text-violet-200 text-sm font-medium transition-colors"
            >
              Menu
            </Link>
            <Link
              href="/#about"
              className="text-zinc-400 hover:text-violet-200 text-sm font-medium transition-colors"
            >
              About
            </Link>
            <Link
              href="/#location"
              className="text-zinc-400 hover:text-violet-200 text-sm font-medium transition-colors"
            >
              Visit
            </Link>
            <a
              href={CAFE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-br from-violet-600 to-indigo-500 text-white border-none py-2 px-5 rounded-full font-semibold text-[13px] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(124,58,237,0.4)]"
            >
              <MessageCircle className="w-4 h-4" />
              Chat Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden bg-transparent border-none text-zinc-200 cursor-pointer p-2"
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {mobileMenu && (
        <div className="fixed inset-0 z-40 bg-zinc-950/97 backdrop-blur-xl flex flex-col justify-center items-center gap-8 md:hidden">
          <Link
            href="/#hero"
            onClick={() => setMobileMenu(false)}
            className="text-zinc-200 font-outfit text-3xl font-bold tracking-tight"
          >
            Home
          </Link>
          <Link
            href="/menu"
            onClick={() => setMobileMenu(false)}
            className="text-zinc-200 font-outfit text-3xl font-bold tracking-tight"
          >
            Menu
          </Link>
          <Link
            href="/#about"
            onClick={() => setMobileMenu(false)}
            className="text-zinc-200 font-outfit text-3xl font-bold tracking-tight"
          >
            About
          </Link>
          <Link
            href="/#location"
            onClick={() => setMobileMenu(false)}
            className="text-zinc-200 font-outfit text-3xl font-bold tracking-tight"
          >
            Visit
          </Link>
          <a
            href={CAFE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenu(false)}
            className="inline-flex items-center gap-2 bg-gradient-to-br from-violet-600 to-indigo-500 text-white py-3.5 px-9 rounded-full font-semibold text-base mt-4 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(124,58,237,0.4)]"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
          </a>
        </div>
      )}
    </>
  );
}
