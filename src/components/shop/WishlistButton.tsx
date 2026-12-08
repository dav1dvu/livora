"use client";

import { Heart } from "lucide-react";
import { useShop } from "@/lib/shop-store";
import { cn } from "@/lib/utils";

interface WishlistButtonProps {
  slug: string;
  name: string;
  withLabel?: boolean;
  className?: string;
}

export function WishlistButton({ slug, name, withLabel, className }: WishlistButtonProps) {
  const { toggleWishlist, isWishlisted, ready } = useShop();
  const active = ready && isWishlisted(slug);

  return (
    <button
      type="button"
      onClick={() => toggleWishlist(slug)}
      aria-pressed={active}
      aria-label={active ? `Bỏ ${name} khỏi danh sách yêu thích` : `Lưu ${name} vào danh sách yêu thích`}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary cursor-pointer",
        withLabel
          ? "px-4 min-h-11 text-sm font-bold bg-[#FAF6F2] hover:bg-brand-rose-light text-[#4A3B3A]"
          : "w-11 h-11 bg-[#FAF6F2] hover:bg-brand-rose-light text-[#4A3B3A]",
        className
      )}
    >
      <Heart
        className={cn("w-4 h-4 shrink-0", active && "fill-[#933D33] text-[#933D33]")}
      />
      {withLabel && <span>{active ? "Đã lưu yêu thích" : "Lưu yêu thích"}</span>}
    </button>
  );
}
