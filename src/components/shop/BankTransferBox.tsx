"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { BANK_TRANSFER, getVietQrUrl, hasBankAccount } from "@/lib/store-config";
import { formatPrice } from "@/lib/utils";

function CopyRow({ label, value, display }: { label: string; value: string; display?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <dt className="text-xs text-[#5A4D4B]">{label}</dt>
      <dd className="flex items-center gap-2 text-sm font-bold text-brand-charcoal text-right tabular-nums">
        <span>{display ?? value}</span>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(value);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1500);
            } catch {
              /* clipboard blocked: nothing to do */
            }
          }}
          className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#374880] hover:bg-brand-lavender-light cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#374880]"
          aria-label={copied ? `Đã sao chép ${label}` : `Sao chép ${label}`}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
        </button>
      </dd>
    </div>
  );
}

export function BankTransferBox({ amount, orderCode }: { amount: number; orderCode: string }) {
  const note = `${orderCode} LIVORA`;
  const qr = getVietQrUrl(amount, note);

  return (
    <div className="rounded-2xl bg-brand-lavender-light p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-5 items-start">
      <div className="mx-auto sm:mx-0 w-44 h-44 rounded-xl bg-white flex items-center justify-center overflow-hidden">
        {qr ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={qr} alt={`Mã QR chuyển khoản ${formatPrice(amount)} cho đơn ${orderCode}`} className="w-full h-full object-contain" />
        ) : (
          <p className="text-xs text-center text-brand-muted px-4">Mã QR hiện khi shop cập nhật số tài khoản.</p>
        )}
      </div>
      <div>
        <p className="text-sm font-bold text-[#374880] mb-1">Quét mã QR bằng app ngân hàng, hoặc chuyển khoản theo thông tin:</p>
        <dl className="divide-y divide-[#CCD3F0]">
          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="text-xs text-[#5A4D4B]">Ngân hàng</dt>
            <dd className="text-sm font-bold text-right">{BANK_TRANSFER.bankName}</dd>
          </div>
          {hasBankAccount() ? (
            <CopyRow label="Số tài khoản" value={BANK_TRANSFER.accountNumber} />
          ) : (
            <div className="flex items-center justify-between gap-3 py-2">
              <dt className="text-xs text-[#5A4D4B]">Số tài khoản</dt>
              <dd className="text-sm font-bold">Đang cập nhật</dd>
            </div>
          )}
          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="text-xs text-[#5A4D4B]">Chủ tài khoản</dt>
            <dd className="text-sm font-bold text-right">{BANK_TRANSFER.accountName}</dd>
          </div>
          <CopyRow label="Số tiền" value={String(amount)} display={formatPrice(amount)} />
          <CopyRow label="Nội dung chuyển khoản" value={note} />
        </dl>
      </div>
    </div>
  );
}
