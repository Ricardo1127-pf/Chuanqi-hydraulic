import type { Lang } from "@/lib/i18n";

const applications = {
  modular: {
    en: "For winches and industrial machinery, share the loaded start, running speed, available mounting space and shaft interface. For marine duty, also specify load holding, environment and any classification requirements.",
    zh: "绞车和工业机械询价，请提供带载启动条件、运行转速、安装空间和轴端接口。用于船舶设备时，还请说明载荷保持、使用环境及船级要求。",
    guide: "select-low-speed-high-torque-motor",
  },
  heavy: {
    en: "For mines, steel lines and bulk handling, describe whether the machine restarts loaded, whether motors share load and how often the drive reverses. For material feeders, include the start-up load and continuous operating point.",
    zh: "用于矿山、钢铁产线和散料搬运时，请说明是否带载重启、是否多台马达分担载荷，以及反转频次。喂料设备还应提供启动负载和连续工况点。",
    guide: "mining-hydraulic-motors",
  },
  shredding: {
    en: "For crushers or shredders, describe load spikes, jams and reversals. Share how the machine controls overload and the speed and load for continuous duty.",
    zh: "破碎或撕碎设备，请说明峰值载荷、卡料和反转情况，并提供设备的过载处理方式及连续运行的转速和负载。",
    guide: "select-low-speed-high-torque-motor",
  },
  large: {
    en: "For mills, cement kilns and other heavy equipment, separate start-up, continuous duty and short peaks. Note any auxiliary drive, gearbox, cooling constraints and the available service access before requesting a selection.",
    zh: "磨机、水泥回转窑及其他重型设备，请分别列明启动、连续运行和短时峰值工况。选型询价时也请说明辅助驱动、减速机、冷却限制及检修空间。",
    guide: "mining-hydraulic-motors",
  },
  replacement: {
    en: "For an installed mill, kiln or winch, send the nameplate code and current mounting drawing. Confirm shaft, mounting, hydraulic connections and controls for the machine before ordering a replacement.",
    zh: "已装机的磨机、回转窑或绞车，请提供铭牌型号与当前安装图。订购更换用马达前，应按设备核对轴端、安装方式、液压接口和控制连接。",
    guide: "replacement-checklist",
  },
};

export function getProductApplication(slug: string, lang: Lang) {
  const family = slug.split("-")[0];
  const key = { ca: "modular", cb: "heavy", cbp: "shredding", cbm: "large", mb: "replacement" } as const;
  if (!(family in key)) return undefined;
  const application = applications[key[family as keyof typeof key]];
  return { text: application[lang], guide: application.guide };
}
