"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { calculateShape, getPalette, getRecommendations } from "@/lib/api";
import { ProductGrid } from "@/components/ProductGrid";
import { AIExplainerWidget } from "@/components/AIExplainerWidget";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [results, setResults] = useState<{
    shape?: string;
    gender?: string;
    palette?: any;
    recommendations?: any;
  } | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const gender = searchParams.get("gender") || "women";
        const measurements = searchParams.get("measurements");
        const quiz_data = searchParams.get("quiz_data");
        const sun_test_data = searchParams.get("sun_test_data");

        if (!sun_test_data || (!measurements && !quiz_data)) {
          router.push("/");
          return;
        }

        const parsedSun = JSON.parse(sun_test_data);
        const parsedMeas = measurements ? JSON.parse(measurements) : null;
        const parsedQuiz = quiz_data ? JSON.parse(quiz_data) : null;

        const shapeReq = parsedMeas
          ? { measurements: parsedMeas, gender }
          : { quiz_data: parsedQuiz, gender };

        const shapeRes = await calculateShape(shapeReq);
        const paletteRes = await getPalette({ sun_test_data: parsedSun });

        const recRes = await getRecommendations({
          shape: shapeRes.shape,
          tone: paletteRes.season,
          occasion: "casual",
          gender,
          measurements: parsedMeas,
          quiz_data: parsedQuiz,
          sun_test_data: parsedSun,
          palette: paletteRes.palette,
        });

        setResults({
          shape: shapeRes.shape,
          gender,
          palette: paletteRes,
          recommendations: recRes,
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load your recommendations. Please ensure the backend is running.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [searchParams, router]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto space-y-8 animate-pulse">
        <div className="h-40 bg-white border-2 border-black rounded-3xl shadow-[6px_6px_0px_0px_#111111]"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-64 bg-white border-2 border-black rounded-3xl shadow-[4px_4px_0px_0px_#111111]"></div>
          <div className="h-64 bg-white border-2 border-black rounded-3xl shadow-[4px_4px_0px_0px_#111111]"></div>
          <div className="h-64 bg-white border-2 border-black rounded-3xl shadow-[4px_4px_0px_0px_#111111]"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-lg mx-auto neo-card p-8 text-center space-y-4">
        <p className="text-[#FF4D8D] font-bold">{error}</p>
        <Button onClick={() => router.push("/")} className="neo-btn-yellow px-6 py-3">
          Try Again
        </Button>
      </div>
    );
  }

  if (!results) return null;

  const isMen = results.gender === "men";
  const productList = results.recommendations.products || results.recommendations.recommendations || [];

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20 animate-in fade-in duration-500">
      {/* Top Profile Header Card */}
      <div className="relative pt-2">
        <div className="absolute -top-1 right-6 z-20 bg-[#FF4D8D] text-white border-2 border-black rounded-full px-3.5 py-1 text-[10px] font-black tracking-wider uppercase shadow-[2px_2px_0px_0px_#111111]">
          Step 3 of 3 • Complete
        </div>

        <div className="neo-card p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black bg-[#FFD83B] text-black border-2 border-black mb-3 shadow-[2px_2px_0px_0px_#111111]">
              <span>{isMen ? "👨 Men's Styling Profile" : "👩 Women's Styling Profile"}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-black mb-2 leading-tight">
              Your{" "}
              <span className="inline-block bg-[#FFD83B] border-2 border-black rounded-xl px-3 py-0.5 shadow-[3px_3px_0px_0px_#111111] -rotate-1 mx-1">
                {results.shape}
              </span>{" "}
              Recommendations
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              Curated pieces matching your{" "}
              <span className="font-black text-black capitalize underline decoration-[#FF4D8D] decoration-2 underline-offset-2">
                {results.palette.season.toLowerCase()}
              </span>{" "}
              color profile.
            </p>
          </div>

          <Button
            className="neo-btn-yellow px-7 py-6 text-sm flex items-center gap-2 shrink-0"
            onClick={() => router.push("/")}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Assessment</span>
          </Button>
        </div>
      </div>

      {/* AI Explainer & Palette Card */}
      <div className="neo-card p-6 sm:p-8">
        <AIExplainerWidget
          advice={results.recommendations.ai_advice}
          palette={results.palette.palette}
          season={results.palette.season}
          styleRules={results.recommendations.style_rules}
        />
      </div>

      {/* Product Recommendations Grid */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h3 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
              Handpicked for You
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
              Click any item or direct purchase button to buy from the verified retailer.
            </p>
          </div>
          <span className="text-xs font-black px-4 py-1.5 bg-[#FFD83B] text-black border-2 border-black rounded-full shadow-[2px_2px_0px_0px_#111111]">
            {productList.length} Verified Items
          </span>
        </div>

        <ProductGrid products={productList} />
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-slate-600 font-bold">
          Loading your perfect matches...
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
