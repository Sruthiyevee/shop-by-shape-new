"use client";

import { useState, useEffect } from "react";
import { Sparkles, X, ChevronRight, ChevronLeft, Compass, Palette, ShoppingBag, Ruler, Shirt } from "lucide-react";
import { Button } from "./ui/button";

interface WalkthroughModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WalkthroughModal({ isOpen, onClose }: WalkthroughModalProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    if (dontShowAgain && typeof window !== "undefined") {
      localStorage.setItem("shop_by_shape_tour_seen", "true");
    }
    onClose();
  };

  const handleFinish = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("shop_by_shape_tour_seen", "true");
    }
    onClose();
  };

  const slides = [
    {
      title: "Welcome to Shop by Shape",
      subtitle: "Your AI-Powered Personal Fit & Color Stylist",
      icon: <Sparkles className="w-6 h-6 text-black" />,
      badgeColor: "bg-[#FFD83B]",
      content: (
        <div className="space-y-4">
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
            Finding clothes that look great shouldn&apos;t be a guessing game. <strong className="text-black font-black">Shop by Shape</strong> uses your unique body proportions and skin undertones to curate clothing that naturally flatters your silhouette and complexion.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="bg-[#FAF8F3] border-2 border-black rounded-2xl p-3.5 text-center flex flex-col items-center shadow-[3px_3px_0px_0px_#111111]">
              <div className="w-9 h-9 rounded-xl bg-[#FFD83B] border-2 border-black flex items-center justify-center text-black mb-2">
                <Ruler className="w-4 h-4" />
              </div>
              <span className="font-black text-black text-xs sm:text-sm">Shape Geometry</span>
              <p className="text-[11px] text-slate-600 mt-1 font-medium">Calculates your silhouette with quiz or tape</p>
            </div>
            <div className="bg-[#FAF8F3] border-2 border-black rounded-2xl p-3.5 text-center flex flex-col items-center shadow-[3px_3px_0px_0px_#111111]">
              <div className="w-9 h-9 rounded-xl bg-[#FF4D8D] border-2 border-black flex items-center justify-center text-white mb-2">
                <Palette className="w-4 h-4" />
              </div>
              <span className="font-black text-black text-xs sm:text-sm">Color Science</span>
              <p className="text-[11px] text-slate-600 mt-1 font-medium">Maps your undertone to 4 seasonal palettes</p>
            </div>
            <div className="bg-[#FAF8F3] border-2 border-black rounded-2xl p-3.5 text-center flex flex-col items-center shadow-[3px_3px_0px_0px_#111111]">
              <div className="w-9 h-9 rounded-xl bg-[#2563EB] border-2 border-black flex items-center justify-center text-white mb-2">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <span className="font-black text-black text-xs sm:text-sm">Verified Retail</span>
              <p className="text-[11px] text-slate-600 mt-1 font-medium">Direct buy links with verified INR (₹) prices</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Step 1: Discover Your Silhouette",
      subtitle: "Tailored algorithms for Women & Men",
      icon: <Shirt className="w-6 h-6 text-white" />,
      badgeColor: "bg-[#FF4D8D]",
      content: (
        <div className="space-y-4">
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
            First, toggle between <strong className="text-black font-black">Women&apos;s</strong> and <strong className="text-black font-black">Men&apos;s</strong> styling. You can choose how you prefer to determine your silhouette:
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3.5 bg-[#FAF8F3] border-2 border-black rounded-2xl shadow-[3px_3px_0px_0px_#111111]">
              <div className="w-8 h-8 rounded-xl bg-[#FFD83B] border-2 border-black text-black font-black flex items-center justify-center shrink-0 text-xs">
                A
              </div>
              <div>
                <h4 className="font-black text-black text-sm">Quick Assessment (Under 30 Seconds)</h4>
                <p className="text-xs text-slate-600 mt-0.5 font-medium">
                  No measuring tape required! Answer 2 simple visual questions about shoulder width, chest proportion, and waist definition.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3.5 bg-[#FAF8F3] border-2 border-black rounded-2xl shadow-[3px_3px_0px_0px_#111111]">
              <div className="w-8 h-8 rounded-xl bg-[#FF4D8D] border-2 border-black text-white font-black flex items-center justify-center shrink-0 text-xs">
                B
              </div>
              <div>
                <h4 className="font-black text-black text-sm">Exact Measurements (Tailoring Precision)</h4>
                <p className="text-xs text-slate-600 mt-0.5 font-medium">
                  Enter your bust/chest, waist, and hip inches. Our rules engine computes exact ratios for Hourglass, Pear, Trapezoid, Oval, etc.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Step 2: Unlock Your Seasonal Palette",
      subtitle: "Harmonize clothing colors with your skin undertone",
      icon: <Palette className="w-6 h-6 text-white" />,
      badgeColor: "bg-[#2563EB]",
      content: (
        <div className="space-y-4">
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
            Next, answer how your skin reacts to sun exposure without sunscreen. This reveals your natural melanin undertone:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-2xl bg-white border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-black text-black text-xs whitespace-nowrap">Summer (Cool)</span>
                <span className="text-[9px] bg-[#FAF8F3] border border-black px-2 py-0.5 rounded-full font-bold whitespace-nowrap shrink-0">Burns easily</span>
              </div>
              <div className="flex gap-1.5 mt-2.5">
                {["#A3C1AD", "#F4C2C2", "#B0C4DE", "#FFD700"].map((c, i) => (
                  <div key={i} className="w-6 h-6 rounded-lg border-2 border-black" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-black text-black text-xs whitespace-nowrap">Winter (Deep)</span>
                <span className="text-[9px] bg-[#FAF8F3] border border-black px-2 py-0.5 rounded-full font-bold whitespace-nowrap shrink-0">High contrast</span>
              </div>
              <div className="flex gap-1.5 mt-2.5">
                {["#000080", "#FF0000", "#000000", "#FF1493"].map((c, i) => (
                  <div key={i} className="w-6 h-6 rounded-lg border-2 border-black" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-black text-black text-xs whitespace-nowrap">Autumn (Warm)</span>
                <span className="text-[9px] bg-[#FAF8F3] border border-black px-2 py-0.5 rounded-full font-bold whitespace-nowrap shrink-0">Tans easily</span>
              </div>
              <div className="flex gap-1.5 mt-2.5">
                {["#8B4513", "#D2691E", "#FF8C00", "#556B2F"].map((c, i) => (
                  <div key={i} className="w-6 h-6 rounded-lg border-2 border-black" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-black text-black text-xs whitespace-nowrap">Spring (Bright)</span>
                <span className="text-[9px] bg-[#FAF8F3] border border-black px-2 py-0.5 rounded-full font-bold whitespace-nowrap shrink-0">Warm glow</span>
              </div>
              <div className="flex gap-1.5 mt-2.5">
                {["#00FF7F", "#FF69B4", "#00BFFF", "#FF4500"].map((c, i) => (
                  <div key={i} className="w-6 h-6 rounded-lg border-2 border-black" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Step 3: AI Stylist & Smart Shopping",
      subtitle: "Instant styling intelligence with direct verified purchase links",
      icon: <ShoppingBag className="w-6 h-6 text-black" />,
      badgeColor: "bg-[#FFD83B]",
      content: (
        <div className="space-y-4">
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
            Your results dashboard presents everything you need to upgrade your wardrobe with confidence:
          </p>
          <div className="space-y-2.5">
            <div className="flex items-start gap-2.5 text-xs text-slate-800 bg-[#FAF8F3] p-3 rounded-2xl border-2 border-black shadow-[2px_2px_0px_0px_#111111]">
              <Sparkles className="w-4 h-4 text-black shrink-0 mt-0.5" />
              <div>
                <strong className="text-black font-black">Personalized AI Stylist Notes:</strong> Dynamic tips on necklines, silhouettes, and proportions generated for your shape.
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-slate-800 bg-[#FAF8F3] p-3 rounded-2xl border-2 border-black shadow-[2px_2px_0px_0px_#111111]">
              <Compass className="w-4 h-4 text-black shrink-0 mt-0.5" />
              <div>
                <strong className="text-black font-black">Shop by Cut Badges:</strong> Click any recommended silhouette badge (e.g. A-Line, Wrap Dress, V-Neck) to browse curated items in that cut.
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-slate-800 bg-[#FAF8F3] p-3 rounded-2xl border-2 border-black shadow-[2px_2px_0px_0px_#111111]">
              <ShoppingBag className="w-4 h-4 text-black shrink-0 mt-0.5" />
              <div>
                <strong className="text-black font-black">Direct Retailer Checkout:</strong> Tap &quot;Buy on Myntra&quot; to open the live verified retailer product page, or copy the direct link with 1 click.
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-xl max-h-[90dvh] overflow-y-auto bg-white border-2 border-black shadow-[5px_5px_0px_0px_#111111] sm:shadow-[8px_8px_0px_0px_#111111] rounded-3xl p-5 sm:p-8 flex flex-col justify-between my-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="walkthrough-title"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between mb-4 border-b-2 border-black/10 pb-3 shrink-0">
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 text-[11px] sm:text-xs font-black rounded-full bg-[#FFD83B] border-2 border-black text-black">
              STEP {currentSlide + 1} OF {slides.length}
            </span>
            <span className="hidden xs:inline text-xs text-slate-500 font-bold uppercase tracking-wider">Interactive Guide</span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-white border-2 border-black hover:bg-[#FAF8F3] text-black flex items-center justify-center shadow-[2px_2px_0px_0px_#111111] transition-colors shrink-0"
            aria-label="Close walkthrough"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Slide Body */}
        <div className="space-y-4 py-1 sm:py-2 sm:min-h-[300px]">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl ${slides[currentSlide].badgeColor} border-2 border-black flex items-center justify-center shrink-0 shadow-[3px_3px_0px_0px_#111111]`}>
              {slides[currentSlide].icon}
            </div>
            <div>
              <h3 id="walkthrough-title" className="text-xl sm:text-2xl font-black text-black tracking-tight">
                {slides[currentSlide].title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                {slides[currentSlide].subtitle}
              </p>
            </div>
          </div>

          <div className="pt-2 animate-in fade-in duration-300">
            {slides[currentSlide].content}
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="pt-5 border-t-2 border-black/10 mt-4 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2.5 rounded-full border border-black transition-all duration-300 ${idx === currentSlide
                    ? "w-8 bg-[#FFD83B]"
                    : "w-2.5 bg-[#F3F1EB] hover:bg-slate-300"
                    }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <label className="flex items-center gap-1.5 text-xs text-slate-600 font-semibold cursor-pointer select-none">
              <input
                type="checkbox"
                checked={dontShowAgain}
                onChange={(e) => setDontShowAgain(e.target.checked)}
                className="rounded border-2 border-black text-[#FFD83B] focus:ring-black w-3.5 h-3.5"
              />
              <span>Don&apos;t show on startup</span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between gap-3">
            {currentSlide > 0 ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
                className="neo-btn-white px-5 py-2.5 flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
            ) : (
              <Button
                type="button"
                variant="ghost"
                onClick={handleClose}
                className="text-slate-500 hover:text-black font-bold text-xs"
              >
                Skip Tour
              </Button>
            )}

            {currentSlide < slides.length - 1 ? (
              <Button
                type="button"
                onClick={() => setCurrentSlide((prev) => Math.min(slides.length - 1, prev + 1))}
                className="neo-btn-yellow px-6 py-2.5 flex items-center gap-1.5"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                type="button"
                onClick={handleFinish}
                className="neo-btn-yellow px-6 py-2.5 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Start Styling Now!</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
