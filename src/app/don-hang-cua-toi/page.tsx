import { Suspense } from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { OrdersView } from "@/components/shop/OrdersView";

export const metadata: Metadata = {
  title: "Đơn hàng của tôi | LIVORA Official",
  robots: { index: false, follow: true },
};

export default function MyOrdersPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <Breadcrumb items={[{ label: "Đơn hàng của tôi" }]} />
      <h1 className="text-2xl sm:text-4xl font-black text-[#1E1616] tracking-tight mb-6">Đơn hàng của tôi</h1>
      <Suspense fallback={<div className="h-64 rounded-3xl bg-white animate-pulse" aria-hidden="true" />}>
        <OrdersView />
      </Suspense>
    </div>
  );
}
