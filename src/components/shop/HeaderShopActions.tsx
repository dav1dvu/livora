"use client";

import Link from "next/link";
import { Heart, ShoppingBag, ClipboardList } from "lucide-react";
import { useShop } from "@/lib/shop-store";

const iconLink =
  "relative items-center justify-center w-10 h-10 rounded-xl text-[#4A3B3A] hover:text-[#933D33] hover:bg-[#F3EBE7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary";

export function HeaderShopActions() {
  const { cartCount, wishlist, ready } = useShop();

  return (
    <div className="flex items-center gap-0.5">
      <Link href="/don-hang-cua-toi" className={`${iconLink} hidden sm:inline-flex`} aria-label="Đơn hàng của tôi" title="Đơn hàng của tôi">
        <ClipboardList className="w-5 h-5" />
      </Link>
      <Link
        href="/yeu-thich"
        className={`${iconLink} hidden sm:inline-flex`}
        aria-label={`Sản phẩm yêu thích${ready && wishlist.length ? `, ${wishlist.length} sản phẩm` : ""}`}
        title="Sản phẩm yêu thích"
      >
        <Heart className="w-5 h-5" />
        {ready && wishlist.length > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-[#374880] text-white text-[11px] font-bold leading-5 text-center tabular-nums">
            {wishlist.length}
          </span>
        )}
      </Link>
      <Link
        href="/gio-hang"
        className={`${iconLink} inline-flex`}
        aria-label={`Giỏ hàng${ready ? `, ${cartCount} sản phẩm` : ""}`}
        title="Giỏ hàng"
      >
        <ShoppingBag className="w-5 h-5" />
        {ready && cartCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-[#933D33] text-white text-[11px] font-bold leading-5 text-center tabular-nums">
            {cartCount > 99 ? "99+" : cartCount}
          </span>
        )}
      </Link>
    </div>
  );
}
