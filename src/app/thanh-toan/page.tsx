import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CheckoutView } from "@/components/shop/CheckoutView";

export const metadata: Metadata = {
  title: "Đặt hàng | LIVORA Official",
  robots: { index: false, follow: true },
};

export default function CheckoutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <Breadcrumb items={[{ label: "Giỏ hàng", href: "/gio-hang" }, { label: "Đặt hàng" }]} />
      <h1 className="text-2xl sm:text-4xl font-black text-[#1E1616] tracking-tight mb-6">Đặt hàng</h1>
      <CheckoutView />
    </div>
  );
}
