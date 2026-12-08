import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { BctBadge } from "@/components/shop/BctBadge";
import { POLICIES } from "@/lib/policies";

export const metadata: Metadata = {
  title: "Chính sách | LIVORA Official",
  description: "Chính sách mua hàng, thanh toán, vận chuyển, đổi trả và bảo hành của LIVORA Official.",
  alternates: { canonical: "/chinh-sach" },
};

export default function PoliciesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <Breadcrumb items={[{ label: "Chính sách" }]} />
      <h1 className="text-2xl sm:text-4xl font-black text-[#1E1616] tracking-tight mb-6">Chính sách của LIVORA</h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {POLICIES.map((p) => (
          <li key={p.slug}>
            <Link href={`/chinh-sach/${p.slug}`} className="block h-full rounded-3xl bg-white p-6 hover:ring-2 hover:ring-brand-rose-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary">
              <h2 className="text-lg font-black text-brand-charcoal">{p.title}</h2>
              <p className="text-sm text-[#5A4D4B] mt-1.5">{p.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8"><BctBadge /></div>
    </div>
  );
}
