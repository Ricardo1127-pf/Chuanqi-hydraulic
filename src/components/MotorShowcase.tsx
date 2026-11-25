import type { Lang } from "@/lib/i18n";

export default function MotorShowcase({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  return (
    <section className="py-16 bg-gray-50" aria-labelledby="motor-showcase-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 border-b border-slate-200 pb-5">
          <h2 id="motor-showcase-title" className="text-3xl font-bold text-gray-900">
            {zh ? "CA140 液压马达 · 360° 展示" : "CA140 Hydraulic Motor · 360° View"}
          </h2>
          <p className="mt-2 text-gray-500">
            {zh
              ? "从不同角度查看产品外观与结构细节。"
              : "Explore the motor’s exterior and structural details from every angle."}
          </p>
        </div>
        <iframe
          src={`/models/ca-motor/index.html?lang=${lang}`}
          title={zh ? "传祺液压 CA140 三维产品展示" : "ChuanQi CA140 interactive 3D motor"}
          loading="lazy"
          className="block w-full h-[460px] sm:h-[580px] rounded-xl border border-slate-200 bg-slate-50"
        />
        <p className="mt-3 text-sm text-gray-500">
          {zh ? "三维外观展示，实际产品以确认图纸为准。" : "Exterior visualization. Refer to the confirmed drawing for product specifications."}
        </p>
      </div>
    </section>
  );
}
