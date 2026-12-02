"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ShoppingBag, ExternalLink, Check, Copy } from "lucide-react";
import { logInteraction } from "@/lib/api";

export interface Product {
  id: string | number;
  name: string;
  image_url: string;
  category: string;
  match_reason?: string;
  price?: number;
  product_url?: string;
  source?: string;
  color?: string;
  undertone?: string;
  detected_hex?: string;
}

export function ProductGrid({ products }: { products: Product[] }) {
  const [copiedId, setCopiedId] = useState<string | number | null>(null);

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-16 neo-card p-8">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#FFD83B] border-2 border-black flex items-center justify-center text-black shadow-[3px_3px_0px_0px_#111111]">
          <ShoppingBag className="w-7 h-7" />
        </div>
        <h4 className="text-lg font-black text-black mb-1">No products found</h4>
        <p className="text-slate-600 font-medium max-w-sm mx-auto text-sm">
          We couldn&apos;t find matching garments in the catalog for this combination right now.
        </p>
      </div>
    );
  }

  const getPurchaseUrl = (product: Product): string => {
    if (
      product.product_url &&
      product.product_url.trim() !== "" &&
      !product.product_url.includes("example-product")
    ) {
      return product.product_url;
    }
    return `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(product.name)}`;
  };

  const handleCopyLink = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    e.preventDefault();
    const url = getPurchaseUrl(product);
    navigator.clipboard.writeText(url).then(() => {
      setCopiedId(product.id);
      setTimeout(() => setCopiedId(null), 2000);
      logInteraction({
        event_type: "copy_link",
        product_id: product.id,
        product_name: product.name,
        retailer: product.source || "Myntra",
      });
    });
  };

  const handleProductClick = (product: Product, eventType: string = "click_buy") => {
    logInteraction({
      event_type: eventType,
      product_id: product.id,
      product_name: product.name,
      retailer: product.source || "Myntra",
      metadata: { price: product.price, category: product.category },
    });
  };

  const formatPrice = (price?: number) => {
    if (typeof price === "number" && !isNaN(price)) {
      return `₹${price.toLocaleString("en-IN")}`;
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => {
        const purchaseUrl = getPurchaseUrl(product);
        const formattedPrice = formatPrice(product.price);
        const sourceName = product.source || "Myntra";

        return (
          <Card
            key={product.id}
            className="group flex flex-col justify-between overflow-hidden bg-white border-2 border-black shadow-[5px_5px_0px_0px_#111111] hover:shadow-[3px_3px_0px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-200 rounded-3xl"
          >
            <div>
              {/* Product Image Header */}
              <div className="relative aspect-[3/4] w-full bg-[#FAF8F3] overflow-hidden border-b-2 border-black">
                <a
                  href={purchaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleProductClick(product, "click_card")}
                  className="block w-full h-full cursor-pointer"
                  title={`View & purchase ${product.name}`}
                  id={`image-link-${product.id}`}
                >
                  <Image
                    src={
                      product.image_url ||
                      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400&h=600"
                    }
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-4">
                    <span className="w-full text-center py-2 px-3 rounded-full bg-[#FFD83B] border-2 border-black text-black font-black text-xs shadow-[2px_2px_0px_0px_#111111] flex items-center justify-center gap-1.5">
                      <span>View &amp; Buy on {sourceName}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>

                {/* Floating Category Badge */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
                  <Badge className="bg-white text-black border-2 border-black font-black text-[10px] px-2.5 py-0.5 rounded-full shadow-[1px_1px_0px_0px_#111111] w-fit">
                    {product.category}
                  </Badge>
                </div>

                {/* Retailer Source Badge */}
                <div className="absolute top-3 right-3 flex items-center">
                  <span className="px-2.5 py-1 text-[10px] font-black rounded-full bg-[#FF4D8D] text-white border-2 border-black shadow-[1px_1px_0px_0px_#111111] flex items-center gap-1">
                    <ShoppingBag className="w-3 h-3" />
                    {sourceName}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <CardContent className="p-4 pb-3">
                <div className="flex justify-between items-start gap-2 mb-2">
                  <a
                    href={purchaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleProductClick(product, "click_title")}
                    className="font-black text-black hover:underline decoration-[#FFD83B] decoration-2 line-clamp-1 text-sm sm:text-base tracking-tight flex-1"
                    title={product.name}
                    id={`title-link-${product.id}`}
                  >
                    {product.name}
                  </a>
                  {formattedPrice && (
                    <span className="text-black font-black text-xs sm:text-sm whitespace-nowrap bg-[#FFD83B] px-2 py-0.5 rounded-lg border border-black">
                      {formattedPrice}
                    </span>
                  )}
                </div>
              </CardContent>
            </div>

            {/* Action Footer */}
            <div className="p-4 pt-2 border-t border-black/10">
              <div className="flex items-center gap-2">
                <a
                  href={purchaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleProductClick(product, "click_buy")}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs sm:text-sm neo-btn-yellow"
                  id={`buy-button-${product.id}`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Buy on {sourceName}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={(e) => handleCopyLink(e, product)}
                  className="p-2.5 rounded-full border-2 border-black bg-white hover:bg-[#FAF8F3] text-black transition-all shadow-[2px_2px_0px_0px_#111111] flex items-center justify-center relative"
                  title="Copy direct product link"
                  aria-label="Copy purchase link"
                  id={`copy-button-${product.id}`}
                >
                  {copiedId === product.id ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  {copiedId === product.id && (
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-bold bg-black text-white px-2 py-0.5 rounded shadow whitespace-nowrap">
                      Copied!
                    </span>
                  )}
                </button>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
