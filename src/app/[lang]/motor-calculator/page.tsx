import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MotorCalculator from "@/components/MotorCalculator";
import { selectionGuideSlug } from "@/data/motor-selection-guide";
import type { Lang } from "@/lib/i18n";
import { pageAlternates } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

const copy = {
  en: {
    title: "Hydraulic Motor Calculator",
    description: "Estimate shaft torque, pressure differential, displacement, inlet flow and power at a steady operating point.",
    guide: "Read the selection guide for formulas and worked examples",
  },
  zh: {
    title: "液压马达计算器",
    description: "估算稳态工况下的轴输出扭矩、工作压差、排量、入口流量和功率。",
    guide: "阅读选型指南，查看公式和完整算例",
  },
};

async function resolveLanguage({ params }: Props): Promise<Lang> {
  const { lang } = await params;
  if (lang !== "en" && lang !== "zh") notFound();
  return lang;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const lang = await resolveLanguage(props);
  return {
    title: copy[lang].title,
    description: copy[lang].description,
    alternates: pageAlternates(lang, "/motor-calculator"),
  };
}

export default async function MotorCalculatorPage(props: Props) {
  const lang = await resolveLanguage(props);
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="page-intro">
        <h1>{copy[lang].title}</h1>
        <p>{copy[lang].description}</p>
      </header>
      <MotorCalculator lang={lang} />
      <Link href={`/${lang}/articles/${selectionGuideSlug}`} className="mt-6 inline-block font-semibold text-primary underline">
        {copy[lang].guide}
      </Link>
    </div>
  );
}
