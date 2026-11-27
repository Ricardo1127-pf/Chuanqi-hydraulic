import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isMarketSection, marketSections } from "@/data/market-sections";
import type { Lang } from "@/lib/i18n";
import { pageAlternates } from "@/lib/seo";

type Props = { params: Promise<{ lang: string; section: string }> };

async function getSection({ params }: Props) {
  const { lang, section } = await params;
  if ((lang !== "en" && lang !== "zh") || !isMarketSection(section)) notFound();
  return { lang: lang as Lang, section, content: marketSections[section][lang] };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang, section, content } = await getSection(props);
  return { title: content.title, description: content.intro, alternates: pageAlternates(lang, `/${section}`) };
}

export default async function SectionPage(props: Props) {
  const { lang, section, content } = await getSection(props);
  const zh = lang === "zh";
  const parts = section === "motor-spare-parts" || section === "repair-kits";
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="page-intro"><h1>{content.title}</h1><p>{content.intro}</p></header>
      <div className="grid gap-5 sm:grid-cols-2">
        {content.items.map(([name, text]) => (
          <section key={name} className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-bold text-slate-950">{name}</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{text}</p>
          </section>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <Link href={`/${lang}/contact?type=${parts ? "parts" : "motor"}#inquiry`} className="rounded-lg bg-primary px-5 py-3 font-semibold text-white">{zh ? "提交询价" : "Request a Quote"}</Link>
        <Link href={`/${lang}/products${parts ? "/seal-kit-ca-cb" : "?category=hydraulic-motor"}`} className="font-semibold text-primary underline">{parts ? (zh ? "查看现有密封套件" : "View listed seal kit") : (zh ? "查看液压马达" : "Browse hydraulic motors")}</Link>
      </div>
    </div>
  );
}
