import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CartView } from "@/components/shop/CartView";

export const metadata: Metadata = {
  title: "Giỏ hàng | LIVORA Official",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <Breadcrumb items={[{ label: "Shop", href: "/shop" }, { label: "Giỏ hàng" }]} />
      <h1 className="text-2xl sm:text-4xl font-black text-[#1E1616] tracking-tight mb-6">Giỏ hàng</h1>
      <CartView />
    </div>
  );
}
