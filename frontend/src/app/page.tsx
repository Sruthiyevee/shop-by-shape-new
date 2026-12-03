"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { OnboardingQuiz } from "@/components/OnboardingQuiz";
import { MeasurementForm } from "@/components/MeasurementForm";
import { ColorAssessment } from "@/components/ColorAssessment";
import { HelpCircle, Check } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [step, setStep] = useState<"shape" | "color">("shape");
  const [gender, setGender] = useState<"women" | "men">("women");
  const [shapeData, setShapeData] = useState<any>(null);

  const handleShapeComplete = (data: any) => {
    setShapeData(data);
    setStep("color");
  };

  const handleColorComplete = (colorData: any) => {
    const query = new URLSearchParams();
    query.set("gender", gender);
    if (shapeData.measurements) {
      query.set("measurements", JSON.stringify(shapeData.measurements));
    }
    if (shapeData.quiz_data) {
      query.set("quiz_data", JSON.stringify(shapeData.quiz_data));
    }
    if (colorData.sun_test_data) {
      query.set("sun_test_data", JSON.stringify(colorData.sun_test_data));
    }

    router.push(`/results?${query.toString()}`);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-16">
      {/* Hero Section */}
      <div className="text-center space-y-5 pt-2 sm:pt-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-black text-black text-[11px] font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#111111]">
          <span className="w-2 h-2 rounded-full bg-[#FF4D8D]"></span>
          <span>Intelligent Styling for Women &amp; Men</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black leading-[1.18]">
          Discover Your{" "}
          <span className="inline-block bg-[#FFD83B] border-2 border-black rounded-2xl px-3 sm:px-3.5 py-0.5 shadow-[3px_3px_0px_0px_#111111] sm:shadow-[4px_4px_0px_0px_#111111] -rotate-1 mx-1 my-1">
            True Style
          </span>
          <br />
          Profile
        </h2>

        <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto font-medium leading-relaxed">
          Our AI analyzes your unique body shape and skin tone to curate the perfect wardrobe, complete with direct purchase links.
        </p>

        <div className="flex justify-center items-center pt-1">
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white hover:bg-[#FAF8F3] text-black border-2 border-black shadow-[2px_2px_0px_0px_#111111] text-xs font-semibold transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_#111111]"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>
              How does Shop by Shape work?{" "}
              <strong className="underline decoration-[#FFD83B] decoration-2 underline-offset-2 font-black">
                Learn more
              </strong>
            </span>
          </Link>
        </div>
      </div>

      {/* Main Assessment Card */}
      <div className="relative pt-2">
        {/* Floating Pink Corner Badge */}
        <div className="absolute -top-1 right-6 z-20 bg-[#FF4D8D] text-white border-2 border-black rounded-full px-3.5 py-1 text-[10px] font-black tracking-wider uppercase shadow-[2px_2px_0px_0px_#111111]">
          AI Body Match
        </div>

        <div className="neo-card p-4 sm:p-9 relative">
          {/* Gender Segmented Switch */}
          {step === "shape" && (
            <div className="flex justify-center mb-6">
              <div className="bg-white p-1 rounded-full grid grid-cols-2 w-full max-w-xs sm:w-auto sm:inline-flex items-center gap-1 border-2 border-black shadow-[2px_2px_0px_0px_#111111]">
                <button
                  type="button"
                  onClick={() => setGender("women")}
                  className={`flex items-center justify-center gap-1.5 px-3 sm:px-5 py-2 rounded-full text-[11px] sm:text-sm whitespace-nowrap transition-all ${
                    gender === "women"
                      ? "bg-[#FFD83B] text-black font-black border-2 border-black shadow-[1px_1px_0px_0px_#111111]"
                      : "text-slate-700 hover:text-black font-bold border-2 border-transparent"
                  }`}
                  id="gender-women-btn"
                >
                  <span>👩 Women&apos;s Styling</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGender("men")}
                  className={`flex items-center justify-center gap-1.5 px-3 sm:px-5 py-2 rounded-full text-[11px] sm:text-sm whitespace-nowrap transition-all ${
                    gender === "men"
                      ? "bg-[#FFD83B] text-black font-black border-2 border-black shadow-[1px_1px_0px_0px_#111111]"
                      : "text-slate-700 hover:text-black font-bold border-2 border-transparent"
                  }`}
                  id="gender-men-btn"
                >
                  <span>👨 Men&apos;s Styling</span>
                </button>
              </div>
            </div>
          )}

          {step === "shape" ? (
            <Tabs defaultValue="quiz" className="w-full">
              <div className="flex justify-center mb-7">
                <TabsList className="grid w-full max-w-md grid-cols-2 gap-1 sm:gap-1.5 bg-[#F3F1EB] p-1 sm:p-1.5 rounded-full border border-black/10 h-auto">
                  <TabsTrigger
                    className="rounded-full px-2.5 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-sm font-semibold text-slate-600 data-[state=active]:bg-white data-[state=active]:text-black data-[state=active]:font-black data-[state=active]:border-2 data-[state=active]:border-black data-[state=active]:shadow-[2px_2px_0px_0px_#111111] transition-all whitespace-nowrap"
                    value="quiz"
                  >
                    Quick Assessment
                  </TabsTrigger>
                  <TabsTrigger
                    className="rounded-full px-2.5 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-sm font-semibold text-slate-600 data-[state=active]:bg-white data-[state=active]:text-black data-[state=active]:font-black data-[state=active]:border-2 data-[state=active]:border-black data-[state=active]:shadow-[2px_2px_0px_0px_#111111] transition-all whitespace-nowrap"
                    value="measurements"
                  >
                    Exact Measurements
                  </TabsTrigger>
                </TabsList>
              </div>
              <TabsContent value="quiz" className="animate-in fade-in duration-300">
                <OnboardingQuiz onComplete={handleShapeComplete} gender={gender} />
              </TabsContent>
              <TabsContent value="measurements" className="animate-in fade-in duration-300">
                <MeasurementForm onComplete={handleShapeComplete} gender={gender} />
              </TabsContent>
            </Tabs>
          ) : (
            <div className="animate-in fade-in duration-300">
              <ColorAssessment
                onComplete={handleColorComplete}
                onBack={() => setStep("shape")}
              />
            </div>
          )}

          {/* Zero-PII Anonymous Privacy Notice */}
          <div className="mt-7 pt-5 border-t border-black/10 flex items-center justify-center gap-2.5 text-[11px] text-slate-600 font-medium">
            <span className="w-5 h-5 rounded-full bg-[#FFD83B] border border-black flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 text-black stroke-[3]" />
            </span>
            <span>
              <strong className="text-black font-bold">Zero-PII Privacy:</strong> Styling evaluations are stored 100% anonymously for dataset research without names, emails, or personal identifiers.
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Feature Pills */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-black text-[10px] sm:text-[11px] font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#111111]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFD83B] border border-black"></span>
          <span>Instant Color Palette</span>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-black text-[10px] sm:text-[11px] font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#111111]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D8D] border border-black"></span>
          <span>Smart Silhouette Fit</span>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-black text-[10px] sm:text-[11px] font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#111111]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] border border-black"></span>
          <span>Verified Ethical Retailers</span>
        </div>
      </div>
    </div>
  );
}
