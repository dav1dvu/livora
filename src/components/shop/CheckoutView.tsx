"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Landmark, Truck, Lock } from "lucide-react";
import { useShop, type CustomerInfo } from "@/lib/shop-store";
import { formatPrice, cn } from "@/lib/utils";
import {
  PAYMENT_LABELS,
  SHIPPING_LABELS,
  getShippingFee,
  type PaymentMethod,
  type ShippingMethod,
} from "@/lib/store-config";

const EMPTY_CUSTOMER: CustomerInfo = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  note: "",
};

type Errors = Partial<Record<keyof CustomerInfo, string>>;

function validate(c: CustomerInfo): Errors {
  const errors: Errors = {};
  if (c.fullName.trim().length < 2) errors.fullName = "Nhập họ và tên người nhận.";
  if (!/^(0|\+84)\d{9,10}$/.test(c.phone.replace(/[\s.]/g, "")))
    errors.phone = "Số điện thoại cần 10 số, bắt đầu bằng 0. Ví dụ: 0862405715.";
  if (c.email && !/^\S+@\S+\.\S+$/.test(c.email)) errors.email = "Email chưa đúng định dạng.";
  if (c.address.trim().length < 5) errors.address = "Nhập số nhà, tên đường, phường/xã.";
  if (c.city.trim().length < 2) errors.city = "Nhập tỉnh hoặc thành phố.";
  return errors;
}

const inputClass =
  "w-full min-h-12 px-4 rounded-xl bg-[#FAF6F2] text-brand-charcoal placeholder:text-[#9B8C8A] border border-transparent focus:outline-none focus:border-[#933D33] focus:bg-white";

