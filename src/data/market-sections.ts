export const marketSections = {
  manufacturing: {
    en: { title: "Hydraulic Motor Manufacturing", intro: "ChuanQi manufactures complete hydraulic motors and machines internal motor components. We also supply spare parts for motor repairs.", items: [
      ["Components machining", "For a component enquiry, send the part number, quantity and available drawing revision so we can review the request."],
      ["Complete motors and assembly", "Share the model code or describe the machine and duty cycle when requesting a complete motor."],
      ["Quality control and testing requirements", "Tell us which inspection records, acceptance criteria and test documentation your purchase requires. We can review the requirements with your enquiry."],
    ] },
    zh: { title: "液压马达制造", intro: "传祺液压制造液压马达整机、加工马达内部零部件，并销售马达维修配件。", items: [
      ["零部件加工", "询问零部件时，请提供零件编号、数量和可用的图纸版本，便于评审。"],
      ["整机制造与装配", "整机询价请提供完整型号，或说明设备和运行工况。"],
      ["质量控制与测试要求", "如采购需要检验记录、验收标准或测试文件，请随询价说明所需内容，便于评审。"],
    ] },
  },
  applications: {
    en: { title: "Industrial Hydraulic Motor Applications", intro: "Use these application questions to prepare a motor enquiry for your machine. Final selection depends on the documented duty and interfaces.", items: [
      ["Mining", "For crushers, feeders and mills, describe starting under load, recurring load peaks and the time spent at each operating point."],
      ["Marine", "For winches and deck machinery, identify the operating environment, load-holding arrangement and any classification requirements."],
      ["Steel industry", "For continuous line drives, capture load reversals, heat exposure and the required restart behaviour after a stoppage."],
      ["Cement industry", "For kiln or material-feed drives, specify loaded starts, continuous operation and any separate auxiliary drive."],
      ["Material handling", "For conveyors and feeders, state the breakaway load and whether the machine starts loaded or unloaded."],
      ["Heavy industrial equipment", "Share motor mounting, shaft interface, space available and the hydraulic circuit drawing where available."],
      ["Recycling", "For shredders, log reversal frequency, jam events and the way the control system manages overload."],
    ] },
    zh: { title: "工业液压马达应用", intro: "以下问题可用于整理设备的马达采购需求。最终选型取决于已核实的工况和接口。", items: [
      ["矿山", "破碎机、喂料机和磨机应说明带载启动、重复峰值载荷以及各工作点的运行时间。"],
      ["船舶", "绞车及甲板机械应说明使用环境、载荷保持方式以及船级要求。"],
      ["钢铁", "生产线连续驱动应说明负载反向、热环境和停机后的重新启动要求。"],
      ["水泥", "窑体或物料给料驱动应说明带载启动、连续运行和辅助驱动配置。"],
      ["物料搬运", "输送机和给料机应说明初始启动负载，以及设备是带载启动还是空载启动。"],
      ["重型工业设备", "请提供安装方式、轴端接口、可用空间及已有的液压回路图。"],
      ["回收处理", "破碎及撕碎设备应说明反转频次、卡阻情况和控制系统的过载处理方式。"],
    ] },
  },
  resources: {
    en: { title: "Hydraulic Motor Technical Resources", intro: "Prepare the information needed to select a motor, identify a spare part or compare repair and replacement options.", items: [
      ["Product selection", "Record output speed and torque at the same operating point. Add the start-up condition, expected operating hours and current circuit configuration."],
      ["Motor and parts identification", "Collect the full nameplate code, serial number, parts drawing revision and requested quantity. Family names alone do not establish fit."],
      ["Maintenance and troubleshooting", "Record the observed symptom, operating conditions and when the issue started. Use the applicable service manual and qualified personnel for diagnosis."],
      ["What should I send for a quote?", "Include the application and location, motor or part identifiers, quantity, required date and relevant documentation requirements."],
    ] },
    zh: { title: "液压马达技术资料", intro: "整理选型、确认配件或比较维修与更换方案所需的采购信息。", items: [
      ["产品选型", "记录同一工况下的转速与扭矩，以及启动条件、预期运行时间和现有液压回路。"],
      ["整机和配件识别", "提供完整铭牌型号、序列号、配件图纸版本和数量。系列名称不足以判定匹配关系。"],
      ["维护及故障排查", "记录故障表现、发生时的工况及首次出现时间。诊断请由合格人员依据适用的维修手册开展。"],
      ["询价需要提供什么信息？", "请提供应用、使用地点、整机或配件编号、数量、交付时间及文件要求。"],
    ] },
  },
  "motor-spare-parts": {
    en: { title: "Hydraulic Motor Spare Parts", intro: "Request hydraulic motor spare parts by model and part number. We review each request against the information supplied.", items: [
      ["Identify the motor", "Send the full model code and serial number from the nameplate. Include a parts diagram reference if available."],
      ["Prepare a parts list", "List each part on its own line with a number, description and quantity. For a kit, provide the kit number or required contents."],
    ] },
    zh: { title: "液压马达维修配件", intro: "按马达型号及零件编号询问维修配件。我们根据您提供的资料逐项评审。", items: [
      ["确认整机标识", "请提供铭牌上的完整型号及序列号，如有配件图，可补充相应图号。"],
      ["整理配件清单", "分行填写每个零件的编号、名称和数量。套件请提供套件编号或所需组成。"],
    ] },
  },
  "repair-kits": {
    en: { title: "Hydraulic Motor Repair Kits", intro: "Find the seal kit listed in our catalogue or send a kit request with the complete motor identification.", items: [
      ["Seal kit enquiries", "Include the model, serial number and existing kit number if available. Ask for the kit contents to be confirmed before ordering."],
      ["Repair kit enquiries", "Distinguish a seal kit from a kit that includes hard parts. List the required components and quantities separately."],
    ] },
    zh: { title: "液压马达维修套件", intro: "查看现有目录中的密封套件，或凭完整整机标识提交套件询价。", items: [
      ["密封套件询价", "请提供型号、序列号及已有套件编号，下单前确认套件明细。"],
      ["维修套件询价", "请区分密封套件与含金属零件的维修套件，并逐项列明所需零件和数量。"],
    ] },
  },
} as const;

export type MarketSection = keyof typeof marketSections;
export const marketPaths = Object.keys(marketSections).map((key) => `/${key}`);

export function isMarketSection(value: string): value is MarketSection {
  return Object.prototype.hasOwnProperty.call(marketSections, value);
}
