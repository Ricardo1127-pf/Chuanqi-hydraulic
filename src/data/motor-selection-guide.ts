import type { Lang } from "@/lib/i18n";

export type EngineeringBlock =
  | { kind: "paragraph" | "tip"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "table"; caption: string; headers: string[]; rows: string[][] }
  | { kind: "formulas" | "diagram" | "calculator" | "references" };

export type EngineeringSection = { id: string; heading: string; blocks: EngineeringBlock[] };
const p = (text: string): EngineeringBlock => ({ kind: "paragraph", text });
const tip = (text: string): EngineeringBlock => ({ kind: "tip", text });
const list = (...items: string[]): EngineeringBlock => ({ kind: "list", items });
const table = (caption: string, headers: string[], rows: string[][]): EngineeringBlock => ({ kind: "table", caption, headers, rows });

export const selectionGuideSlug = "select-low-speed-high-torque-motor";

const en: EngineeringSection[] = [
  { id: "duty", heading: "1. Separate continuous, starting and peak loads", blocks: [
    p("Start with the torque and speed the driven machine needs at the motor shaft. A conveyor may run for hours at one point but need more torque to restart with material on the belt. A crusher can spend most of its shift at a moderate load, then encounter a short overload or reverse during a jam. A duty sheet should capture both the loads and how long or how often they occur. A single maximum torque figure cannot tell a supplier which limits matter."),
    table("Minimum data for a duty sheet", ["Load case", "What to record", "What to check"], [
      ["Continuous running", "Torque and speed together; run time; ambient and oil temperatures", "Continuous pressure–speed–power envelope, efficiency and cooling"],
      ["Starting or restarting", "Breakaway torque; direction; loaded start; acceleration time and starts per hour", "Minimum starting torque at available differential pressure, plus acceleration and control response"],
      ["Peak or intermittent", "Torque and speed during the event; duration, frequency and recovery time", "Intermittent envelope, component pressure limits and protection response"],
    ]),
    p("If the load is given at a drum or gearbox output, refer torque and speed to the motor shaft using the actual ratio and transmission efficiency. For a reduction ratio i = motor speed ÷ load speed, in the motoring direction, shaft torque is approximately load torque ÷ (i × drive efficiency). Add acceleration torque where it is not already included in the load profile. Record whether each value was measured, calculated or assumed, and include the uncertainty when it changes the shortlist."),
  ] },
  { id: "principle", heading: "2. How a radial piston motor develops torque", blocks: [
    p("Radial pistons are arranged around the axis of rotation. In a cam-type design, a distributor supplies high-pressure oil to selected cylinders while connecting others to the low-pressure side. Pressure acts on each piston area. At the working stroke, the angled cam track and follower convert part of that force into a tangential reaction. The reaction produces torque on the rotating group, which delivers it through the shaft or other output interface. Different radial piston designs use different rotating groups and reaction mechanisms."),
    { kind: "diagram" },
    p("Displacement is the geometric oil volume swept in one complete shaft revolution. Increasing displacement can increase torque at the same pressure differential, but it also increases the flow needed to maintain speed. Internal leakage reduces the flow available to turn the shaft, and friction reduces the torque delivered to the load. These effects vary with pressure, speed, fluid viscosity, temperature and direction. At very low speed, check the model’s minimum stable speed and torque ripple under the actual load."),
  ] },
  { id: "equations", heading: "3. Calculate torque, flow and power", blocks: [
    p("Use the pressure difference across the motor ports, not the pump gauge reading or the system relief setting. For steady motoring, Δp = high-port pressure minus low-port pressure. Subtracting the return-side pressure matters whenever a valve, cooler or closed-loop charge circuit creates back pressure. Absolute limits at the individual motor ports and the case still need separate checks."),
    { kind: "formulas" },
    p("The torque equation comes from work per revolution: pressure × swept volume, divided by 2π radians per revolution and reduced by mechanical efficiency. With pressure in bar and displacement in cm³/rev, the unit conversion gives 20π in the denominator. Flow divides the geometric flow by volumetric efficiency. With the same steady-state data, mechanical output divided by hydraulic input equals ηm × ηv. This is a useful check on arithmetic and units, not evidence that the chosen efficiencies apply to a real motor."),
    tip("Enter 90% as 90 in the calculator, or 0.90 in the equations. Convert 17 kN·m to 17,000 N·m and 20 MPa to 200 bar. Mixing kN·m with N·m produces a thousandfold error."),
  ] },
  { id: "calculator", heading: "4. Hydraulic motor calculator", blocks: [
    p("Choose whether to solve for shaft torque, pressure differential or displacement. Enter the other two values, speed and the two efficiencies. Use efficiencies from a supplier curve at the duty point when available. The result gives motor inlet flow and power at the motor ports; pump flow and prime-mover power require a separate allowance for circuit losses, auxiliary demand and pump efficiency."),
    { kind: "calculator" },
  ] },
  { id: "examples", heading: "5. Two worked sizing examples", blocks: [
    p("Example 1 — loaded conveyor restart (hypothetical). The continuous duty is 17.0 kN·m at 18 rpm. The permitted high and low port pressures at the screening point are assumed to be 230 and 30 bar, giving 200 bar differential. Assume 90% mechanical and 92% volumetric efficiency in steady running. The minimum screening displacement is 20π × 17,000 ÷ (200 × 0.90) = 5,934 cm³/rev. Evaluate a hypothetical 6,300 cm³/rev candidate. At the full available differential it estimates 18.05 kN·m, so the preliminary running torque check passes. At exactly 17.0 kN·m the required differential is about 188.4 bar with the same assumed efficiency."),
    p("Flow at 18 rpm is 6,300 × 18 ÷ (1,000 × 0.92) = 123.26 L/min. At the 200 bar screening point, input is 41.09 kW and shaft output is 34.02 kW; estimated motor losses are 7.07 kW. If the loaded conveyor needs 22 kN·m to break away, the ideal torque at 200 bar is only 20.05 kN·m before any friction. This candidate therefore fails the stated start requirement even though it passes the running check. Reconsider displacement, reduction ratio or the starting arrangement, then recalculate flow and verify the supplier’s minimum starting torque."),
    p("Example 2 — crusher with intermittent overload (hypothetical). The machine requires 50.0 kN·m at 12 rpm continuously and 64.0 kN·m for two seconds at 12 rpm, up to six times per hour. Assume 260/25 bar at the continuous screening point (235 bar differential), 88% mechanical efficiency and 90% volumetric efficiency. The minimum estimate is 20π × 50,000 ÷ (235 × 0.88) = 15,191 cm³/rev. A hypothetical 16,000 cm³/rev candidate estimates 52.66 kN·m at 235 bar, with 213.33 L/min inlet flow. Input is 83.56 kW and output 66.18 kW; estimated motor losses are 17.38 kW. The 50 kN·m running load itself requires roughly 223.1 bar differential at the assumed efficiency."),
    p("At 64.0 kN·m, the same arithmetic gives about 285.6 bar differential. With 25 bar at the low port, the high port would be about 310.6 bar before any transient overshoot. The continuous pressure budget cannot cover the peak. A separately approved intermittent envelope must allow the pressure, speed, duration and repetition, and the pump, valves, piping and protection must support the event. Check the crusher’s actual breakaway requirement independently. Pending those checks, the candidate is a shortlist option, not a purchase recommendation."),
    table("Hypothetical running screening points, rounded", ["Case", "Displacement", "Δp", "Speed", "Flow", "Input / output / loss"], [
      ["Conveyor", "6,300 cm³/rev", "200 bar", "18 rpm", "123.26 L/min", "41.09 / 34.02 / 7.07 kW"],
      ["Crusher", "16,000 cm³/rev", "235 bar", "12 rpm", "213.33 L/min", "83.56 / 66.18 / 17.38 kW"],
    ]),
  ] },
  { id: "limits", heading: "6. Check pressure, heat and starting torque", blocks: [
    p("Ask for the continuous pressure, speed and power envelope for the proposed displacement and configuration. Maximum figures in different data-sheet columns seldom describe a single permissible point. Ask whether peak values apply to a spike, intermittent running or start-up, and check the duration and recovery time. A peak relief setting alone does not prove the unit stays inside its limit while a valve is switching or the load is reversing."),
    p("Estimate motor heat from input minus output at each running point, then use the time spent at each point to calculate an average for the cycle. Add the estimated losses from the pump, valves, piping and any brake or flushing circuit. Check cooler capacity at the expected ambient temperature and oil condition, including long periods at low speed and cold starts. Running inside a pressure rating does not guarantee a stable oil temperature."),
    p("Starting is a separate check. Ask for minimum starting torque at the actual differential pressure and fluid condition, with any dependence on shaft position and direction. Running mechanical efficiency is not a starting-torque coefficient. Also check the minimum speed at which the motor delivers smooth motion at the required load. For overhauling loads, agree the braking and load-holding arrangement with qualified system designers before selecting a motor."),
  ] },
  { id: "interfaces", heading: "7. Confirm interfaces and circuit fit", blocks: [
    list("Mounting and output: compare the flange, pilot, bolt pattern, output spline or coupling, shaft engagement, torque reaction arm and service clearance against the assembly drawing.", "Shaft loads: provide the radial and axial forces, their direction, location and duty. A torque match does not establish bearing life. Consider belt, gear and overhung loads and check alignment with the proposed coupling.", "Porting and case drain: verify port type, size, direction of rotation, drain location, maximum case pressure and outlet or charge pressure. Check the drain line routing and limits for cold fluid as well as hot operation.", "Circuit: supply the open- or closed-loop schematic and identify braking, make-up flow, reliefs, filters, cooler and speed-control devices. Check reversal, overrunning loads and cavitation protection with the system designer."),
  ] },
  { id: "mistakes", heading: "8. Avoid common sizing errors", blocks: [
    list("Sizing from the system’s relief setting rather than the motor’s available differential pressure, especially on a long or restricted return line.", "Treating maximum pressure, torque and speed as simultaneously available, or using intermittent ratings for continuous duty.", "Using rated running efficiency at zero speed, or assuming a high starting-torque claim applies at every shaft position and fluid temperature.", "Selecting a larger displacement for torque without checking pump flow, cooler capacity, operating speed and motor-port limits.", "Matching only the model name on a replacement quote. Compare the complete code, interface drawings, port orientation and case-drain limits before purchase."),
  ] },
  { id: "rfq", heading: "9. What to send with an RFQ", blocks: [
    p("Send a one-page duty sheet, a dimensioned interface drawing and the circuit schematic with pressurized, return and drain ports identified. Add fluid type, viscosity or temperature range, contamination target, ambient conditions and any load-holding or safety requirement. For replacement, include a clear photo of the full nameplate, the complete model code, serial number and any record of changes. Put uncertain assumptions in a separate column so the supplier can respond to them directly."),
    p("Specify quantity, installation location and your acceptance requirements. Ask the supplier to return the exact motor configuration, proposed displacement, documented continuous and intermittent envelopes, starting torque data, interface drawing and efficiency assumptions. A useful quotation shows where the proposed unit meets your duty and which inputs still need to be confirmed."),
  ] },
  { id: "faq", heading: "10. Frequently asked questions", blocks: [
    p("Can I get more torque by increasing displacement? Yes, at the same differential pressure and efficiency. At fixed pump flow, however, a larger displacement reduces speed. If the speed must stay the same, the inlet flow and input power need to increase."),
    p("Why does the drive stall even though the calculated running torque is sufficient? Check breakaway load, actual high- and low-port pressures during start, motor position, brake-release timing and the starting torque curve. Raising the relief setting without checking every pressure limit can create a new failure mode."),
    p("Is the calculator’s loss number the required cooler rating? No. It is the estimated difference between hydraulic input and shaft output at one motor duty point. The cooler must be sized from system heat balance across the whole cycle and the worst expected ambient conditions."),
    p("Can two motors with the same displacement be interchanged? Not on displacement alone. Compare starting and running curves, speed limits, case-drain requirements, mounting and output interfaces, brake or sensor configuration and documentation for the actual machine."),
  ] },
  { id: "references", heading: "11. Technical references", blocks: [{ kind: "references" }] },
];

