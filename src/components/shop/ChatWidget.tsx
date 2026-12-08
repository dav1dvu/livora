"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MessageCircle, X, Send, PhoneCall } from "lucide-react";
import { FacebookIcon } from "@/components/ui/Icons";
import { FACEBOOK_PAGE_URL, SITE_INFO } from "@/lib/types";
import { SHIPPING } from "@/lib/store-config";
import { formatPrice } from "@/lib/utils";

interface BotLink { label: string; href: string; external?: boolean }
interface Message { from: "bot" | "user"; text: string; links?: BotLink[] }
interface Topic { id: string; label: string; keywords: string[]; answer: string; links?: BotLink[] }

const TOPICS: Topic[] = [
  {
    id: "choose-cooker",
    label: "Chọn nồi nấu chậm",
    keywords: ["nồi", "nau cham", "nấu chậm", "dung tích", "lít", "chọn nồi"],
    answer:
      "Bé 6–12 tháng ăn 1–2 bữa cháo/ngày: chọn nồi 0,8–1 lít. Nấu cho cả nhà hoặc hầm canh: chọn 1,6–2,5 lít. Tất cả nồi Bear tại LIVORA có thố sứ và hẹn giờ.",
    links: [{ label: "Xem nồi nấu chậm", href: "/danh-muc/noi-nau-cham" }],
  },
  {
    id: "choose-blender",
    label: "Chọn máy xay ăn dặm",
    keywords: ["máy xay", "xay", "ăn dặm"],
    answer:
      "Máy 0,3 lít hợp xay từng bữa nhỏ cho bé mới ăn dặm. Nếu muốn xay thịt, rau củ số lượng lớn hơn, chọn máy 0,6 lít có 2 cối.",
    links: [{ label: "Xem máy xay ăn dặm", href: "/danh-muc/may-xay-an-dam" }],
  },
  {
    id: "shipping",
    label: "Phí giao hàng",
    keywords: ["ship", "giao", "vận chuyển", "phí", "bao lâu"],
    answer: `Miễn phí giao tiêu chuẩn cho đơn từ ${formatPrice(SHIPPING.freeShipThreshold)}, dưới mức này phí ${formatPrice(SHIPPING.standardFee)}. Giao 2–4 ngày toàn quốc, giao nhanh trong 24 giờ nội thành Hà Nội.`,
    links: [{ label: "Chính sách vận chuyển", href: "/chinh-sach/van-chuyen" }],
  },
  {
    id: "payment",
    label: "Cách thanh toán",
    keywords: ["thanh toán", "chuyển khoản", "cod", "qr", "trả tiền", "ngân hàng"],
    answer:
      "Bạn có thể chuyển khoản (có mã QR và nội dung theo mã đơn) hoặc trả tiền mặt khi nhận hàng. Đặt xong, vào “Đơn hàng của tôi” để xem hướng dẫn chuyển khoản.",
    links: [{ label: "Chính sách thanh toán", href: "/chinh-sach/thanh-toan" }],
  },
  {
    id: "returns",
    label: "Đổi trả, bảo hành",
    keywords: ["đổi", "trả", "bảo hành", "lỗi", "hỏng"],
    answer: "Sản phẩm lỗi kỹ thuật được 1 đổi 1 trong 30 ngày, bảo hành chính hãng 18 tháng. Giữ hộp và hóa đơn giúp LIVORA xử lý nhanh hơn.",
    links: [{ label: "Chính sách đổi trả", href: "/chinh-sach/doi-tra" }],
  },
  {
    id: "order-status",
    label: "Kiểm tra đơn hàng",
    keywords: ["đơn", "kiểm tra", "theo dõi", "mã đơn"],
    answer: "Mở trang “Đơn hàng của tôi” để xem trạng thái, thông tin chuyển khoản và tra cứu theo số điện thoại.",
    links: [{ label: "Đơn hàng của tôi", href: "/don-hang-cua-toi" }],
  },
  {
    id: "human",
    label: "Gặp nhân viên tư vấn",
    keywords: ["nhân viên", "người", "tư vấn viên", "gọi", "hotline", "facebook"],
    answer: `Nhân viên LIVORA trực 8:00–21:00 mỗi ngày. Nhắn Fanpage Facebook hoặc gọi ${SITE_INFO.phone}.`,
    links: [
      { label: "Nhắn Facebook", href: FACEBOOK_PAGE_URL, external: true },
      { label: `Gọi ${SITE_INFO.phone}`, href: `tel:${SITE_INFO.phone.replace(/\D/g, "")}` },
    ],
  },
];

const GREETING: Message = {
  from: "bot",
  text: "Chào bạn, mình là trợ lý LIVORA. Bạn cần hỗ trợ gì? Chọn một chủ đề hoặc gõ câu hỏi.",
};

function normalize(text: string) {
  return text.toLowerCase().normalize("NFC");
}

