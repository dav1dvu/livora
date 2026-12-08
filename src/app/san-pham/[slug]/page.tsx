import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ShieldCheck, Truck, RotateCcw, CheckCircle2, PhoneCall } from "lucide-react";
import { getProductBySlug, getRelatedProducts, getAllSlugs } from "@/lib/products";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductSpecs } from "@/components/product/ProductSpecs";
import { ProductGrid } from "@/components/product/ProductGrid";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { WishlistButton } from "@/components/shop/WishlistButton";
import { ProductReviews } from "@/components/shop/ProductReviews";
import { RecentlyViewed } from "@/components/shop/SavedProductsView";
import { TrackProductView } from "@/components/shop/TrackProductView";
import { getProducts } from "@/lib/products";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { FacebookIcon, TikTokIcon } from "@/components/ui/Icons";
import {
  formatPrice,
  getDiscountLabel,
  getCategoryDisplayName,
  isBeKhoeMeVuiProduct,
  toProductSummary,
} from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { FACEBOOK_PAGE_URL, TIKTOK_SHOP_URL, SITE_INFO } from "@/lib/types";
import { SITE_URL } from "@/lib/store-config";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  if (slugs.length === 0) {
    return [{ slug: "sample-product" }];
  }
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Không tìm thấy sản phẩm - LIVORA Official",
    };
  }

  const isFacebookOnly = isBeKhoeMeVuiProduct(product);

  return {
    title: `${product.name} | LIVORA Official Store`,
    description: isFacebookOnly
      ? `Mua ${product.name} chính hãng LIVORA với giá ${formatPrice(product.price)}. Bảo hành 18 tháng, 1 đổi 1 trong 30 ngày. Đặt hàng ngay trên website, chuyển khoản hoặc COD.`
      : `Mua ${product.name} chính hãng LIVORA với giá ${formatPrice(product.price)}. Bảo hành 18 tháng, 1 đổi 1 trong 30 ngày. Đặt hàng ngay trên website, chuyển khoản hoặc COD.`,
    alternates: { canonical: `/san-pham/${product.slug}` },
    openGraph: {
      title: product.name,
      description: `Giá ưu đãi: ${formatPrice(product.price)} - Bảo hành chính hãng 18 tháng`,
      images: product.imageUrl ? [product.imageUrl] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const categoryName = getCategoryDisplayName(product.category);
  const isFacebookOnly = isBeKhoeMeVuiProduct(product);
  const related = await getRelatedProducts(product, 4);
  const summary = toProductSummary(product);
  const allSummaries = (await getProducts()).map(toProductSummary);
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.slug,
    image: (product.gallery?.length ? product.gallery : [summary.image]).slice(0, 5).map((src) => `${SITE_URL}${src}`),
    brand: { "@type": "Brand", name: product.name.includes("Bear") ? "Bear" : "LIVORA" },
    category: categoryName,
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/san-pham/${product.slug}`,
      priceCurrency: "VND",
      price: product.price,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: "LIVORA Official" },
    },
  };
  const galleryImages =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : product.imageUrl
      ? [product.imageUrl]
      : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-10 pb-16">
      {/* 1. Breadcrumbs */}
      <Breadcrumb
        items={[
          { label: "Shop", href: "/shop" },
          ...(product.category
            ? [{ label: categoryName, href: `/danh-muc/${product.category}` }]
            : []),
          { label: product.name },
        ]}
      />

      {/* 2. Main Product Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Gallery (5 cols on lg) */}
        <div className="lg:col-span-5">
          <ProductGallery
            images={galleryImages}
            productName={product.name}
            discountPercentage={product.discountPercentage}
            isHot={product.isHot}
            videoUrl={product.videoUrl}
          />
        </div>

        {/* Right: Info + Buy CTA (7 cols on lg) */}
        <div className="lg:col-span-7 flex flex-col space-y-6">
          {/* Header info */}
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              {product.category && (
                <span className="text-xs font-bold text-brand-primary bg-brand-rose-light px-2.5 py-1 rounded-lg">
                  {categoryName}
                </span>
              )}
              {product.isHot && <Badge variant="hot">Bán chạy nhất</Badge>}
              {product.isNew && <Badge variant="new">Bản Quốc Tế Mới</Badge>}
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-brand-charcoal leading-snug tracking-tight text-balance">
              {product.name}
            </h1>
          </div>

          {/* Pricing Box */}
          <div className="p-5 sm:p-6 rounded-2xl bg-brand-rose-light flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-brand-muted font-bold mb-1">
                Giá khuyến mãi chính hãng
              </div>
              <div className="flex items-baseline gap-3 flex-wrap tabular-nums">
                <span className="text-3xl sm:text-4xl font-black text-brand-primary">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-base text-[#9B8C8A] line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <Badge variant="sale" className="text-sm">
                      Tiết kiệm {getDiscountLabel(product.discountPercentage)}
                    </Badge>
                  </>
                )}
              </div>
            </div>

            <div className="text-xs text-[#5C4D4B] space-y-1 sm:text-right">
              <p className="flex items-center sm:justify-end gap-1 text-[#3B7A57] font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Còn hàng chính hãng</span>
              </p>
              <p className="text-brand-muted">Mã SP: {product.slug}</p>
            </div>
          </div>

          {/* PRIMARY CALL TO ACTION */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white space-y-4">
            <AddToCartButton product={summary} variant="detail" />
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <WishlistButton slug={product.slug} name={product.name} withLabel />
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 min-h-11 rounded-xl text-sm font-bold bg-brand-lavender-light hover:bg-[#E2E6F7] text-[#374880] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5668AD]"
              >
                <FacebookIcon className="w-4 h-4 fill-current shrink-0" />
                <span>Tư vấn qua Facebook</span>
              </a>
              {!isFacebookOnly && (
                <a
                  href={TIKTOK_SHOP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 min-h-11 rounded-xl text-sm font-bold bg-[#FAF6F2] hover:bg-brand-rose-light text-[#4A3B3A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                >
                  <TikTokIcon className="w-4 h-4 fill-current shrink-0" />
                  <span>Cũng có trên TikTok Shop</span>
                </a>
              )}
              <a
                href={`tel:${SITE_INFO.phone.replace(/[^0-9]/g, "")}`}
                className="inline-flex items-center gap-2 px-4 min-h-11 rounded-xl text-sm font-bold text-[#4A3B3A] hover:text-[#933D33] tabular-nums"
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>{SITE_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Trust Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-[#F4EBE6] text-xs">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-brand-primary shrink-0" />
              <div>
                <strong className="text-brand-charcoal">Bảo hành 18 tháng</strong>
                <p className="text-brand-muted text-xs">Chính hãng Livora</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <RotateCcw className="w-5 h-5 text-[#C27357] shrink-0" />
              <div>
                <strong className="text-brand-charcoal">1 đổi 1 trong 30 ngày</strong>
                <p className="text-brand-muted text-xs">Lỗi kỹ thuật NSX</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Truck className="w-5 h-5 text-[#374880] shrink-0" />
              <div>
                <strong className="text-brand-charcoal">Freeship từ 450k</strong>
                <p className="text-brand-muted text-xs">Giao hàng toàn quốc</p>
              </div>
            </div>
          </div>

          {/* Technical Specifications */}
          <div>
            <h2 className="text-lg font-black text-brand-charcoal mb-3">
              Thông số kỹ thuật
            </h2>
            <ProductSpecs specs={product.specs} />
          </div>
        </div>
      </div>

      <TrackProductView slug={product.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />

      <ProductReviews slug={product.slug} productName={product.name} />

      {/* 3. Related Products */}
      {related.length > 0 && (
        <section className="pt-6 space-y-5">
          <h2 className="text-xl sm:text-2xl font-black text-brand-charcoal">
            Sản phẩm cùng loại
          </h2>
          <ProductGrid products={related} />
        </section>
      )}

      <RecentlyViewed products={allSummaries} excludeSlug={product.slug} />
    </div>
  );
}
