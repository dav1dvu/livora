export const SITE_URL = "https://livora-official.vercel.app";

// Cấu hình bán hàng dùng chung cho giỏ hàng, thanh toán và chatbot.
// Sửa thông tin ngân hàng ở đây trước khi nộp bài / chạy thật.

export const BANK_TRANSFER = {
  /** Mã ngân hàng theo chuẩn VietQR, ví dụ: MB, VCB, TCB, ACB, BIDV, VPB */
  bankCode: "MB",
  bankName: "Ngân hàng TMCP Quân đội (MB Bank)",
  /** Để trống thì web ẩn mã QR và hiển thị "Đang cập nhật" */
  accountNumber: "",
  accountName: "CONG TY LIVORA VIET NAM",
};

export const SHIPPING = {
  freeShipThreshold: 450_000,
  standardFee: 30_000,
  expressFee: 50_000,
};

export type ShippingMethod = "standard" | "express";
export type PaymentMethod = "bank" | "cod";

export const SHIPPING_LABELS: Record<ShippingMethod, string> = {
  standard: "Giao tiêu chuẩn (2–4 ngày)",
  express: "Giao nhanh nội thành Hà Nội (trong 24 giờ)",
};

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  bank: "Chuyển khoản ngân hàng",
  cod: "Thanh toán khi nhận hàng (COD)",
};

export function getShippingFee(subtotal: number, method: ShippingMethod): number {
  if (subtotal <= 0) return 0;
  if (method === "express") return SHIPPING.expressFee;
  return subtotal >= SHIPPING.freeShipThreshold ? 0 : SHIPPING.standardFee;
}

export function hasBankAccount(): boolean {
  return /^\d{6,20}$/.test(BANK_TRANSFER.accountNumber);
}

export function getVietQrUrl(amount: number, note: string): string | null {
  if (!hasBankAccount()) return null;
  const params = new URLSearchParams({
    amount: String(Math.round(amount)),
    addInfo: note,
    accountName: BANK_TRANSFER.accountName,
  });
  return `https://img.vietqr.io/image/${BANK_TRANSFER.bankCode}-${BANK_TRANSFER.accountNumber}-compact2.png?${params.toString()}`;
}

export const BCT_NOTICE_URL = "http://online.gov.vn/";
