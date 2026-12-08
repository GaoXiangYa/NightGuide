import type { Topic } from "@/types";

export const electrolyteTopics: Topic[] = [
  {
    id: "low-potassium",
    title: "低钾血症",
    subtitle: "能口服先口服，静脉补钾要慢",
    aliases: ["低钾", "血钾低", "低钾血症", "缺钾", "补钾"],
    pinyin: ["dijiaxuezheng", "djxz", "dijia", "bujia"],
    category: "electrolyte",
    tags: ["氯化钾", "心电图", "低镁", "补钾速度"],
    tldr:
      "K<3.5 mmol/L。能口服先口服；<3.0 或心律失常/不能口服→静脉补钾。外周钾浓度一般≤40 mmol/L，速度≤10–20 mmol/h，持续心电监护，见尿补钾。",
    redFlags: [
      "K<2.5 mmol/L 或出现心律失常、呼吸肌麻痹：紧急补钾。",
      "低钾 + 低镁：先补镁，否则低钾难纠正。",
      "洋地黄中毒、长 QT、尖端扭转型室速：持续心电监护。",
    ],
    sections: [
      {
        id: "assess",
        title: "评估",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "复核血钾",
                text: "排除溶血、扎止血带过久、酸中毒等假性升高/降低；结合血气钾。",
              },
              {
                title: "心电图",
                text: "T 波低平/倒置、ST 段下移、U 波、QT 延长；严重者出现室早、室速、尖端扭转型室速。",
              },
              {
                title: "找原因",
                text: "摄入不足、呕吐/腹泻/胃肠减压、利尿剂、胰岛素/β₂ 激动剂、碱中毒、低镁、原发性醛固酮增多、肾小管酸中毒。",
              },
              {
                title: "评估严重度",
                text: "肌无力、腱反射减弱、腹胀/肠麻痹、呼吸肌无力；测血镁、尿钾、血气。",
              },
            ],
          },
        ],
      },
      {
        id: "principles",
        title: "补钾原则",
        blocks: [
          {
            type: "list",
            items: [
              "能口服首选；不能口服、严重低钾或心律失常时静脉补钾。",
              "外周静脉钾浓度一般≤40 mmol/L；高浓度必须中心静脉，并持续心电监护。",
              "速度一般≤10–20 mmol/h；原书微量泵方案中 <8 ml/h 较安全。",
              "见尿补钾：尿量<30 ml/h 或肾衰时慎补，避免高钾。",
              "补钾不宜一天补足，分 3–4 天；不能进食者加每日生理需要量（氯化钾约 6 g）。",
              "“3.6.9”经验：轻度缺钾一天补氯化钾 3 g，中/重度额外补 6/9 g。",
              "腹泻时不要口服补钾，改静脉补钾；监测血钾和心电图。",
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
                title: "轻度低钾（3.0–3.4 mmol/L）",
                items: [
                  { name: "氯化钾缓释片", detail: "1 g 口服 bid" },
                  { name: "枸橼酸钾颗粒", detail: "2 g 口服 bid", alt: true },
                ],
              },
              {
                title: "中/重度低钾（<3.0 mmol/L）",
                note: "以下为原书方案；高浓度钾必须中心静脉 + 心电监护，按本院规范执行。",
                items: [
                  {
                    name: "10% 氯化钾 30 ml + 0.9% NaCl 1000 ml",
                    detail: "静滴维持 8 h 以上（约 40 mmol/L）",
                  },
                  {
                    name: "10% 氯化钾 15 ml + 0.9% NaCl 35 ml",
                    detail: "微量泵 <8 ml/h（较安全）",
                    alt: true,
                  },
                  {
                    name: "10% 氯化钾 15 ml + 0.9% NaCl 35 ml",
                    detail: "微量泵 8–20 ml/h（血管刺激，需中心静脉）",
                    alt: true,
                  },
                  {
                    name: "10% 氯化钾 30 ml + 0.9% NaCl 20 ml",
                    detail: "微量泵 10–50 ml/h（心电监护，备抢救药品）",
                    alt: true,
                  },
                ],
              },
              {
                title: "合并低镁",
                items: [{ name: "硫酸镁", detail: "按低镁方案补充（见低镁血症）" }],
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
            type: "alert",
            tone: "danger",
            title: "高浓度钾风险",
            text: "10% 氯化钾 30 ml + 0.9% NaCl 20 ml 为极高浓度，只能中心静脉、微量泵、持续心电监护；外渗可致组织坏死，推注可致命。",
          },
          {
            type: "list",
            items: [
              "低钾常伴低镁，单补钾难纠正，需查血镁并补镁。",
              "补钾期间复查血钾、心电图、尿量；避免与保钾利尿剂、ACEI/ARB 叠加。",
              "碱中毒、胰岛素治疗会把钾转移入细胞，血钾可能继续下降。",
              "肾功能不全者补钾要格外谨慎，必要时透析。",
            ],
          },
        ],
      },
    ],
    source: { pages: "19–21 / 102", chapter: "第二章 症状用药 · 第三章 处理流程" },
    related: ["high-potassium", "low-sodium", "tachycardia", "diarrhea"],
    featured: true,
  },
  {
    id: "high-potassium",
    title: "高钾血症",
    subtitle: "先稳定心肌，再降钾",
    aliases: ["高钾", "血钾高", "高钾血症", "降钾", "钾高"],
    pinyin: ["gaojiaxuezheng", "gjxz", "gaojia", "jiangjia"],
    category: "electrolyte",
    tags: ["葡萄糖酸钙", "胰岛素", "碳酸氢钠", "透析"],
    tldr:
      "K>5.5 mmol/L。先做心电图；K>6.5 或 T 波高尖/P 波消失/QRS 增宽→10% 葡萄糖酸钙稳定心肌，再用胰岛素+葡萄糖、碳酸氢钠、利尿剂降钾，肾衰/无尿尽早透析。",
    redFlags: [
      "K>6.5 mmol/L 或心电图改变：立即处理，防心脏停搏。",
      "无尿/肾衰 + 高钾：透析是最有效的降钾方式。",
      "溶血、酸中毒、血小板增多、扎止血带过久：先排除假性高钾。",
    ],
    sections: [
      {
        id: "assess",
        title: "评估",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "复核血钾",
                text: "排除溶血、扎止血带过久、酸中毒、血小板/白细胞明显升高导致的假性高钾；必要时复查血气钾。",
              },
              {
                title: "心电图",
                text: "T 波高尖、P 波消失、PR 延长、QRS 增宽、正弦波；严重者室颤/心脏停搏。",
              },
              {
                title: "找原因",
                text: "肾衰、保钾利尿剂、ACEI/ARB、补钾、组织分解（横纹肌溶解、肿瘤溶解）、酸中毒、胰岛素缺乏、肾上腺皮质功能不全。",
              },
              {
                title: "评估肌力",
                text: "上行性肌无力、腱反射减弱、呼吸肌麻痹。",
              },
            ],
          },
        ],
      },
      {
        id: "manage",
        title: "处理顺序",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "停钾、监护",
                text: "立即停所有钾制剂、保钾利尿剂、含钾食物/库存血；心电监护、建立静脉通路。",
              },
              {
                title: "稳定心肌",
                text: "有心电图改变或症状：10% 葡萄糖酸钙 10 ml 静推/静滴（20–30 分钟），起效快但不降钾。",
              },
              {
                title: "转移钾",
                text: "胰岛素 10 U + 50% 葡萄糖 100 ml 静滴；沙丁胺醇雾化可临时降钾 2 小时。",
              },
              {
                title: "排钾",
                text: "呋塞米 20 mg 静推（有尿者）；碳酸氢钠 125 ml 静滴（合并代酸，心衰慎用）；肾衰/无尿尽快透析。",
              },
              {
                title: "复测",
                text: "每 2–4 小时复查血钾/心电图；胰岛素后监测血糖。",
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
                title: "紧急降钾（原书处方）",
                note: "先补钙后纠酸；钙剂与碳酸氢钠不要同通路（会沉淀）。",
                items: [
                  {
                    name: "10% 葡萄糖酸钙 10 ml",
                    detail: "静滴 20–30 分钟 st（稳定心肌）",
                  },
                  {
                    name: "胰岛素 10 U + 50% 葡萄糖 100 ml",
                    detail: "静滴 st（钾转入细胞内，维持约 1 小时）",
                    alt: true,
                  },
                  {
                    name: "碳酸氢钠注射液 125 ml",
                    detail: "静滴 st（合并代酸；心衰慎用）",
                    alt: true,
                  },
                  {
                    name: "呋塞米 20 mg + 0.9% NaCl 20 ml",
                    detail: "静推 st（减少全身钾量，需有尿）",
                    alt: true,
                  },
                  {
                    name: "沙丁胺醇气雾剂",
                    detail: "0.5 mg 喷雾 st（一过性降钾约 2 小时）",
                    alt: true,
                  },
                ],
              },
              {
                title: "根本治疗",
                items: [
                  { name: "血液透析", detail: "无尿/肾衰/顽固高钾，尽早" },
                  { name: "停用保钾药物", detail: "ACEI/ARB、螺内酯、补钾药" },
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
              "葡萄糖酸钙只稳定心肌，不降血钾；心电图改善后仍要降钾。",
              "胰岛素+葡萄糖后可能低血糖，后续监测血糖并维持含糖液。",
              "碳酸氢钠不用于非酸中毒性高钾；可致容量负荷、低钙、代谢性碱中毒。",
              "老年人/肾衰患者使用 ACEI/ARB、保钾利尿剂时要定期查钾。",
              "高钾伴宽 QRS/正弦波是濒死心律，立即复苏并透析。",
            ],
          },
        ],
      },
    ],
    source: { pages: "21 / 101", chapter: "第二章 症状用药 · 第三章 处理流程" },
    related: ["low-potassium", "low-bp", "bradycardia", "altered-mental"],
    featured: true,
  },
  {
    id: "low-sodium",
    title: "低钠血症",
    subtitle: "看容量、看速度、看症状",
    aliases: ["低钠", "血钠低", "低钠血症", "补钠", "低钠脑病"],
    pinyin: ["dinaxuezheng", "dnxz", "dina", "buna"],
    category: "electrolyte",
    tags: ["低钠", "3%氯化钠", "渗透性脱髓鞘", "SIADH"],
    tldr:
      "先判断容量状态和下降速度。有症状或 Na<120 mmol/L 需谨慎补钠；24 小时升幅一般≤8–10 mmol/L，慢性低钠纠正过快可致渗透性脱髓鞘。",
    redFlags: [
      "Na<120 mmol/L 或抽搐、意识改变、呕吐：严重低钠，立即处理。",
      "48 小时内快速下降：脑水肿风险高。",
      "慢性低钠纠正过快：渗透性脱髓鞘（锁脑综合征）。",
    ],
    sections: [
      {
        id: "assess",
        title: "评估",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "确认低钠",
                text: "排除高血糖、严重高脂血症/高蛋白血症导致的假性低钠；查血浆渗透压。",
              },
              {
                title: "判断容量",
                text: "低容量（口干、皮肤弹性差、颈静脉塌陷、体位性低血压）、正常容量（SIADH）、高容量（水肿、腹水、心衰/肝硬化/肾病）。",
              },
              {
                title: "查尿钠/尿渗透压",
                text: "帮助区分肾性丢失、SIADH、容量状态；结合用药（利尿剂、卡马西平、SSRI、噻嗪类）。",
              },
              {
                title: "看速度与症状",
                text: "48 小时内发生为急性；恶心、呕吐、头痛、嗜睡、抽搐、昏迷提示脑水肿。",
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
                title: "低容量",
                text: "0.9% 氯化钠补容量；纠正病因（呕吐/腹泻/利尿剂）。",
              },
              {
                title: "正常容量（SIADH）",
                text: "限水；严重症状用 3% 氯化钠；查病因（肺部疾病、中枢、药物、肿瘤）。",
              },
              {
                title: "高容量",
                text: "限水、利尿；心衰/肝硬化/肾病按原发病处理；避免快速纠正。",
              },
              {
                title: "严重症状",
                text: "3% 氯化钠小量分次静滴，每 2–4 小时复查血钠；24 小时升幅≤8–10 mmol/L（慢性）。",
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
                title: "紧急补钠（原书处方）",
                note: "高渗盐水需中心静脉/密切监护；每 2–4 小时复查血钠，避免纠正过快。",
                items: [
                  {
                    name: "10% 氯化钠 50 ml + 0.9% 氯化钠 250 ml",
                    detail: "静滴 st（约 3% 钠，按血钠调整）",
                  },
                  { name: "0.9% 氯化钠注射液", detail: "250 ml 静滴（低容量优先）", alt: true },
                ],
              },
              {
                title: "补钠量估算（原书公式）",
                items: [
                  {
                    name: "补钠量（g）",
                    detail: "≈（142 − 实测血钠）× 体重(kg) × 0.5（女）/0.6（男）× 0.035",
                  },
                  { name: "呋塞米", detail: "20–40 mg 静推（高容量/水肿时，按病情）", alt: true },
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
              "不要追求快速“正常”：慢性低钠 24 小时升幅≤8–10 mmol/L。",
              "3% 氯化钠可致容量负荷、肺水肿、静脉炎；心衰/肾病慎用。",
              "纠正过快出现四肢瘫、构音障碍、意识改变：考虑渗透性脱髓鞘，立即停止补钠并请神经科。",
              "SIADH 首选限水，不要盲目补盐水（可能加重低钠）。",
              "查甲状腺功能、肾上腺皮质功能，排除内分泌原因。",
            ],
          },
        ],
      },
    ],
    source: { pages: "23–25", chapter: "第二章 症状用药 · 低钠血症" },
    related: ["low-potassium", "altered-mental", "septic-shock", "fever"],
  },
  {
    id: "low-magnesium",
    title: "低镁血症",
    subtitle: "低钾低钙难纠正时，想想镁",
    aliases: ["低镁", "血镁低", "低镁血症", "补镁"],
    pinyin: ["dimeixuezheng", "dmxz", "dimei", "bumei"],
    category: "electrolyte",
    tags: ["硫酸镁", "尖端扭转型室速", "低钾", "低钙"],
    tldr:
      "低镁常伴低钾、低钙；轻症口服，症状或心律失常静脉补镁，尖端扭转型室速/抽搐用硫酸镁 2 g 静推。肾功能不全减量并监测。",
    redFlags: [
      "尖端扭转型室速、抽搐、呼吸肌无力：立即静脉补镁。",
      "低钾/低钙补不上去：查血镁。",
      "肾功能不全：补镁减量，警惕高镁。",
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
                title: "查血镁",
                text: "低镁常被漏诊；同时查血钾、血钙、白蛋白（校正钙）、心电图（QT 延长、U 波、尖端扭转型室速）。",
              },
              {
                title: "找原因",
                text: "摄入不足、酒精、腹泻/胃肠减压、利尿剂、质子泵抑制剂、氨基糖苷、顺铂、再喂养综合征、糖尿病控制差。",
              },
              {
                title: "看症状",
                text: "震颤、肌束颤动、腱反射亢进、抽搐、心律失常、乏力；严重者呼吸肌无力。",
              },
              {
                title: "评估肾功能",
                text: "肌酐/eGFR、尿量；肾功能不全时镁排泄减少，补镁要减量。",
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
                title: "轻度无症状",
                text: "口服门冬氨酸钾镁或氧化镁；同时纠正低钾、低钙。",
              },
              {
                title: "有症状/心律失常",
                text: "静脉硫酸镁，缓慢滴注；尖端扭转型室速/抽搐可 2 g 静推（5 分钟内），同时心电监护。",
              },
              {
                title: "监测",
                text: "腱反射、呼吸频率、血压、尿量、血镁；出现反射消失/呼吸抑制考虑高镁，用葡萄糖酸钙拮抗。",
              },
              {
                title: "肾功能不全",
                text: "剂量减半，延长输注时间，密切复查；必要时透析。",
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
                title: "轻度低镁（Mg>0.5 mmol/L，无症状）",
                items: [{ name: "门冬氨酸钾镁片（潘南金）", detail: "2 片 口服 tid" }],
              },
              {
                title: "轻度低镁（Mg<0.5 mmol/L，无症状）",
                items: [
                  { name: "硫酸镁 10 g + 0.9% NaCl 1000 ml", detail: "静滴维持 24 h" },
                  { name: "硫酸镁 5 g + 0.9% NaCl 500 ml", detail: "静滴 qd × 5 天", alt: true },
                ],
              },
              {
                title: "中度（伴其他电解质异常）",
                items: [{ name: "硫酸镁 5 g + 0.9% NaCl 500 ml", detail: "静滴维持 3 h" }],
              },
              {
                title: "重度（尖端扭转型室速、全身抽搐）",
                items: [{ name: "硫酸镁 2 g", detail: "静推 5 min 内" }],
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
              "补镁前先看肾功能；肾功能不全者剂量减半并密切监测。",
              "硫酸镁可致低血压、面红、出汗、腱反射减弱、呼吸抑制；备葡萄糖酸钙。",
              "低镁常伴低钾，单纯补钾效果差，必须同时补镁。",
              "质子泵抑制剂长期使用、酒精、腹泻是常见原因，别只补不查。",
            ],
          },
        ],
      },
    ],
    source: { pages: "22", chapter: "第二章 症状用药 · 低镁血症" },
    related: ["low-potassium", "high-potassium", "tachycardia", "low-sodium"],
  },
  {
    id: "high-magnesium",
    title: "高镁血症",
    subtitle: "先停镁，再拮抗",
    aliases: ["高镁", "血镁高", "高镁血症", "镁中毒"],
    pinyin: ["gaomeixuezheng", "gmxz", "gaomei"],
    category: "electrolyte",
    tags: ["葡萄糖酸钙", "透析", "硫酸镁", "肾功能"],
    tldr:
      "血镁>3 mmol/L 可出现肌无力、腱反射减弱、嗜睡、低血压、心动过缓、呼吸抑制。立即停镁，10% 葡萄糖酸钙拮抗，严重者透析。",
    redFlags: [
      "呼吸抑制、意识改变、心动过缓/传导阻滞：重症高镁。",
      "无尿/肾衰 + 高镁：透析。",
      "妊娠期使用硫酸镁：监测呼吸、腱反射、尿量。",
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
                title: "确认血镁",
                text: "复查血镁、肾功能、尿量；注意是否近期使用硫酸镁、含镁抗酸药/泻药、镁剂灌肠。",
              },
              {
                title: "看神经肌肉",
                text: "肌无力、吞咽/说话困难、腱反射减弱或消失、呼吸浅慢；严重者弛缓性瘫痪。",
              },
              {
                title: "看循环",
                text: "低血压、心动过缓、房室传导阻滞、心电图 QRS 增宽/PR 延长。",
              },
              {
                title: "看肾功能",
                text: "肾衰是无尿患者高镁的最常见原因；评估是否需要透析。",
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
                title: "停镁",
                text: "停硫酸镁、含镁抗酸药/泻药/灌肠液；记录入量。",
              },
              {
                title: "拮抗",
                text: "有症状/心电图改变：10% 葡萄糖酸钙 10 ml 静推（3 分钟内），可重复；钙只拮抗毒性，不降镁。",
              },
              {
                title: "排镁",
                text: "肾功能正常可补液+利尿；肾衰/无尿尽快血液透析。",
              },
              {
                title: "监测",
                text: "心电、血压、呼吸、腱反射、血镁/肾功能。",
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
                title: "原书降镁处方",
                items: [
                  { name: "10% 葡萄糖酸钙注射液", detail: "10 ml 静推 3 min 内（拮抗镁）" },
                  { name: "血液透析", detail: "严重高镁/肾衰无尿", alt: true },
                ],
              },
              {
                title: "支持",
                items: [{ name: "停用含镁药物", detail: "硫酸镁、含镁抗酸药/泻药/灌肠" }],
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
              "葡萄糖酸钙起效快但维持短，复查血镁并继续排镁。",
              "肾衰患者补镁/使用硫酸镁要格外谨慎；透析是根本。",
              "妊娠期硫酸镁治疗时，呼吸<12 次/分、腱反射消失、尿量减少要停药并测血镁。",
              "不要与含磷/碳酸氢钠同通路，避免沉淀。",
            ],
          },
        ],
      },
    ],
    source: { pages: "23", chapter: "第二章 症状用药 · 高镁血症" },
    related: ["low-magnesium", "bradycardia", "low-bp", "altered-mental"],
  },
  {
    id: "hypocalcemia",
    title: "低钙血症（补钙）",
    subtitle: "先校正白蛋白，再看症状",
    aliases: ["低钙", "血钙低", "低钙血症", "补钙", "手足搐搦"],
    pinyin: ["digai", "digaixuezheng", "bugai", "dgy"],
    category: "electrolyte",
    tags: ["葡萄糖酸钙", "骨化三醇", "低镁", "QT延长"],
    tldr:
      "校正总钙<2.2 mmol/L（离子钙<1.1）为低钙。有抽搐/喉痉挛/QT 延长→10% 葡萄糖酸钙静脉；无症状口服钙+活性维生素 D，同时查镁和肾功能。",
    redFlags: [
      "手足搐搦、喉痉挛、抽搐、QT 延长/尖端扭转型室速：紧急静脉补钙。",
      "低钙 + 低镁：先补镁，否则低钙难纠正。",
      "术后甲状腺/甲状旁腺手术、颈清扫后低钙：警惕甲旁减。",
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
                title: "校正总钙",
                text: "校正钙(mg/dL)=测得总钙+0.8×(4−白蛋白 g/dL)；低蛋白血症时总钙低但离子钙可正常。",
              },
              {
                title: "看症状",
                text: "口周/手足麻木、Chvostek/Trousseau 征、手足搐搦、喉痉挛、抽搐；心电图 QT 延长。",
              },
              {
                title: "找原因",
                text: "甲旁减（术后）、维生素 D 缺乏、慢性肾病、低镁、胰腺炎、大量输血（枸橼酸）、药物（双膦酸盐、地诺单抗）。",
              },
              {
                title: "查镁/肾",
                text: "低镁会导致低钙难纠正；肾功能不全时补钙/维生素 D 需调整。",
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
                title: "有症状/重度",
                text: "10% 葡萄糖酸钙静脉（心电监护），必要时重复；同时补镁。",
              },
              {
                title: "无症状",
                text: "口服钙 + 骨化三醇/阿法骨化醇；查维生素 D 水平并补充。",
              },
              {
                title: "甲旁减",
                text: "活性维生素 D + 钙；目标低正常范围，避免高钙尿/肾结石。",
              },
              {
                title: "监测",
                text: "血钙、镁、磷、肾功能、心电图；静脉钙外渗可致组织坏死。",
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
                title: "口服补钙（原书处方 1）",
                items: [
                  { name: "碳酸钙", detail: "0.6 g 口服 bid" },
                  { name: "醋酸钙胶囊（金丐）", detail: "0.6 g 口服 qd", alt: true },
                  { name: "葡萄糖酸钙片", detail: "1 g 口服 bid", alt: true },
                  { name: "骨化三醇（盖三淳）", detail: "0.5 µg 口服 qd" },
                  { name: "阿法骨化醇", detail: "0.25 µg 口服 qn", alt: true },
                ],
              },
              {
                title: "紧急补钙（原书处方 2）",
                note: "心电监护；避免外渗；洋地黄中毒者补钙需谨慎。",
                items: [
                  { name: "10% 葡萄糖酸钙 20 ml + 0.9% NaCl 100 ml", detail: "静滴 st" },
                  { name: "10% 葡萄糖酸钙 10 ml + 0.9% NaCl 20 ml", detail: "静推 st", alt: true },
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
              "先看白蛋白：低蛋白血症时总钙低不一定需要补钙，要测离子钙。",
              "低镁不纠正，低钙很难补上来；查血镁。",
              "静脉钙外渗可致严重组织坏死；尽量中心静脉/大静脉，监测穿刺点。",
              "补钙过快可致心动过缓、心律失常；洋地黄中毒患者慎用。",
              "长期补钙/维生素 D 监测尿钙、肾功能，避免肾结石。",
            ],
          },
        ],
      },
    ],
    source: { pages: "17–18", chapter: "第二章 症状用药 · 补钙" },
    related: ["low-magnesium", "high-potassium", "tachycardia", "low-urine"],
  },
  {
    id: "hypercalcemia",
    title: "高钙血症（降钙）",
    subtitle: ">3.75 或出现症状，按危象处理",
    aliases: ["高钙", "血钙高", "高钙血症", "降钙", "高钙危象"],
    pinyin: ["gaogai", "gaogaixuezheng", "jianggai", "ggz"],
    category: "electrolyte",
    tags: ["降钙素", "双膦酸盐", "恶性肿瘤", "甲旁亢"],
    tldr:
      "总钙>2.75 mmol/L 为高钙；>3.75 或出现意识改变、呕吐、少尿、心律失常按高钙危象。先补液，降钙素，严重用双膦酸盐/透析。",
    redFlags: [
      "意识改变、抽搐、呕吐、脱水、少尿、心律失常：高钙危象。",
      "高钙 + 消瘦/骨痛/贫血：警惕恶性肿瘤/骨转移/骨髓瘤。",
      "高钙 + 甲旁亢：查 PTH、维生素 D、肾功能。",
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
                title: "复核并校正",
                text: "复查总钙/离子钙、白蛋白、肾功能、电解质；酸中毒/低蛋白会影响判断。",
              },
              {
                title: "找病因",
                text: "原发性甲旁亢（PTH 升高）、恶性肿瘤（PTHrP/骨转移/骨髓瘤）、维生素 D 中毒、噻嗪类、长期制动、肉芽肿病。",
              },
              {
                title: "评估严重度",
                text: "意识、呕吐、腹痛、便秘、多尿/脱水、少尿、心律失常；心电图 QT 缩短。",
              },
              {
                title: "看容量",
                text: "高钙常伴脱水；先评估容量和尿量，再决定补液/利尿。",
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
                title: "补液",
                text: "0.9% NaCl 静脉补液恢复容量，促进钙排泄；心衰/肾衰控制速度。",
              },
              {
                title: "降钙素",
                text: "鲑降钙素起效快但易逃逸，用于急性期；需皮试。",
              },
              {
                title: "双膦酸盐",
                text: "唑来膦酸/帕米膦酸用于恶性肿瘤相关高钙；肾功能不全减量，注意低钙。",
              },
              {
                title: "透析",
                text: "严重高钙 + 肾衰/心衰，血液透析（低钙透析液）。",
              },
              {
                title: "治病因",
                text: "甲旁亢手术、肿瘤治疗、停维生素 D/噻嗪类。",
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
                title: "原书降钙处方",
                note: "鲑降钙素需皮试；第 1 天和第 3 天各 50 IU，间隔 1 天用 1 次，至血钙稍高停。",
                items: [
                  { name: "鲑降钙素注射液", detail: "50 IU 肌注（皮试后）；第 1、3 天，间隔 1 天" },
                ],
              },
              {
                title: "高钙危象支持（按本院规范）",
                note: "原书仅列降钙素；以下为高钙危象常用处理，需结合容量/肾心功能。",
                items: [
                  { name: "0.9% NaCl", detail: "500–1000 ml 静滴，恢复容量后按尿量调整" },
                  { name: "唑来膦酸", detail: "4 mg + 0.9% NaCl 100 ml 静滴（恶性肿瘤相关，按本院）", alt: true },
                  { name: "血液透析", detail: "严重高钙 + 肾衰/心衰", alt: true },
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
              "补液是基础，但心衰/肾衰要慢；不要盲目大剂量利尿，先纠正容量。",
              "降钙素皮试；可出现恶心、面红、低钙。",
              "双膦酸盐可致低钙、肾损伤、颌骨坏死；用前查肾功能和牙科情况。",
              "高钙 + 意识改变不要只当“老年谵妄”，查血钙。",
              "长期高钙要查 PTH、维生素 D、肿瘤标志物。",
            ],
          },
        ],
      },
    ],
    source: { pages: "18–19", chapter: "第二章 症状用药 · 降钙" },
    related: ["hypocalcemia", "low-urine", "altered-mental", "constipation"],
  },
  {
    id: "hyperphosphatemia",
    title: "高磷血症（降磷）",
    subtitle: "餐中嚼磷结合剂，别空腹吃",
    aliases: ["高磷", "血磷高", "高磷血症", "降磷", "磷高"],
    pinyin: ["gaolin", "gaolinxuezheng", "jianglin", "gl"],
    category: "electrolyte",
    tags: ["磷结合剂", "碳酸镧", "思维拉姆", "CKD"],
    tldr:
      "高磷多见于 CKD/透析、肿瘤溶解、维生素 D 中毒。限磷饮食 + 餐中嚼磷结合剂；碳酸钙含钙，高钙者选碳酸镧/思维拉姆；严重肾衰透析。",
    redFlags: [
      "高磷 + 低钙 + 抽搐：警惕严重钙磷代谢紊乱。",
      "肿瘤溶解综合征：高磷 + 高钾 + 高尿酸 + 少尿，急处理。",
      "CKD 患者持续高磷：心血管钙化风险。",
    ],
    sections: [
      {
        id: "assess",
        title: "床旁判断",
        blocks: [
          {
            type: "list",
            items: [
              "复查血磷、血钙、白蛋白、肾功能、PTH；注意采血溶血可致假性高磷。",
              "找原因：CKD/透析、摄入过多、维生素 D 中毒、肿瘤溶解、横纹肌溶解、甲旁减。",
              "看症状：低钙相关手足搐搦、异位钙化、肾功能损害；多数早期无症状。",
              "评估饮食和服药：含磷饮料/加工食品、磷结合剂是否随餐。",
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
                title: "原书降磷处方",
                note: "必须餐中嚼服/随餐服用，空腹无效；碳酸钙含钙，高钙者慎用。",
                items: [
                  { name: "碳酸钙", detail: "1000 mg 口服 tid（餐中嚼服）" },
                  { name: "碳酸镧", detail: "1000 mg 口服 tid（餐中嚼服）", alt: true },
                  { name: "思维拉姆片", detail: "0.8 g 口服 tid（随餐）", alt: true },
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
              "磷结合剂必须随餐；单独空腹服用无效。",
              "碳酸钙可致高钙、便秘；高钙/高钙磷乘积者选不含钙的碳酸镧/思维拉姆。",
              "碳酸镧可致胃肠道反应；思维拉姆可影响其他药物吸收，间隔服用。",
              "CKD 高磷要同时控制 PTH、钙、维生素 D，不能只降磷。",
              "肿瘤溶解综合征要水化、降尿酸、纠正电解质，必要时透析。",
            ],
          },
        ],
      },
    ],
    source: { pages: "19", chapter: "第二章 症状用药 · 降磷" },
    related: ["hypocalcemia", "hypercalcemia", "low-urine", "hyperuricemia"],
  },
];
