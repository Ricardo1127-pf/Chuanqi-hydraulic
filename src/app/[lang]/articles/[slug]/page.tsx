import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getVisibleArticles } from "@/data/articles";
import { absoluteUrl, pageAlternates } from "@/lib/seo";
import type { Lang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: Lang; slug: string }> };

async function resolve({ params }: Props) {
  const { lang, slug } = await params;
  if (lang !== "en" && lang !== "zh") notFound();
  const article = getVisibleArticles().find((item) => item.slug === slug);
  if (!article) notFound();
  return { lang, article, copy: article[lang] };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang, article, copy } = await resolve(props);
  return {
    title: copy.title,
    description: copy.summary,
    alternates: pageAlternates(lang, `/articles/${article.slug}`),
    robots: article.publishedAt ? undefined : { index: false, follow: false },
    openGraph: { type: "article", title: copy.title, description: copy.summary, images: [absoluteUrl(article.cover)] },
  };
}

export default async function ArticlePage(props: Props) {
  const { lang, article, copy } = await resolve(props);
  const zh = lang === "zh";
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Link href={`/${lang}/articles`} className="mb-5 inline-block text-sm font-semibold text-primary">← {zh ? "技术文章" : "Technical Articles"}</Link>
      <header className="page-intro">
        {!article.publishedAt && <span className="text-sm text-slate-300">{zh ? "内部审核稿" : "Review draft"}</span>}
        <h1>{copy.title}</h1><p>{copy.summary}</p>
      </header>
      <div className="relative mb-8 aspect-video overflow-hidden rounded-xl bg-slate-900">
        <Image src={article.cover} alt={lang === "zh" ? "传祺液压产品示意图" : "ChuanQi hydraulic product illustration"} fill sizes="(min-width: 896px) 848px, 100vw" className="object-contain" />
      </div>
      <div className="space-y-7 leading-relaxed text-slate-700">
        {copy.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-2 text-xl font-bold text-slate-950">{section.heading}</h2>
            {section.body.map((paragraph) => <p key={paragraph} className="mb-2">{paragraph}</p>)}
          </section>
        ))}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-2 text-xl font-bold text-slate-950">{copy.faq.question}</h2><p>{copy.faq.answer}</p>
        </section>
        <div className="flex flex-wrap items-center gap-4">
          <Link href={`/${lang}/products/${article.productSlug}`} className="font-semibold text-primary underline">{zh ? "查看相关产品" : "View related product"}</Link>
          <Link href={`/${lang}/contact?type=${article.inquiry}#inquiry`} className="rounded-lg bg-primary px-5 py-3 font-semibold text-white">{zh ? "提交询价" : "Request a Quote"}</Link>
        </div>
      </div>
    </article>
  );
}
