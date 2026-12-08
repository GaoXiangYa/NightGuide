import type { Topic } from "@/types";

export const emergencyTopics: Topic[] = [
  {
    id: "low-bp",
    title: "低血压",
    subtitle: "先确认，再分型，别把低血压都当休克",
    aliases: ["血压低", "低血压", "休克", "血压测不出", "灌注不足", "升压"],
    pinyin: ["dixueya", "dxy", "xiuke", "xk"],
    category: "emergency",
    tags: ["休克", "MAP", "补液", "升压药"],
    tldr:
      "低血压不等于休克。先确认测量、看灌注（意识、尿量、皮温、乳酸），再按前负荷、泵功能、外周阻力、梗阻四类找原因。MAP<60 或乳酸升高要按休克处理。",
    redFlags: [
      "MAP<60 mmHg、乳酸升高、少尿、意识改变：重要器官灌注不足，立即处理。",
      "胸背撕裂样痛 + 双上肢血压不等：主动脉夹层，别按普通低血压补液了事。",
      "低血压 + 发热/皮疹/低氧/单侧呼吸音低：分别想到感染性、过敏性、肺栓塞、张力性气胸。",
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
                title: "确认血压",
                text: "换合适袖带、对侧上肢或下肢复测；低血流状态下袖带会低估血压，必要时有创动脉监测。注意动脉狭窄导致的假性低血压。",
              },
              {
                title: "和平时比",
                text: "平时血压 80/40 mmHg 左右的人，不必过度紧张；高血压患者基础血压下降 30% 以上要重视。",
              },
              {
                title: "看灌注",
                text: "意识、尿量、皮肤温度/毛细血管充盈、乳酸。MAP =（收缩压 + 2×舒张压）/3，MAP<60 提示灌注不足风险高。",
              },
              {
                title: "快速检查",
                text: "指尖血糖、血气（乳酸）、心电图、血常规、肝肾功能、凝血、血型；床旁超声看心脏、下腔静脉、肺、腹腔。",
              },
            ],
          },
        ],
      },
      {
        id: "types",
        title: "休克分型",
        blocks: [
          {
            type: "list",
            items: [
              "低血容量性：出血、呕吐、腹泻、利尿、第三间隙丢失；颈静脉塌陷、皮肤干燥、CVP 低。",
              "心源性：急性心梗、心肌炎、心肌病、严重心律失常、心包填塞；颈静脉充盈、啰音、奔马律、胸痛。",
              "分布性：感染性、过敏性、神经源性、肾上腺皮质功能不全；四肢温暖、脉压增宽、皮疹或发热。",
              "梗阻性：肺栓塞、张力性气胸、心包填塞、主动脉瓣狭窄；颈静脉充盈、低氧、单侧呼吸音低、心音遥远。",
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
                title: "先做基础复苏",
                text: "平卧或低半卧位、吸氧、心电监护、建立 2 条静脉通路；除非心源性肺水肿，先快速补晶体液。",
              },
              {
                title: "按分型处理病因",
                text: "出血→止血/输血；感染→抗生素+补液；过敏→肾上腺素；张力性气胸→立即针刺减压；心包填塞→心包穿刺；肺栓塞→抗凝/溶栓。",
              },
              {
                title: "升压药",
                text: "感染性休克首选去甲肾上腺素；心源性可用去甲肾上腺素/多巴酚丁胺；必须在补足容量后使用，否则加重酸中毒。",
              },
              {
                title: "复评",
                text: "血压不回升要查：活动性出血、心功能、酸中毒、肾上腺皮质功能不全、张力性气胸/心包填塞是否解除。",
              },
            ],
          },
          {
            type: "alert",
            tone: "info",
            title: "触诊估计血压",
            text: "摸到股动脉搏动提示收缩压约 >80 mmHg；摸到颈动脉搏动提示收缩压约 >60 mmHg。血压测不出时先摸脉搏。",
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
                title: "容量复苏",
                items: [
                  { name: "0.9% 氯化钠注射液", detail: "250–500 ml 快速静滴 st，按反应重复" },
                  { name: "复方氯化钠（林格氏液）", detail: "500–1000 ml 静滴 st", alt: true },
                ],
              },
              {
                title: "原书常用升压配置",
                note: "以下为原书示例，实际按本院泵入规范和血压滴定；补液未足时不要单靠升压药。",
                items: [
                  { name: "多巴胺", detail: "体重×3 mg + 0.9% NaCl 至 50 ml 微量泵；1 ml/h ≈ 1 µg/kg/min" },
                  {
                    name: "去甲肾上腺素",
                    detail: "体重×0.3 mg + 5% 葡萄糖 50 ml 微量泵；1 ml/h ≈ 0.1 µg/kg/min",
                    alt: true,
                  },
                  { name: "0.9% NaCl 250 ml + 多巴胺 80 mg + 间羟胺 60 mg", detail: "静滴 st（原书处方）", alt: true },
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
              "低血压不明显时最容易被漏诊；有感染、出血、过敏、胸痛、呼吸困难的患者要主动测血压和乳酸。",
              "心源性休克不要盲目大量补液；先看颈静脉、肺啰音、CVP/床旁超声。",
              "老年、心衰、肾病患者补液要慢并监测；大量生理盐水后可出现高氯性代谢性酸中毒。",
              "升压药外渗可致组织坏死，尽量中心静脉给药；去甲肾上腺素不能与碱性液体同通路。",
            ],
          },
        ],
      },
    ],
    source: { pages: "7–8 / 56–59", chapter: "第二章 症状用药 · 第三章 处理流程" },
    related: ["septic-shock", "anaphylactic-shock", "hypovolemic-shock", "cardiogenic-shock", "chest-pain"],
    featured: true,
  },
  {
    id: "septic-shock",
    title: "感染性休克",
    subtitle: "1 小时内：培养 + 抗生素 + 液体",
    aliases: ["脓毒症", "败血症", "感染性休克", "脓毒性休克", "SIRS"],
    pinyin: ["ganranxingxiuke", "grxk", "nongduzheng"],
    category: "emergency",
    tags: ["抗生素", "液体复苏", "去甲肾上腺素", "乳酸"],
    tldr:
      "感染 + 低血压或乳酸>4 mmol/L：立即留取血培养、1 小时内广谱抗生素、30 ml/kg 晶体液，MAP 目标 ≥65 mmHg，首选去甲肾上腺素，尽快转 ICU。",
    redFlags: [
      "乳酸 >4 mmol/L 或 MAP<65 mmHg：按感染性休克处理。",
      "意识改变、少尿、皮肤花斑、毛细血管充盈延长：灌注不足。",
      "需要升压药维持血压：感染性休克，尽快 ICU。",
    ],
    sections: [
      {
        id: "recognize",
        title: "识别",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "有没有感染灶",
                text: "肺、泌尿系、腹腔、皮肤软组织、导管、中枢神经系统；免疫抑制患者新发发热也要高度怀疑。",
              },
              {
                title: "SIRS 标准",
                text: "体温 >38°C 或 <36°C；心率 >90 次/分；呼吸 >20 次/分或 PaCO₂<32 mmHg；WBC>12×10⁹/L 或 <4×10⁹/L 或杆状核 >10%。符合 2 条即满足，但敏感不特异。",
              },
              {
                title: "器官低灌注",
                text: "低血压（MAP<65）、乳酸>4 mmol/L、少尿、意识改变、皮肤花斑。不要等血压明显下降才行动。",
              },
            ],
          },
        ],
      },
      {
        id: "first-hour",
        title: "第一小时",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "留取标本",
                text: "抗生素前抽血培养（需氧+厌氧）、乳酸、血气、血常规、肝肾功能、凝血、尿常规；不因等培养延误抗生素。",
              },
              {
                title: "广谱抗生素",
                text: "1 小时内给药，剂量要充分（初始剂量不要保守），覆盖最可能的感染部位；之后按培养/药敏降阶梯。",
              },
              {
                title: "液体复苏",
                text: "晶体液 30 ml/kg（原书：30 分钟内 500–1000 ml，6 小时目标 CVP 8–12 mmHg、MAP≥65、尿量>0.5 ml/kg/h、ScvO₂≥70%）。首选晶体，3–4 L 生理盐水后改林格液。",
              },
              {
                title: "升压药",
                text: "液体复苏后 MAP 仍 <65，首选去甲肾上腺素；不要在没有补足容量时单用升压药。",
              },
              {
                title: "呼吸与监护",
                text: "意识改变/呼吸窘迫放宽插管指征；置中心静脉和动脉导管；转 ICU/MICU。",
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
                title: "经验性抗感染（原书处方，按本院药敏调整）",
                note: "以下均为成人常用剂量；肾功能不全、老年、特殊感染需调整。",
                items: [
                  { name: "头孢唑肟", detail: "2.0 g + 0.9% NaCl 250 ml 静滴 bid" },
                  { name: "头孢他啶", detail: "2.0 g + 0.9% NaCl 250 ml 静滴 bid", alt: true },
                  { name: "头孢曲松", detail: "2.0 g + 0.9% NaCl 250 ml 静滴 qd", alt: true },
                  { name: "左氧氟沙星", detail: "0.2 g + 0.9% NaCl 250 ml 静滴 bid", alt: true },
                  { name: "哌拉西林他唑巴坦", detail: "4.5 g + 5% 葡萄糖 250 ml 静滴 bid", alt: true },
                ],
              },
              {
                title: "液体复苏",
                items: [
                  { name: "0.9% 氯化钠注射液", detail: "500–1000 ml 静滴 st（30 分钟内），可重复" },
                  { name: "复方氯化钠（林格氏液）", detail: "3–4 L 生理盐水后改用", alt: true },
                ],
              },
              {
                title: "循环支持与激素（原书处方）",
                items: [
                  { name: "去甲肾上腺素", detail: "按本院泵入规范，滴定至 MAP≥65 mmHg" },
                  { name: "多巴胺", detail: "200 mg + 5% 葡萄糖 250 ml 静滴（维持 10 h）", alt: true },
                  { name: "间羟胺", detail: "100 mg + 5% 葡萄糖 250 ml 静滴", alt: true },
                  { name: "氢化可的松", detail: "200–400 mg + 0.9% NaCl 500 ml 静滴 qd", alt: true },
                  { name: "地塞米松", detail: "20–40 mg + 0.9% NaCl 500 ml 静滴 qd", alt: true },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "targets",
        title: "复苏目标（原书）",
        blocks: [
          {
            type: "kv",
            rows: [
              { k: "CVP", v: "8–12 mmHg" },
              { k: "MAP", v: "≥65 mmHg" },
              { k: "尿量", v: ">0.5 ml/kg/h" },
              { k: "ScvO₂", v: "≥70%" },
              { k: "乳酸", v: "动态下降" },
            ],
          },
          {
            type: "alert",
            tone: "warn",
            title: "激素时机",
            text: "原书推荐使用糖皮质激素；现代实践多用于充分液体复苏和升压药仍不能维持血压者（氢化可的松 200 mg/d）。请按本院 ICU 规范执行。",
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
              "抗生素前留培养，但不要为了等培养推迟抗生素。",
              "大量生理盐水可致高氯性酸中毒；3–4 L 后改平衡液。",
              "酸中毒时升压药效果差，先改善灌注和通气，不要只加升压药。",
              "监测血糖、电解质、肾功能、凝血（DIC）；感染灶要引流（脓肿、胆道梗阻、坏死组织）。",
              "血小板 <5×10⁹/L 时考虑输注血小板（原书），按本院输血规范执行。",
            ],
          },
        ],
      },
    ],
    source: { pages: "41–44 / 89–94", chapter: "第二章 症状用药 · 第三章 处理流程" },
    related: ["low-bp", "fever", "anaphylactic-shock", "hypovolemic-shock", "altered-mental"],
  },
  {
    id: "anaphylactic-shock",
    title: "过敏性休克",
    subtitle: "肾上腺素是第一救命药",
    aliases: ["过敏", "过敏性休克", "过敏反应", "荨麻疹", "喉头水肿", "抗过敏"],
    pinyin: ["guominxingxiuke", "gmxk", "guomin"],
    category: "emergency",
    tags: ["肾上腺素", "喉头水肿", "补液", "抗组胺"],
    tldr:
      "停药/脱离过敏原→肾上腺素 0.5 mg 肌注（大腿前外侧）→平卧抬腿、吸氧、快速补液；15 分钟可重复。激素和抗组胺药不能替代肾上腺素。",
    redFlags: [
      "喉鸣、喘鸣、声音嘶哑、吞咽困难：喉头水肿，准备环甲膜穿刺/气管插管。",
      "低血压、意识丧失、大小便失禁：严重过敏反应，立即肾上腺素。",
      "用药后数分钟内发病：高度怀疑过敏性休克。",
    ],
    sections: [
      {
        id: "recognize",
        title: "识别",
        blocks: [
          {
            type: "list",
            items: [
              "接触药物、食物、造影剂、血制品或虫咬后数分钟至数小时发病。",
              "早期：全身不适、口唇/舌/手足发麻、喉部发痒、头晕、心悸、胸闷、恶心呕吐、烦躁。",
              "进展：大汗、面色苍白、口唇发绀、喉头阻塞、咳嗽、气促、喘鸣、低血压、意识丧失。",
              "查体：球结膜充血、瞳孔改变、皮肤潮红/荨麻疹、四肢厥冷、脉搏细速、双肺湿啰音（肺水肿）。",
            ],
          },
        ],
      },
      {
        id: "immediate",
        title: "立即处理",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "停掉过敏原",
                text: "停药、更换输液器、保留静脉通路；如果正在输注可疑药物，不要冲管。",
              },
              {
                title: "体位与气道",
                text: "平卧、抬高下肢；呼吸困难可半卧；吸氧、心电监护。喉头水肿准备气管插管/环甲膜穿刺。",
              },
              {
                title: "肾上腺素",
                text: "0.5 mg 肌注（大腿前外侧），15 分钟可重复；严重者按 ACLS 静推肾上腺素。",
              },
              {
                title: "快速补液",
                text: "0.9% NaCl 或 5% 葡萄糖盐水 1000 ml 快速静滴；有肺水肿时减慢。",
              },
              {
                title: "辅助用药",
                text: "糖皮质激素、抗组胺药、支气管扩张剂；它们是辅助，不能替代肾上腺素。",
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
                title: "一线",
                items: [
                  { name: "肾上腺素", detail: "0.5 mg 肌注 st；效果不佳 15 分钟内重复；心跳呼吸停止立即 CPR" },
                ],
              },
              {
                title: "糖皮质激素与抗组胺（辅助）",
                items: [
                  { name: "地塞米松", detail: "10–20 mg 肌注/静推 st" },
                  { name: "甲泼尼龙", detail: "100–300 mg 静推 st", alt: true },
                  { name: "氢化可的松", detail: "200 mg + 0.9% NaCl 500 ml 静滴 st", alt: true },
                  { name: "异丙嗪", detail: "25–50 mg 肌注 st", alt: true },
                  { name: "苯海拉明", detail: "50–100 mg 肌注 st", alt: true },
                ],
              },
              {
                title: "支气管痉挛/升压/补液",
                items: [
                  { name: "氨茶碱", detail: "0.25 g + 5% 葡萄糖 20 ml 静推 >10 min" },
                  { name: "多巴胺 + 间羟胺", detail: "多巴胺 100 mg + 阿拉明 50–100 mg + 0.9% NaCl 500 ml 静滴", alt: true },
                  { name: "10% 葡萄糖酸钙", detail: "10 ml 静推（≤5 ml/min）", alt: true },
                  { name: "维生素 C", detail: "3 g + 5% 葡萄糖 500 ml 静滴", alt: true },
                  { name: "补液", detail: "5% 葡萄糖盐水 1000 ml 快速静滴" },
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
              "肾上腺素越早越好；不要因为先用激素/抗组胺而延误。",
              "让患者平卧抬腿，不要突然坐起或站立，可能诱发空心脏。",
              "症状缓解后仍需观察，过敏反应可能双相复发。",
              "青霉素过敏可在原部位肌注青霉素酶；链霉素过敏可用 10% 葡萄糖酸钙静注（原书）。",
              "记录过敏原，在病历、腕带、门诊病历上标注。",
            ],
          },
        ],
      },
    ],
    source: { pages: "39–41 / 94", chapter: "第二章 症状用药 · 第三章 处理流程" },
    related: ["low-bp", "septic-shock", "dyspnea", "fever"],
  },
  {
    id: "hypovolemic-shock",
    title: "低血容量性休克",
    subtitle: "止血是根本，补液要快",
    aliases: ["失血性休克", "低血容量", "大出血", "脱水休克", "输血"],
    pinyin: ["dixuerongliangxingxiuke", "dxrl", "shixue"],
    category: "emergency",
    tags: ["失血", "补液", "输血", "休克指数"],
    tldr:
      "失血/失液 + 低血压：立即 2 条静脉通路、快速晶体液，交叉配血；Hb<60 g/L 或 Hct<0.25 输血。止血（压迫、内镜、手术）才是根本。",
    redFlags: [
      "休克指数（脉率/收缩压）≥1.0：失血量约 20%–30%。",
      "收缩压<80 mmHg 或较基础下降 30%：失血可能 >1500 ml。",
      "快速输平衡液 1000 ml 血压不回升：活动性出血或心功能问题。",
    ],
    sections: [
      {
        id: "assess",
        title: "失血量估计",
        blocks: [
          {
            type: "kv",
            rows: [
              { k: "休克指数 0.5", v: "正常或失血约 10%" },
              { k: "休克指数 1.0", v: "失血约 20%–30%" },
              { k: "休克指数 1.5", v: "失血约 30%–50%" },
              { k: "SBP<80 mmHg", v: "失血约 1500 ml 以上" },
            ],
          },
          {
            type: "list",
            items: [
              "苍白、口渴、静脉塌陷、快速输平衡液 1000 ml 血压不回升、股骨开放性骨折或骨盆骨折：提示失血约 1500 ml。",
              "注意：老年、高血压、运动员、妊娠患者的血压和心率反应可能不典型。",
            ],
          },
        ],
      },
      {
        id: "manage",
        title: "处理流程",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "基础复苏",
                text: "平卧/低半卧、保暖、吸氧、心电监护、2 条以上大口径静脉通路；抽血查血型、交叉配血、血常规、血气、生化、凝血。",
              },
              {
                title: "快速补液",
                text: "第一个 30 分钟：平衡液 1500 ml + 右旋糖酐或羟乙基淀粉 500 ml；血压不回升再快速输平衡液 1000 ml，仍无反应输红细胞 600–800 ml。",
              },
              {
                title: "输血",
                text: "Hct<0.25 或 Hb<60 g/L 输红细胞；活动性出血按大量输血方案，注意钙剂和凝血因子。",
              },
              {
                title: "止血",
                text: "压迫、包扎、固定；消化道出血内镜/介入；腹腔内出血手术；产后出血子宫按摩/宫缩剂/介入。",
              },
              {
                title: "复评",
                text: "目标：尿量>0.5 ml/kg/h、SBP>100 mmHg、脉压>30 mmHg、CVP 5–10 cmH₂O；肢体转暖提示补液接近丢失量。",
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
                title: "原书补液处方",
                items: [
                  { name: "复方氯化钠注射液", detail: "1500 ml 静滴 st" },
                  { name: "羟乙基淀粉", detail: "500 ml 静滴 st", alt: true },
                  { name: "右旋糖酐", detail: "500 ml 静滴 st", alt: true },
                  { name: "悬浮红细胞", detail: "600–800 ml 静滴 st（按配血结果）", alt: true },
                ],
              },
              {
                title: "监测与支持",
                items: [
                  { name: "留置尿管", detail: "记每小时尿量" },
                  { name: "中心静脉压/有创动脉", detail: "按病情" },
                  { name: "去甲肾上腺素", detail: "补液后仍低血压时按泵入规范" },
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
              "在血压稳定前限制搬动，必要时床旁超声/胸腹腔穿刺。",
              "晶体:胶体约 3:1；大量晶体注意稀释性凝血病、低钙、高氯性酸中毒。",
              "老年、心衰、肾病患者补液要监测 CVP/肺啰音，避免肺水肿。",
              "血压仍低且无活动性出血，要想到心肌收缩力差，加正性肌力药并查心功能。",
              "不要用低张液体或 5% 葡萄糖扩容。",
            ],
          },
        ],
      },
    ],
    source: { pages: "35–36 / 95", chapter: "第二章 症状用药 · 第三章 处理流程" },
    related: ["low-bp", "upper-gi-bleed", "septic-shock", "cardiogenic-shock"],
  },
  {
    id: "cardiogenic-shock",
    title: "心源性休克",
    subtitle: "补液要谨慎，先看泵功能",
    aliases: ["心源性休克", "泵衰竭", "心梗休克", "心输出量低"],
    pinyin: ["xinyuanxingxiuke", "xyxk", "xinshuai"],
    category: "emergency",
    tags: ["心肌梗死", "去甲肾上腺素", "CVP", "再灌注"],
    tldr:
      "低血压 + 灌注不足 + 心脏泵衰（颈静脉充盈、肺啰音、少尿）：谨慎补液，首选去甲肾上腺素/多巴酚丁胺，尽快再灌注（PCI）和机械循环支持。",
    redFlags: [
      "急性心梗 + 低血压 + 肺水肿：心源性休克，立即再灌注。",
      "颈静脉充盈 + 心音遥远 + 低血压：心包填塞，立即心超/心包穿刺。",
      "补液后呼吸困难加重、肺啰音增多：停止补液。",
    ],
    sections: [
      {
        id: "assess",
        title: "识别",
        blocks: [
          {
            type: "list",
            items: [
              "病因：急性心肌梗死最多见；心肌炎、心肌病、心包填塞、严重心律失常、终末期心衰。",
              "表现：焦虑/淡漠/嗜睡、面色苍白、四肢湿冷、脉搏细速、尿量<30 ml/h、SBP<80 mmHg、脉压<20 mmHg、呼吸急促。",
              "查体：颈静脉充盈、第三/第四心音、肺啰音、外周水肿；注意有无心包填塞、张力性气胸、肺栓塞等梗阻因素。",
              "检查：心电图、心肌酶/肌钙蛋白、血气、床旁心超、胸片、CVP/PCWP。",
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
                title: "监护与通路",
                text: "心电、血压、SpO₂ 监护；中心静脉置管、有创动脉监测；留置尿管记出入量。",
              },
              {
                title: "谨慎补液",
                text: "CVP<6 cmH₂O 提示容量不足，可 5–15 分钟试输 100 ml；PCWP 升高或肺啰音增多则停止。心衰患者每日入量约 1500 ml。",
              },
              {
                title: "升压/正性肌力",
                text: "去甲肾上腺素维持灌注；多巴酚丁胺增加心输出量；根据血压、CVP/PCWP 调整。",
              },
              {
                title: "病因治疗",
                text: "急性心梗尽快 PCI/溶栓；心包填塞穿刺；心律失常复律/起搏；暴发性心肌炎考虑机械循环支持。",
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
                title: "原书急救处方（需按血流动力学调整）",
                items: [
                  { name: "去甲肾上腺素", detail: "1 mg + 5% 葡萄糖 100 ml 静滴，按血压滴定" },
                  { name: "多巴胺", detail: "100 mg + 0.9% NaCl 500 ml 静滴", alt: true },
                  { name: "多巴胺 + 间羟胺", detail: "多巴胺 40 mg + 间羟胺 40 mg + 5% 葡萄糖 250 ml 静滴", alt: true },
                  { name: "多巴酚丁胺", detail: "250 mg + 5% 葡萄糖 250 ml 静滴", alt: true },
                ],
              },
              {
                title: "其他原书用药",
                items: [
                  { name: "5% 碳酸氢钠", detail: "150–250 ml 静滴 st（合并代酸）" },
                  { name: "低分子右旋糖酐", detail: "500 ml 静滴 st（必要时）", alt: true },
                  { name: "西地兰", detail: "0.4 mg + 10% 葡萄糖 40 ml 静推 st（房颤/室上速）", alt: true },
                  { name: "硝普钠", detail: "50 mg + 5% 葡萄糖 250 ml 静滴（血压允许时）", alt: true },
                  { name: "硝酸甘油", detail: "20 mg + 5% 葡萄糖 250 ml 静滴", alt: true },
                ],
              },
            ],
          },
          {
            type: "alert",
            tone: "warn",
            title: "不要照搬",
            text: "心源性休克的升压药、扩血管药和补液必须根据血压、CVP/PCWP、肺啰音个体化；上述为原书处方示例，不能机械执行。",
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
              "心源性休克死亡率极高（原书 70%–100%），尽早请心内科/ICU 会诊，别在病房反复补液。",
              "急性心梗 24 小时内原则上不用洋地黄；心衰/肺水肿时小剂量分次。",
              "硝普钠、硝酸甘油可致低血压和反射性心动过速，需动脉监测。",
              "避免过多搬动，减少刺激；纠正低氧、酸中毒、电解质紊乱。",
              "反复评估是否为难治性休克，尽早考虑机械循环支持。",
            ],
          },
        ],
      },
    ],
    source: { pages: "36–39 / 96", chapter: "第二章 症状用药 · 第三章 处理流程" },
    related: ["low-bp", "chest-pain", "dyspnea", "tachycardia"],
  },
  {
    id: "cpr",
    title: "心肺复苏（ACLS）",
    subtitle: "按压第一，除颤要快",
    aliases: ["心肺复苏", "CPR", "ACLS", "心脏骤停", "室颤", "无脉性室速", "PEA", "心脏停搏"],
    pinyin: ["xinfeifusu", "cpr", "acls", "xinzangtingbo", "shichan"],
    category: "emergency",
    tags: ["除颤", "肾上腺素", "胺碘酮", "6H6T", "ROSC"],
    tldr:
      "无反应、无呼吸/仅濒死喘息→立即按压、AED。VF/无脉性 VT 尽快除颤；PEA/停搏不除颤。肾上腺素 1 mg q3–5 min，胺碘酮 300/150 mg，边复苏边找 6H6T。",
    redFlags: [
      "无反应 + 无正常呼吸 + 无脉搏：立即启动 CPR，不要等心电图。",
      "VF/无脉性 VT：越早除颤越好，每次除颤后立即恢复按压。",
      "ROSC 后仍昏迷/低血压：按复苏后管理，查 ECG、血气、血糖、体温。",
    ],
    sections: [
      {
        id: "bls",
        title: "基础生命支持",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "判断",
                text: "轻拍呼喊，看呼吸/脉搏（≤10 秒）；无反应、无正常呼吸或仅濒死喘息，立即呼叫抢救、取除颤器。",
              },
              {
                title: "按压",
                text: "胸骨下半段，深度 5–6 cm，频率 100–120 次/分，充分回弹，尽量减少中断；30:2（有高级气道后连续按压）。",
              },
              {
                title: "气道/通气",
                text: "仰头抬颌/简易呼吸器；避免过度通气。",
              },
              {
                title: "除颤",
                text: "AED/手动除颤；VF/无脉性 VT 立即除颤，双相 200 J（单相 360 J），除颤后立即按压 2 分钟。",
              },
            ],
          },
        ],
      },
      {
        id: "acls",
        title: "ACLS 分支",
        blocks: [
          {
            type: "list",
            items: [
              "可除颤（VF/无脉性 VT）：除颤→CPR 2 min→肾上腺素 1 mg q3–5 min→胺碘酮 300 mg（可再 150 mg）或利多卡因；每 2 分钟复律。",
              "不可除颤（PEA/心脏停搏）：CPR + 肾上腺素 1 mg q3–5 min；不做电除颤；重点找可逆病因。",
              "PEA 慢心率：原书用阿托品 1 mg q3–5 min（现行指南不常规推荐）；临时起搏可能有益。",
              "ROSC：停止按压，评估气道/呼吸/循环，12 导联 ECG、血气、血糖、电解质、体温；目标 SpO₂ 94%–98%，避免过度氧。",
            ],
          },
        ],
      },
      {
        id: "reversible",
        title: "可逆病因（6H/6T）",
        blocks: [
          {
            type: "list",
            items: [
              "6H：低血容量、低氧、酸中毒（氢离子）、高/低钾、低体温、低血糖。",
              "6T：药物/中毒、心包填塞、张力性气胸、冠脉血栓、肺栓塞、其他毒素。",
              "对应处理：补液/输血、插管吸氧、碳酸氢钠（仅特定）、钙/胰岛素葡萄糖、复温、补糖、解毒、心包穿刺、针刺减压、PCI/溶栓。",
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
                title: "复苏药物",
                note: "原书为旧版 ACLS（3 次叠加除颤、360 J、血管加压素 40 U）；现行指南已更新，实际按最新 ACLS/本院规范。",
                items: [
                  { name: "肾上腺素", detail: "1 mg 静推 q3–5 min" },
                  { name: "胺碘酮", detail: "300 mg 静推 st；可再 150 mg" },
                  { name: "利多卡因", detail: "1–1.5 mg/kg（70–100 mg）静推 q3–5 min，最大 3 mg/kg", alt: true },
                  { name: "硫酸镁", detail: "1–2 g 静推（尖端扭转型室速/低镁）", alt: true },
                  { name: "5% 碳酸氢钠", detail: "125 ml 静滴（高钾/严重酸中毒，非常规）", alt: true },
                  { name: "阿托品", detail: "1 mg 静推 q3–5 min，最大 3 mg（原书；现行不常规）", alt: true },
                  { name: "血管加压素", detail: "40 U 静推（原书；现行不推荐常规）", alt: true },
                ],
              },
              {
                title: "电除颤",
                items: [{ name: "双相波", detail: "200 J（按厂家推荐）；单相波 360 J" }],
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
              "不要因为建立静脉通路/插管而中断按压；按压质量决定预后。",
              "除颤前确认 VF/无脉性 VT；心脏停搏电击无效。",
              "肾上腺素不要用于有脉搏的心动过缓/低血压常规升压。",
              "碳酸氢钠仅用于高钾、三环类过量、严重酸中毒等特定情况，不常规用。",
              "ROSC 后 12 导联 ECG、目标体温管理、血糖/电解质、神经预后评估按 ICU 规范。",
            ],
          },
        ],
      },
    ],
    source: { pages: "74–78", chapter: "第三章 处理流程 · 心肺复苏/ACLS" },
    related: ["tachycardia", "bradycardia", "low-bp", "cardiogenic-shock", "high-potassium"],
  },
];
