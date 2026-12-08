import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/types";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { WishlistButton } from "@/components/shop/WishlistButton";
import {
  formatPrice,
  getDiscountLabel,
  getCategoryDisplayName,
  toProductSummary,
} from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageSource = product.imageUrl || product.thumbnail || "/placeholder.png";

  return (
    <article className="group flex flex-col justify-between h-full bg-white rounded-2xl overflow-hidden transition-colors duration-200">
      <div>
        {/* Thumbnail Container */}
        <Link
          href={`/san-pham/${product.slug}`}
          className="relative block w-full aspect-square bg-[#FAF6F2] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          aria-label={`Xem chi tiết sản phẩm ${product.name}`}
        >
          <Image
            src={imageSource}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain p-3 transition-transform duration-300 ease-out group-hover:scale-105"
            loading="lazy"
          />

          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
            {product.discountPercentage > 0 && (
              <Badge variant="sale">
                {getDiscountLabel(product.discountPercentage)}
              </Badge>
            )}
            {product.isHot && <Badge variant="hot">HOT</Badge>}
            {product.isNew && <Badge variant="new">MỚI</Badge>}
          </div>
        </Link>

        {/* Content Info */}
        <div className="p-3 sm:p-4 flex flex-col grow">
          {product.category && (
            <span className="text-xs font-bold text-brand-primary mb-1 line-clamp-1">
              {getCategoryDisplayName(product.category)}
            </span>
          )}

          <h3 className="font-bold text-brand-charcoal text-xs sm:text-sm lg:text-base leading-snug line-clamp-2 min-h-9 sm:min-h-11 group-hover:text-brand-primary transition-colors">
            <Link
              href={`/san-pham/${product.slug}`}
              className="hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-primary rounded"
            >
              {product.name}
            </Link>
          </h3>

          {/* Pricing */}
          <div className="mt-2.5 flex items-baseline gap-2 flex-wrap tabular-nums">
            <span className="text-sm sm:text-base lg:text-lg font-black text-brand-primary">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-[#9B8C8A] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-3 sm:px-4 pb-3 sm:pb-4 pt-1 flex items-center gap-2">
        <AddToCartButton product={toProductSummary(product)} />
        <WishlistButton slug={product.slug} name={product.name} className="hidden sm:inline-flex shrink-0" />
      </div>
    </article>
  );
}
