import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WishlistView } from "@/components/shop/SavedProductsView";
import { getProducts } from "@/lib/products";
import { toProductSummary } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Sản phẩm yêu thích | LIVORA Official",
  robots: { index: false, follow: true },
};

export default async function WishlistPage() {
  const products = (await getProducts()).map(toProductSummary);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <Breadcrumb items={[{ label: "Sản phẩm yêu thích" }]} />
      <h1 className="text-2xl sm:text-4xl font-black text-[#1E1616] tracking-tight mb-6">Sản phẩm yêu thích</h1>
      <WishlistView products={products} />
    </div>
  );
}
