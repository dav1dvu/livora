"use client";

import { useState } from "react";
import { Star, MessageSquareText } from "lucide-react";
import { useShop } from "@/lib/shop-store";
import { cn } from "@/lib/utils";

function Stars({ value, size = "w-4 h-4" }: { value: number; size?: string }) {
  return (
    <span className="inline-flex" aria-label={`${value} trên 5 sao`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} aria-hidden="true" className={cn(size, i <= value ? "fill-[#E0A100] text-[#E0A100]" : "text-[#D9CECB]")} />
      ))}
    </span>
  );
}

export function ProductReviews({ slug, productName }: { slug: string; productName: string }) {
  const { reviews, addReview, profile, ready } = useShop();
  const [rating, setRating] = useState(5);
  const [author, setAuthor] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const list = ready ? reviews.filter((r) => r.slug === slug) : [];
  const average = list.length ? list.reduce((s, r) => s + r.rating, 0) / list.length : 0;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const name = (author || profile?.fullName || "").trim();
    if (name.length < 2) return setError("Nhập tên hiển thị của bạn.");
    if (comment.trim().length < 10) return setError("Viết ít nhất 10 ký tự để người mua sau dễ tham khảo.");
    addReview({ slug, author: name, rating, comment: comment.trim() });
    setComment("");
    setError("");
    setSent(true);
  }

  return (
    <section aria-labelledby="reviews-heading" className="rounded-3xl bg-white p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 space-y-4">
        <h2 id="reviews-heading" className="text-xl sm:text-2xl font-black text-brand-charcoal">Đánh giá từ người dùng</h2>
        {list.length > 0 ? (
          <div className="flex items-center gap-3">
            <span className="text-4xl font-black tabular-nums">{average.toFixed(1)}</span>
            <div>
              <Stars value={Math.round(average)} />
              <p className="text-xs text-brand-muted">{list.length} đánh giá</p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-[#5A4D4B]">Chưa có đánh giá cho sản phẩm này. Bạn đã dùng {productName}? Chia sẻ trải nghiệm để giúp các mẹ khác chọn đúng.</p>
        )}

        <form onSubmit={submit} className="space-y-3" noValidate>
          <fieldset>
            <legend className="text-sm font-bold mb-1.5">Chấm điểm</legend>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <label key={i} className="cursor-pointer">
                  <input type="radio" name="rating" value={i} checked={rating === i} onChange={() => setRating(i)} className="sr-only peer" />
                  <span className="sr-only">{i} sao</span>
                  <Star aria-hidden="true" className={cn("w-8 h-8 rounded peer-focus-visible:ring-2 peer-focus-visible:ring-brand-primary", i <= rating ? "fill-[#E0A100] text-[#E0A100]" : "text-[#D9CECB]")} />
                </label>
              ))}
            </div>
          </fieldset>
          <div className="space-y-1.5">
            <label htmlFor="review-author" className="block text-sm font-bold">Tên hiển thị</label>
            <input id="review-author" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder={profile?.fullName || "Mẹ Bống"} className="w-full min-h-11 px-4 rounded-xl bg-[#FAF6F2] border border-transparent focus:outline-none focus:border-[#933D33] focus:bg-white" />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="review-comment" className="block text-sm font-bold">Nhận xét</label>
            <textarea id="review-comment" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Nấu cháo có nhừ không, dễ vệ sinh không…" className="w-full px-4 py-3 rounded-xl bg-[#FAF6F2] border border-transparent focus:outline-none focus:border-[#933D33] focus:bg-white" />
          </div>
          {error && <p role="alert" className="text-xs font-semibold text-[#B3261E]">{error}</p>}
          {sent && !error && <p role="status" className="text-xs font-semibold text-[#2D6A47]">Đã đăng đánh giá. Cảm ơn bạn!</p>}
          <button type="submit" className="inline-flex items-center px-5 min-h-11 rounded-xl bg-[#933D33] hover:bg-[#7D2E25] text-white text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#933D33]">
            Gửi đánh giá
          </button>
        </form>
      </div>

      <div className="lg:col-span-7">
        {list.length === 0 ? (
          <div className="h-full min-h-40 rounded-2xl bg-[#FAF6F2] flex flex-col items-center justify-center text-center p-6 gap-2">
            <MessageSquareText className="w-8 h-8 text-brand-rose" />
            <p className="text-sm text-[#5A4D4B]">Đánh giá đầu tiên sẽ hiện ở đây.</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {list.map((r) => (
              <li key={r.id} className="rounded-2xl bg-[#FAF6F2] p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-3">
                  <strong className="text-sm">{r.author}</strong>
                  <time className="text-xs text-brand-muted" dateTime={r.createdAt}>
                    {new Intl.DateTimeFormat("vi-VN").format(new Date(r.createdAt))}
                  </time>
                </div>
                <Stars value={r.rating} />
                <p className="text-sm text-[#4A3B3A] leading-relaxed">{r.comment}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
