import type { Lang } from "@/lib/i18n";
import { references, type EngineeringBlock } from "@/data/motor-selection-guide";
import MotorCalculator from "@/components/MotorCalculator";

const formulas = [
  ["Shaft torque", "轴输出扭矩", "T = Δp × D × ηm / (20π)", "N·m"],
  ["Required pressure differential", "所需压差", "Δp = 20π × T / (D × ηm)", "bar"],
  ["Required displacement", "所需排量", "D = 20π × T / (Δp × ηm)", "cm³/rev"],
  ["Required inlet flow", "所需入口流量", "Q = D × n / (1,000 × ηv)", "L/min"],
  ["Shaft speed", "轴转速", "n = 1,000 × Q × ηv / D", "rpm"],
  ["Hydraulic input power", "液压输入功率", "Pin = Δp × Q / 600", "kW"],
  ["Mechanical output power", "机械输出功率", "Pout = 2π × T × n / 60,000", "kW"],
  ["Estimated motor losses", "估算马达损失", "Ploss = Pin − Pout", "kW"],
] as const;

export default function EngineeringContent({ block, lang }: { block: EngineeringBlock; lang: Lang }) {
  const zh = lang === "zh";
  switch (block.kind) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "tip":
      return <aside className="rounded-r-xl border-l-4 border-primary bg-blue-50 px-4 py-3"><strong className="block text-slate-950">{zh ? "计算提示" : "Calculation tip"}</strong>{block.text}</aside>;
    case "list":
      return <ul className="list-disc space-y-2 pl-5">{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border border-slate-200" tabIndex={0} role="region" aria-label={block.caption}>
          <table className="w-full min-w-[32rem] text-left text-sm">
            <caption className="bg-slate-50 px-4 py-3 text-left font-semibold text-slate-950">{block.caption}</caption>
            <thead className="bg-blue-50 text-slate-950"><tr>{block.headers.map((header) => <th key={header} scope="col" className="px-4 py-2">{header}</th>)}</tr></thead>
            <tbody className="divide-y divide-slate-200">{block.rows.map(([label, ...cells]) => (
              <tr key={label}>
                <th scope="row" className="px-4 py-3 align-top font-semibold text-slate-950">{label}</th>
                {cells.map((cell, i) => <td key={block.headers[i + 1]} className="px-4 py-3 align-top">{cell}</td>)}
              </tr>
            ))}</tbody>
          </table>
        </div>
      );
    case "formulas":
      return (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <dl className="divide-y divide-slate-200">{formulas.map(([en, cn, equation, unit]) => (
            <div key={equation} className="grid gap-1 py-2 sm:grid-cols-[minmax(9rem,1fr)_minmax(0,1.6fr)]">
              <dt className="text-sm font-semibold text-slate-900">{zh ? cn : en} ({unit})</dt>
              <dd><code className="break-words font-mono text-sm text-blue-950">{equation}</code></dd>
            </div>
          ))}</dl>
          <p className="text-sm">{zh ? "D 是几何排量（cm³/rev），n 是输出轴转速（rpm），ηm 和 ηv 分别为机械和容积效率（0 到 1 的无量纲数）。" : "D is geometric displacement (cm³/rev), n is shaft speed (rpm), and ηm and ηv are mechanical and volumetric efficiency as fractions between 0 and 1."}</p>
        </div>
      );
    case "diagram":
      return (
        <figure className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          {/* The diagram is a local SVG with intrinsic dimensions. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="mx-auto h-auto w-full" width={720} height={340} loading="lazy" src="/images/articles/radial-piston-principle.svg" alt={zh ? "凸轮式径向柱塞马达简图，标出凸轮环、柱塞及滚轮、旋转组与中心输出" : "Cam-type radial motor sketch identifying the cam ring, piston and roller, rotating group and central output"} />
          <figcaption className="border-t border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
            {zh ? "图 1：凸轮式径向柱塞马达原理示意。① 凸轮环；② 柱塞/滚轮；③ 旋转组；④ 输出接口。P 为压力油入口，T 为低压回油口。通用原理示意，未按比例绘制。" : "Figure 1. Cam-type radial piston motor concept. ① Cam ring; ② piston and roller; ③ rotating group; ④ output interface. P is the pressure inlet, and T is the low-pressure return. Generic schematic, not to scale."}
          </figcaption>
        </figure>
      );
    case "calculator":
      return <MotorCalculator lang={lang} />;
    case "references":
      return <ul className="list-disc space-y-2 pl-5">{references.map((reference) => <li key={reference.url}><a href={reference.url} className="font-medium text-primary underline underline-offset-2">{reference[lang]}</a></li>)}</ul>;
  }
}
