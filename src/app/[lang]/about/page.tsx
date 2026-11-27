import { pageAlternates } from "@/lib/seo";
import Link from "next/link";
import type { Metadata } from "next";
import { type Lang, t } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const l = (lang === "zh" || lang === "en" ? lang : "en") as Lang;
  return {
    title: t(l, "about.title") as string,
    description: t(l, "about.subtitle") as string,
    alternates: pageAlternates(l, "/about"),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = (lang === "zh" || lang === "en" ? lang : "en") as Lang;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="page-intro">
        <h1>
          {t(l, "about.title") as string}
        </h1>
        <p>{t(l, "about.subtitle") as string}</p>
      </div>

      {/* Intro */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <p className="text-gray-600 leading-relaxed text-lg">
            {t(l, "about.intro") as string}
          </p>
        </div>
        {/* Placeholder image */}
        <div className="bg-white border border-slate-200 rounded-2xl p-12 flex items-center justify-center">
          <div className="text-center">
            <img
              src="/images/logo.png"
              alt="ChuanQi Hydraulic"
              className="h-16 w-auto mx-auto mb-4"
            />
          </div>
        </div>
      </div>

      <section className="mb-12" aria-labelledby="manufacturing-capabilities">
        <h2 id="manufacturing-capabilities" className="mb-5 text-2xl font-bold text-slate-950">{l === "zh" ? "马达制造与零部件加工" : "Motor Manufacturing and Component Machining"}</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="font-bold text-slate-950">{l === "zh" ? "液压马达整机" : "Complete Hydraulic Motors"}</h3>
            <p className="mt-2 leading-relaxed text-slate-700">{l === "zh" ? "生产 ChuanQi 径向柱塞液压马达。采购整机时，可提供完整型号，或说明设备转速、负载及安装接口。" : "We manufacture ChuanQi radial piston hydraulic motors. For a quote, send the full model code or the machine speed, load and mounting interface."}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="font-bold text-slate-950">{l === "zh" ? "内部零件与维修配件" : "Internal Components and Spare Parts"}</h3>
            <p className="mt-2 leading-relaxed text-slate-700">{l === "zh" ? "加工马达内部零件并供应维修配件。询价时可提供件号、数量和已有图纸版本。如需检验记录或验收文件，请随需求说明。" : "We machine internal motor components and supply repair parts. Include the part number, quantity and drawing revision. List any inspection records or acceptance documents required."}</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="text-center">
        <Link
          href={`/${l}/contact`}
          className="inline-flex items-center px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors"
        >
          {t(l, "nav.contact") as string}
          <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
