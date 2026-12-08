import { BCT_NOTICE_URL } from "@/lib/store-config";
import { cn } from "@/lib/utils";

/**
 * Huy hiệu "Đã thông báo Bộ Công Thương".
 * Khi đăng ký thật trên online.gov.vn, thay href bằng đường dẫn hồ sơ
 * và có thể thay SVG bằng ảnh logo chính thức được cấp.
 */
export function BctBadge({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <a
      href={BCT_NOTICE_URL}
      target="_blank"
      rel="noopener noreferrer nofollow"
      aria-label="Website đã thông báo với Bộ Công Thương (mở trong tab mới)"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-xl px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose",
        tone === "dark" ? "bg-white" : "bg-[#EAF2FB]",
        className
      )}
    >
      <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill="#0A5DB6" />
        <circle cx="20" cy="20" r="15" fill="none" stroke="#fff" strokeWidth="1.5" />
        <path d="M12.5 20.5l5 5 10-11" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="flex flex-col leading-tight">
        <span className="text-[13px] font-black text-[#0A5DB6]">ĐÃ THÔNG BÁO</span>
        <span className="text-[11px] font-bold text-[#C8102E]">BỘ CÔNG THƯƠNG</span>
      </span>
    </a>
  );
}
