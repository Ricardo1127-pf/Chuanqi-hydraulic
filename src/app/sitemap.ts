import { products } from "@/data/products";
import { productSeo } from "@/data/product-seo";
import { absoluteUrl } from "@/lib/seo";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const lang of ["zh", "en"]) {
    for (const path of ["", "/products", "/about", "/contact"]) {
      // Historical content dates are unverified: omit optional lastmod rather than invent one.
      entries.push({ url: absoluteUrl(`/${lang}${path}`) });
    }
    // The public product routes and sitemap share this complete product catalogue.
    for (const product of products) {
      const updatedAt = lang === "en" ? productSeo[product.slug]?.updatedAt : undefined;
      entries.push({
        url: absoluteUrl(`/${lang}/products/${product.slug}`),
        ...(updatedAt ? { lastModified: updatedAt } : {}),
      });
    }
  }
  return entries;
}
