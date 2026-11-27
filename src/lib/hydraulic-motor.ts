export type MotorSolve = "torque" | "pressure" | "displacement";

export type MotorInputs = Record<MotorSolve, number> & {
  speed: number;
  mechanicalEfficiency: number;
  volumetricEfficiency: number;
};

export function estimateMotor(solve: MotorSolve, inputs: MotorInputs) {
  const { speed, mechanicalEfficiency, volumetricEfficiency } = inputs;
  const required = (["torque", "pressure", "displacement"] as const).filter((key) => key !== solve);
  const positive = (value: number) => Number.isFinite(value) && value > 0;
  if (![speed, mechanicalEfficiency, volumetricEfficiency, ...required.map((key) => inputs[key])].every(positive) ||
      mechanicalEfficiency > 100 || volumetricEfficiency > 100) return null;

  const etaM = mechanicalEfficiency / 100;
  const etaV = volumetricEfficiency / 100;
  const torqueFactor = 20 * Math.PI;
  let { torque, pressure, displacement } = inputs;
  if (solve === "torque") torque = pressure * displacement * etaM / torqueFactor;
  if (solve === "pressure") pressure = torque * torqueFactor / (displacement * etaM);
  if (solve === "displacement") displacement = torque * torqueFactor / (pressure * etaM);

  const flow = displacement * speed / (1000 * etaV);
  const inputPower = pressure * flow / 600;
  const outputPower = torque * speed * Math.PI / 30000;
  const values = { torque, pressure, displacement, flow, inputPower, outputPower };
  if (!Object.values(values).every(positive)) return null;
  return { ...values, motorLoss: Math.max(0, inputPower - outputPower) };
}

export const motorExamples = {
  conveyor: { torque: 17000, pressure: 200, displacement: 6300, speed: 18, mechanicalEfficiency: 90, volumetricEfficiency: 92 },
  crusher: { torque: 50000, pressure: 235, displacement: 16000, speed: 12, mechanicalEfficiency: 88, volumetricEfficiency: 90 },
} satisfies Record<string, MotorInputs>;
