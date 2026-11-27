import type { Metadata } from "next";
import EngineeringContent from "@/components/EngineeringContent";
import { selectionGuide, selectionGuideSlug, type EngineeringSection } from "@/data/motor-selection-guide";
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
  const isSelectionGuide = article.slug === selectionGuideSlug;
  const sections: EngineeringSection[] = isSelectionGuide ? selectionGuide[lang] : [
    ...copy.sections.map((section, index) => ({
      id: `section-${index + 1}`, heading: section.heading,
      blocks: section.body.map((text) => ({ kind: "paragraph" as const, text })),
    })),
    { id: "faq", heading: copy.faq.question, blocks: [{ kind: "paragraph", text: copy.faq.answer }] },
  ];
  const readingText = sections.flatMap((section) => [section.heading, ...section.blocks.flatMap((block) => {
    if (block.kind === "paragraph" || block.kind === "tip") return [block.text];
    if (block.kind === "list") return block.items;
    if (block.kind === "table") return [block.caption, ...block.headers, ...block.rows.flat()];
    return [];
  })]).join(" ");
  const words = zh ? (readingText.match(/[^\s]/gu) ?? []).length : readingText.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / (zh ? 350 : 200)));
  const related = getVisibleArticles().filter((item) => item.slug !== article.slug).slice(0, 2);
  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href={`/${lang}/articles`} className="mb-5 inline-block text-sm font-semibold text-primary">← {zh ? "技术文章" : "Technical Articles"}</Link>
      <header className="page-intro">
        <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_168px]">
          <div>
            {!article.publishedAt && <span className="text-sm text-slate-300">{zh ? "内部审核稿" : "Review draft"}</span>}
            <h1>{copy.title}</h1><p>{copy.summary}</p>
            <p className="!mt-4 text-sm">{zh ? `约 ${minutes} 分钟阅读` : `${minutes} min read`}</p>
          </div>
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-lg border border-white/20 bg-slate-900 md:block">
            <Image src={article.cover} alt={zh ? "传祺液压产品示意图" : "ChuanQi hydraulic product illustration"} fill sizes="168px" className="object-contain" />
          </div>
        </div>
      </header>
      <div className="grid gap-8 lg:grid-cols-[208px_minmax(0,1fr)]">
        <nav aria-label={zh ? "文章目录" : "On this page"} className="self-start rounded-xl border border-slate-200 bg-white p-4 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
          <p className="mb-2 text-sm font-bold text-slate-950">{zh ? "文章目录" : "On this page"}</p>
          <ul className="space-y-2 text-sm">
            {sections.map((section) => <li key={section.id}><a href={`#${section.id}`} className="text-primary hover:underline focus-visible:underline">{section.heading}</a></li>)}
          </ul>
        </nav>
        <div className="min-w-0 space-y-10 leading-relaxed text-slate-700">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 space-y-3">
              <h2 className="border-b border-slate-200 pb-2 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">{section.heading}</h2>
              {section.blocks.map((block, index) => <EngineeringContent key={`${section.id}-${index}`} block={block} lang={lang} />)}
            </section>
          ))}
          <section aria-labelledby="article-next" className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <h2 id="article-next" className="text-xl font-bold text-slate-950">{zh ? "相关产品与文章" : "Related products and articles"}</h2>
            <ul className="mt-3 space-y-2">
              <li><Link href={`/${lang}/products/${article.productSlug}`} className="font-semibold text-primary underline">{zh ? "查看目录中的相关产品" : "View a related catalogue product"}</Link></li>
              {related.map((item) => <li key={item.slug}><Link href={`/${lang}/articles/${item.slug}`} className="text-primary underline">{item[lang].title}</Link></li>)}
            </ul>
            <Link href={`/${lang}/contact?type=${article.inquiry}#inquiry`} className="mt-5 inline-block rounded-lg bg-primary px-5 py-3 font-semibold text-white">{zh ? "提交工况与询价" : "Send Duty Details and Request a Quote"}</Link>
          </section>
        </div>
      </div>
    </article>
  );
}
