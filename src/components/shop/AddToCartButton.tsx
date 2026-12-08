"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingBag, Zap } from "lucide-react";
import { useShop } from "@/lib/shop-store";
import type { ProductSummary } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface AddToCartButtonProps {
  product: ProductSummary;
  variant?: "card" | "detail";
  className?: string;
}

export function AddToCartButton({
  product,
  variant = "card",
  className,
}: AddToCartButtonProps) {
  const { addToCart } = useShop();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);

  const item = {
    slug: product.slug,
    name: product.name,
    price: product.price,
    image: product.image,
  };

  if (variant === "card") {
    return (
      <button
        type="button"
        onClick={() => addToCart(item, 1)}
        className={cn(
          "flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-2.5 sm:px-3 rounded-xl bg-[#933D33] hover:bg-[#7D2E25] text-white text-xs font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#933D33] cursor-pointer min-h-11 whitespace-nowrap",
          className
        )}
        aria-label={`Thêm ${product.name} vào giỏ hàng`}
      >
        <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
        <span>Thêm vào giỏ</span>
      </button>
    );
  }

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center gap-3">
        <span id="qty-label" className="text-sm font-bold text-brand-charcoal">
          Số lượng
        </span>
        <div
          role="group"
          aria-labelledby="qty-label"
          className="inline-flex items-center rounded-xl bg-[#FAF6F2]"
        >
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-11 h-11 inline-flex items-center justify-center rounded-xl text-[#4A3B3A] hover:bg-brand-rose-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary cursor-pointer"
            aria-label="Giảm số lượng"
          >
            <Minus className="w-4 h-4" />
          </button>
          <output
            aria-live="polite"
            className="w-10 text-center font-bold tabular-nums text-brand-charcoal"
          >
            {quantity}
          </output>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(99, q + 1))}
            className="w-11 h-11 inline-flex items-center justify-center rounded-xl text-[#4A3B3A] hover:bg-brand-rose-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary cursor-pointer"
            aria-label="Tăng số lượng"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={() => addToCart(item, quantity)}
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-base bg-white text-[#933D33] ring-2 ring-inset ring-[#933D33] hover:bg-brand-rose-light transition-colors focus-visible:outline-none focus-visible:ring-offset-2 cursor-pointer min-h-12"
        >
          <ShoppingBag className="w-5 h-5 shrink-0" />
          <span>Thêm vào giỏ</span>
        </button>
        <button
          type="button"
          onClick={() => {
            addToCart(item, quantity);
            router.push("/thanh-toan");
          }}
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-base bg-[#933D33] hover:bg-[#7D2E25] text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#933D33] cursor-pointer min-h-12"
        >
          <Zap className="w-5 h-5 shrink-0" />
          <span>Mua ngay</span>
        </button>
      </div>
    </div>
  );
}
