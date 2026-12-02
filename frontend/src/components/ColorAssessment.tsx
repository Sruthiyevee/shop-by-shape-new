"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { ArrowLeft, Sparkles } from "lucide-react";

interface ColorAssessmentProps {
  onComplete: (data: any) => void;
  onBack?: () => void;
}

export function ColorAssessment({ onComplete, onBack }: ColorAssessmentProps) {
  const [sunReaction, setSunReaction] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({ sun_test_data: { reaction: sunReaction } });
  };

  const options = [
    "Always burns, never tans (Cool undertone)",
    "Burns initially, then tans (Neutral/Cool undertone)",
    "Tans easily, rarely burns (Warm undertone)",
    "Never burns, deeply pigmented (Deep/Warm undertone)",
  ];

  return (
    <Card className="border-0 shadow-none bg-transparent">
      <CardHeader className="px-0 pt-0 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-lg sm:text-xl font-black text-black tracking-tight">
            Skin Tone Assessment
          </CardTitle>
          <span className="px-3 py-0.5 rounded-full bg-[#FFD83B] border-2 border-black text-[10px] font-black uppercase tracking-wider shrink-0 shadow-[1px_1px_0px_0px_#111111]">
            Step 2 of 3
          </span>
        </div>
        <CardDescription className="text-slate-600 text-xs sm:text-sm font-medium">
          Determine your optimal seasonal color palette based on how your skin reacts to the sun.
        </CardDescription>
        <div className="w-full h-2 bg-[#F3F1EB] rounded-full border border-black/20 overflow-hidden">
          <div className="h-full w-2/3 bg-[#FFD83B] border-r border-black rounded-full transition-all duration-300"></div>
        </div>
      </CardHeader>

      <CardContent className="px-0 pb-0 pt-3">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-3">
            <Label className="text-xs sm:text-sm font-bold text-black block">
              How does your skin usually react when exposed to the sun without protection?
            </Label>
            <div className="flex flex-col gap-2.5">
              {options.map((opt) => {
                const isSelected = sunReaction === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSunReaction(opt)}
                    className={`w-full text-left py-3.5 px-4 rounded-2xl text-xs sm:text-sm transition-all ${
                      isSelected
                        ? "bg-[#FFD83B] border-2 border-black text-black font-black shadow-[3px_3px_0px_0px_#111111]"
                        : "bg-[#F7F5F0] border border-black/15 text-slate-800 font-semibold hover:border-black hover:bg-[#FAF8F3]"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            {onBack && (
              <Button
                type="button"
                variant="outline"
                onClick={onBack}
                className="neo-btn-white py-6 px-5 flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
            )}

            <Button
              type="submit"
              className="flex-1 py-6 text-sm sm:text-base neo-btn-yellow flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
              disabled={!sunReaction}
            >
              <Sparkles className="w-4 h-4" />
              <span>Reveal My Results</span>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
