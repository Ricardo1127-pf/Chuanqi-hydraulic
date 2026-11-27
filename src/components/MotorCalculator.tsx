"use client";

import { useState } from "react";
import { estimateMotor, motorExamples, type MotorInputs, type MotorSolve } from "@/lib/hydraulic-motor";
import type { Lang } from "@/lib/i18n";

const fields = [
  ["torque", "Shaft torque", "轴输出扭矩", "N·m"],
  ["pressure", "Pressure differential", "马达工作压差", "bar"],
  ["displacement", "Geometric displacement", "几何排量", "cm³/rev"],
  ["speed", "Shaft speed", "轴转速", "rpm"],
  ["mechanicalEfficiency", "Mechanical efficiency", "机械效率", "%"],
  ["volumetricEfficiency", "Volumetric efficiency", "容积效率", "%"],
] as const;

function toForm(example: MotorInputs) {
  return Object.fromEntries(fields.map(([key]) => [key, String(example[key])])) as Record<keyof MotorInputs, string>;
}

export default function MotorCalculator({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  const [solve, setSolve] = useState<MotorSolve>("torque");
  const [form, setForm] = useState(() => toForm(motorExamples.conveyor));
  const model = Object.fromEntries(fields.map(([key]) => [key, form[key].trim() ? Number(form[key]) : NaN])) as MotorInputs;
  const result = estimateMotor(solve, model);
  const outputFields = [
    fields[0], fields[1], fields[2],
    ["flow", "Required motor inlet flow", "马达所需入口流量", "L/min"],
    ["inputPower", "Hydraulic input power", "液压输入功率", "kW"],
    ["outputPower", "Mechanical output power", "机械输出功率", "kW"],
    ["motorLoss", "Estimated motor losses", "估算马达损失", "kW"],
  ] as const;
  const number = new Intl.NumberFormat(zh ? "zh-CN" : "en", { maximumSignificantDigits: 6 });

  function load(example: MotorInputs) {
    setForm(toForm(example));
    setSolve("torque");
  }

  return (
    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <label className="flex min-w-0 flex-col gap-1 text-sm font-semibold text-slate-900">
          {zh ? "求解目标" : "Solve for"}
          <select value={solve} onChange={(event) => setSolve(event.target.value as MotorSolve)} className="rounded-lg border border-slate-300 bg-white px-3 py-2">
            {fields.slice(0, 3).map(([key, en, cn]) => <option key={key} value={key}>{zh ? cn : en}</option>)}
          </select>
        </label>
        <button type="button" className="rounded-lg border border-primary px-3 py-2 text-sm font-semibold text-primary" onClick={() => load(motorExamples.conveyor)}>{zh ? "载入算例 1" : "Load example 1"}</button>
        <button type="button" className="rounded-lg border border-primary px-3 py-2 text-sm font-semibold text-primary" onClick={() => load(motorExamples.crusher)}>{zh ? "载入算例 2" : "Load example 2"}</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {fields.filter(([key]) => key !== solve).map(([key, en, cn, unit]) => (
          <label key={key} className="flex min-w-0 flex-col gap-1 text-sm font-semibold text-slate-900">
            <span>{zh ? cn : en} <span className="font-normal text-slate-600">({unit})</span></span>
            <input type="number" inputMode="decimal" step="any" min="0" max={unit === "%" ? 100 : undefined} value={form[key]}
              onChange={(event) => setForm({ ...form, [key]: event.target.value })}
              className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 tabular-nums" />
          </label>
        ))}
      </div>
      <div className="mt-5" aria-live="polite" aria-atomic="true">
        {result ? (
          <dl className="grid gap-2 sm:grid-cols-2">
            {outputFields.map(([key, en, cn, unit]) => (
              <div key={key} className={`rounded-lg border px-3 py-2 ${key === solve ? "border-primary bg-blue-50" : "border-slate-200 bg-white"}`}>
                <dt className="text-sm text-slate-700">{zh ? cn : en}</dt>
                <dd className="break-words font-semibold tabular-nums text-slate-950">{number.format(result[key])} {unit}</dd>
              </div>
            ))}
          </dl>
        ) : <p className="rounded-lg border border-amber-400 bg-amber-50 p-3 text-sm text-amber-950">{zh ? "请填写所有输入项。转速和其余输入须大于 0，效率须大于 0 且不超过 100%。" : "Complete every input. Speed and the other inputs must be positive, and efficiencies must be greater than 0% and no more than 100%."}</p>}
      </div>
      <p className="mt-4 text-sm text-slate-600">{zh ? "稳态驱动估算，输入压差为高压口减低压口。马达损失只是系统热平衡的一部分。请用实际型号曲线校核起动扭矩、连续工况及系统限制。" : "Steady-state motoring estimate. Use high-port pressure minus low-port pressure. Motor losses are only part of the system heat balance. Check actual motor curves for starting torque, continuous duty and system limits."}</p>
    </div>
  );
}
