import { getVisibleArticles } from "@/data/articles";
import ArticleCards from "@/components/ArticleCards";
import { absoluteUrl, pageAlternates } from "@/lib/seo";
import Link from "next/link";
import type { Metadata } from "next";
import { type Lang, t } from "@/lib/i18n";
import { CATEGORIES } from "@/types/product";
import { getFeaturedProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import ScrollMotorShowcase from "@/components/ScrollMotorShowcase";

const featuredMotorSlug = "cb-400-radial-piston-motor";
const featuredMotorImage = "/images/cb-400.png";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const l = (lang === "zh" || lang === "en" ? lang : "en") as Lang;
  const title = t(l, "site.title") as string;
  const description = t(l, "site.description") as string;
  return {
    title: { absolute: title },
    description,
    openGraph: {
      title,
      description,
      siteName: "ChuanQi Hydraulic",
      locale: l === "zh" ? "zh_CN" : "en_US",
      type: "website",
      images: [{
        url: absoluteUrl(featuredMotorImage),
        alt: l === "zh" ? "ChuanQi CB 400 径向柱塞液压马达" : "ChuanQi CB 400 Radial Piston Hydraulic Motor",
      }],
    },
    alternates: pageAlternates(l, ""),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = (lang === "zh" || lang === "en" ? lang : "en") as Lang;
  const latestArticles = getVisibleArticles().slice(0, 3);
  const featured = getFeaturedProducts();
  const featuredMotor = featured.find((product) => product.slug === featuredMotorSlug);
  const homepageProducts = featuredMotor
    ? [
        { ...featuredMotor, images: [featuredMotorImage] },
        ...featured.filter((product) => product.slug !== featuredMotorSlug),
      ]
    : featured;
  const pageImage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: absoluteUrl(`/${l}`),
    primaryImageOfPage: absoluteUrl(featuredMotorImage),
  };
  const advantages = t(l, "home.advantages") as { title: string; desc: string }[];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageImage).replace(/</g, "\\u003c") }}
      />
      {/* Hero Section */}
      <section className="relative bg-slate-950 text-white min-h-[520px] lg:min-h-[610px] flex items-center">
        {/* Hero background image */}
        <div
          className="absolute inset-0 bg-cover opacity-65"
          style={{ backgroundImage: "url('/images/hero.jpeg')", backgroundPosition: "center 35%" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/40 to-slate-950/20 lg:to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 w-full">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl leading-tight text-balance">
              {t(l, "home.heroTitle") as string}
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-blue-100">
              {t(l, "home.heroSubtitle") as string}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${l}/products`}
                className="inline-flex items-center px-6 py-3 bg-accent text-gray-900 font-semibold rounded-lg hover:bg-amber-500 transition-colors"
              >
                {t(l, "home.heroCta") as string}
              </Link>
              <Link
                href={`/${l}/contact`}
                className="inline-flex items-center px-6 py-3 border-2 border-white/50 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
              >
                {t(l, "nav.contact") as string}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ScrollMotorShowcase />

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 border-b border-slate-200 pb-5">
            <h2 className="text-3xl font-bold text-gray-900">
              {t(l, "home.categoriesTitle") as string}
            </h2>
            <p className="mt-2 text-gray-500">
              {t(l, "home.categoriesSubtitle") as string}
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.key}
                href={`/${l}/products?category=${cat.key}`}
                className="relative flex items-end min-h-48 rounded-xl border border-slate-200 bg-slate-100 hover:border-primary/40 hover:shadow-md transition-all group overflow-hidden"
                style={{
                  backgroundImage: `url('/images/${cat.key === 'hydraulic-motor' ? 'ca' : cat.key === 'hydraulic-pump' ? 'pump' : cat.key === 'hydraulic-valve' ? 'industrial-valve' : cat.key === 'hydraulic-cylinder' ? 'winch' : cat.key === 'parts' ? 'seal-kit' : 'product-placeholder'}.png')`,
                  backgroundSize: 'auto 85%',
                  backgroundPosition: 'center top', backgroundRepeat: 'no-repeat',
                }}
              >
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-100 via-slate-100/85 to-transparent" />
                <span className="relative flex w-full items-center justify-between gap-2 px-3 py-3 text-base font-semibold text-slate-900 group-hover:text-primary">
                  {cat.name[l]} <span aria-hidden="true">↗</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 border-b border-slate-200 pb-5">
            <h2 className="text-3xl font-bold text-gray-900">
              {t(l, "home.featuredTitle") as string}
            </h2>
            <p className="mt-2 text-gray-500">
              {t(l, "home.featuredSubtitle") as string}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {homepageProducts.map((product) => (
              <ProductCard key={product.slug} product={product} lang={l} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href={`/${l}/products`}
              className="inline-flex items-center px-6 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors"
            >
              {lang === "zh" ? "查看全部产品" : "View All Products"}
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {latestArticles.length > 0 && (
        <section className="bg-white py-16" aria-labelledby="latest-articles">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5">
              <h2 id="latest-articles" className="text-3xl font-bold text-slate-950">{l === "zh" ? "最新技术文章" : "Latest Technical Articles"}</h2>
              <Link href={`/${l}/articles`} className="font-semibold text-primary underline">{l === "zh" ? "查看全部文章" : "All articles"}</Link>
            </div>
            <ArticleCards articles={latestArticles} lang={l} />
          </div>
        </section>
      )}

      {/* Advantages */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 border-b border-slate-200 pb-5">
            <h2 className="text-3xl font-bold text-gray-900">
              {t(l, "home.advantagesTitle") as string}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv, i) => (
              <div
                key={i}
                className="p-6 text-center rounded-lg border border-gray-100 border-t-2 border-t-primary hover:shadow-lg transition-shadow"
              >
                <h3 className="font-semibold text-gray-900 mb-2">{adv.title}</h3>
                <p className="text-sm text-gray-500">{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
