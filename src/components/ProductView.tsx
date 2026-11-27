"use client";

import { useEffect } from "react";
import { trackInquiryEvent } from "@/lib/inquiry";

export default function ProductView({ slug, lang }: { slug: string; lang: string }) {
  useEffect(() => { trackInquiryEvent("product_view", { product_slug: slug, language: lang }); }, [slug, lang]);
  return null;
}
