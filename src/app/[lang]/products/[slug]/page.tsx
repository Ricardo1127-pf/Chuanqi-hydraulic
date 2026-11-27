import { getVisibleArticles } from "@/data/articles";
import { getProductApplication } from "@/data/product-application";
import ProductView from "@/components/ProductView";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SITE_URL, absoluteUrl, pageAlternates } from "@/lib/seo";
import { productSeo } from "@/data/product-seo";
import { type Lang, t } from "@/lib/i18n";
import { getProductBySlug, getProductsByCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import InquiryForm from "@/components/InquiryForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const l = (lang === "zh" || lang === "en" ? lang : "en") as Lang;

  const seo = l === "en" ? productSeo[product.slug] : undefined;

  const keywordsEn = [
    product.name.en,
    product.category,
    "radial piston hydraulic motor",
    "low speed high torque motor",
    "LSHT hydraulic motor",
    "China hydraulic motor manufacturer",
    "ChuanQi Hydraulic",
  ];

  const keywordsZh = [
    product.name.zh,
    product.category,
    "径向柱塞液压马达",
    "低速大扭矩马达",
    "低速大扭矩马达",
    "液压马达厂家",
    "传祺液压",
  ];

  return {
    title: seo?.title ?? product.name[l],
    description: seo?.description ?? product.description[l],
    keywords: l === "zh" ? keywordsZh : keywordsEn,
    openGraph: {
      title: seo?.title ?? product.name[l],
      description: seo?.description ?? product.description[l],
      images: [{ url: product.images[0], width: 800, height: 600, alt: product.name[l] }],
      type: "website",
      locale: l === "zh" ? "zh_CN" : "en_US",
    },
    alternates: pageAlternates(l, `/products/${product.slug}`),
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const l = (lang === "zh" || lang === "en" ? lang : "en") as Lang;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const seo = l === "en" ? productSeo[product.slug] : undefined;
  const isChuanQiMotor = product.category === "hydraulic-motor";
  const application = isChuanQiMotor ? getProductApplication(product.slug, l) : undefined;
  const guide = getVisibleArticles().find((item) => item.slug === application?.guide);
  const family = product.slug.split("-")[0];
  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => Number(b.slug.startsWith(`${family}-`)) - Number(a.slug.startsWith(`${family}-`)));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: t(l, "nav.home") as string,
          item: absoluteUrl(`/${l}`),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: t(l, "nav.products") as string,
          item: absoluteUrl(`/${l}/products`),
        },
        {
          "@type": "ListItem",
          position: 3,
          name: product.name[l],
          item: absoluteUrl(`/${l}/products/${product.slug}`),
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name[l],
      description: product.description[l],
      image: product.images.map(absoluteUrl),
      url: absoluteUrl(`/${l}/products/${product.slug}`),
      "@id": `${absoluteUrl(`/${l}/products/${product.slug}`)}#product`,
      category: product.category,
      ...(isChuanQiMotor ? {
        brand: { "@type": "Brand", name: "ChuanQi" },
        manufacturer: { "@id": `${SITE_URL}/#organization` },
      } : {}),
    },
  ];

  return (
    <>
      <ProductView slug={product.slug} lang={l} />
      <script
        id="product-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-600 mb-8">
        <Link href={`/${l}`} className="hover:text-primary transition-colors">
          {t(l, "nav.home") as string}
        </Link>
        <span>/</span>
        <Link href={`/${l}/products`} className="hover:text-primary transition-colors">
          {t(l, "nav.products") as string}
        </Link>
        <span>/</span>
        <span className="text-gray-900">{product.name[l]}</span>
      </nav>

      {/* Product Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Image */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden self-start aspect-[4/3]">
          <img
            src={product.images[0] || "/images/product-placeholder.svg"}
            alt={seo?.title ?? product.name[l]}
            className="w-full h-full object-contain p-8"
          />
        </div>

        {/* Info */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
            {seo?.title ?? product.name[l]}
          </h1>
          <p className="mt-4 text-gray-600 leading-relaxed">
            {seo ? `${seo.description} ` : ""}{product.description[l]}
          </p>

          {/* Features */}
          <div className="mt-6">
            <h3 className="font-semibold text-gray-900 mb-3">
              {t(l, "products.features") as string}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(product.features[l] as string[]).map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="mt-8">
            <a
              href={`/${l}/contact`}
              className="inline-flex items-center px-6 py-3 bg-accent text-gray-900 font-semibold rounded-lg hover:bg-amber-500 transition-colors"
            >
              {t(l, "products.inquiry") as string}
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Specs Table */}
      <div className="mb-16">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          {t(l, "products.specs") as string}
        </h2>
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full" aria-label={t(l, "products.specs") as string}>
            <tbody>
              {product.specs.map((spec, i) => (
                <tr
                  key={i}
                  className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}
                >
                  <th scope="row" className="w-2/5 px-4 py-4 text-start text-sm font-medium text-slate-700 sm:px-6">
                    {spec.label[l]}
                  </th>
                  <td className="px-4 py-4 text-sm font-semibold tabular-nums text-slate-900 sm:px-6">{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {application && (
        <section className="mb-12 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold text-slate-950">{l === "zh" ? "应用与选型" : "Application and Selection"}</h2>
          <p className="mt-3 leading-relaxed text-slate-700">{application.text}</p>
          {guide && <Link href={`/${l}/articles/${guide.slug}`} className="mt-3 inline-block font-semibold text-primary underline">{guide[l].title}</Link>}
        </section>
      )}

      {/* Inquiry Form Section */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 mb-16">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          {t(l, "contact.formTitle") as string}
        </h2>
        <InquiryForm lang={l} defaultProduct={product.name[l]} defaultType={product.category === "parts" ? "parts" : "motor"} />
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            {t(l, "products.relatedProducts") as string}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.slice(0, 4).map((p) => (
              <ProductCard key={p.slug} product={p} lang={l} />
            ))}
          </div>
        </div>
      )}
    </div>
    </>
  );
}
