"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useShop } from "@/lib/shop-store";
import { formatPrice } from "@/lib/utils";
import { SHIPPING, getShippingFee } from "@/lib/store-config";

export function CartView() {
  const { cart, cartSubtotal, setQuantity, removeFromCart, ready } = useShop();

  if (!ready) {
    return <div className="h-64 rounded-3xl bg-white animate-pulse" aria-hidden="true" />;
  }

  if (cart.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-8 sm:p-12 text-center space-y-4">
        <ShoppingBag className="w-10 h-10 mx-auto text-brand-rose" />
        <h2 className="text-xl font-black text-brand-charcoal">Giỏ hàng đang trống</h2>
        <p className="text-sm text-[#5A4D4B] max-w-sm mx-auto">
          Chọn nồi nấu chậm, máy xay ăn dặm hoặc đồ dùng cho bé rồi bấm “Thêm vào giỏ”.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center px-6 min-h-12 rounded-xl bg-[#933D33] hover:bg-[#7D2E25] text-white font-bold text-sm transition-colors"
        >
          Xem sản phẩm
        </Link>
      </div>
    );
  }

  const shippingFee = getShippingFee(cartSubtotal, "standard");
  const remainingForFreeShip = SHIPPING.freeShipThreshold - cartSubtotal;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      <ul className="lg:col-span-8 rounded-3xl bg-white divide-y divide-[#F3EBE7]">
        {cart.map((item) => (
          <li key={item.slug} className="p-4 sm:p-5 flex gap-4">
            <Link
              href={`/san-pham/${item.slug}`}
              className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-xl bg-[#FAF6F2] overflow-hidden"
            >
              <Image src={item.image} alt="" fill sizes="96px" className="object-contain p-1.5" />
            </Link>
            <div className="flex-1 min-w-0 flex flex-col gap-2">
              <Link
                href={`/san-pham/${item.slug}`}
                className="font-bold text-sm sm:text-base text-brand-charcoal leading-snug line-clamp-2 hover:text-[#933D33]"
              >
                {item.name}
              </Link>
              <span className="text-sm font-bold text-[#933D33] tabular-nums">
                {formatPrice(item.price)}
              </span>
              <div className="flex items-center justify-between gap-3 mt-auto">
                <div className="inline-flex items-center rounded-xl bg-[#FAF6F2]" role="group" aria-label={`Số lượng ${item.name}`}>
                  <button
                    type="button"
                    onClick={() => setQuantity(item.slug, item.quantity - 1)}
                    className="w-10 h-10 inline-flex items-center justify-center rounded-xl hover:bg-brand-rose-light cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                    aria-label="Giảm một"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-9 text-center text-sm font-bold tabular-nums">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(item.slug, item.quantity + 1)}
                    className="w-10 h-10 inline-flex items-center justify-center rounded-xl hover:bg-brand-rose-light cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                    aria-label="Thêm một"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromCart(item.slug)}
                  className="inline-flex items-center gap-1.5 px-3 min-h-10 rounded-xl text-xs font-bold text-brand-muted hover:text-[#933D33] hover:bg-brand-rose-light cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Xóa</span>
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="lg:col-span-4 rounded-3xl bg-white p-5 sm:p-6 space-y-4 lg:sticky lg:top-36" aria-label="Tóm tắt giỏ hàng">
        <h2 className="text-lg font-black text-brand-charcoal">Tạm tính</h2>
        <dl className="space-y-2 text-sm tabular-nums">
          <div className="flex justify-between">
            <dt className="text-[#5A4D4B]">Tiền hàng</dt>
            <dd className="font-bold">{formatPrice(cartSubtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#5A4D4B]">Phí giao tiêu chuẩn</dt>
            <dd className="font-bold">{shippingFee === 0 ? "Miễn phí" : formatPrice(shippingFee)}</dd>
          </div>
          <div className="flex justify-between pt-3 border-t border-[#F3EBE7] text-base">
            <dt className="font-bold">Tổng cộng</dt>
            <dd className="font-black text-[#933D33]">{formatPrice(cartSubtotal + shippingFee)}</dd>
          </div>
        </dl>
        {remainingForFreeShip > 0 && (
          <p className="text-xs text-[#374880] bg-brand-lavender-light rounded-xl px-3 py-2.5">
            Mua thêm {formatPrice(remainingForFreeShip)} để được miễn phí giao hàng.
          </p>
        )}
        <Link
          href="/thanh-toan"
          className="flex items-center justify-center w-full min-h-12 rounded-xl bg-[#933D33] hover:bg-[#7D2E25] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#933D33]"
        >
          Tiến hành đặt hàng
        </Link>
        <Link href="/shop" className="block text-center text-sm font-bold text-[#933D33] hover:underline">
          Tiếp tục mua sắm
        </Link>
      </aside>
    </div>
  );
}
