"use client";

import Link from "next/link";
import { Sparkles, Palette, ThumbsUp, ThumbsDown, ArrowUpRight, Info } from "lucide-react";
import { StyleRules } from "@/types/schemas";
import { logInteraction } from "@/lib/api";

interface AIExplainerWidgetProps {
  advice?: string;
  palette?: string[];
  season?: string;
  styleRules?: StyleRules;
}

export function AIExplainerWidget({
  advice,
  palette = [],
  season = "Summer",
  styleRules,
}: AIExplainerWidgetProps) {
  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-black/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#FFD83B] border-2 border-black flex items-center justify-center text-black shadow-[3px_3px_0px_0px_#111111]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-black tracking-tight">
              Personalized Style Intelligence
            </h3>
            <p className="text-xs text-slate-600 font-medium">
              AI-driven silhouette rules &amp; seasonal color harmony
            </p>
          </div>
        </div>

        <Link
          href="/how-it-works"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-black bg-[#FAF8F3] hover:bg-[#FFD83B] px-3.5 py-1.5 rounded-full border-2 border-black shadow-[2px_2px_0px_0px_#111111] transition-colors w-fit"
        >
          <Info className="w-3.5 h-3.5" />
          <span>Understanding Your Results</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* AI Advice Column */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-[#FAF8F3] border-2 border-black rounded-2xl p-5 shadow-[3px_3px_0px_0px_#111111]">
            <h4 className="font-black text-sm text-black mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#FFD83B] border border-black flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-black" />
              </span>
              <span>Stylist Note</span>
            </h4>
            <p className="text-slate-700 leading-relaxed text-sm font-medium">
              {advice ||
                "Curated silhouettes that complement your natural proportions and enhance your personal coloring."}
            </p>
          </div>

          {/* Style suggestions with direct search/purchase links */}
          {styleRules?.style_suggestions && styleRules.style_suggestions.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <ThumbsUp className="w-4 h-4 text-emerald-700" />
                <h4 className="font-black text-sm text-black">
                  Recommended Silhouettes (Shop by Cut)
                </h4>
              </div>
              <p className="text-xs text-slate-600 font-medium">
                Click any silhouette badge to browse and purchase matching styles:
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {styleRules.style_suggestions.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.purchase_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      logInteraction({
                        event_type: "click_cut",
                        metadata: { cut: item.name, url: item.purchase_url },
                      })
                    }
                    className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white border-2 border-black hover:bg-[#FFD83B] text-black transition-all shadow-[2px_2px_0px_0px_#111111] hover:shadow-[1px_1px_0px_0px_#111111] hover:translate-x-[1px] hover:translate-y-[1px]"
                    title={`Shop ${item.name}`}
                    id={`shop-style-${idx}`}
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Styles to Avoid */}
          {styleRules?.styles_to_avoid && styleRules.styles_to_avoid.length > 0 && (
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2">
                <ThumbsDown className="w-3.5 h-3.5 text-[#FF4D8D]" />
                <h4 className="font-black text-xs text-black uppercase tracking-wider">
                  Styles to Avoid
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {styleRules.styles_to_avoid.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-[#FFE4EE] border border-black text-black"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Color Palette Column */}
        <div className="lg:col-span-5 bg-[#FAF8F3] border-2 border-black rounded-2xl p-5 shadow-[3px_3px_0px_0px_#111111] flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="font-black text-sm text-black flex items-center gap-2">
                <Palette className="w-4 h-4 text-[#FF4D8D]" />
                <span>Palette ({season})</span>
              </h4>
              <span className="text-[11px] font-black text-white bg-[#FF4D8D] border border-black px-2.5 py-0.5 rounded-full capitalize">
                {season} Harmony
              </span>
            </div>
            <p className="text-xs text-slate-600 font-medium">
              Shades designed to highlight your skin tone and bring out your natural glow.
            </p>

            <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5 pt-3">
              {palette.map((color, index) => (
                <div key={index} className="flex flex-col items-center gap-1 sm:gap-1.5 group min-w-0">
                  <div
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl border-2 border-black shadow-[2px_2px_0px_0px_#111111] transition-all duration-200 group-hover:scale-110 cursor-pointer"
                    style={{ backgroundColor: color }}
                    title={`Color: ${color}`}
                  />
                  <span className="text-[9px] sm:text-[10px] font-mono font-bold text-black uppercase truncate max-w-full">
                    {color}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Color recommendations to embrace/avoid */}
          {styleRules?.colors_to_embrace && (
            <div className="mt-5 pt-3 border-t border-black/15 text-xs text-slate-700 space-y-1.5">
              <p>
                <span className="font-black text-black">Best Colors:</span>{" "}
                {styleRules.colors_to_embrace.join(", ")}
              </p>
              {styleRules.colors_to_avoid && (
                <p>
                  <span className="font-black text-black">Less Flattering:</span>{" "}
                  {styleRules.colors_to_avoid.join(", ")}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
