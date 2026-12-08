import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/store-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/gio-hang", "/thanh-toan", "/don-hang-cua-toi", "/yeu-thich"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
