import type { Topic } from "@/types";

export const giTopics: Topic[] = [
  {
    id: "upper-gi-bleed",
    title: "上消化道出血",
    subtitle: "先复苏，再分层止血",
    aliases: ["呕血", "黑便", "消化道出血", "胃出血", "上消化道出血"],
    pinyin: ["shangxiaohuadaochuxue", "sxhd", "ou xue", "heibian"],
    category: "gi",
    tags: ["PPI", "生长抑素", "奥曲肽", "内镜", "输血"],
    tldr:
      "ABC + 2 条大孔径通路 + 配血；Hb<70 g/L 输血。怀疑静脉曲张出血用生长抑素/奥曲肽 + 抗生素，溃疡出血用大剂量 PPI；24 小时内胃镜。",
    redFlags: [
      "呕血/黑便 + 低血压、心动过速、少尿：失血性休克，先复苏。",
      "肝硬化 + 呕血：食管胃底静脉曲张破裂，备三腔二囊管。",
      "Hb<70 g/L 或持续活动性出血：输血/内镜/介入。",
    ],
    sections: [
      {
        id: "initial",
        title: "初始处理",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "ABC",
                text: "平卧、头偏向一侧，防误吸；吸氧、心电监护；意识障碍/大量呕血考虑气管插管。",
              },
              {
                title: "通路与化验",
                text: "2 条大口径静脉通路；抽血查血常规、血型、交叉配血、凝血、肝肾功能、电解质、血气。",
              },
              {
                title: "补液与输血",
                text: "晶体液复苏，避免过度稀释；Hb<70 g/L 输血（冠心病可放宽到 80 g/L）；活动性出血按大量输血方案。",
              },
              {
                title: "留置尿管",
                text: "记每小时尿量，评估灌注。",
              },
              {
                title: "评估出血量",
                text: "呕血/黑便的量、颜色、次数；休克指数、Hb/Hct、尿素氮、乳酸。",
              },
            ],
          },
        ],
      },
      {
        id: "stratify",
        title: "分层",
        blocks: [
          {
            type: "list",
            items: [
              "非静脉曲张性（80%–90%）：消化性溃疡（20%–50%）、胃十二指肠糜烂、糜烂性食管炎、贲门黏膜撕裂、血管畸形、Dieulafoy 病变、肿瘤。",
              "静脉曲张性：肝硬化门脉高压，食管胃底静脉曲张破裂；病情更凶险，常伴肝性脑病、腹水、凝血障碍。",
              "其他：胆道出血、胰管出血、主动脉肠瘘（少见但致命）。",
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
                title: "静脉曲张出血",
                text: "生长抑素/奥曲肽 + 预防性抗生素（如头孢曲松）+ 内镜套扎/硬化；失败时三腔二囊管、TIPS/介入。",
              },
              {
                title: "溃疡出血",
                text: "大剂量 PPI（艾司奥美拉唑 80 mg 静滴后 8 mg/h 维持 72 h）；内镜下止血（注射、热凝、夹子）；停 NSAIDs/抗凝，评估幽门螺杆菌。",
              },
              {
                title: "内镜时机",
                text: "血流动力学稳定后 24 小时内胃镜；不稳定者先复苏，必要时 ICU。",
              },
              {
                title: "抗凝/抗血小板",
                text: "严重出血时停药，必要时拮抗（华法林用维生素 K/PCC，达比加群用依达赛珠单抗等）；多学科评估。",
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
                title: "静脉曲张破裂（原书处方）",
                note: "垂体后叶素禁用于冠心病、心衰、妊娠；需监护血压、心率、腹痛。",
                items: [
                  {
                    name: "垂体后叶素 6–8 U + 5% 葡萄糖 500 ml",
                    detail: "静滴 0.2–0.4 U/min",
                  },
                  {
                    name: "奥曲肽（善得定）",
                    detail: "0.1 mg 静推，继以 25–50 µg/h 持续静滴",
                    alt: true,
                  },
                  { name: "头孢曲松", detail: "2.0 g 静滴 qd（预防性抗生素，按本院规范）", alt: true },
                ],
              },
              {
                title: "消化性溃疡出血（原书处方）",
                items: [
                  {
                    name: "艾司奥美拉唑 80 mg + 0.9% NaCl 100 ml",
                    detail: "静滴 30 分钟 st，后 8 mg/h 维持",
                  },
                  {
                    name: "去甲肾上腺素 4 mg + 冰 0.9% NaCl 50 ml",
                    detail: "胃注 st",
                    alt: true,
                  },
                  {
                    name: "凝血酶冻干粉 2000 U + 0.9% NaCl 50 ml",
                    detail: "胃注 st",
                    alt: true,
                  },
                  {
                    name: "生长抑素 6 mg + 0.9% NaCl 48 ml",
                    detail: "微量泵 2.1 ml/h st",
                    alt: true,
                  },
                ],
              },
              {
                title: "补液/输血",
                items: [
                  { name: "右旋糖酐", detail: "500 ml 静滴 st" },
                  { name: "悬浮红细胞", detail: "按配血结果，Hb<70 g/L 考虑" },
                  { name: "新鲜冰冻血浆/血小板", detail: "活动性出血、凝血障碍时按大量输血方案", alt: true },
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
              "不要因为等胃镜而延迟复苏；血流动力学稳定是内镜的前提。",
              "三腔二囊管可致误吸、食管破裂、压迫性坏死；只作为过渡，需专人管理。",
              "肝硬化患者避免过量输生理盐水（加重腹水/水肿），注意血氨、血糖、电解质。",
              "PPI 与氯吡格雷的相互作用有争议；急性出血期以止血为先，出院前再评估。",
              "老年、冠心病、心衰患者输血/补液要慢，监测肺啰音和 CVP。",
            ],
          },
        ],
      },
    ],
    source: { pages: "13–14 / 104–106", chapter: "第二章 症状用药 · 第三章 处理流程" },
    related: ["hypovolemic-shock", "low-bp", "fever"],
    featured: true,
  },
  {
    id: "lower-gi-bleed",
    title: "下消化道出血",
    subtitle: "便血先复苏，再找出血点",
    aliases: ["便血", "鲜血便", "下消化道出血", "黑便", "肠道出血"],
    pinyin: ["xiaxiaohuadaochuxue", "bianxue", "xxhd"],
    category: "gi",
    tags: ["结肠镜", "灌肠", "缺血性肠病", "抗凝"],
    tldr:
      "便血先看生命体征；急性大出血按休克复苏、配血。先排除痔/肛裂，再考虑结肠镜/CTA；原书可用冰去甲肾上腺素或凝血酶保留灌肠局部止血。",
    redFlags: [
      "便血 + 低血压/心动过速/晕厥：失血性休克，先复苏。",
      "大量鲜红色血便 + 腹痛：警惕缺血性肠病、肠系膜缺血、憩室出血。",
      "抗凝/抗血小板使用中：评估逆转，必要时多学科。",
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
                title: "先看生命体征",
                text: "血压、心率、体位性变化、尿量、Hb/Hct、乳酸；大量便血即使 Hb 暂时正常也要按活动性出血处理。",
              },
              {
                title: "区分上/下消化道",
                text: "呕血/黑便多为上消化道；鲜红血便多为下消化道，但上消化道快速出血也可鲜血便。必要时胃镜。",
              },
              {
                title: "查体",
                text: "腹部压痛/肌紧张、肠鸣音、肛诊（痔、肛裂、直肠肿物）；老年人查血管病危险因素。",
              },
              {
                title: "找原因",
                text: "憩室、血管畸形、结肠炎/缺血性肠病、肿瘤、息肉、痔、肛裂、抗凝相关。",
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
                title: "复苏",
                text: "2 条静脉通路、晶体液、配血；Hb<70 g/L 或血流动力学不稳输血；纠正凝血。",
              },
              {
                title: "定位",
                text: "稳定后结肠镜（可同时止血）；活动性大出血可做 CTA 或介入栓塞；小肠出血用胶囊内镜/小肠镜。",
              },
              {
                title: "局部止血",
                text: "原书用冰去甲肾上腺素/凝血酶保留灌肠，作为临时措施；无效时内镜/介入/手术。",
              },
              {
                title: "停/逆转抗凝",
                text: "严重出血停抗凝/抗血小板，必要时用维生素 K、PCC、鱼精蛋白等；请相关科室评估。",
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
                title: "原书局部止血（保留灌肠）",
                note: "怀疑肠穿孔/严重结肠炎时不要灌肠；操作前与外科/消化科沟通。",
                items: [
                  { name: "重酒石酸去甲肾上腺素 8 mg + 冰 0.9% NaCl 100 ml", detail: "肛注（频次视情况）" },
                  { name: "凝血酶冻干粉 1000 U + 冰 0.9% NaCl 100 ml", detail: "肛注（频次视情况）", alt: true },
                ],
              },
              {
                title: "支持",
                items: [
                  { name: "复方氯化钠/0.9% NaCl", detail: "快速静滴，按血压/尿量调整" },
                  { name: "悬浮红细胞", detail: "按配血结果，Hb<70 或活动性出血" },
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
              "不要把所有便血都当痔疮；50 岁以上、贫血、体重下降要结肠镜。",
              "急性大出血时先复苏，肠道准备可能加重病情，需消化科/外科共同决定。",
              "缺血性肠病可表现为便血 + 腹痛 + 房颤/低血压，禁忌盲目用血管收缩药灌肠。",
              "抗凝相关出血要评估逆转，但血栓高危患者需多学科权衡。",
              "灌肠液保留时间、体位按护理规范；观察腹痛、穿孔征象。",
            ],
          },
        ],
      },
    ],
    source: { pages: "14", chapter: "第二章 症状用药 · 下消化道出血" },
    related: ["upper-gi-bleed", "hypovolemic-shock", "anemia", "low-bp"],
  },
  {
    id: "acid-suppression",
    title: "抑酸与胃黏膜保护",
    subtitle: "有指征再用，别把 PPI 当胃药",
    aliases: ["抑酸", "胃药", "胃酸", "护胃", "质子泵抑制剂", "PPI", "胃黏膜保护"],
    pinyin: ["yisuan", "weiyiao", "ppi", "huyi"],
    category: "gi",
    tags: ["PPI", "溃疡", "应激性溃疡", "铝镁加"],
    tldr:
      "有消化性溃疡、上消化道出血、应激性溃疡风险时才用 PPI；能进食选口服，不能进食/出血用静脉。黏膜保护剂是辅助。",
    redFlags: [
      "呕血/黑便 + 低血压：上消化道出血，先复苏，不要只开抑酸药。",
      "长期 PPI + 低镁/低钙/反复腹泻：考虑 PPI 相关不良反应。",
      "腹痛 + 体重下降/吞咽困难/贫血：先胃镜排除肿瘤。",
    ],
    sections: [
      {
        id: "indication",
        title: "什么时候用",
        blocks: [
          {
            type: "list",
            items: [
              "消化性溃疡、胃食管反流、上消化道出血、应激性溃疡高风险（机械通气、大手术、严重烧伤、长期激素+NSAIDs）。",
              "能口服者优先口服；不能进食、活动性出血、严重胃食管反流用静脉。",
              "没有指征的“护胃”不必常规用；长期 PPI 增加艰难梭菌感染、骨折、低镁等风险。",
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
                title: "口服抑酸（原书处方 1）",
                items: [
                  { name: "艾司奥美拉唑肠溶片（耐信）", detail: "20 mg 口服 qd" },
                  { name: "兰索拉唑片（兰悉多）", detail: "30 mg 口服 qd", alt: true },
                ],
              },
              {
                title: "静脉抑酸（原书处方 1）",
                items: [
                  { name: "注射用艾司奥美拉唑钠 40 mg + 0.9% NaCl 100 ml", detail: "静滴 qd" },
                  { name: "注射用泮托拉唑钠 80 mg + 0.9% NaCl 100 ml", detail: "静滴 qd", alt: true },
                ],
              },
              {
                title: "胃黏膜保护（原书处方 2）",
                items: [
                  { name: "铝镁加混悬液（安达）", detail: "1 袋 口服 tid" },
                  { name: "瑞巴派特片（膜固思达）", detail: "1 片 口服 tid", alt: true },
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
              "上消化道出血的 PPI 剂量和给药方式按出血方案（如艾司奥美拉唑 80 mg 负荷后 8 mg/h），不是普通 qd。",
              "长期 PPI 要评估指征，定期复查镁、钙、B12、骨密度；出现腹泻查艰难梭菌。",
              "铝镁加含镁/铝，肾功能不全者慎用；与他药间隔 1–2 小时。",
              "抑酸不能替代病因治疗：幽门螺杆菌、NSAIDs、胆汁反流、肿瘤都要处理。",
            ],
          },
        ],
      },
    ],
    source: { pages: "15–16", chapter: "第二章 症状用药 · 抑酸" },
    related: ["upper-gi-bleed", "nausea-vomiting", "low-magnesium"],
  },
  {
    id: "liver-protection",
    title: "保肝降酶",
    subtitle: "先停肝毒药，再谈保肝",
    aliases: ["保肝", "转氨酶高", "肝功能异常", "降酶", "黄疸", "ALT高", "AST高"],
    pinyin: ["baogan", "zhuanganmei", "gongnengyichang", "bg"],
    category: "gi",
    tags: ["双环醇", "甘草酸苷", "熊去氧胆酸", "药物性肝损伤"],
    tldr:
      "转氨酶升高先找病因：病毒、酒精、药物/保健品、胆道梗阻、缺血、自身免疫。保肝药是辅助，不能替代停用肝毒药物和病因治疗。",
    redFlags: [
      "ALT/AST 显著升高 + 凝血异常/意识改变：急性肝衰竭，急请消化/肝病/ICU。",
      "黄疸 + 发热 + 腹痛（Charcot 三联征）：胆管炎，抗感染+引流。",
      "对乙酰氨基酚过量：N-乙酰半胱氨酸解毒，不要只保肝。",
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
                title: "看指标",
                text: "ALT/AST、胆红素、ALP/GGT、白蛋白、凝血酶原时间/INR；区分肝细胞损伤、胆汁淤积、混合型。",
              },
              {
                title: "找病因",
                text: "病毒（HBV/HCV/HEV）、酒精、药物/保健品/中草药、脂肪肝、胆道梗阻、缺血性肝炎、自身免疫性肝炎、Wilson 病。",
              },
              {
                title: "看危险信号",
                text: "INR 升高、低血糖、意识改变、腹水、少尿：警惕急性肝衰竭。",
              },
              {
                title: "停可疑药",
                text: "停肝毒性药物/保健品；酒精性肝病戒酒；胆道梗阻请消化/外科。",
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
                title: "口服保肝（原书处方 1）",
                items: [
                  { name: "双环醇片", detail: "25 mg 口服 tid（降酶）" },
                  { name: "复方甘草酸苷片（美能）", detail: "2 片 口服 tid（降酶）", alt: true },
                  { name: "甘草酸二胺肠溶胶囊", detail: "150 mg 口服 tid（降酶）", alt: true },
                  { name: "熊去氧胆酸（优思弗）", detail: "250 mg 口服 tid（退黄/胆汁淤积）" },
                ],
              },
              {
                title: "静脉保肝（原书处方 2）",
                note: "甘草酸制剂可致低钾、高血压、水钠潴留；高血压/低钾/心衰患者慎用。",
                items: [
                  { name: "异甘草酸镁 150 mg + 5% 葡萄糖 100 ml", detail: "静滴 qd（肝功能差可 200 mg）" },
                  { name: "还原型谷胱甘肽 1.2 g + 5% 葡萄糖 100 ml", detail: "静滴 qd", alt: true },
                  {
                    name: "注射用还原型谷胱甘肽 0.9 g + 核黄素磷酸钠 20 mg + 0.9% NaCl 100 ml",
                    detail: "静滴 qd",
                    alt: true,
                  },
                  { name: "多烯磷脂酰胆碱 465 mg + 5% 葡萄糖 100 ml", detail: "静滴 qd", alt: true },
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
              "保肝药不能替代病因治疗；病毒性肝炎要评估抗病毒，胆道梗阻要引流。",
              "甘草酸制剂可致假性醛固酮增多症（低钾、高血压、水肿），监测血钾和血压。",
              "双环醇/甘草酸苷可能影响转氨酶数值，别因为指标下降就忽略病因。",
              "对乙酰氨基酚肝损伤用 N-乙酰半胱氨酸；不要用“保肝药”代替解毒。",
              "饮酒者必须戒酒；不明原因肝损伤要查自身免疫、Wilson、铁代谢。",
            ],
          },
        ],
      },
    ],
    source: { pages: "16–17", chapter: "第二章 症状用药 · 保肝降酶" },
    related: ["acid-suppression", "upper-gi-bleed", "low-potassium"],
  },
  {
    id: "gut-dysmotility",
    title: "肠道功能紊乱",
    subtitle: "先排器质性病，再调动力",
    aliases: ["消化不良", "腹胀", "胃肠功能紊乱", "食欲不振", "功能性消化不良", "肠道菌群"],
    pinyin: ["xiaohuabuliang", "fuzhang", "changdaogongneng", "xhb"],
    category: "gi",
    tags: ["促动力", "益生菌", "复方阿嗪米特", "腹胀"],
    tldr:
      "先排除肠梗阻、胰腺炎、胆道病、肿瘤等器质性疾病；功能性消化不良可用促动力药、复方阿嗪米特和益生菌，避免长期滥用。",
    redFlags: [
      "腹胀 + 停止排气排便 + 呕吐：肠梗阻，禁食水/胃肠减压。",
      "消瘦、贫血、黑便、吞咽困难：先胃镜/肠镜。",
      "腹痛 + 发热 + 黄疸：胆管炎/胰腺炎。",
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
                title: "排器质性病",
                text: "查体有无腹膜刺激征、包块、肠鸣音；必要时腹平片/CT、淀粉酶/脂肪酶、肝功能、胃镜。",
              },
              {
                title: "看诱因",
                text: "药物（阿片、抗胆碱能、钙通道阻滞剂）、糖尿病胃轻瘫、低钾、术后、焦虑/抑郁。",
              },
              {
                title: "分型",
                text: "餐后不适综合征（早饱、餐后饱胀） vs 上腹痛综合征（上腹痛/烧灼感）。",
              },
              {
                title: "评估营养",
                text: "体重下降、进食量、白蛋白；老年/消瘦要排查肿瘤。",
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
                title: "促动力/调节（原书处方 1）",
                note: "曲美布汀原书剂量 0.4 g tid 偏大，建议按本院常规 0.1–0.2 g tid 核对后使用。",
                items: [
                  { name: "莫沙必利分散片", detail: "5 mg 口服 tid" },
                  { name: "复方阿嗪米特肠溶片", detail: "1 片 口服 tid（促进胆汁分泌）", alt: true },
                ],
              },
              {
                title: "调节菌群（原书处方 2）",
                items: [
                  { name: "枯草杆菌二联活菌（美常安）", detail: "500 mg 口服 bid" },
                  { name: "地衣芽孢杆菌活菌胶囊", detail: "0.5 g 口服 bid", alt: true },
                  { name: "大蒜素胶囊", detail: "40 mg 口服 tid", alt: true },
                  { name: "复方嗜酸乳杆菌片", detail: "1.0 g 口服 tid", alt: true },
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
              "老年人新发腹胀/食欲下降要排查肿瘤和肠梗阻，不要只开促动力药。",
              "莫沙必利可致腹泻/腹痛；肠梗阻、消化道穿孔、严重肝肾功能不全禁用。",
              "益生菌与抗生素间隔 2 小时；免疫抑制/中心静脉导管患者慎用活菌。",
              "长期腹胀/排便改变要查甲状腺、血糖、乳糜泻。",
            ],
          },
        ],
      },
    ],
    source: { pages: "29–30", chapter: "第二章 症状用药 · 肠道功能紊乱" },
    related: ["constipation", "diarrhea", "nausea-vomiting", "acid-suppression"],
  },
];
