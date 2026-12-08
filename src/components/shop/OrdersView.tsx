"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, PackageSearch } from "lucide-react";
import { useShop, ORDER_STATUS_LABELS, type Order } from "@/lib/shop-store";
import { formatPrice, cn } from "@/lib/utils";
import { PAYMENT_LABELS, SHIPPING_LABELS } from "@/lib/store-config";
import { BankTransferBox } from "./BankTransferBox";

const STATUS_STYLES: Record<Order["status"], string> = {
  awaiting_payment: "bg-[#FFF1D6] text-[#7A4B00]",
  payment_reported: "bg-brand-lavender-light text-[#374880]",
  confirmed: "bg-[#E3F2E8] text-[#2D6A47]",
  cancelled: "bg-[#F3EBE7] text-[#5A4D4B]",
};

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short" }).format(new Date(iso));
}

function OrderCard({ order, highlighted }: { order: Order; highlighted: boolean }) {
  const { updateOrderStatus } = useShop();

  return (
    <article
      id={order.code}
      className={cn("rounded-3xl bg-white p-5 sm:p-7 space-y-5", highlighted && "ring-2 ring-[#933D33]")}
      aria-labelledby={`${order.code}-title`}
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id={`${order.code}-title`} className="text-lg font-black text-brand-charcoal tabular-nums">
            Đơn {order.code}
          </h2>
          <p className="text-xs text-brand-muted">Đặt lúc {formatDate(order.createdAt)}</p>
        </div>
        <span className={cn("text-xs font-bold px-3 py-1.5 rounded-full", STATUS_STYLES[order.status])}>
          {ORDER_STATUS_LABELS[order.status]}
        </span>
      </header>

      {order.paymentMethod === "bank" && order.status === "awaiting_payment" && (
        <div className="space-y-3">
          <BankTransferBox amount={order.total} orderCode={order.code} />
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => updateOrderStatus(order.code, "payment_reported")}
              className="inline-flex items-center gap-2 px-5 min-h-11 rounded-xl bg-[#933D33] hover:bg-[#7D2E25] text-white text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#933D33]"
            >
              <CheckCircle2 className="w-4 h-4" /> Tôi đã chuyển khoản
            </button>
            <button
              type="button"
              onClick={() => updateOrderStatus(order.code, "cancelled")}
              className="inline-flex items-center px-5 min-h-11 rounded-xl bg-[#FAF6F2] hover:bg-brand-rose-light text-[#4A3B3A] text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              Hủy đơn
            </button>
          </div>
        </div>
      )}

      <ul className="divide-y divide-[#F3EBE7]">
        {order.items.map((item) => (
          <li key={item.slug} className="flex items-center gap-3 py-3">
            <div className="relative w-14 h-14 rounded-xl bg-[#FAF6F2] shrink-0 overflow-hidden">
              <Image src={item.image} alt="" fill sizes="56px" className="object-contain p-1" />
            </div>
            <Link href={`/san-pham/${item.slug}`} className="flex-1 min-w-0 text-sm font-semibold leading-snug line-clamp-2 hover:text-[#933D33]">
              {item.name}
            </Link>
            <span className="text-xs text-brand-muted tabular-nums shrink-0">x{item.quantity}</span>
            <span className="text-sm font-bold tabular-nums shrink-0">{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div className="space-y-1">
          <h3 className="font-bold text-brand-charcoal">Giao tới</h3>
          <p>{order.customer.fullName} · <span className="tabular-nums">{order.customer.phone}</span></p>
          <p className="text-[#5A4D4B]">{order.customer.address}, {order.customer.city}</p>
          <p className="text-[#5A4D4B]">{SHIPPING_LABELS[order.shippingMethod]}</p>
        </div>
        <dl className="space-y-1 tabular-nums">
          <div className="flex justify-between"><dt className="text-[#5A4D4B]">Tiền hàng</dt><dd>{formatPrice(order.subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-[#5A4D4B]">Phí giao</dt><dd>{order.shippingFee === 0 ? "Miễn phí" : formatPrice(order.shippingFee)}</dd></div>
          <div className="flex justify-between font-black text-base"><dt>Tổng</dt><dd className="text-[#933D33]">{formatPrice(order.total)}</dd></div>
          <div className="flex justify-between text-xs"><dt className="text-[#5A4D4B]">Thanh toán</dt><dd>{PAYMENT_LABELS[order.paymentMethod]}</dd></div>
        </dl>
      </div>
    </article>
  );
}

export function OrdersView() {
  const { orders, ready } = useShop();
  const searchParams = useSearchParams();
  const justPlaced = searchParams.get("ma");
  const [phoneFilter, setPhoneFilter] = useState("");

  if (!ready) return <div className="h-64 rounded-3xl bg-white animate-pulse" aria-hidden="true" />;

  if (orders.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-8 sm:p-12 text-center space-y-4">
        <PackageSearch className="w-10 h-10 mx-auto text-brand-rose" />
        <h2 className="text-xl font-black">Bạn chưa có đơn hàng nào</h2>
        <p className="text-sm text-[#5A4D4B]">Đơn đặt trên trình duyệt này sẽ hiện ở đây để bạn theo dõi.</p>
        <Link href="/shop" className="inline-flex items-center justify-center px-6 min-h-12 rounded-xl bg-[#933D33] hover:bg-[#7D2E25] text-white font-bold text-sm">
          Bắt đầu mua sắm
        </Link>
      </div>
    );
  }

  const digits = phoneFilter.replace(/\D/g, "");
  const visible = digits ? orders.filter((o) => o.customer.phone.includes(digits)) : orders;
  const placed = justPlaced ? orders.find((o) => o.code === justPlaced) : undefined;

  return (
    <div className="space-y-6">
      {placed && (
        <div role="status" className="rounded-3xl bg-[#E3F2E8] text-[#2D6A47] p-5 sm:p-6 flex gap-3">
          <CheckCircle2 className="w-6 h-6 shrink-0" />
          <div>
            <p className="font-black text-lg">Đặt hàng thành công</p>
            <p className="text-sm">
              Mã đơn của bạn là <strong className="tabular-nums">{placed.code}</strong>.{" "}
              {placed.paymentMethod === "bank"
                ? "Chuyển khoản theo hướng dẫn bên dưới, LIVORA sẽ gọi xác nhận trong 30 phút sau khi nhận tiền."
                : "LIVORA sẽ gọi xác nhận và giao hàng, bạn trả tiền khi nhận."}
            </p>
          </div>
        </div>
      )}

      <div className="rounded-2xl bg-white p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <label htmlFor="order-phone" className="text-sm font-bold shrink-0">Tra cứu theo số điện thoại</label>
        <input
          id="order-phone"
          type="tel"
          inputMode="numeric"
          value={phoneFilter}
          onChange={(e) => setPhoneFilter(e.target.value)}
          placeholder="Nhập số điện thoại đặt hàng"
          className="flex-1 min-h-11 px-4 rounded-xl bg-[#FAF6F2] border border-transparent focus:outline-none focus:border-[#933D33] focus:bg-white"
        />
      </div>

      {visible.length === 0 ? (
        <p className="text-sm text-[#5A4D4B] text-center py-8">Không có đơn nào khớp số điện thoại này.</p>
      ) : (
        visible.map((order) => (
          <OrderCard key={order.code} order={order} highlighted={order.code === justPlaced} />
        ))
      )}
    </div>
  );
}
