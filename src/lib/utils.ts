export function formatPrice(price: number): string {
  if (!price || price === 0) return "Liên hệ";
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price);
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function getDiscountLabel(discount: number): string {
  if (!discount) return "";
  return `-${Math.round(discount)}%`;
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}

const CATEGORY_NAMES: Record<string, string> = {
  "be-khoe-me-vui": "Bé khỏe - Mẹ vui",
  "noi-nau-cham": "Nồi nấu chậm",
  "noi-hap-bear": "Nồi hấp Bear",
  "noi-lau": "Nồi lẩu Bear",
  "noi-com-dien": "Nồi cơm điện",
  "noi-ap-suat-bear": "Nồi áp suất",
  "noi-chien-khong-dau": "Nồi chiên không dầu",
  "may-xay-an-dam": "Máy xay ăn dặm",
  "may-xay-thit": "Máy xay thịt",
  "may-xay-sinh-to": "Máy xay sinh tố",
  "may-lam-sua-hat": "Máy làm sữa hạt",
  "may-phun-suong-tao-am": "Máy phun sương tạo ẩm",
  "may-pha-tra": "Máy pha trà",
  "am-sieu-toc": "Ấm siêu tốc",
  "may-pha-cafe": "Máy pha cà phê",
  "may-ham-sua": "Máy hâm sữa",
  "thiet-bi-lam-banh": "Thiết bị làm bánh",
  "do-gia-dung-khac": "Đồ gia dụng",
};

export function getCategoryDisplayName(slugOrName: string | undefined | null): string {
  if (!slugOrName) return "Đồ gia dụng";
  if (CATEGORY_NAMES[slugOrName]) return CATEGORY_NAMES[slugOrName];
  // If it's already a clean capitalized Vietnamese name
  if (slugOrName.includes(" ")) return slugOrName;
  // Convert slug to capitalized readable text as fallback
  return slugOrName
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Checks whether a product belongs to the "Bé khỏe - Mẹ vui" category.
 * Products in this category are sold directly via Facebook instead of TikTok Shop.
 */
export function isBeKhoeMeVuiProduct(product: {
  category?: string | null;
  categories?: string[] | null;
}): boolean {
  return (
    product.category === "be-khoe-me-vui" ||
    (Array.isArray(product.categories) &&
      product.categories.includes("Bé khỏe - Mẹ vui"))
  );
}

export interface ProductSummary {
  slug: string;
  name: string;
  price: number;
  originalPrice: number | null;
  image: string;
  category: string;
}

export function toProductSummary(product: {
  slug: string;
  name: string;
  price: number;
  originalPrice: number | null;
  imageUrl: string | null;
  thumbnail: string | null;
  category: string;
}): ProductSummary {
  return {
    slug: product.slug,
    name: product.name,
    price: product.price,
    originalPrice: product.originalPrice,
    image: product.imageUrl || product.thumbnail || "/images/logo.png",
    category: product.category,
  };
}
