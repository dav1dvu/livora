import { BadgeCheck, ShieldCheck, Baby, Truck } from "lucide-react";

const REASONS = [
  {
    icon: BadgeCheck,
    title: "Hàng chính hãng Bear, có tem điện tử",
    body: "LIVORA nhập trực tiếp bản quốc tế, mỗi máy có mã bảo hành tra cứu được. Không bán hàng trôi nổi, không hàng trưng bày.",
  },
  {
    icon: ShieldCheck,
    title: "Bảo hành 18 tháng, 1 đổi 1 trong 30 ngày",
    body: "Máy lỗi kỹ thuật được đổi máy mới ngay, LIVORA chịu phí gửi. Sau 30 ngày vẫn được sửa miễn phí tại trung tâm ở Thanh Xuân.",
  },
  {
    icon: Baby,
    title: "Tư vấn theo tuổi và khẩu phần của bé",
    body: "Bấm “Tư vấn nhanh” hoặc gọi hotline để được gợi ý đúng dung tích nồi, cối xay cho giai đoạn ăn dặm của con, không cần chọn máy đắt nhất.",
  },
  {
    icon: Truck,
    title: "Đặt trên web, giao tận nhà toàn quốc",
    body: "Chuyển khoản có mã QR hoặc trả tiền khi nhận. Miễn phí giao cho đơn từ 450.000₫, nội thành Hà Nội có giao trong 24 giờ.",
  },
];

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-4 space-y-3">
          <h2 id="why-heading" className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1616] leading-[1.1] text-balance">
            Tại sao chọn chúng tôi?
          </h2>
          <p className="text-sm sm:text-base text-[#5A4D4B] leading-relaxed max-w-sm text-pretty">
            Mua đồ cho bé, điều mẹ cần là yên tâm. Đây là bốn điều LIVORA cam kết với mỗi đơn hàng.
          </p>
        </div>
        <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
          {REASONS.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-4 pt-5 border-t-2 border-[#EDD2CC]">
              <Icon className="w-6 h-6 text-[#933D33] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-black text-brand-charcoal leading-snug">{title}</h3>
                <p className="text-sm text-[#5A4D4B] leading-relaxed text-pretty">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