function findTopic(text: string): Topic | undefined {
  const q = normalize(text);
  return TOPICS.find((t) => t.keywords.some((k) => q.includes(normalize(k))));
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function ask(text: string, topic?: Topic) {
    const match = topic ?? findTopic(text);
    const reply: Message = match
      ? { from: "bot", text: match.answer, links: match.links }
      : {
          from: "bot",
          text: "Câu này mình chưa trả lời được. Bạn nhắn Fanpage hoặc gọi hotline để nhân viên hỗ trợ ngay nhé.",
          links: TOPICS.find((t) => t.id === "human")?.links,
        };
    setMessages((m) => [...m, { from: "user", text }, reply]);
  }

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="chat-title"
          className="fixed z-50 bottom-20 right-4 sm:right-5 w-[min(24rem,calc(100vw-2rem))] h-[min(34rem,calc(100dvh-7rem))] rounded-3xl bg-white shadow-2xl flex flex-col overflow-hidden"
        >
          <header className="bg-[#241818] text-white px-5 py-4 flex items-center justify-between">
            <div>
              <h2 id="chat-title" className="font-black">Tư vấn nhanh LIVORA</h2>
              <p className="text-xs text-[#D9CECB]">Trả lời tự động · nhân viên trực 8:00–21:00</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="w-10 h-10 inline-flex items-center justify-center rounded-xl hover:bg-white/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Đóng khung tư vấn">
              <X className="w-5 h-5" />
            </button>
          </header>

          <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FCF8F5]" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={m.from === "user" ? "flex justify-end" : "flex justify-start"}>
                <div className={m.from === "user" ? "max-w-[85%] rounded-2xl rounded-br-md bg-[#933D33] text-white px-4 py-2.5 text-sm" : "max-w-[90%] rounded-2xl rounded-bl-md bg-white text-brand-charcoal px-4 py-2.5 text-sm space-y-2"}>
                  <p className="leading-relaxed">{m.text}</p>
                  {m.links && (
                    <div className="flex flex-wrap gap-2">
                      {m.links.map((l) =>
                        l.external || l.href.startsWith("tel:") ? (
                          <a key={l.href} href={l.href} target={l.external ? "_blank" : undefined} rel={l.external ? "noopener noreferrer" : undefined} className="text-xs font-bold text-[#374880] underline">
                            {l.label}
                          </a>
                        ) : (
                          <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-xs font-bold text-[#374880] underline">
                            {l.label}
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-[#F3EBE7] bg-white">
            <div className="flex gap-2 overflow-x-auto px-3 pt-3 pb-1" aria-label="Chủ đề gợi ý">
              {TOPICS.map((t) => (
                <button key={t.id} type="button" onClick={() => ask(t.label, t)} className="shrink-0 px-3 min-h-9 rounded-full bg-brand-rose-light text-[#933D33] text-xs font-bold hover:bg-[#F8DFD7] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary">
                  {t.label}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!input.trim()) return;
                ask(input.trim());
                setInput("");
              }}
              className="flex gap-2 p-3"
            >
              <label htmlFor="chat-input" className="sr-only">Nhập câu hỏi</label>
              <input ref={inputRef} id="chat-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ví dụ: phí ship bao nhiêu?" className="flex-1 min-h-11 px-4 rounded-xl bg-[#FAF6F2] border border-transparent focus:outline-none focus:border-[#933D33] focus:bg-white text-sm" />
              <button type="submit" className="w-11 h-11 inline-flex items-center justify-center rounded-xl bg-[#933D33] hover:bg-[#7D2E25] text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#933D33]" aria-label="Gửi câu hỏi">
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="grid grid-cols-2 gap-2 px-3 pb-3">
              <a href={FACEBOOK_PAGE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5 min-h-10 rounded-xl bg-[#374880] hover:bg-[#2B3966] text-white text-xs font-bold">
                <FacebookIcon className="w-4 h-4 fill-current" /> Tư vấn qua Facebook
              </a>
              <a href={`tel:${SITE_INFO.phone.replace(/\D/g, "")}`} className="inline-flex items-center justify-center gap-1.5 min-h-10 rounded-xl bg-[#FAF6F2] hover:bg-brand-rose-light text-[#4A3B3A] text-xs font-bold tabular-nums">
                <PhoneCall className="w-4 h-4" /> {SITE_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Đóng tư vấn nhanh" : "Mở tư vấn nhanh"}
        className="fixed z-50 bottom-4 right-4 sm:bottom-5 sm:right-5 inline-flex items-center gap-2 pl-4 pr-5 h-13 min-h-12 rounded-full bg-[#933D33] hover:bg-[#7D2E25] text-white font-bold text-sm shadow-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#933D33]"
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
        <span>{open ? "Đóng" : "Tư vấn nhanh"}</span>
      </button>
    </>
  );
}
