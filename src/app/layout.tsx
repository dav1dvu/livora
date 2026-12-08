import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Lora } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { getCategories } from "@/lib/categories";
import { ShopProvider } from "@/lib/shop-store";
import { CartToast } from "@/components/shop/CartToast";
import { ChatWidget } from "@/components/shop/ChatWidget";
import { SITE_INFO, FACEBOOK_PAGE_URL, TIKTOK_SHOP_URL } from "@/lib/types";
import { SITE_URL } from "@/lib/store-config";


const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "LIVORA Official",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  image: `${SITE_URL}/images/banner.png`,
  telephone: SITE_INFO.phone.replace(/\./g, ""),
  email: SITE_INFO.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "19 Nguyễn Trãi",
    addressLocality: "Thanh Xuân",
    addressRegion: "Hà Nội",
    addressCountry: "VN",
  },
  openingHours: "Mo-Su 08:00-21:00",
  sameAs: [FACEBOOK_PAGE_URL, TIKTOK_SHOP_URL],
};

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-sans",
});

const lora = Lora({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "LIVORA Official - Yêu Thương Từ Những Điều Nhỏ Bé",
  description:
    "LIVORA Official Store: Gia dụng thông minh & sản phẩm mẹ và bé cao cấp. Chăm sóc bằng cả trái tim, bảo hành 18 tháng, 1 đổi 1 trong 30 ngày. Đặt hàng ngay trên web, chuyển khoản hoặc COD, giao toàn quốc.",
  keywords: [
    "LIVORA",
    "Livora Việt Nam",
    "nồi nấu chậm Bear",
    "máy xay ăn dặm",
    "đồ gia dụng mẹ và bé",
    "chăm sóc mẹ và bé",
  ],
  openGraph: {
    title: "LIVORA Official - Yêu thương từ những điều nhỏ bé",
    description: "Chăm sóc bằng cả trái tim - Bảo hành 18 tháng - 1 đổi 1 trong 30 ngày",
    type: "website",
    locale: "vi_VN",
    images: ["/images/banner.png"],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categories = await getCategories();

  return (
    <html lang="vi" className={`scroll-smooth ${plusJakarta.variable} ${lora.variable}`}>
      <body className={`${plusJakarta.className} min-h-[100dvh] flex flex-col bg-brand-cream text-brand-charcoal antialiased selection:bg-brand-rose selection:text-white`}>
        <ShopProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-white focus:text-[#933D33] focus:font-bold"
          >
            Bỏ qua đến nội dung chính
          </a>
          <Header categories={categories} />
          <main id="main-content" className="flex-1">{children}</main>
          <Footer categories={categories} />
          <ScrollToTop />
          <CartToast />
          <ChatWidget />
        </ShopProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
