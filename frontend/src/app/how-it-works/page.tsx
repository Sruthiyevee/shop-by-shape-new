import Link from "next/link";
import { Sparkles, Ruler, Palette, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "How It Works - Shop by Shape Guide",
  description: "Learn how Shop by Shape uses body geometry and seasonal color analysis to curate your wardrobe.",
};

export default function HowItWorksPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-14 pb-24 animate-in fade-in duration-500">
      {/* Hero Section */}
      <div className="text-center space-y-5 pt-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-black text-black text-[11px] font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#111111]">
          <Sparkles className="w-3.5 h-3.5 text-[#FF4D8D]" />
          <span>User Walkthrough &amp; Styling Encyclopedia</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-black leading-tight">
          How{" "}
          <span className="inline-block bg-[#FFD83B] border-2 border-black rounded-2xl px-3.5 py-0.5 shadow-[4px_4px_0px_0px_#111111] -rotate-1 mx-1">
            Shop by Shape
          </span>{" "}
          Works
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto font-medium">
          Dressing with confidence begins with understanding your natural proportions and coloring. Discover the science behind our recommendations.
        </p>
      </div>

      {/* 3-Step Process Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="neo-card p-6 flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-2xl bg-[#FFD83B] border-2 border-black text-black font-black text-lg flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_#111111]">
              1
            </div>
            <h3 className="text-lg font-black text-black mb-2">Identify Silhouette</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Take our 30-second visual quiz or input bust, waist, and hip inches. We classify your shape against certified tailoring geometry.
            </p>
          </div>
          <div className="mt-6 pt-3 border-t border-black/10 flex items-center gap-2 text-xs font-black text-black">
            <Ruler className="w-4 h-4" />
            <span>Women &amp; Men Silhouettes</span>
          </div>
        </div>

        <div className="neo-card p-6 flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-2xl bg-[#FF4D8D] border-2 border-black text-white font-black text-lg flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_#111111]">
              2
            </div>
            <h3 className="text-lg font-black text-black mb-2">Color Undertone</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              A single sun-reaction test diagnoses whether your melanin undertone is Cool, Warm, or Neutral, assigning your seasonal palette.
            </p>
          </div>
          <div className="mt-6 pt-3 border-t border-black/10 flex items-center gap-2 text-xs font-black text-black">
            <Palette className="w-4 h-4 text-[#FF4D8D]" />
            <span>4 Seasonal Harmony Palettes</span>
          </div>
        </div>

        <div className="neo-card p-6 flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-2xl bg-[#2563EB] border-2 border-black text-white font-black text-lg flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_#111111]">
              3
            </div>
            <h3 className="text-lg font-black text-black mb-2">Curated Wardrobe</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Groq AI crafts custom stylist rules, highlights flattering cuts, and links to verified retail items with direct checkout.
            </p>
          </div>
          <div className="mt-6 pt-3 border-t border-black/10 flex items-center gap-2 text-xs font-black text-black">
            <ShoppingBag className="w-4 h-4 text-[#2563EB]" />
            <span>Verified Retailer Links</span>
          </div>
        </div>
      </div>

      {/* Deep Dive 1: Women's Silhouette Guide */}
      <div id="body-types" className="neo-card p-6 sm:p-9 space-y-6 scroll-mt-24">
        <div className="flex items-center gap-3 border-b-2 border-black/10 pb-4">
          <span className="w-10 h-10 rounded-xl bg-[#FFD83B] border-2 border-black flex items-center justify-center text-xl shadow-[2px_2px_0px_0px_#111111]">
            👩
          </span>
          <div>
            <h2 className="text-2xl font-black text-black">Women&apos;s Silhouette Archetypes</h2>
            <p className="text-xs text-slate-600 font-medium">How different body shapes balance visual proportions</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#FAF8F3] border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
            <h4 className="font-black text-black text-base mb-1">Hourglass</h4>
            <p className="text-xs text-slate-600 mb-2 font-medium">Bust and hips are roughly equal with a clearly defined waist.</p>
            <div className="text-[11px] text-black space-y-1">
              <p><strong>Flattering:</strong> Wrap dresses, high-waisted trousers, fitted tops, V-necks.</p>
              <p className="text-slate-500"><strong>Avoid:</strong> Shapeless boxy cuts that hide the natural waist.</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F3] border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
            <h4 className="font-black text-black text-base mb-1">Pear (Triangle)</h4>
            <p className="text-xs text-slate-600 mb-2 font-medium">Hips are wider than the bust and shoulders, with a defined waist.</p>
            <div className="text-[11px] text-black space-y-1">
              <p><strong>Flattering:</strong> A-line skirts, structured shoulder pads, boatneck tops.</p>
              <p className="text-slate-500"><strong>Avoid:</strong> Low-rise skinny jeans or clingy bottoms with hip pockets.</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F3] border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
            <h4 className="font-black text-black text-base mb-1">Rectangle (Athletic)</h4>
            <p className="text-xs text-slate-600 mb-2 font-medium">Shoulders, bust, and hips are fairly uniform with subtle waist curves.</p>
            <div className="text-[11px] text-black space-y-1">
              <p><strong>Flattering:</strong> Belts, peplum tops, sweetheart necklines, pleated skirts.</p>
              <p className="text-slate-500"><strong>Avoid:</strong> Straight tubular shift dresses without accessories.</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F3] border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
            <h4 className="font-black text-black text-base mb-1">Inverted Triangle</h4>
            <p className="text-xs text-slate-600 mb-2 font-medium">Shoulders and chest are distinctly broader than the hips and waist.</p>
            <div className="text-[11px] text-black space-y-1">
              <p><strong>Flattering:</strong> V-necklines, wide-leg trousers, skater skirts, peplum bottoms.</p>
              <p className="text-slate-500"><strong>Avoid:</strong> Shoulder pads, boatnecks, or heavy shoulder embellishments.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Deep Dive 2: Men's Silhouette Guide */}
      <div className="neo-card p-6 sm:p-9 space-y-6">
        <div className="flex items-center gap-3 border-b-2 border-black/10 pb-4">
          <span className="w-10 h-10 rounded-xl bg-[#FFD83B] border-2 border-black flex items-center justify-center text-xl shadow-[2px_2px_0px_0px_#111111]">
            👨
          </span>
          <div>
            <h2 className="text-2xl font-black text-black">Men&apos;s Silhouette Archetypes</h2>
            <p className="text-xs text-slate-600 font-medium">Tailoring principles for modern menswear</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-[#FAF8F3] border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
            <h4 className="font-black text-black text-sm mb-1">Trapezoid</h4>
            <p className="text-xs text-slate-600 mb-2 font-medium">Broad shoulders tapering smoothly into a proportionate waist.</p>
            <p className="text-[11px] text-black"><strong>Best:</strong> Tailored slim-fit suits, straight cut trousers, polo shirts.</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F3] border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
            <h4 className="font-black text-black text-sm mb-1">Inverted Triangle (V-Taper)</h4>
            <p className="text-xs text-slate-600 mb-2 font-medium">Very athletic broad shoulders with a narrow, lean waist.</p>
            <p className="text-[11px] text-black"><strong>Best:</strong> Slim fit stretch shirts, unstructured blazers, straight denim.</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F3] border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
            <h4 className="font-black text-black text-sm mb-1">Rectangle</h4>
            <p className="text-xs text-slate-600 mb-2 font-medium">Shoulders, waist, and hips align in a straight column.</p>
            <p className="text-[11px] text-black"><strong>Best:</strong> Layered jackets, structured blazers, horizontal chest panels.</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F3] border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
            <h4 className="font-black text-black text-sm mb-1">Triangle</h4>
            <p className="text-xs text-slate-600 mb-2 font-medium">Narrower shoulders with broader waist and hips.</p>
            <p className="text-[11px] text-black"><strong>Best:</strong> Structured shoulder jackets, dark trousers, vertical stripes.</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F3] border-2 border-black shadow-[3px_3px_0px_0px_#111111] sm:col-span-2">
            <h4 className="font-black text-black text-sm mb-1">Oval</h4>
            <p className="text-xs text-slate-600 mb-2 font-medium">Fuller midsection with narrower shoulders and limbs.</p>
            <p className="text-[11px] text-black"><strong>Best:</strong> Dark monochrome tones, unbuttoned outer layers, vertical draping, straight trousers.</p>
          </div>
        </div>
      </div>

      {/* Deep Dive 3: Seasonal Color Science */}
      <div id="color-analysis" className="neo-card p-6 sm:p-9 space-y-6 scroll-mt-24">
        <div className="flex items-center gap-3 border-b-2 border-black/10 pb-4">
          <div className="w-10 h-10 rounded-xl bg-[#FF4D8D] border-2 border-black flex items-center justify-center text-white shadow-[2px_2px_0px_0px_#111111]">
            <Palette className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-black">Seasonal Color Analysis</h2>
            <p className="text-xs text-slate-600 font-medium">Why your skin undertone makes colors pop or look washed out</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#FAF8F3] border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
            <div className="flex items-center justify-between mb-1">
              <h4 className="font-black text-black text-base">Summer Palette (Cool)</h4>
              <span className="text-[10px] bg-white border border-black text-black font-black px-2.5 py-0.5 rounded-full">Burns in Sun</span>
            </div>
            <p className="text-xs text-slate-600 mb-3 font-medium">Soft, muted, and cool tones complement pink or bluish undertones.</p>
            <div className="flex gap-2">
              {["#A3C1AD", "#F4C2C2", "#B0C4DE", "#FFD700", "#FFB6C1"].map((c, i) => (
                <div key={i} className="flex-1 h-8 rounded-lg border-2 border-black" style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F3] border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
            <div className="flex items-center justify-between mb-1">
              <h4 className="font-black text-black text-base">Winter Palette (Deep)</h4>
              <span className="text-[10px] bg-white border border-black text-black font-black px-2.5 py-0.5 rounded-full">High Contrast</span>
            </div>
            <p className="text-xs text-slate-600 mb-3 font-medium">Vivid jewel tones and sharp contrast between hair, eyes, and skin.</p>
            <div className="flex gap-2">
              {["#000080", "#FF0000", "#FFFFFF", "#000000", "#FF1493"].map((c, i) => (
                <div key={i} className="flex-1 h-8 rounded-lg border-2 border-black" style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F3] border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
            <div className="flex items-center justify-between mb-1">
              <h4 className="font-black text-black text-base">Autumn Palette (Warm)</h4>
              <span className="text-[10px] bg-white border border-black text-black font-black px-2.5 py-0.5 rounded-full">Tans Easily</span>
            </div>
            <p className="text-xs text-slate-600 mb-3 font-medium">Rich, warm, and earthy hues reflecting golden undertones.</p>
            <div className="flex gap-2">
              {["#8B4513", "#D2691E", "#FF8C00", "#556B2F", "#8B0000"].map((c, i) => (
                <div key={i} className="flex-1 h-8 rounded-lg border-2 border-black" style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F3] border-2 border-black shadow-[3px_3px_0px_0px_#111111]">
            <div className="flex items-center justify-between mb-1">
              <h4 className="font-black text-black text-base">Spring Palette (Bright)</h4>
              <span className="text-[10px] bg-white border border-black text-black font-black px-2.5 py-0.5 rounded-full">Golden Glow</span>
            </div>
            <p className="text-xs text-slate-600 mb-3 font-medium">Lively, warm, clear colors that illuminate golden peachy undertones.</p>
            <div className="flex gap-2">
              {["#00FF7F", "#FF69B4", "#00BFFF", "#FFD700", "#FF4500"].map((c, i) => (
                <div key={i} className="flex-1 h-8 rounded-lg border-2 border-black" style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div id="faq" className="neo-card p-6 sm:p-9 space-y-6">
        <h2 className="text-2xl font-black text-black">Frequently Asked Questions</h2>

        <div className="space-y-4">
          <div className="border-b border-black/10 pb-3">
            <h4 className="font-black text-black text-sm">Do I need a measuring tape to use Shop by Shape?</h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed font-medium">
              Not at all! You can use our <strong className="text-black">Quick Assessment</strong>, which asks 2 simple visual proportion questions about your shoulders and waist. If you do have a measuring tape, the <strong className="text-black">Exact Measurements</strong> tab provides millimetric tailoring precision.
            </p>
          </div>

          <div className="border-b border-black/10 pb-3">
            <h4 className="font-black text-black text-sm">Where do the product links lead?</h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed font-medium">
              Every recommended product comes with a direct link to purchase the item on verified fashion retailers like <strong className="text-black">Myntra</strong> with verified prices in INR (₹). You can also click the copy icon to share the product link with friends.
            </p>
          </div>

          <div>
            <h4 className="font-black text-black text-sm">What does clicking a &quot;Shop by Cut&quot; badge do?</h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed font-medium">
              In your results dashboard, our AI stylist highlights specific silhouette cuts (such as A-Line Dress, Wrap Top, or Structured Blazer). Clicking any of these badges opens a curated shopping search tailored specifically to that cut.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Footer */}
      <div className="text-center bg-[#FFD83B] border-2 border-black rounded-3xl p-8 sm:p-10 text-black shadow-[6px_6px_0px_0px_#111111] space-y-4">
        <h2 className="text-2xl sm:text-3xl font-black">Ready to Discover Your True Style Profile?</h2>
        <p className="text-slate-800 max-w-lg mx-auto text-sm sm:text-base font-semibold">
          Takes less than a minute. Receive your body shape analysis, color palette, and curated fashion recommendations now.
        </p>
        <div className="pt-2">
          <Link href="/">
            <Button className="neo-btn-white px-8 py-6 text-sm sm:text-base inline-flex items-center gap-2">
              <span>Start Assessment</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
