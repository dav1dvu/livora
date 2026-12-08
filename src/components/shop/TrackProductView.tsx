"use client";

import { useEffect } from "react";
import { useShop } from "@/lib/shop-store";

export function TrackProductView({ slug }: { slug: string }) {
  const { trackView, ready } = useShop();
  useEffect(() => {
    if (ready) trackView(slug);
  }, [ready, slug, trackView]);
  return null;
}