export function CheckoutView() {
  const { cart, cartSubtotal, profile, placeOrder, ready } = useShop();
  const router = useRouter();
  const [customer, setCustomer] = useState<CustomerInfo>(EMPTY_CUSTOMER);
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>("standard");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("bank");
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const prefilled = useRef(false);

  useEffect(() => {
    if (ready && profile && !prefilled.current) {
      prefilled.current = true;
      setCustomer({ ...profile, note: "" });
    }
  }, [ready, profile]);

  if (!ready) {
    return <div className="h-96 rounded-3xl bg-white animate-pulse" aria-hidden="true" />;
  }

  if (cart.length === 0 && !submitting) {
    return (
      <div className="rounded-3xl bg-white p-8 sm:p-12 text-center space-y-4">
        <h2 className="text-xl font-black text-brand-charcoal">Chưa có sản phẩm để đặt</h2>
        <p className="text-sm text-[#5A4D4B]">Thêm sản phẩm vào giỏ trước, rồi quay lại trang này.</p>
        <Link href="/shop" className="inline-flex items-center justify-center px-6 min-h-12 rounded-xl bg-[#933D33] hover:bg-[#7D2E25] text-white font-bold text-sm">
          Xem sản phẩm
        </Link>
      </div>
    );
  }

  const shippingFee = getShippingFee(cartSubtotal, shippingMethod);
  const total = cartSubtotal + shippingFee;

  function update<K extends keyof CustomerInfo>(key: K, value: string) {
    setCustomer((c) => ({ ...c, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const found = validate(customer);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      document.getElementById(`checkout-${firstError}`)?.focus();
      return;
    }
    setSubmitting(true);
    const order = placeOrder({
      items: cart,
      customer: { ...customer, phone: customer.phone.replace(/[\s.]/g, "") },
      shippingMethod,
      paymentMethod,
      subtotal: cartSubtotal,
      shippingFee,
      total,
    });
    router.push(`/don-hang-cua-toi?ma=${order.code}`);
  }

  function field(
    key: keyof CustomerInfo,
    label: string,
    opts: { type?: string; autoComplete?: string; placeholder?: string; optional?: boolean; wide?: boolean } = {}
  ) {
    const id = `checkout-${key}`;
    return (
      <div className={cn("space-y-1.5", opts.wide && "sm:col-span-2")}>
        <label htmlFor={id} className="block text-sm font-bold text-brand-charcoal">
          {label} {opts.optional && <span className="font-normal text-brand-muted">(không bắt buộc)</span>}
        </label>
        <input
          id={id}
          type={opts.type ?? "text"}
          autoComplete={opts.autoComplete}
          placeholder={opts.placeholder}
          value={customer[key]}
          onChange={(e) => update(key, e.target.value)}
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? `${id}-error` : undefined}
          className={cn(inputClass, errors[key] && "border-[#B3261E]")}
        />
        {errors[key] && (
          <p id={`${id}-error`} className="text-xs font-semibold text-[#B3261E]">
            {errors[key]}
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      <div className="lg:col-span-7 space-y-6">
        <fieldset className="rounded-3xl bg-white p-5 sm:p-7 space-y-4">
          <legend className="sr-only">Thông tin người nhận</legend>
          <h2 className="text-lg font-black text-brand-charcoal">Thông tin người nhận</h2>
          {profile && (
            <p className="text-sm text-[#374880] bg-brand-lavender-light rounded-xl px-3 py-2.5">
              Chào {profile.fullName.split(" ").slice(-1)[0]}, LIVORA đã điền sẵn thông tin từ đơn trước của bạn.
            </p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {field("fullName", "Họ và tên", { autoComplete: "name", placeholder: "Nguyễn Thị Lan" })}
            {field("phone", "Số điện thoại", { type: "tel", autoComplete: "tel", placeholder: "0862405715" })}
            {field("email", "Email nhận xác nhận", { type: "email", autoComplete: "email", optional: true, wide: true })}
            {field("address", "Địa chỉ", { autoComplete: "street-address", placeholder: "Số nhà, đường, phường/xã", wide: true })}
            {field("city", "Tỉnh / Thành phố", { autoComplete: "address-level1", placeholder: "Hà Nội" })}
            {field("note", "Ghi chú cho shop", { optional: true })}
          </div>
        </fieldset>

        <fieldset className="rounded-3xl bg-white p-5 sm:p-7 space-y-3">
          <legend className="sr-only">Hình thức giao hàng</legend>
          <h2 className="text-lg font-black text-brand-charcoal flex items-center gap-2">
            <Truck className="w-5 h-5 text-[#374880]" /> Giao hàng
          </h2>
          {(Object.keys(SHIPPING_LABELS) as ShippingMethod[]).map((method) => {
            const fee = getShippingFee(cartSubtotal, method);
            return (
              <label
                key={method}
                className={cn(
                  "flex items-center gap-3 p-4 rounded-2xl cursor-pointer border-2 transition-colors",
                  shippingMethod === method ? "border-[#933D33] bg-brand-rose-light" : "border-[#F3EBE7] hover:border-brand-rose-border"
                )}
              >
                <input
                  type="radio"
                  name="shipping"
                  value={method}
                  checked={shippingMethod === method}
                  onChange={() => setShippingMethod(method)}
                  className="w-4 h-4 accent-[#933D33]"
                />
                <span className="flex-1 text-sm font-semibold">{SHIPPING_LABELS[method]}</span>
                <span className="text-sm font-bold tabular-nums">{fee === 0 ? "Miễn phí" : formatPrice(fee)}</span>
              </label>
            );
          })}
        </fieldset>

        <fieldset className="rounded-3xl bg-white p-5 sm:p-7 space-y-3">
          <legend className="sr-only">Phương thức thanh toán</legend>
          <h2 className="text-lg font-black text-brand-charcoal flex items-center gap-2">
            <Landmark className="w-5 h-5 text-[#374880]" /> Thanh toán
          </h2>
          {(Object.keys(PAYMENT_LABELS) as PaymentMethod[]).map((method) => (
            <label
              key={method}
              className={cn(
                "flex items-start gap-3 p-4 rounded-2xl cursor-pointer border-2 transition-colors",
                paymentMethod === method ? "border-[#933D33] bg-brand-rose-light" : "border-[#F3EBE7] hover:border-brand-rose-border"
              )}
            >
              <input
                type="radio"
                name="payment"
                value={method}
                checked={paymentMethod === method}
                onChange={() => setPaymentMethod(method)}
                className="w-4 h-4 mt-0.5 accent-[#933D33]"
              />
              <span className="flex-1">
                <span className="block text-sm font-semibold">{PAYMENT_LABELS[method]}</span>
                <span className="block text-xs text-[#5A4D4B] mt-0.5">
                  {method === "bank"
                    ? "Sau khi đặt, bạn nhận số tài khoản, mã QR và nội dung chuyển khoản theo mã đơn."
                    : "Trả tiền mặt cho nhân viên giao hàng khi nhận và kiểm tra hàng."}
                </span>
              </span>
            </label>
          ))}
        </fieldset>
      </div>

      <aside className="lg:col-span-5 rounded-3xl bg-white p-5 sm:p-7 space-y-4 lg:sticky lg:top-36" aria-label="Đơn hàng của bạn">
        <h2 className="text-lg font-black text-brand-charcoal">Đơn hàng ({cart.length} sản phẩm)</h2>
        <ul className="space-y-3 max-h-72 overflow-y-auto pr-1">
          {cart.map((item) => (
            <li key={item.slug} className="flex gap-3 items-center">
              <div className="relative w-14 h-14 rounded-xl bg-[#FAF6F2] shrink-0 overflow-hidden">
                <Image src={item.image} alt="" fill sizes="56px" className="object-contain p-1" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold line-clamp-2 leading-snug">{item.name}</p>
                <p className="text-xs text-brand-muted tabular-nums">Số lượng: {item.quantity}</p>
              </div>
              <span className="text-sm font-bold tabular-nums">{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <dl className="space-y-2 text-sm tabular-nums pt-3 border-t border-[#F3EBE7]">
          <div className="flex justify-between">
            <dt className="text-[#5A4D4B]">Tiền hàng</dt>
            <dd className="font-bold">{formatPrice(cartSubtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#5A4D4B]">Phí giao hàng</dt>
            <dd className="font-bold">{shippingFee === 0 ? "Miễn phí" : formatPrice(shippingFee)}</dd>
          </div>
          <div className="flex justify-between pt-3 border-t border-[#F3EBE7] text-base">
            <dt className="font-bold">Tổng thanh toán</dt>
            <dd className="font-black text-xl text-[#933D33]">{formatPrice(total)}</dd>
          </div>
        </dl>
        <button
          type="submit"
          disabled={submitting}
          className="w-full min-h-12 rounded-xl bg-[#933D33] hover:bg-[#7D2E25] disabled:opacity-60 text-white font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#933D33]"
        >
          {submitting ? "Đang tạo đơn…" : "Đặt hàng"}
        </button>
        <p className="text-xs text-[#5A4D4B] flex items-start gap-2">
          <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>
            Bấm “Đặt hàng” là bạn đồng ý với{" "}
            <Link href="/chinh-sach/mua-hang" className="underline hover:text-[#933D33]">chính sách mua hàng</Link> và{" "}
            <Link href="/chinh-sach/doi-tra" className="underline hover:text-[#933D33]">chính sách đổi trả</Link> của LIVORA.
          </span>
        </p>
      </aside>
    </form>
  );
}
