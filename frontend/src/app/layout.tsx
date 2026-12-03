import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Shop by Shape - AI Personal Stylist & Fit Guide",
  description: "Find your perfect clothing fit and color palette based on your unique body shape and undertones.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth overflow-x-hidden">
      <body className={`${inter.className} min-h-screen w-full relative bg-[#FAF8F3] text-[#111111] overflow-x-hidden`}>
        {/* Subtle warm pastel corner glows */}
        <div className="fixed top-10 -left-24 w-96 h-96 bg-[#FFE985]/35 rounded-full filter blur-3xl pointer-events-none z-0"></div>
        <div className="fixed bottom-0 -right-24 w-96 h-96 bg-[#FFB3C6]/25 rounded-full filter blur-3xl pointer-events-none z-0"></div>

        {/* Decorative Pop-Art Stars */}
        <svg
          className="hidden md:block fixed top-24 left-8 w-10 h-10 text-[#FF4D8D] pointer-events-none z-0 drop-shadow-[2px_2px_0px_#111]"
          viewBox="0 0 24 24"
          fill="currentColor"
          stroke="#111111"
          strokeWidth="1.5"
        >
          <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
        </svg>

        <svg
          className="hidden lg:block fixed top-16 right-10 w-24 h-24 text-[#FFD83B] pointer-events-none z-0 opacity-90"
          viewBox="0 0 100 100"
          fill="currentColor"
          stroke="#111111"
          strokeWidth="4"
        >
          <path d="M50 5 L61 36 L95 36 L68 56 L78 89 L50 69 L22 89 L32 56 L5 36 L39 36 Z" />
        </svg>

        <svg
          className="hidden md:block fixed top-[42%] right-12 w-8 h-8 text-[#FFD83B] pointer-events-none z-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          stroke="#111111"
          strokeWidth="1.5"
        >
          <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
        </svg>

        <div className="relative z-10 min-h-screen flex flex-col overflow-x-hidden">
          <Navbar />
          <main className="container mx-auto px-3 sm:px-4 py-6 sm:py-10 flex-1 max-w-full overflow-x-hidden">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
