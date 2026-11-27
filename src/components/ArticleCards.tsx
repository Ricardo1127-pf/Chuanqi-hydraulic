import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/data/articles";
import type { Lang } from "@/lib/i18n";

export default function ArticleCards({ articles, lang }: { articles: Article[]; lang: Lang }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <article key={article.slug} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <Link href={`/${lang}/articles/${article.slug}`} className="group block h-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary">
            <div className="relative aspect-video bg-slate-900">
              <Image src={article.cover} alt={lang === "zh" ? "传祺液压产品示意图" : "ChuanQi hydraulic product illustration"} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-contain" />
            </div>
            <div className="p-6">
              {!article.publishedAt && <p className="mb-2 text-xs font-medium text-slate-600">{lang === "zh" ? "内部审核稿" : "Review draft"}</p>}
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary">{article[lang].title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{article[lang].summary}</p>
              <p className="mt-4 text-sm font-semibold text-primary">{lang === "zh" ? "阅读文章" : "Read article"} →</p>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
