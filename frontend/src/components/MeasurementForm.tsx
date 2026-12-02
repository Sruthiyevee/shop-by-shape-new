"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { ArrowRight } from "lucide-react";

interface MeasurementFormProps {
  onComplete: (data: any) => void;
  gender?: "women" | "men";
}

export function MeasurementForm({ onComplete, gender = "women" }: MeasurementFormProps) {
  const [measurements, setMeasurements] = useState({ bust: "", waist: "", hips: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({ measurements });
  };

  const isMen = gender === "men";

  return (
    <Card className="border-0 shadow-none bg-transparent">
      <CardHeader className="px-0 pt-0 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-lg sm:text-xl font-black text-black tracking-tight">
            {isMen ? "Men's Tailoring Measurements" : "Exact Measurements"}
          </CardTitle>
          <span className="px-3 py-0.5 rounded-full bg-[#FFD83B] border-2 border-black text-[10px] font-black uppercase tracking-wider shrink-0 shadow-[1px_1px_0px_0px_#111111]">
            Step 1 of 3
          </span>
        </div>
        <CardDescription className="text-slate-600 text-xs sm:text-sm font-medium">
          Enter your measurements in inches for maximum shape calculation precision.
        </CardDescription>
        <div className="w-full h-2 bg-[#F3F1EB] rounded-full border border-black/20 overflow-hidden">
          <div className="h-full w-1/3 bg-[#FFD83B] border-r border-black rounded-full"></div>
        </div>
      </CardHeader>

      <CardContent className="px-0 pb-0 pt-3">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="bust" className="text-xs sm:text-sm font-bold text-black">
              {isMen ? "Chest Width (inches)" : "Bust / Chest (inches)"}
            </Label>
            <Input
              id="bust"
              type="number"
              step="any"
              placeholder={isMen ? "e.g. 40" : "e.g. 36"}
              value={measurements.bust}
              onChange={(e) => setMeasurements({ ...measurements, bust: e.target.value })}
              className="rounded-xl border-2 border-black bg-[#FAF8F3] focus:bg-white py-5 font-semibold text-black"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="waist" className="text-xs sm:text-sm font-bold text-black">
              {isMen ? "Waist (at natural waistline, inches)" : "Waist (narrowest point, inches)"}
            </Label>
            <Input
              id="waist"
              type="number"
              step="any"
              placeholder={isMen ? "e.g. 34" : "e.g. 28"}
              value={measurements.waist}
              onChange={(e) => setMeasurements({ ...measurements, waist: e.target.value })}
              className="rounded-xl border-2 border-black bg-[#FAF8F3] focus:bg-white py-5 font-semibold text-black"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="hips" className="text-xs sm:text-sm font-bold text-black">
              {isMen ? "Hips (widest point across seat, inches)" : "Hips (widest point, inches)"}
            </Label>
            <Input
              id="hips"
              type="number"
              step="any"
              placeholder={isMen ? "e.g. 38" : "e.g. 38"}
              value={measurements.hips}
              onChange={(e) => setMeasurements({ ...measurements, hips: e.target.value })}
              className="rounded-xl border-2 border-black bg-[#FAF8F3] focus:bg-white py-5 font-semibold text-black"
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full mt-4 py-6 text-sm sm:text-base neo-btn-yellow flex items-center justify-center gap-2"
          >
            <span>Continue to Color Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