const zh: EngineeringSection[] = [
  { id: "duty", heading: "1. 区分连续、起动和峰值载荷", blocks: [
    p("从马达轴需要交付的扭矩和转速开始。输送机可以在一个工况点连续运行数小时，但满载重启可能需要更大扭矩。破碎机平时负荷不高，卡料时却可能短时过载或反转。工况表既要记录载荷，也要记录持续时间和发生频次，仅报一个最大扭矩无法判断该用哪一组额定值。"),
    table("工况表至少应包含的信息", ["载荷类型", "需要记录", "校核重点"], [
      ["连续运行", "成对的扭矩和转速、运行时间、环境和油温", "连续压力—转速—功率范围、效率和冷却"],
      ["起动或重启", "脱离静止所需扭矩、旋向、是否带载、加速时间和每小时起动次数", "可用压差下的最小起动扭矩，以及加速和控制响应"],
      ["峰值或间歇", "事件中的扭矩和转速、持续时间、频次及恢复间隔", "间歇工况范围、各元件压力限制和保护响应"],
    ]),
    p("若负载数据在卷筒或减速机输出端，应使用实际传动比与效率折算至马达轴。以减速比 i＝马达转速÷负载转速为例，在驱动工况下，马达轴扭矩约为负载扭矩÷（i × 传动效率）。工况数据未包含加速扭矩时应另计，并标注哪些数值为实测、计算或假设，以及不确定性是否会影响候选方案。"),
  ] },
  { id: "principle", heading: "2. 径向柱塞马达如何产生扭矩", blocks: [
    p("径向柱塞沿转轴周向布置。以凸轮式结构为例，配流机构将高压油送入相关工作缸，同时使其余缸接到低压侧。油压作用于柱塞面积产生推力，工作行程中，倾斜的凸轮轨道和从动件形成切向反力，推动旋转组经轴端或其他输出接口传递扭矩。具体旋转部件和受力机构取决于设计。"),
    { kind: "diagram" },
    p("几何排量是输出轴旋转一周时工作腔扫过的油液体积。同一压差下，增大排量可增加扭矩，也会增加维持同一转速所需的流量。内泄漏消耗流量，摩擦降低轴扭矩。这些因素随压力、转速、油液黏度、温度及旋向变化。超低速应用还要查实际载荷下的最低稳定转速和扭矩脉动。"),
  ] },
  { id: "equations", heading: "3. 计算扭矩、流量与功率", blocks: [
    p("用马达两工作口的压差，不用泵端表压或系统溢流设定值。稳态驱动时，Δp＝高压口压力减低压口压力。回油阀、冷却器或闭式回路补油压力造成背压时，这一步尤其重要。各工作口的绝对压力限制和壳体压力仍需单独核查。"),
    { kind: "formulas" },
    p("扭矩式来自每转做功，即压力乘扫过体积，再除以每转 2π 弧度，并计入机械效率。压差用 bar、排量用 cm³/rev 时，换算后分母为 20π。进油量用几何流量除以容积效率。当各项来自同一稳态工况时，机械输出功率除以液压输入功率等于 ηm × ηv，可用于核算单位和算术，但不能证明假设效率适用于某个型号。"),
    tip("计算器中 90% 输入 90，手算公式中则用 0.90。17 kN·m 应输入 17,000 N·m，20 MPa 等于 200 bar。混用 kN·m 和 N·m 会出现千倍误差。"),
  ] },
  { id: "calculator", heading: "4. 液压马达计算器", blocks: [
    p("选择求解扭矩、压差或排量，输入其余两项、转速和两种效率。有厂家曲线时使用对应工况点的效率。结果给出马达口处的入口流量和功率。泵所需流量和原动机功率仍须考虑回路损失、辅助用油和泵效率。"),
    { kind: "calculator" },
  ] },
  { id: "examples", heading: "5. 两个完整选型算例", blocks: [
    p("算例 1：带载重启的输送机（假设工况）。连续要求 17.0 kN·m、18 rpm。筛选点假设高、低压口为 230 和 30 bar，压差 200 bar，稳态机械效率 90%、容积效率 92%。最低筛选排量为 20π × 17,000 ÷（200 × 0.90）＝5,934 cm³/rev。取假设候选排量 6,300 cm³/rev，在充分利用 200 bar 时估算轴输出 18.05 kN·m，通过连续扭矩初筛。按同一效率，实际传递 17.0 kN·m 时约需 188.4 bar 压差。"),
    p("18 rpm 时所需流量为 6,300 × 18 ÷（1,000 × 0.92）＝123.26 L/min。在 200 bar 筛选点，液压输入 41.09 kW，轴输出 34.02 kW，马达损失约 7.07 kW。若满载脱离静止需 22 kN·m，此候选在 200 bar 下纯理论扭矩也只有 20.05 kN·m，尚未扣除摩擦，起动不合格。应调整排量、传动比或起动方案，再复算流量并核查最小起动扭矩。"),
    p("算例 2：间歇过载的破碎机（假设工况）。连续要求 50.0 kN·m、12 rpm；每小时最多六次、每次两秒的峰值要求为 64.0 kN·m、12 rpm。连续筛选点假设高、低压口为 260 和 25 bar，压差 235 bar，机械效率 88%、容积效率 90%。最低估算排量为 20π × 50,000 ÷（235 × 0.88）＝15,191 cm³/rev。取假设候选排量 16,000 cm³/rev，在该压差下估算扭矩 52.66 kN·m、流量 213.33 L/min；输入 83.56 kW、输出 66.18 kW、损失约 17.38 kW。50 kN·m 负载本身在假设效率下约需 223.1 bar。"),
    p("64.0 kN·m 时，同一公式估算压差约 285.6 bar。若低压口仍为 25 bar，则高压口约为 310.6 bar，尚未计入瞬态超调。连续压力预算不能覆盖峰值。必须由适用的间歇工况范围覆盖该压力、转速、时长和频次，并核查泵阀、管路及保护措施。破碎机的实际起动扭矩另核。在这些条件未确认前，只把候选列入初筛。"),
    table("假设运行筛选点汇总（已四舍五入）", ["工况", "排量", "Δp", "转速", "流量", "输入 / 输出 / 损失"], [
      ["输送机", "6,300 cm³/rev", "200 bar", "18 rpm", "123.26 L/min", "41.09 / 34.02 / 7.07 kW"],
      ["破碎机", "16,000 cm³/rev", "235 bar", "12 rpm", "213.33 L/min", "83.56 / 66.18 / 17.38 kW"],
    ]),
  ] },
  { id: "limits", heading: "6. 校核连续压力、热负荷与起动能力", blocks: [
    p("向供应方获取该排量和配置对应的连续压力、转速和功率工作范围。数据表各列的最大值通常不能同时使用。请确认峰值定义，是瞬时脉冲、间歇运行还是起动许可，并核对持续时间和恢复间隔。仅有溢流压力设定无法证明切换或反转过程中的瞬态压力符合限值。"),
    p("各运行点的马达热损失可先按输入减输出估算，再按工况持续时间求周期平均。之后加入泵、阀、管路和制动或冲洗回路的损失。按最不利环境、油温及黏度核对冷却能力，并考虑长期低速运行和冷态起动。压力合格不等于油温稳定。"),
    p("起动应独立校核。要求供应方提供实际压差和油液条件下的最小起动扭矩，并说明是否随轴位置和旋向变化。稳态机械效率不能代替起动扭矩系数。还要确认所需负载下的最低稳定转速。对于超越负载，制动和负载保持方案应由具备资质的系统设计人员确认。"),
  ] },
  { id: "interfaces", heading: "7. 核对安装接口和系统匹配", blocks: [
    list("安装与输出：对照总装图核对法兰、定位止口、螺栓孔、花键或联轴方式、啮合长度、反扭矩臂及检修空间。", "轴端载荷：给出径向和轴向载荷、方向、作用位置及工况。扭矩相当并不代表轴承寿命相当。皮带、齿轮及悬臂载荷均应纳入，并核对对中要求。", "油口和泄油：确认接口形式、口径、旋向、泄油口位置、壳体背压限制，以及低压口或补油压力。冷热油状态均应检查泄油管走向和限制。", "回路：提供开式或闭式系统图，标明制动、补油、溢流、过滤、冷却和调速元件，由系统设计方核查反转、超越负载和防气蚀措施。"),
  ] },
  { id: "mistakes", heading: "8. 常见选型错误", blocks: [
    list("使用系统溢流设定代替马达可用压差，尤其忽略较长或受限的回油管路所造成的背压。", "把最大压力、扭矩和转速当作同时可用，或把间歇额定值用于连续运行。", "把稳态效率外推到零转速，或认为高起动扭矩在任何轴位置及油温下都能达到。", "只为增扭而扩大排量，没有同步检查泵流量、冷却能力、工作转速和油口压力。", "换型只核对系列简称，没有比对完整型号、接口图、油口方向和壳体泄油限制。"),
  ] },
  { id: "rfq", heading: "9. 采购询价资料清单", blocks: [
    p("建议提供一页工况表、一张带尺寸的安装接口图和标注压力侧、回油及泄油口的系统图。说明油液类型、黏度或油温范围、污染度目标、环境条件以及制动、负载保持与安全要求。若是换型，请附清晰铭牌、完整型号、序列号和既有改造记录。将假设数据单独列出，方便供应方逐项回复。"),
    p("写明数量、安装地点和验收需求。请报价方提供拟供完整配置、排量、连续和间歇工作范围、起动扭矩数据、接口图以及采用的效率条件。这样可以比较报价方案分别覆盖哪些工况，以及哪些输入还需要确认。"),
  ] },
  { id: "faq", heading: "10. 常见问题", blocks: [
    p("增大排量是否一定能增扭？在同一压差和效率下可以。泵流量不变时转速会下降；若还要维持转速，进油流量与输入功率都需增加。"),
    p("为什么计算运行扭矩足够，设备仍起不来？核查脱离静止所需扭矩、起动时高低压口实测压力、转子位置、制动释放时序及最小起动扭矩曲线。未核对全部压力边界前提高溢流设定，可能引起新的故障。"),
    p("计算器的损失功率是否就是冷却器选型功率？它只代表马达单个稳态点的输入输出差。冷却器应按完整系统、完整周期与最不利环境做热平衡。"),
    p("相同排量能否直接互换？还要对照起动和运行曲线、转速限制、壳体泄油、安装和轴端接口、制动与传感器配置，以及设备实际图纸。"),
  ] },
  { id: "references", heading: "11. 技术参考资料", blocks: [{ kind: "references" }] },
];

export const selectionGuide: Record<Lang, EngineeringSection[]> = { en, zh };

export const references = [
  { url: "https://assets.danfoss.com/documents/latest/433336/BC290322888218en-000208.pdf", en: "Technical information: metric motor sizing equations, nominal motor size section", zh: "技术资料：公制马达选型公式，额定马达规格章节" },
  { url: "https://www.iso.org/standard/68410.html", en: "ISO 4409:2019: steady-state performance and efficiency testing", zh: "ISO 4409:2019：稳态性能和效率试验" },
  { url: "https://www.iso.org/standard/44781.html", en: "ISO 4413:2010: general system and component safety requirements", zh: "ISO 4413:2010：液压系统和元件的一般安全要求" },
  { url: "https://www.kawasakihydraulics.com/app/uploads/2019/10/HMB-DS-001.pdf", en: "Radial motor technical data: starting, low speed and circuit notes", zh: "径向柱塞马达技术资料：起动、低速及回路注意事项" },
];
