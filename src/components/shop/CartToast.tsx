"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, X } from "lucide-react";
import { useShop } from "@/lib/shop-store";

export function CartToast() {
  const { lastAdded, cartCount } = useShop();
  const [visibleAt, setVisibleAt] = useState<number | null>(null);

  useEffect(() => {
    if (!lastAdded) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisibleAt(lastAdded.at);
    const timer = window.setTimeout(() => setVisibleAt(null), 4000);
    return () => window.clearTimeout(timer);
  }, [lastAdded]);

  if (!lastAdded || visibleAt !== lastAdded.at) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-24 right-4 z-50 w-[min(22rem,calc(100vw-2rem))] rounded-2xl bg-white shadow-2xl p-4 flex gap-3"
    >
      <CheckCircle2 className="w-5 h-5 text-[#3B7A57] shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0 space-y-2">
        <p className="text-sm text-brand-charcoal">
          Đã thêm <strong className="line-clamp-2">{lastAdded.name}</strong> vào giỏ.
        </p>
        <Link
          href="/gio-hang"
          className="inline-flex items-center text-sm font-bold text-[#933D33] hover:underline"
        >
          Xem giỏ hàng ({cartCount})
        </Link>
      </div>
      <button
        type="button"
        onClick={() => setVisibleAt(null)}
        className="w-8 h-8 -mr-1 -mt-1 inline-flex items-center justify-center rounded-lg text-brand-muted hover:bg-[#FAF6F2] cursor-pointer"
        aria-label="Đóng thông báo"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
