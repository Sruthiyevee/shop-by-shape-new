"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { ArrowRight } from "lucide-react";

interface OnboardingQuizProps {
  onComplete: (data: any) => void;
  gender?: "women" | "men";
}

export function OnboardingQuiz({ onComplete, gender = "women" }: OnboardingQuizProps) {
  const [answers, setAnswers] = useState({ shoulders: "", waist: "", torso: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({ quiz_data: answers });
  };

  const isMen = gender === "men";

  const shoulderOptions = isMen
    ? [
      { label: "Broad Athletic (V-Taper)", symbol: "▽" },
      { label: "Balanced / Proportionate", symbol: "=" },
      { label: "Narrower than hips", symbol: "△" },
    ]
    : [
      { label: "Broader", symbol: "▽" },
      { label: "Equal", symbol: "=" },
      { label: "Narrower", symbol: "△" },
    ];

  const waistOptions = isMen
    ? ["Tapered / Lean", "Straight with torso", "Fuller / Rounded"]
    : ["Yes, very defined", "Somewhat", "Not really"];

  return (
    <Card className="border-0 shadow-none bg-transparent">
      <CardHeader className="px-0 pt-0 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-lg sm:text-xl font-black text-black tracking-tight">
            {isMen ? "Men's Silhouette Assessment" : "Visual Body Shape Assessment"}
          </CardTitle>
          <span className="px-3 py-0.5 rounded-full bg-[#FFD83B] border-2 border-black text-[10px] font-black uppercase tracking-wider shrink-0 shadow-[1px_1px_0px_0px_#111111]">
            Step 1 of 3
          </span>
        </div>
        <CardDescription className="text-slate-600 text-xs sm:text-sm font-medium">
          {isMen
            ? "Answer two quick questions about your chest, shoulders, and torso proportions."
            : "Answer a few questions to determine your body shape visually."}
        </CardDescription>
        {/* Step Progress Bar */}
        <div className="w-full h-2 bg-[#F3F1EB] rounded-full border border-black/20 overflow-hidden">
          <div className="h-full w-1/3 bg-[#FFD83B] border-r border-black rounded-full transition-all duration-300"></div>
        </div>
      </CardHeader>

      <CardContent className="px-0 pb-0 pt-3">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Question 1: Shoulders / Chest */}
          <div className="space-y-3">
            <Label className="text-xs sm:text-sm font-bold text-black block">
              {isMen
                ? "1. How would you describe your shoulders & chest relative to your hips?"
                : "1. How would you describe your shoulders compared to your hips?"}
            </Label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {shoulderOptions.map((opt) => {
                const isSelected = answers.shoulders === opt.label;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setAnswers({ ...answers, shoulders: opt.label })}
                    className={`flex flex-col items-center justify-center p-4 rounded-2xl text-center transition-all ${isSelected
                      ? "bg-[#FFD83B] border-2 border-black text-black font-black shadow-[3px_3px_0px_0px_#111111] -translate-y-0.5"
                      : "bg-[#F7F5F0] border border-black/15 text-slate-800 font-semibold hover:border-black hover:bg-[#FAF8F3]"
                      }`}
                  >
                    <span className="text-base font-black mb-1">{opt.symbol}</span>
                    <span className="text-xs leading-tight">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question 2: Waist / Midsection */}
          <div className="space-y-3">
            <Label className="text-xs sm:text-sm font-bold text-black block">
              {isMen
                ? "2. How would you describe your waist and midsection?"
                : "2. Is your waist defined?"}
            </Label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {waistOptions.map((opt) => {
                const isSelected = answers.waist === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setAnswers({ ...answers, waist: opt, torso: isMen ? opt : "" })
                    }
                    className={`py-3 px-4 rounded-full text-xs transition-all ${isSelected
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

          <Button
            type="submit"
            className="w-full mt-4 py-6 text-sm sm:text-base neo-btn-yellow flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
            disabled={!answers.shoulders || !answers.waist}
          >
            <span>Continue to Color Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
