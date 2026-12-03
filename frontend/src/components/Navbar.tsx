"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, BookOpen, RotateCcw, Zap } from "lucide-react";
import { WalkthroughModal } from "./WalkthroughModal";

export function Navbar() {
  const [isTourOpen, setIsTourOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Only auto-trigger on the root page for first-time visitors
    if (pathname === "/" && typeof window !== "undefined") {
      const hasSeenTour = localStorage.getItem("shop_by_shape_tour_seen");
      if (!hasSeenTour) {
        const timer = setTimeout(() => {
          setIsTourOpen(true);
        }, 600);
        return () => clearTimeout(timer);
      }
    }
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FAF8F3]/90 backdrop-blur-md border-b border-black/10">
        <div className="container mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Logo */}
          <Link href="/" className="hover:opacity-90 transition-opacity flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#FFD83B] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_#111111]">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black fill-black" />
            </span>
            <span className="text-base sm:text-xl font-black tracking-tight text-black flex items-center gap-1">
              <span>Shop</span>
              <span className="bg-[#FFD83B] border-2 border-black rounded-lg px-1.5 sm:px-2 py-0.5 text-xs sm:text-base shadow-[2px_2px_0px_0px_#111111]">
                by Shape
              </span>
            </span>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-700">
            <Link
              href="/how-it-works"
              className={`flex items-center gap-1.5 hover:text-black transition-colors ${
                pathname === "/how-it-works" ? "text-black font-bold underline decoration-[#FFD83B] decoration-2 underline-offset-4" : ""
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>How It Works</span>
            </Link>
            <Link
              href="/how-it-works#body-types"
              className="hover:text-black transition-colors"
            >
              Body Types Guide
            </Link>
            <Link
              href="/how-it-works#color-analysis"
              className="hover:text-black transition-colors"
            >
              Color Analysis
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <Link
              href="/how-it-works"
              className="md:hidden flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white border-2 border-black text-[11px] font-bold shadow-[2px_2px_0px_0px_#111111]"
            >
              <BookOpen className="w-3 h-3" />
              <span>Guide</span>
            </Link>

            {/* Quick Tour Trigger */}
            <button
              type="button"
              onClick={() => setIsTourOpen(true)}
              className="flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-black bg-[#FFD83B] hover:bg-[#FACC15] text-black border-2 border-black shadow-[2px_2px_0px_0px_#111111] hover:shadow-[1px_1px_0px_0px_#111111] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
              id="open-tour-button"
            >
              <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-black" />
              <span>Quick Tour</span>
            </button>

            {pathname === "/results" && (
              <Link
                href="/"
                className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-white border-2 border-black shadow-[2px_2px_0px_0px_#111111] hover:bg-[#FAF8F3] transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Retake</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Interactive Walkthrough Modal */}
      <WalkthroughModal isOpen={isTourOpen} onClose={() => setIsTourOpen(false)} />
    </>
  );
}
