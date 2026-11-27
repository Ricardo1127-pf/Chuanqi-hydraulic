import { getPublishedArticles } from "@/data/articles";
import { products } from "@/data/products";
import { productSeo } from "@/data/product-seo";
import { absoluteUrl } from "@/lib/seo";
import type { MetadataRoute } from "next";

// Only these existing entries received the 2026-11-27 bilingual content edit.
const brandRevisionSlugs = new Set([
  "ca-50-radial-piston-motor",
  "ca-70-radial-piston-motor",
  "ca-100-radial-piston-motor",
  "ca-140-radial-piston-motor",
  "ca-210-radial-piston-motor",
  "cb-280-radial-piston-motor",
  "cb-400-radial-piston-motor",
  "cb-560-radial-piston-motor",
  "cbp-140-radial-piston-motor",
  "cbp-280-radial-piston-motor",
  "cbp-400-radial-piston-motor",
  "cbp-560-radial-piston-motor",
  "cbp-840-radial-piston-motor",
  "cbm-2000-radial-piston-motor",
  "cbm-4000-radial-piston-motor",
  "cbm-6000-radial-piston-motor",
  "mb-400-marathon-motor",
  "mb-800-marathon-motor",
  "mb-1600-marathon-motor",
  "mb-3200-marathon-motor",
  "screw-in-cartridge-valve",
  "seal-kit-ca-cb",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const articles = getPublishedArticles();
  for (const lang of ["zh", "en"]) {
    for (const path of ["", "/products", "/motor-calculator", "/about", "/contact", ...(articles.length ? ["/articles"] : [])]) {
      // Historical content dates are unverified: omit optional lastmod rather than invent one.
      entries.push({ url: absoluteUrl(`/${lang}${path}`) });
    }
    for (const article of articles) {
      entries.push({ url: absoluteUrl(`/${lang}/articles/${article.slug}`), lastModified: article.publishedAt! });
    }
    // The public product routes and sitemap share this complete product catalogue.
    for (const product of products) {
      const updatedAt = brandRevisionSlugs.has(product.slug) ? "2026-11-27" :
        lang === "en" ? productSeo[product.slug]?.updatedAt : undefined;
      entries.push({
        url: absoluteUrl(`/${lang}/products/${product.slug}`),
        ...(updatedAt ? { lastModified: updatedAt } : {}),
      });
    }
  }
  return entries;
}
