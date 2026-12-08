import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/products";
import { getCategories } from "@/lib/categories";
import { POLICIES } from "@/lib/policies";
import { SITE_URL } from "@/lib/store-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const now = new Date();
  const staticPages = ["", "/shop", "/about", "/faq", "/contact", "/chinh-sach"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  return [
    ...staticPages,
    ...POLICIES.map((p) => ({ url: `${SITE_URL}/chinh-sach/${p.slug}`, lastModified: new Date(p.updated), priority: 0.4 })),
    ...categories.map((c) => ({ url: `${SITE_URL}/danh-muc/${c.slug}`, lastModified: now, priority: 0.8 })),
    ...products.map((p) => ({ url: `${SITE_URL}/san-pham/${p.slug}`, lastModified: now, priority: 0.9 })),
  ];
}
