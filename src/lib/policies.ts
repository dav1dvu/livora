import { SITE_INFO } from "./types";

export interface PolicySection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export interface Policy {
  slug: string;
  title: string;
  summary: string;
  updated: string;
  sections: PolicySection[];
}

export const POLICIES: Policy[] = [
  {
    slug: "mua-hang",
    title: "Chính sách mua hàng",
    summary: "Cách đặt hàng trên website, xác nhận đơn và quyền lợi của khách hàng khi mua tại LIVORA.",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Các cách đặt hàng",
        list: [
          "Đặt trực tiếp trên website: thêm sản phẩm vào giỏ, điền thông tin nhận hàng và chọn cách thanh toán.",
          `Gọi hotline ${SITE_INFO.phone} (8:00–21:00 mỗi ngày).`,
          "Nhắn tin Fanpage Facebook LIVORA hoặc đặt qua gian hàng TikTok Shop.",
        ],
      },
      {
        heading: "Xác nhận đơn hàng",
        paragraphs: [
          "Sau khi đặt, hệ thống tạo mã đơn dạng LVxxxxxx và hiển thị tại trang “Đơn hàng của tôi”. Nhân viên LIVORA gọi xác nhận trong vòng 30 phút (giờ làm việc).",
          "Đơn chọn chuyển khoản được xác nhận sau khi LIVORA nhận đủ tiền. Đơn COD được xác nhận qua điện thoại trước khi giao.",
        ],
      },
      {
        heading: "Giá và hàng hóa",
        list: [
          "Giá niêm yết trên website đã bao gồm VAT, chưa gồm phí giao hàng (nếu có).",
          "Toàn bộ sản phẩm là hàng chính hãng, có tem bảo hành điện tử 18 tháng.",
          "Nếu sản phẩm hết hàng sau khi bạn đặt, LIVORA báo ngay và hoàn tiền 100% trong 24 giờ.",
        ],
      },
      {
        heading: "Bảo mật thông tin",
        paragraphs: [
          "Thông tin họ tên, số điện thoại, địa chỉ chỉ dùng để giao hàng và chăm sóc sau bán. LIVORA không chia sẻ cho bên thứ ba ngoài đơn vị vận chuyển.",
        ],
      },
    ],
  },
  {
    slug: "thanh-toan",
    title: "Chính sách thanh toán",
    summary: "Các phương thức thanh toán được chấp nhận: chuyển khoản ngân hàng (có mã QR) và tiền mặt khi nhận hàng.",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Chuyển khoản ngân hàng",
        list: [
          "Sau khi đặt hàng, trang “Đơn hàng của tôi” hiển thị số tài khoản, mã QR và số tiền chính xác.",
          "Nội dung chuyển khoản: mã đơn + LIVORA (ví dụ: LV2612081234 LIVORA) để hệ thống đối soát nhanh.",
          "Chuyển xong, bấm “Tôi đã chuyển khoản”. LIVORA xác nhận và gửi hàng trong ngày.",
          "Đơn chưa thanh toán sau 24 giờ sẽ tự hủy.",
        ],
      },
      {
        heading: "Thanh toán khi nhận hàng (COD)",
        list: [
          "Áp dụng toàn quốc, bạn trả tiền mặt cho nhân viên giao hàng.",
          "Bạn được kiểm tra ngoại quan sản phẩm trước khi thanh toán.",
        ],
      },
      {
        heading: "Hóa đơn",
        paragraphs: ["Cần xuất hóa đơn VAT, vui lòng ghi thông tin công ty ở ô “Ghi chú cho shop” khi đặt hàng."],
      },
    ],
  },
  {
    slug: "van-chuyen",
    title: "Chính sách vận chuyển",
    summary: "Phí giao hàng, thời gian giao và khu vực áp dụng.",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Phí giao hàng",
        list: [
          "Miễn phí giao tiêu chuẩn cho đơn từ 450.000đ.",
          "Đơn dưới 450.000đ: phí giao tiêu chuẩn 30.000đ.",
          "Giao nhanh nội thành Hà Nội trong 24 giờ: 50.000đ.",
        ],
      },
      {
        heading: "Thời gian giao",
        list: [
          "Hà Nội: 1–2 ngày làm việc.",
          "Các tỉnh thành khác: 2–4 ngày làm việc.",
          "Đơn xác nhận trước 16:00 được bàn giao cho đơn vị vận chuyển trong ngày.",
        ],
      },
      {
        heading: "Khi nhận hàng",
        paragraphs: [
          "Vui lòng kiểm tra hộp còn nguyên tem niêm phong. Nếu hộp móp méo hoặc thiếu hàng, từ chối nhận và gọi hotline để LIVORA gửi lại đơn mới.",
        ],
      },
    ],
  },
  {
    slug: "doi-tra",
    title: "Chính sách đổi trả và bảo hành",
    summary: "1 đổi 1 trong 30 ngày với lỗi kỹ thuật, bảo hành chính hãng 18 tháng.",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Điều kiện 1 đổi 1 trong 30 ngày",
        list: [
          "Sản phẩm lỗi kỹ thuật do nhà sản xuất, tính từ ngày nhận hàng.",
          "Còn đủ hộp, phụ kiện, phiếu bảo hành và mã đơn.",
          "LIVORA chịu toàn bộ phí vận chuyển đổi hàng.",
        ],
      },
      {
        heading: "Đổi ý trong 7 ngày",
        paragraphs: [
          "Sản phẩm chưa qua sử dụng, còn nguyên tem: được đổi sang sản phẩm khác hoặc hoàn tiền. Khách hàng chịu phí vận chuyển hai chiều.",
        ],
      },
      {
        heading: "Không áp dụng đổi trả",
        list: [
          "Sản phẩm hư hỏng do rơi vỡ, vào nước, dùng sai điện áp hoặc tự ý sửa chữa.",
          "Phụ kiện silicon tiếp xúc trực tiếp với bé (thìa, yếm, cốc) đã qua sử dụng, vì lý do vệ sinh.",
        ],
      },
      {
        heading: "Bảo hành 18 tháng",
        paragraphs: [
          `Mang sản phẩm đến ${SITE_INFO.address} hoặc gọi ${SITE_INFO.phone} để được hướng dẫn gửi bảo hành. Thời gian xử lý tối đa 7 ngày làm việc.`,
        ],
      },
      {
        heading: "Hoàn tiền",
        paragraphs: ["Tiền được hoàn qua chuyển khoản trong 3 ngày làm việc kể từ khi LIVORA nhận lại hàng."],
      },
    ],
  },
];

export function getPolicy(slug: string): Policy | undefined {
  return POLICIES.find((p) => p.slug === slug);
}
