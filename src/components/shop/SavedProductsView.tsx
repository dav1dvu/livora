"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import { useShop } from "@/lib/shop-store";
import { formatPrice, type ProductSummary } from "@/lib/utils";
import { AddToCartButton } from "./AddToCartButton";
import { WishlistButton } from "./WishlistButton";

function MiniCard({ product }: { product: ProductSummary }) {
  return (
    <article className="flex flex-col bg-white rounded-2xl overflow-hidden">
      <Link href={`/san-pham/${product.slug}`} className="relative block aspect-square bg-[#FAF6F2]">
        <Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-contain p-3" />
      </Link>
      <div className="p-3 sm:p-4 flex flex-col gap-2 grow">
        <h3 className="text-sm font-bold leading-snug line-clamp-2 min-h-10">
          <Link href={`/san-pham/${product.slug}`} className="hover:text-[#933D33]">{product.name}</Link>
        </h3>
        <span className="font-black text-[#933D33] tabular-nums">{formatPrice(product.price)}</span>
        <div className="flex gap-2 mt-auto">
          <AddToCartButton product={product} />
          <WishlistButton slug={product.slug} name={product.name} />
        </div>
      </div>
    </article>
  );
}

export function WishlistView({ products }: { products: ProductSummary[] }) {
  const { wishlist, ready } = useShop();
  if (!ready) return <div className="h-64 rounded-3xl bg-white animate-pulse" aria-hidden="true" />;

  const saved = wishlist
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is ProductSummary => Boolean(p));

  if (saved.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-8 sm:p-12 text-center space-y-4">
        <Heart className="w-10 h-10 mx-auto text-brand-rose" />
        <h2 className="text-xl font-black">Chưa có sản phẩm yêu thích</h2>
        <p className="text-sm text-[#5A4D4B]">Bấm biểu tượng trái tim ở sản phẩm để lưu lại và so sánh sau.</p>
        <Link href="/shop" className="inline-flex items-center justify-center px-6 min-h-12 rounded-xl bg-[#933D33] hover:bg-[#7D2E25] text-white font-bold text-sm">
          Xem sản phẩm
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
      {saved.map((p) => <MiniCard key={p.slug} product={p} />)}
    </div>
  );
}

export function RecentlyViewed({ products, excludeSlug }: { products: ProductSummary[]; excludeSlug?: string }) {
  const { recentlyViewed, ready } = useShop();
  if (!ready) return null;
  const items = recentlyViewed
    .filter((s) => s !== excludeSlug)
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is ProductSummary => Boolean(p))
    .slice(0, 4);
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="recent-heading" className="space-y-5">
      <h2 id="recent-heading" className="text-xl sm:text-2xl font-black text-brand-charcoal">Bạn đã xem gần đây</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
        {items.map((p) => <MiniCard key={p.slug} product={p} />)}
      </div>
    </section>
  );
}
