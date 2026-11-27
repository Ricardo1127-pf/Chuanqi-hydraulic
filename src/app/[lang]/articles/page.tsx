import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import ArticleCards from "@/components/ArticleCards";
import { getPublishedArticles, getVisibleArticles, isArticleReview } from "@/data/articles";
import { pageAlternates } from "@/lib/seo";

type Props = { params: Promise<{ lang: "en" | "zh" }> };
const copy = {
  en: { title: "Technical Articles", intro: "Practical guides to hydraulic motor selection, spare parts and replacement planning." },
  zh: { title: "技术文章", intro: "关于液压马达选型、维修配件识别和更换准备的实用指南。" },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en" && lang !== "zh") notFound();
  return {
    title: copy[lang].title,
    description: copy[lang].intro,
    alternates: pageAlternates(lang, "/articles"),
    ...(isArticleReview() || !getPublishedArticles().length ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function ArticlesPage({ params }: Props) {
  const { lang } = await params;
  if (lang !== "en" && lang !== "zh") notFound();
  const visible = getVisibleArticles();
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="page-intro"><h1>{copy[lang].title}</h1><p>{copy[lang].intro}</p></header>
      {visible.length ? <ArticleCards articles={visible} lang={lang} /> : (
        <section className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-bold text-slate-950">{lang === "zh" ? "准备液压马达询价" : "Prepare a hydraulic motor enquiry"}</h2>
          <p className="my-3 text-slate-700">{lang === "zh" ? "请提供完整型号、铭牌、工况和采购数量。配件询价请补充件号或图纸位号。" : "Include the full model code, nameplate, operating duty and quantity. For spare parts, add the part number or drawing position."}</p>
          <Link href={`/${lang}/contact#inquiry`} className="font-semibold text-primary underline">{lang === "zh" ? "提交采购需求" : "Send an enquiry"}</Link>
        </section>
      )}
    </div>
  );
}
