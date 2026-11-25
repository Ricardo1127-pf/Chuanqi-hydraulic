import Link from "next/link";
import { CATEGORIES, type Product } from "@/types/product";
import type { Lang } from "@/lib/i18n";

export default function ProductCard({
  product,
  lang,
}: {
  product: Product;
  lang: Lang;
}) {
  return (
    <Link
      href={`/${lang}/products/${product.slug}`}
      className="group flex h-full flex-col bg-white rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary border border-gray-200 overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300"
    >
      <div className="aspect-[4/3] bg-slate-50 border-b border-slate-100 overflow-hidden">
        <img
          src={product.images[0] || "/images/product-placeholder.svg"}
          alt={product.name[lang]}
          loading="lazy"
          className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-2 text-xs font-semibold text-primary">{CATEGORIES.find(({ key }) => key === product.category)?.name[lang]}</p>
        <h3 className="font-bold leading-snug text-gray-900 group-hover:text-primary transition-colors line-clamp-2">
          {product.name[lang]}
        </h3>
        <p className="mt-1 text-sm text-gray-500 line-clamp-2">
          {product.description[lang]}
        </p>
        {product.specs[0] && (
          <p className="mt-3 rounded-md bg-slate-100 px-3 py-2 text-xs font-semibold tabular-nums text-slate-800">{product.specs[0].label[lang]} · {product.specs[0].value}</p>
        )}
        <div className="mt-auto pt-4 flex items-center text-sm text-primary font-medium">
          <span>{lang === "zh" ? "查看详情" : "View Details"}</span>
          <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
