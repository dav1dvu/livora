import Link from "next/link";
import Image from "next/image";

/**
 * Banner quảng cáo đối tác (Bear – thương hiệu LIVORA phân phối).
 * Đổi nội dung / ảnh / link ở đây khi có chương trình mới.
 */
export function PartnerBanner() {
  return (
    <section aria-label="Quảng cáo đối tác" className="py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/danh-muc/noi-nau-cham"
          className="group relative grid grid-cols-1 md:grid-cols-[1.3fr_1fr] items-center overflow-hidden rounded-3xl bg-[#374880] text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#9DA9DC]"
        >
          <div className="p-6 sm:p-10 lg:p-12 space-y-4 relative z-10">
            <p className="inline-flex items-center gap-2 text-xs font-bold bg-white/15 rounded-full px-3 py-1">
              Đối tác chính hãng
              <span className="font-black tracking-wide">Bear</span>
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.05] text-balance">
              Tuần lễ nồi nấu chậm Bear, giảm đến 37%
            </h2>
            <p className="text-sm sm:text-base text-[#E2E6F7] max-w-md text-pretty">
              Năm mẫu nồi thố sứ từ 0,8 đến 2,5 lít, giá từ 500.000₫. Áp dụng khi đặt trên website LIVORA.
            </p>
            <span className="inline-flex items-center px-6 min-h-12 rounded-xl bg-white text-[#374880] font-bold text-sm group-hover:bg-[#EEF0FA] transition-colors">
              Xem các mẫu nồi
            </span>
          </div>
          <div className="relative h-56 md:h-full min-h-64 bg-[#EEF0FA]">
            <Image
              src="/images/products/noi-nau-cham-bear-16l-sb-nnc16-ban-quoc-te/thumb.jpg"
              alt="Nồi nấu chậm Bear 1,6 lít"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-contain p-6 transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
            />
          </div>
          <span className="absolute top-3 right-4 text-[11px] text-white/70 md:text-[#374880]/60 z-10">Quảng cáo</span>
        </Link>
      </div>
    </section>
  );
}
