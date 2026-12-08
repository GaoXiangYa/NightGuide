import type { Topic } from "@/types";

export const hemeTopics: Topic[] = [
  {
    id: "anemia",
    title: "贫血",
    subtitle: "先查明原因，再谈补血",
    aliases: ["贫血", "血红蛋白低", "血色素低", "Hb低", "纠正贫血"],
    pinyin: ["pinxue", "xuehongdanbaidi", "hbdi", "px"],
    category: "heme",
    tags: ["输血", "铁剂", "EPO", "叶酸", "缺铁"],
    tldr:
      "Hb<120 g/L（男）或 <110 g/L（女）先找原因：急性失血、缺铁、慢性病、肾性、溶血、骨髓抑制。Hb<70 g/L 或有心肺症状考虑输血；缺铁要查失血灶。",
    redFlags: [
      "急性失血 + 低血压/心动过速：按失血性休克处理，先止血和复苏。",
      "Hb<70 g/L，或胸痛、呼吸困难、意识改变：考虑输血。",
      "贫血 + 血小板/白细胞同时下降，或破碎红细胞、LDH 升高：警惕溶血、TMA、骨髓抑制，急请血液科。",
    ],
    sections: [
      {
        id: "assess",
        title: "床旁判断",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "复核血常规",
                text: "看 Hb、MCV、MCH、RDW、网织红细胞；同时看白细胞和血小板，判断是否为全血细胞减少。",
              },
              {
                title: "查原因",
                text: "铁蛋白、转铁蛋白饱和度、叶酸/B12、肾功能、LDH、间接胆红素、结合珠蛋白、大便隐血；必要时骨髓检查。",
              },
              {
                title: "问病史",
                text: "月经过多、消化道出血、痔、黑便、素食/偏食、慢性炎症、肾病、化疗/放疗、近期用药、家族史。",
              },
              {
                title: "评估代偿",
                text: "心率、血压、呼吸、SpO₂、有无胸痛/头晕/乏力；老年和冠心病患者对贫血耐受差。",
              },
            ],
          },
        ],
      },
      {
        id: "diff",
        title: "常见类型",
        blocks: [
          {
            type: "list",
            items: [
              "缺铁性贫血：小细胞低色素、铁蛋白低；重点找慢性失血（消化道、月经、痔），中老年要排查肿瘤。",
              "慢性病贫血：炎症/肿瘤/感染导致铁利用障碍，铁蛋白正常或升高。",
              "肾性贫血：CKD 患者 EPO 不足，需评估铁状态后补 EPO/罗沙司他。",
              "巨幼细胞性贫血：B12/叶酸缺乏，MCV 升高，可有神经系统症状。",
              "溶血性贫血：网织红升高、LDH/间接胆红素升高、结合珠蛋白降低；警惕 TMA/DIC。",
              "骨髓抑制/白血病/骨髓瘤：常伴白细胞、血小板减少，需血液科。",
              "急性失血：早期 Hb 可能正常，靠生命体征和后续复查判断。",
            ],
          },
        ],
      },
      {
        id: "manage",
        title: "处理原则",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "先稳定",
                text: "活动性出血先止血、补液、配血；Hb<70 g/L 或有心肺症状输红细胞；冠心病患者阈值可放宽。",
              },
              {
                title: "缺铁",
                text: "口服铁剂 + 维生素 C，餐后服用；不能耐受/吸收不良可静脉铁；同时查失血灶。",
              },
              {
                title: "肾性/肿瘤",
                text: "评估铁状态后使用 EPO 或罗沙司他；纠正高血压、感染和透析不充分。",
              },
              {
                title: "巨幼",
                text: "补 B12/叶酸；B12 缺乏者先补 B12，避免单纯补叶酸掩盖神经症状。",
              },
              {
                title: "溶血/骨髓病",
                text: "请血液科；TMA 需血浆置换，DIC 需处理原发病和凝血。",
              },
            ],
          },
        ],
      },
      {
        id: "orders",
        title: "医嘱速查",
        blocks: [
          {
            type: "orders",
            groups: [
              {
                title: "原书纠正贫血处方",
                items: [
                  { name: "生血宁片", detail: "0.5 g 口服 tid" },
                  { name: "生血宝合剂", detail: "10 ml 口服 tid", alt: true },
                  { name: "乳酸亚铁片（丹珠）", detail: "0.1 g 口服 tid" },
                  { name: "叶酸片", detail: "5 mg 口服 tid（与铁剂联用）" },
                  { name: "罗沙司他胶囊", detail: "100 mg 口服 每周 3 次", alt: true },
                  { name: "重组人促红素（益比奥）", detail: "10000 IU 皮下 每周 2 次", alt: true },
                ],
              },
              {
                title: "肾性/肿瘤性贫血",
                items: [{ name: "重组人促红素 10000 IU + 0.9% NaCl 1 ml", detail: "皮下 每周 3 次" }],
              },
              {
                title: "输血",
                items: [{ name: "悬浮红细胞", detail: "1–2 U 静滴（Hb<70 g/L 或有症状，按输血规范）" }],
              },
            ],
          },
        ],
      },
      {
        id: "cautions",
        title: "注意",
        blocks: [
          {
            type: "list",
            items: [
              "不要只补铁不找原因：中老年缺铁要查消化道肿瘤和慢性失血。",
              "口服铁剂与钙剂、抗酸药、浓茶同服会减少吸收；可出现黑便，需与消化道出血区分。",
              "输血不是“补身体”，有容量负荷、过敏、感染风险；心衰患者要慢输并监测。",
              "EPO 可致血压升高、血栓，使用前纠正铁缺乏，监测 Hb 上升速度。",
              "贫血伴血小板/白细胞减少、发热或出血，不要留在普通病房观察，急请血液科。",
            ],
          },
        ],
      },
    ],
    source: { pages: "14–16", chapter: "第二章 症状用药 · 纠正贫血" },
    related: ["upper-gi-bleed", "lower-gi-bleed", "thrombocytopenia", "leukopenia"],
  },
  {
    id: "leukopenia",
    title: "低白细胞血症",
    subtitle: "先停可疑药，粒缺发热按急诊",
    aliases: ["白细胞低", "低白细胞", "粒细胞缺乏", "中性粒细胞减少", "WBC低"],
    pinyin: ["baixibaodi", "lixibaodi", "wbc", "lxb"],
    category: "heme",
    tags: ["G-CSF", "粒缺", "发热", "药物"],
    tldr:
      "WBC<4.0×10⁹/L；中性粒细胞<1.5×10⁹/L 感染风险升高，<0.5×10⁹/L 为粒缺。先停可疑药物、查病毒/药物/脾亢；粒缺发热立即血培养+经验性抗生素。",
    redFlags: [
      "中性粒细胞<0.5×10⁹/L + 发热≥38.3°C（或≥38.0°C 持续 1 小时）：粒缺发热，按急诊处理。",
      "咽痛、口腔溃疡、肛周疼痛、肺部浸润：可能是严重感染的首发表现。",
      "全血细胞减少、淋巴结/肝脾肿大、原始细胞：警惕白血病/骨髓增生异常，急请血液科。",
    ],
    sections: [
      {
        id: "assess",
        title: "床旁判断",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "看分类",
                text: "WBC、中性粒细胞绝对值、淋巴细胞；区分中性粒细胞减少、淋巴细胞减少、全血细胞减少。",
              },
              {
                title: "找原因",
                text: "化疗/放疗、抗甲状腺药、抗生素、抗癫痫药、NSAIDs、病毒感染、伤寒、脾亢、自身免疫病、骨髓病。",
              },
              {
                title: "查感染灶",
                text: "口腔、咽部、肺、肛周、导管、皮肤；粒缺患者局部炎症体征可不明显。",
              },
              {
                title: "危险分层",
                text: "粒缺持续时间、是否发热、血流动力学、合并症；粒缺发热按高危处理。",
              },
            ],
          },
        ],
      },
      {
        id: "manage",
        title: "处理原则",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "停可疑药",
                text: "怀疑药物性粒细胞减少时立即停用，记录并上报；不要自行再用。",
              },
              {
                title: "粒缺发热",
                text: "立即血培养（外周+导管）、尿/痰/分泌物培养，1 小时内经验性广谱抗生素；按粒缺指南调整。",
              },
              {
                title: "升白",
                text: "G-CSF 用于化疗后粒缺、特定淋巴瘤/白血病；并非所有白细胞减少都需要。",
              },
              {
                title: "保护",
                text: "避免肛温、肌注、灌肠；口腔护理、手卫生、避免生食；必要时保护性隔离。",
              },
            ],
          },
        ],
      },
      {
        id: "orders",
        title: "医嘱速查",
        blocks: [
          {
            type: "orders",
            groups: [
              {
                title: "原书升白细胞处方",
                items: [
                  { name: "重组人粒细胞刺激因子（瑞白）", detail: "150 µg 皮下注射 qd" },
                  { name: "重组人粒细胞刺激因子 300 µg + 5% 葡萄糖 20 ml", detail: "静推 qd", alt: true },
                ],
              },
              {
                title: "原书适用人群",
                items: [
                  { name: "淋巴瘤", detail: "WBC<2.0×10⁹/L 时考虑" },
                  { name: "白血病", detail: "WBC<0.5×10⁹/L 或中性粒细胞<0.5×10⁹/L 时考虑" },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "cautions",
        title: "注意",
        blocks: [
          {
            type: "list",
            items: [
              "粒缺发热是急症，不要等升白药起效；抗生素越早越好。",
              "G-CSF 可致骨痛、发热、脾大；避免在急性白血病未控制时随意使用。",
              "不要凭一次血常规下结论，复查并看涂片/分类。",
              "白细胞减少 + 贫血 + 血小板减少，或伴原始细胞，尽快骨髓检查。",
              "患者发热但无局部症状，仍要按粒缺感染处理，不能因为“没找到病灶”而观察。",
            ],
          },
        ],
      },
    ],
    source: { pages: "25", chapter: "第二章 症状用药 · 低白细胞血症" },
    related: ["anemia", "thrombocytopenia", "fever", "septic-shock"],
  },
  {
    id: "thrombocytopenia",
    title: "低血小板血症",
    subtitle: "看有无出血，先排除 HIT/DIC",
    aliases: ["血小板低", "低血小板", "血小板减少", "PLT低", "紫癜"],
    pinyin: ["xuexiaobandi", "plt", "xxb"],
    category: "heme",
    tags: ["血小板输注", "HIT", "DIC", "ITP"],
    tldr:
      "Plt<50×10⁹/L 出血风险增加，<20 自发出血高危，<10 极高危。先看有无活动性出血、HIT/DIC/TTP；避免肌注和 NSAIDs，必要时输血小板。",
    redFlags: [
      "血小板<10×10⁹/L，或活动性出血、颅内出血征象：紧急输注血小板并请血液科。",
      "肝素使用后血小板下降>50%：警惕 HIT，立即停肝素。",
      "血小板下降 + 溶血 + 肾损伤/神经症状：警惕 TTP，紧急血浆置换。",
    ],
    sections: [
      {
        id: "assess",
        title: "床旁判断",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "复核",
                text: "复查血常规+涂片，排除 EDTA 依赖性假性血小板减少；看有无破碎红细胞。",
              },
              {
                title: "看出血",
                text: "皮肤瘀点/瘀斑、牙龈/鼻出血、消化道/泌尿道出血、穿刺点渗血；颅内出血可表现为头痛/意识改变。",
              },
              {
                title: "找原因",
                text: "ITP、药物（肝素、奎宁、磺胺、丙戊酸）、DIC、TTP、HUS、脾亢、骨髓抑制、输血后紫癜。",
              },
              {
                title: "评估血栓",
                text: "HIT 可同时血栓；DIC 看凝血、纤维蛋白原、D-二聚体；TTP 看溶血和神经/肾表现。",
              },
            ],
          },
        ],
      },
      {
        id: "manage",
        title: "处理原则",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "停可疑药",
                text: "停肝素、奎宁、磺胺等；HIT 需改用非肝素抗凝（按血液科方案）。",
              },
              {
                title: "输血小板",
                text: "Plt<10×10⁹/L 预防性输注；活动性出血/手术/颅内出血时按需输注；TTP 除非危及生命，避免输血小板。",
              },
              {
                title: "ITP",
                text: "糖皮质激素、IVIG；严重出血加血小板输注；请血液科。",
              },
              {
                title: "DIC/TTP",
                text: "DIC 处理原发病、补充凝血因子；TTP 紧急血浆置换，不能等。",
              },
            ],
          },
        ],
      },
      {
        id: "orders",
        title: "医嘱速查",
        blocks: [
          {
            type: "orders",
            groups: [
              {
                title: "原书升血小板处方",
                items: [
                  { name: "重组人白介素-11（巨和粒）3 mg + 0.9% NaCl 1 ml", detail: "皮下注射 qd" },
                  { name: "重组人血小板生成素（特比澳）1.5 万 U", detail: "皮下注射 qd（一般 5–7 天起效）", alt: true },
                ],
              },
              {
                title: "输注",
                items: [{ name: "血小板悬液", detail: "1–2 U 静滴（Plt<10 或活动性出血，按输血规范）" }],
              },
            ],
          },
        ],
      },
      {
        id: "cautions",
        title: "注意",
        blocks: [
          {
            type: "list",
            items: [
              "不要给血小板减少患者肌注、灌肠或随意用 NSAIDs/抗凝药。",
              "血小板输注不是越多越好；ITP 输注后很快被破坏，主要用于危及生命的出血。",
              "HIT 是“血栓+血小板下降”，不是单纯出血；停肝素并请血液科。",
              "TTP 禁止常规输血小板，除非危及生命的出血。",
              "反复血小板减少要查自身免疫、肝病、脾亢、药物和骨髓。",
            ],
          },
        ],
      },
    ],
    source: { pages: "26", chapter: "第二章 症状用药 · 低血小板血症" },
    related: ["anemia", "leukopenia", "upper-gi-bleed", "septic-shock"],
  },
];
