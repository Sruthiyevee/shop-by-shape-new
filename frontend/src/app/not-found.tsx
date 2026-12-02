import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="max-w-lg w-full neo-card p-8 sm:p-12 space-y-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#FFD83B] border-2 border-black text-black text-2xl font-black shadow-[3px_3px_0px_0px_#111111] mb-2">
          404
        </div>
        <h2 className="text-3xl font-black text-black tracking-tight">
          Page Not Found
        </h2>
        <p className="text-slate-600 font-medium text-sm sm:text-base">
          We couldn&apos;t find the page you&apos;re looking for. It might have been moved, or you may need to complete the style assessment first!
        </p>
        <div className="pt-2">
          <Link href="/">
            <Button className="w-full sm:w-auto px-8 py-6 neo-btn-yellow text-sm sm:text-base">
              Take Style Assessment
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
