export interface FaqItem {
  q: string;
  a: string;
}

export const DEFAULT_FAQS: FaqItem[] = [
  {
    q: "Đặt hàng trên website LIVORA như thế nào?",
    a: "Bấm “Thêm vào giỏ” hoặc “Mua ngay” ở sản phẩm, mở Giỏ hàng, bấm “Tiến hành đặt hàng”, điền thông tin nhận hàng và chọn chuyển khoản hoặc COD. Mã đơn và trạng thái đơn nằm ở trang “Đơn hàng của tôi”.",
  },
  {
    q: "Thanh toán chuyển khoản thế nào cho đúng?",
    a: "Sau khi đặt, trang “Đơn hàng của tôi” hiện mã QR, số tài khoản, số tiền và nội dung chuyển khoản theo mã đơn. Quét QR bằng app ngân hàng hoặc chuyển tay, rồi bấm “Tôi đã chuyển khoản” để LIVORA xác nhận.",
  },
  {
    q: "Sản phẩm của LIVORA có nguồn gốc xuất xứ từ đâu?",
    a: "LIVORA phân phối chính hãng các dòng thiết bị gia dụng và sản phẩm mẹ & bé (chủ đạo là Bear phiên bản chuẩn hóa tiếng Việt và quốc tế). Sản phẩm đều có tem phụ, giấy kiểm định an toàn vật liệu và hóa đơn rõ ràng.",
  },
  {
    q: "Nồi nấu chậm cách thủy khác gì so với nồi nấu thông thường?",
    a: "Nồi làm nóng gián tiếp bằng hơi nước bao quanh thố sứ. Thức ăn chín nhừ mềm tự nhiên, giữ trọn 99% vitamin và khoáng chất, không bị trào bọt và không cháy khét đáy nồi.",
  },
  {
    q: "Đặt mua trên TikTok Shop hay Facebook có được bảo hành chính hãng không?",
    a: "Có. Website, gian hàng TikTok Shop và Fanpage Facebook của LIVORA đều là kênh chính thức. Mọi đơn hàng đều tự động liên kết với hệ thống bảo hành điện tử 18 tháng và áp dụng chính sách 1 đổi 1 trong 30 ngày.",
  },
  {
    q: "Chính sách 1 đổi 1 trong 30 ngày được hỗ trợ ra sao?",
    a: "Nếu sản phẩm có lỗi kỹ thuật từ nhà sản xuất trong 30 ngày đầu, bạn chỉ cần liên hệ hotline hoặc nhắn tin cho Fanpage. Đội ngũ LIVORA sẽ hỗ trợ đổi máy mới tận nhà mà không thu thêm phí.",
  },
];
