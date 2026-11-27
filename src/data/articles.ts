import type { Lang } from "@/lib/i18n";

type ArticleCopy = {
  title: string;
  summary: string;
  sections: { heading: string; body: string[] }[];
  faq: { question: string; answer: string };
};

export type Article = Record<Lang, ArticleCopy> & {
  slug: string;
  cover: string;
  inquiry: "motor" | "parts";
  productSlug: string;
  publishedAt: string | null;
};

// Set a publication date only after company approval of both language versions.
const articles: Article[] = [
  {
    "slug": "select-low-speed-high-torque-motor",
    "cover": "/images/ca.png",
    "inquiry": "motor",
    "publishedAt": "2026-11-27",
    "productSlug": "ca-70-radial-piston-motor",
    "en": {
      "title": "How to Select a Low-Speed High-Torque Hydraulic Motor",
      "summary": "Size a low-speed hydraulic motor from torque, pressure, flow and duty. Includes equations, two worked examples and a hydraulic motor calculator.",
      "sections": [
        {
          "heading": "Separate running duty from start-up",
          "body": [
            "Create a short duty table with operating speed, load, time at each point and the number of starts or reversals. Starting a loaded machine may require a different torque than keeping it moving. For repetitive cycles include how long the peaks last."
          ]
        },
        {
          "heading": "Compare the system, not a headline rating",
          "body": [
            "Ask the supplier to review the duty alongside mounting, shaft loads, port layout, case drain, cooling and braking. Ask for a documented operating envelope for the proposed motor and configuration before issuing a purchase order."
          ]
        },
        {
          "heading": "What to include in an enquiry",
          "body": [
            "Compare offers at the same duty point. Ask each supplier to state the required inlet flow, expected pressure difference and any assumptions about fluid temperature. Quote requests that include only maximum torque are hard to compare, especially when the machine must deliver that torque continuously."
          ]
        }
      ],
      "faq": {
        "question": "Can the largest motor solve every duty?",
        "answer": "A larger unit may change flow demand, inertia and installation space. Select against the machine duty and interfaces."
      }
    },
    "zh": {
      "title": "如何选用低速大扭矩液压马达",
      "summary": "按扭矩、压差、流量与工况选择低速大扭矩液压马达。包含公式、两个选型算例及在线计算器。",
      "sections": [
        {
          "heading": "区分运行与启动工况",
          "body": [
            "做一张简表，记录工作转速、负载、持续时间以及启动或反转次数。带载启动的扭矩需求可能不同于持续运行，重复工况应记录峰值持续时间。"
          ]
        },
        {
          "heading": "按系统条件比较",
          "body": [
            "请供应商结合安装、轴端载荷、油口、泄油、冷却和制动评估工况。下单前要求确认拟供配置的工作范围文件。"
          ]
        },
        {
          "heading": "询价时还应说明什么",
          "body": [
            "比较报价时请使用同一工况点。请各供应商说明所需入口流量、预期压差以及对油温的假设。仅填写最大扭矩难以比较报价，尤其当设备需要持续输出该扭矩时。"
          ]
        }
      ],
      "faq": {
        "question": "最大的马达适合所有工况吗？",
        "answer": "更大规格可能改变流量需求、惯量及安装空间，应按实际工况和接口选择。"
      }
    }
  },
  {
    "slug": "hydraulic-motor-spare-parts-guide",
    "cover": "/images/seal-kit.png",
    "inquiry": "parts",
    "publishedAt": null,
    "productSlug": "seal-kit-ca-cb",
    "en": {
      "title": "Hydraulic Motor Spare Parts: Identification Guide",
      "summary": "Identify sealing and rotating-group parts using the motor code, parts drawing and revision.",
      "sections": [
        {
          "heading": "Understand the parts groups",
          "body": [
            "Seals control leakage at defined interfaces. A distributor or valve plate routes fluid, and rollers, pistons and the cam transmit load in applicable designs. Some parts may only be specified as matched assemblies, depending on the documented design."
          ]
        },
        {
          "heading": "Build a usable request list",
          "body": [
            "For each item, record the parts diagram position, part number, revision and quantity. If a number is unreadable, describe the location and provide a marked drawing through an agreed channel. For a kit, ask for an itemised contents list to prevent duplication or omissions."
          ]
        },
        {
          "heading": "What to include in an enquiry",
          "body": [
            "Separate the parts already identified from the items needing inspection. A stock code on an old packing label can differ from the engineering part number. Mark uncertain items explicitly and confirm how they will be identified before ordering."
          ]
        }
      ],
      "faq": {
        "question": "Is a repair kit the same as a seal kit?",
        "answer": "Supplier terminology varies. Confirm contents and intended repair scope in writing."
      }
    },
    "zh": {
      "title": "液压马达配件识别指南",
      "summary": "根据整机代号、配件图和版本识别密封件及旋转组配件。",
      "sections": [
        {
          "heading": "理解配件分组",
          "body": [
            "密封件用于指定界面，配流盘分配油液，适用结构中的滚轮、柱塞及凸轮传递载荷。部分配件按设计文件要求应成组识别。"
          ]
        },
        {
          "heading": "建立可核对的询价清单",
          "body": [
            "逐项列出图纸位号、零件编号、版本及数量。编号不清时说明位置，并通过约定渠道提供标记图。采购套件前应索要明细，避免重复或漏项。"
          ]
        },
        {
          "heading": "询价时还应说明什么",
          "body": [
            "将已识别的零件和待检查的零件分开登记。旧包装标签的库存代码可能不同于工程件号。请明确标记不确定的项目，并在下单前确认识别方法。"
          ]
        }
      ],
      "faq": {
        "question": "维修套件等于密封套件吗？",
        "answer": "各供应方术语不同，应书面确认组成和维修范围。"
      }
    }
  },
  {
    "slug": "replacement-checklist",
    "cover": "/images/mb.png",
    "inquiry": "motor",
    "publishedAt": null,
    "productSlug": "mb-1600-marathon-motor",
    "en": {
      "title": "What to Check Before Replacing a Hydraulic Motor",
      "summary": "Compare duty, mounting, fluid ports and control interfaces before accepting a replacement motor quote.",
      "sections": [
        {
          "heading": "Make an interface checklist",
          "body": [
            "Compare the old and proposed motor drawings side by side. Record mounting faces, shaft style, direction conventions, return and drain lines, and any brake or speed-sensor connections. Check where hose routing or service access depends on the motor outline."
          ]
        },
        {
          "heading": "Compare acceptance criteria",
          "body": [
            "List the machine duty and ask which operating points the supplier has reviewed. If a retrofit changes the control or mechanical interfaces, get the machine engineering owner to review it. State the quoted delivery date and documentation needs separately from the technical approval."
          ]
        },
        {
          "heading": "What to include in an enquiry",
          "body": [
            "When the unit has been replaced before, compare the nameplate and drawings with the machine as it is installed today. List each deviation and who owns its approval. A technically suitable replacement can still require changes to a coupling, pipe routing or control signal."
          ]
        }
      ],
      "faq": {
        "question": "Is the same displacement enough?",
        "answer": "Displacement is one input. It does not establish speed, load limits or physical fit on its own."
      }
    },
    "zh": {
      "title": "更换液压马达前应核对什么",
      "summary": "接受替换马达报价前，核对工况、安装、油口及控制接口。",
      "sections": [
        {
          "heading": "制定接口核对表",
          "body": [
            "并排核对新旧图纸，记录安装面、轴端、旋向约定、回油与泄油以及制动和测速接口。也应检查外形是否影响软管布置及检修空间。"
          ]
        },
        {
          "heading": "比较验收条件",
          "body": [
            "列出设备工况并核对供应方审查过的工作点。改造涉及控制或机械接口时，由设备工程负责人审核。报价交期和文件要求与技术审批分开记录。"
          ]
        },
        {
          "heading": "询价时还应说明什么",
          "body": [
            "若设备曾换过马达，请将铭牌和图纸与当前实际安装状态对照。列明每处差异及审批人。即使替代方案满足工作要求，也可能需要调整联轴器、管路或控制信号。"
          ]
        }
      ],
      "faq": {
        "question": "排量相同就能更换吗？",
        "answer": "排量只是一项输入，不能单独确定转速、负载限制或物理匹配。"
      }
    }
  },
  {
    "slug": "mining-hydraulic-motors",
    "cover": "/images/cbm.png",
    "inquiry": "motor",
    "publishedAt": null,
    "productSlug": "cbm-6000-radial-piston-motor",
    "en": {
      "title": "Hydraulic Motor Enquiries for Mining Equipment",
      "summary": "Turn crusher, mill and feeder duties into a hydraulic motor enquiry using a practical data checklist.",
      "sections": [
        {
          "heading": "Identify the driven machine and duty",
          "body": [
            "A feeder that starts full, a crusher that sees transient loads and a mill with different starting and running conditions need different duty descriptions. Record where load data comes from, including whether it is measured or estimated. Provide the drive ratio where a gearbox is involved."
          ]
        },
        {
          "heading": "Plan for maintenance and spares",
          "body": [
            "Add the accessibility, environmental constraints and planned shutdown window. Include serial and part identifiers for installed equipment. Ask for separately priced options such as a complete unit or a documented parts list when both could be useful."
          ]
        },
        {
          "heading": "What to include in an enquiry",
          "body": [
            "On a conveyor or feeder, point out whether material is present before a restart and whether several drives share the load. For a crusher, describe reversal and overload events. These are different selection questions, even when the machines list similar running power."
          ]
        }
      ],
      "faq": {
        "question": "Should I supply the shutdown window?",
        "answer": "Yes. Quote timing, transport and verification need to fit the maintenance plan."
      }
    },
    "zh": {
      "title": "矿山设备液压马达询价指南",
      "summary": "按数据清单整理破碎机、磨机和喂料机液压马达需求。",
      "sections": [
        {
          "heading": "明确被驱动设备和工况",
          "body": [
            "满料启动喂料机、受瞬时载荷的破碎机、启动与运行条件不同的磨机，所需工况描述各异。注明负载信息是实测还是估算，如有减速机说明传动比。"
          ]
        },
        {
          "heading": "为维修配件和停机做计划",
          "body": [
            "提供检修可达性、环境条件、计划停机窗口及设备序列号与零件号。若整机和配件方案均有意义，可要求分别报价并列明组成。"
          ]
        },
        {
          "heading": "询价时还应说明什么",
          "body": [
            "输送机和喂料机应说明重启前是否带料，以及是否由多台驱动分担负载。破碎机应说明反转及过载情况。即便设备标注的运行功率相近，这些选型条件也不同。"
          ]
        }
      ],
      "faq": {
        "question": "需要提供停机窗口吗？",
        "answer": "需要，报价、运输及检验应与检修计划协调。"
      }
    }
  },
  {
    "slug": "radial-piston-motor-working-principle",
    "cover": "/images/cb-400.png",
    "inquiry": "motor",
    "publishedAt": null,
    "productSlug": "ca-50-radial-piston-motor",
    "en": {
      "title": "How Radial Piston Hydraulic Motors Work",
      "summary": "Trace the oil path, piston force and cam reaction that produce shaft torque in radial piston motors.",
      "sections": [
        {
          "heading": "From fluid pressure to rotation",
          "body": [
            "In a cam-type motor, port timing admits pressurised oil to a group of radial pistons. A piston and roller react against the cam profile. Part of that reaction acts tangentially, so the rotating group drives the output interface. Pistons on the return part of the cycle discharge fluid through a separate path. The parts that rotate vary by motor architecture."
          ]
        },
        {
          "heading": "What torque and speed depend on",
          "body": [
            "Torque depends on pressure difference, displacement and losses. Flow and displacement influence speed, while internal leakage changes the actual result. When assessing a drive, compare speed and torque at the same operating point and include start-up demand."
          ]
        },
        {
          "heading": "What to include in an enquiry",
          "body": [
            "In a purchasing discussion, the motor family and the circuit need to be considered together. For example, a slow start or heating issue can come from the load, the oil supply or the motor. Share the operating records and circuit configuration before treating the motor as the source of the symptom."
          ]
        }
      ],
      "faq": {
        "question": "Does radial describe the shaft?",
        "answer": "It describes the orientation of the pistons relative to the rotation axis. The output interface is a separate specification."
      }
    },
    "zh": {
      "title": "径向柱塞液压马达如何工作",
      "summary": "了解液压油如何通过配流、柱塞和凸轮反力驱动输出轴。",
      "sections": [
        {
          "heading": "从油液压力到旋转",
          "body": [
            "凸轮式马达通过配流向一组径向柱塞供给压力油。柱塞和滚轮对凸轮轮廓产生反力，其中切向分力驱动旋转组。进入回程的柱塞通过另一流路排油。旋转件会随马达结构而不同。"
          ]
        },
        {
          "heading": "扭矩和转速由什么决定",
          "body": [
            "扭矩与压差、排量和损失有关，流量和排量影响转速，内泄漏也会改变实际输出。评估驱动时应比较同一工作点的转速与扭矩，并考虑启动需求。"
          ]
        },
        {
          "heading": "询价时还应说明什么",
          "body": [
            "采购沟通时应把马达与回路一起考虑。例如启动缓慢或发热可能源于负载、供油或马达本身。先提供工况记录和回路配置，再判断问题是否来自马达。"
          ]
        }
      ],
      "faq": {
        "question": "径向是指轴端吗？",
        "answer": "径向描述柱塞相对旋转轴线的布置，输出接口需另行确认。"
      }
    }
  }
];

export function getPublishedArticles() {
  const today = new Date().toISOString().slice(0, 10);
  return articles
    .filter((article) => article.publishedAt && article.publishedAt <= today)
    .sort((a, b) => b.publishedAt!.localeCompare(a.publishedAt!));
}

export function isArticleReview() {
  return process.env.NODE_ENV === "development" && process.env.ARTICLE_REVIEW === "1";
}

export function getVisibleArticles() {
  const published = getPublishedArticles();
  return isArticleReview() ? [...published, ...articles.filter((item) => !published.includes(item))] : published;
}
