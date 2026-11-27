import { pageAlternates } from "@/lib/seo";
import Link from "next/link";
import type { Metadata } from "next";
import { type Lang, t } from "@/lib/i18n";
import { CATEGORIES } from "@/types/product";
import { getProductsByCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const l = (lang === "zh" || lang === "en" ? lang : "en") as Lang;
  return {
    title: t(l, "products.title") as string,
    description: t(l, "products.subtitle") as string,
    alternates: pageAlternates(l, "/products"),
  };
}

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ category?: string | string[]; q?: string | string[] }>;
}) {
  const { lang } = await params;
  const l = (lang === "zh" || lang === "en" ? lang : "en") as Lang;
  const { category, q } = await searchParams;
  const filters = [
    ...CATEGORIES.filter((item) => item.key !== "parts"),
    { key: "parts", name: { zh: "马达维修零部件", en: "Motor Spare Parts" } },
    { key: "repair-kits", name: { zh: "维修套件", en: "Repair Kits" } },
  ];
  const activeCategory = filters.find(({ key }) => key === category)?.key;
  const partsFilter = activeCategory === "parts" || activeCategory === "repair-kits";
  const query = typeof q === "string" ? q.trim() : "";
  const terms = query.toLowerCase().split(/[ -]+/).filter(Boolean);
  const products = getProductsByCategory(partsFilter ? "parts" : activeCategory).filter((product) => {
    if (activeCategory === "repair-kits" && product.slug !== "seal-kit-ca-cb") return false;
    const searchable = [product.slug, product.name.zh, product.name.en].join(" ").toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="page-intro">
        <h1 className="text-3xl font-bold text-gray-900">
          {t(l, "products.title") as string}
        </h1>
        <p className="mt-2 text-gray-500">
          {t(l, "products.subtitle") as string}
        </p>
      </div>

      <form key={query} action={`/${l}/products`} className="mb-4 flex max-w-xl flex-wrap gap-2">
        {activeCategory && <input type="hidden" name="category" value={activeCategory} />}
        <label htmlFor="product-search" className="sr-only">{l === "zh" ? "按型号或名称搜索" : "Search by model or name"}</label>
        <input id="product-search" type="search" name="q" defaultValue={query}
          placeholder={l === "zh" ? "输入产品型号或名称" : "Enter a model or product name"}
          className="min-w-0 flex-1 rounded-lg bg-white border border-slate-300 px-4 py-2 text-slate-900" />
        <button className="rounded-lg bg-primary px-5 py-2 font-semibold text-white">
          {l === "zh" ? "搜索" : "Search"}
        </button>
      </form>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-200 pb-5">
        <Link
          href={`/${l}/products`}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            !activeCategory
              ? "bg-primary text-white"
              : "bg-white text-slate-700 ring-1 ring-inset ring-slate-200 hover:bg-slate-100"
          }`}
        >
          {t(l, "products.allCategories") as string}
        </Link>
        {filters.map((cat) => (
          <Link
            key={cat.key}
            href={{ pathname: `/${l}/products`, query: { category: cat.key, ...(query ? { q: query } : {}) } }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === cat.key
                ? "bg-primary text-white"
                : "bg-white text-slate-700 ring-1 ring-inset ring-slate-200 hover:bg-slate-100"
            }`}
          >
            {cat.name[l]}
          </Link>
        ))}
      </div>

      {partsFilter && (
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
          <p className="mb-2 text-sm text-slate-700">{l === "zh" ? "请提供完整马达型号、零件或套件编号及数量。具体配套和套件内容按型号核对。" : "Include the full motor model, part or kit number and quantity. Fitment and kit contents are confirmed for the specific unit."}</p>
          <Link href={`/${l}/contact?type=parts#inquiry`} className="text-sm font-semibold text-primary underline">{l === "zh" ? "维修配件询价" : "Request a Parts Quote"}</Link>
        </div>
      )}

      <p className="mb-4 text-sm font-medium text-slate-600">{l === "zh" ? `共 ${products.length} 款产品` : `${products.length} ${products.length === 1 ? "product" : "products"}`}</p>
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} lang={l} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">{t(l, "products.noProducts") as string}</p>
          <Link
            href={`/${l}/products`}
            className="mt-4 inline-block text-primary hover:underline"
          >
            {t(l, "products.backToList") as string}
          </Link>
        </div>
      )}
    </div>
  );
}
