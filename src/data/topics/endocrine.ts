import type { Topic } from "@/types";

export const endocrineTopics: Topic[] = [
  {
    id: "low-glucose",
    title: "低血糖",
    subtitle: "先补糖，再找原因",
    aliases: ["低血糖", "血糖低", " hypoglycemia", "低血糖昏迷"],
    pinyin: ["dixuetang", "dxt", "xuetangdi"],
    category: "endocrine",
    tags: ["50%葡萄糖", "磺脲类", "胰岛素", "脑水肿"],
    tldr:
      "血糖<2.8 mmol/L（或 <3.9 且有症状）：清醒者口服糖水，昏迷者 50% 葡萄糖 20–40 ml 静推，随后 10% 葡萄糖维持。任何新发意识障碍都要先查血糖。",
    redFlags: [
      "昏迷、抽搐、局灶体征：严重低血糖，立即静推葡萄糖。",
      "磺脲类/胰岛素过量：低血糖可反复，需持续输糖和监测。",
      "血糖恢复后仍昏迷 >30 分钟：低血糖后昏迷/脑水肿。",
    ],
    sections: [
      {
        id: "recognize",
        title: "识别",
        blocks: [
          {
            type: "list",
            items: [
              "成人血浆血糖<2.8 mmol/L，或全血血糖<2.5 mmol/L；儿童诊断标准低于成人，具体按儿科规范。",
              "交感神经症状：出汗、心悸、颤抖、焦虑、饥饿；神经低糖症状：头晕、视物模糊、行为异常、抽搐、昏迷。",
              "住院期间低血糖多因进食减少/禁食 + 降糖过度；也要查肝病、感染、肾上腺皮质功能不全、反应性低血糖。",
              "任何新发意识障碍都要测血糖，低血糖可表现为局灶体征，类似卒中。",
            ],
          },
        ],
      },
      {
        id: "manage",
        title: "处理",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "清醒、能吞咽",
                text: "口服糖水/含糖饮料/葡萄糖片；2.8–4.4 mmol/L 可口服糖水，30 分钟后复测。",
              },
              {
                title: "昏迷/不能吞咽",
                text: "50% 葡萄糖 20–40 ml 静推；随后 10% 葡萄糖 500 ml 静滴，维持血糖至清醒。",
              },
              {
                title: "复测与维持",
                text: "每 15–30 分钟复测血糖；中枢神经系统血糖恢复滞后，需持续输糖数小时，防再次低血糖。",
              },
              {
                title: "找原因",
                text: "核对胰岛素/磺脲类剂量、进食情况、肾功能、感染、肝病、酒精；磺脲类过量可用奥曲肽。",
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
                title: "清醒患者",
                items: [
                  { name: "50% 葡萄糖注射液", detail: "20 ml 静推（可重复 1 次）" },
                  { name: "口服糖水", detail: "2.8–4.4 mmol/L，30 分钟后复测", alt: true },
                ],
              },
              {
                title: "昏迷患者（原书处方）",
                note: "先取血测血糖/胰岛素，指血糖 q4h；持续监测至清醒。",
                items: [
                  { name: "50% 葡萄糖注射液", detail: "20–40 ml 静推 st" },
                  { name: "10% 葡萄糖注射液", detail: "500 ml 静滴 st" },
                  { name: "地塞米松注射液", detail: "10 mg 静滴 st", alt: true },
                  { name: "盐酸肾上腺素", detail: "0.25–0.5 mg 皮下/肌注 st", alt: true },
                  { name: "胰高血糖素", detail: "0.5–1 mg 皮下/肌注 st", alt: true },
                  { name: "甘露醇注射液", detail: "250 ml 静滴，20 分钟滴完（脑水肿时）", alt: true },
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
              "果糖不能通过血脑屏障，不能用于纠正低血糖。",
              "血糖正常且维持 30 分钟以上、神志仍未清醒：低血糖后昏迷，按脑水肿脱水治疗。",
              "磺脲类所致低血糖可持续 24–72 小时，需持续输糖和反复监测。",
              "老年人、肾衰、肝病患者低血糖风险高，降糖方案要下调。",
              "不要只补一次糖就离开；复测血糖并交班。",
            ],
          },
        ],
      },
    ],
    source: { pages: "33–34 / 51–52", chapter: "第二章 症状用药 · 第三章 处理流程" },
    related: ["altered-mental", "hyperglycemia", "septic-shock"],
  },
  {
    id: "hyperglycemia",
    title: "高血糖 / DKA",
    subtitle: "补液优先，胰岛素小剂量持续",
    aliases: ["高血糖", "血糖高", "酮症酸中毒", "DKA", "糖尿病急症", "高渗"],
    pinyin: ["gaoxuetang", "gxt", "tongzhensuanzhongdu", "dka"],
    category: "endocrine",
    tags: ["胰岛素", "DKA", "补钾", "血气"],
    tldr:
      "血糖>13.3–16.7 mmol/L 或有 DKA 表现：查血气、血酮、电解质；补液优先，胰岛素 0.1 U/kg/h 持续泵入，血糖降至 13.9 加含糖液，及时补钾。",
    redFlags: [
      "DKA：血糖>13.9、血酮升高、pH<7.3、阴离子间隙增大、呼吸深快、烂苹果味。",
      "高渗高血糖状态：血糖>33.3、血浆渗透压>350、意识改变。",
      "低血压/低钾：先补液、补钾，胰岛素暂缓。",
    ],
    sections: [
      {
        id: "recognize",
        title: "识别",
        blocks: [
          {
            type: "list",
            items: [
              "多尿、多饮、体重下降、恶心呕吐、腹痛、呼吸深快、烂苹果味、意识改变。",
              "诱因：感染、胰岛素中断、新发糖尿病、糖皮质激素、心梗/卒中、胰腺炎。",
              "查血气、血酮/尿酮、电解质（尤其钾）、肾功能、血浆渗透压、感染灶。",
              "DKA 与高渗状态可重叠；高渗患者意识改变更明显、血糖更高、渗透压>350。",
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
                text: "生理盐水 1000 ml 第一小时（心衰/肾病减量），随后按血压、血钠、尿量调整；DKA 总补液量约体重的 10%。",
              },
              {
                title: "胰岛素",
                text: "普通胰岛素 0.1 U/kg/h 持续泵入；血糖降至 13.9 mmol/L 时改用 5% 葡萄糖 + 胰岛素，继续消酮。",
              },
              {
                title: "补钾",
                text: "胰岛素会降低血钾；血钾<5.2 mmol/L 且有尿时补钾，目标 4–5 mmol/L；无尿/高钾先不补。",
              },
              {
                title: "纠酸与监测",
                text: "pH<7.0 可考虑碳酸氢钠（按本院规范）；每 1–2 小时测血糖，每 2–4 小时查血气/电解质。",
              },
              {
                title: "找诱因",
                text: "感染、心梗、卒中、胰腺炎、停药；不要只降糖不治诱因。",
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
                title: "胰岛素泵（原书配置）",
                note: "普通胰岛素 40 U + 0.9% NaCl 39 ml → 1 U/ml；目标血糖 7.8–10 mmol/L。",
                items: [
                  { name: "胰岛素泵入", detail: "起始 0.1 U/kg/h，按血糖每 1–2 h 调整" },
                  { name: "血糖<13.9 时", detail: "改用 5% 葡萄糖 + 胰岛素，继续至酮体清除" },
                ],
              },
              {
                title: "无微量泵时皮下校正（原书）",
                items: [
                  { name: "血糖 4.5–11.1", detail: "不处理" },
                  { name: "11.2–13.9", detail: "普通胰岛素 4 U 皮下" },
                  { name: "14.0–16.7", detail: "普通胰岛素 6 U 皮下", alt: true },
                  { name: "16.8–19.4", detail: "普通胰岛素 8 U 皮下", alt: true },
                  { name: "19.5–22.2", detail: "普通胰岛素 10 U 皮下", alt: true },
                  { name: ">22.2", detail: "普通胰岛素 12 U 皮下", alt: true },
                ],
              },
              {
                title: "补液/补钾",
                items: [
                  { name: "0.9% 氯化钠", detail: "1000 ml 静滴 第 1 小时；按血压/血钠调整" },
                  { name: "氯化钾", detail: "血钾<5.2 且有尿时，按本院补钾方案" },
                  { name: "5% 葡萄糖", detail: "血糖<13.9 时与胰岛素同用", alt: true },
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
              "补液比胰岛素更急：低血压/休克先补液，胰岛素暂缓。",
              "血糖下降过快可致脑水肿，尤其儿童/青年；目标每小时下降 3–5 mmol/L。",
              "DKA 恢复期可出现低钾、低磷、低镁，需复查补充。",
              "血糖正常不代表 DKA 缓解；要查血酮/血气、阴离子间隙。",
              "高渗状态纠正不宜过快，避免渗透压骤降。",
            ],
          },
        ],
      },
    ],
    source: { pages: "31–32 / 106–107", chapter: "第二章 症状用药 · 第三章 处理流程" },
    related: ["low-glucose", "septic-shock", "altered-mental", "nausea-vomiting"],
  },
  {
    id: "hyperuricemia",
    title: "高尿酸血症 / 痛风",
    subtitle: "急性期止痛，缓解期降尿酸",
    aliases: ["高尿酸", "尿酸高", "痛风", "痛风发作", "高尿酸血症"],
    pinyin: ["gaoniaosuan", "tongfeng", "gns", "tf"],
    category: "endocrine",
    tags: ["秋水仙碱", "NSAIDs", "别嘌醇", "非布司他", "碱化尿液"],
    tldr:
      "急性痛风先止痛（秋水仙碱/NSAIDs/激素），不要随意加降尿酸药；缓解期用别嘌醇/非布司他/促排药，碱化尿液、多饮水。",
    redFlags: [
      "痛风 + 发热 + 关节红肿热痛：警惕化脓性关节炎，先关节穿刺。",
      "高尿酸 + 少尿/肾衰/肿瘤溶解：警惕急性尿酸肾病。",
      "别嘌醇超敏反应（皮疹、发热、嗜酸细胞升高、肝肾损伤）：立即停药。",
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
                title: "分清急性/缓解期",
                text: "急性单关节红肿热痛、夜间发作、第一跖趾关节常见；缓解期可无症状。",
              },
              {
                title: "查诱因",
                text: "饮酒、海鲜/内脏、脱水、利尿剂、低剂量阿司匹林、化疗/肿瘤溶解、肾功能不全。",
              },
              {
                title: "排除感染",
                text: "发热、多关节、免疫抑制、关节外伤：先关节穿刺送培养/晶体检查。",
              },
              {
                title: "评估肾与代谢",
                text: "肾功能、尿常规、血压、血糖、血脂；查有无痛风石、肾结石。",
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
                title: "急性期",
                text: "尽早秋水仙碱、NSAIDs 或糖皮质激素；休息、冰敷、抬高患肢；避免开始/调整降尿酸药（已服用者不停）。",
              },
              {
                title: "缓解期",
                text: "别嘌醇/非布司他抑制生成，苯溴马隆/丙磺舒促排泄；目标尿酸一般<360 µmol/L（有痛风石<300）。",
              },
              {
                title: "碱化尿液",
                text: "碳酸氢钠或枸橼酸合剂，尿 pH 6.2–6.9；多饮水，避免脱水。",
              },
              {
                title: "找继发因素",
                text: "骨髓增殖性疾病、肿瘤溶解、慢性肾病、利尿剂、酒精；处理原发病。",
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
                title: "痛风急性发作（原书处方）",
                note: "秋水仙碱按原书首剂方案；肾功能不全、骨髓抑制、肝病者减量/禁用。",
                items: [
                  { name: "秋水仙碱片", detail: "1.0 mg 口服首剂；1 h 后追加 0.5 mg；12 h 后 0.5 mg qd" },
                  { name: "塞来昔布胶囊", detail: "200 mg 口服 bid" },
                  { name: "醋酸泼尼松片", detail: "30 mg 口服 qd" },
                ],
              },
              {
                title: "碱化尿液",
                items: [
                  { name: "碳酸氢钠片", detail: "1.0 g 口服 qd" },
                  { name: "枸橼酸合剂", detail: "20–30 ml 口服 tid（原书配方）", alt: true },
                ],
              },
              {
                title: "抑制尿酸合成",
                items: [
                  { name: "别嘌醇片", detail: "50–200 mg 口服 qd（按肾功能调整）" },
                  { name: "非布司他片", detail: "40–80 mg 口服 qd", alt: true },
                ],
              },
              {
                title: "促进尿酸排泄（原书）",
                items: [
                  { name: "苯溴马隆片", detail: "50 mg 口服 qd" },
                  { name: "丙磺舒片", detail: "0.25 g 口服 bid", alt: true },
                  { name: "磺吡酮片", detail: "100 mg 口服 qd", alt: true },
                  { name: "氯沙坦片", detail: "50 mg 口服 qd", alt: true },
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
              "急性期不要随意开始降尿酸药，可能加重发作；已经服用者不建议突然停。",
              "别嘌醇可致严重超敏反应，汉族/肾功能不全者用药前考虑 HLA-B*5801，出现皮疹立即停药。",
              "非布司他有心血管风险提示，合并心血管病者慎用；苯溴马隆有肝毒性，肝病/肾结石慎用。",
              "促排药需要多饮水和碱化尿液，尿酸结石/肾功能不全者慎用。",
              "痛风 + 发热必须排除化脓性关节炎，不要只当痛风治。",
            ],
          },
        ],
      },
    ],
    source: { pages: "28–29", chapter: "第二章 症状用药 · 高尿酸血症" },
    related: ["low-urine", "hyperlipidemia", "hypertension", "pain"],
  },
  {
    id: "hyperlipidemia",
    title: "高脂血症",
    subtitle: "先复查，再选他汀或贝特",
    aliases: ["高血脂", "血脂高", "高脂血症", "甘油三酯高", "胆固醇高"],
    pinyin: ["gaozhixuezheng", "gaoxuezhi", "gzx", "gxz"],
    category: "endocrine",
    tags: ["他汀", "贝特", "胰腺炎", "动脉粥样硬化"],
    tldr:
      "先复查空腹血脂、排除继发因素（甲减、肾病、酒精、药物）。LDL-C 高首选他汀，TG 高首选贝特；TG 显著升高警惕急性胰腺炎。",
    redFlags: [
      "TG>5.6 mmol/L：急性胰腺炎风险，需严格低脂、禁酒、尽快降 TG。",
      "肌痛/乏力 + CK 升高：警惕他汀相关肌病。",
      "肝功能明显异常/妊娠：他汀禁用或慎用。",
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
                title: "复查",
                text: "空腹 9–12 小时血脂（TC、LDL-C、HDL-C、TG）；急性病/住院期间结果可能不准，出院后复查。",
              },
              {
                title: "排继发因素",
                text: "甲减、肾病综合征、糖尿病、饮酒、肥胖、噻嗪类/β 阻滞剂/糖皮质激素/雌激素。",
              },
              {
                title: "评估风险",
                text: "有无动脉粥样硬化性心血管病、糖尿病、高血压、吸烟、家族性高胆固醇血症。",
              },
              {
                title: "看 TG",
                text: "TG 显著升高（>5.6 mmol/L）先防胰腺炎；TG 轻中度升高优先生活方式和他汀。",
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
                title: "生活方式",
                text: "减少饱和脂肪/反式脂肪/含糖饮料/酒精，增加运动，减重；这是基础。",
              },
              {
                title: "LDL-C 高",
                text: "他汀为主；极高危患者目标更严格；不达标可加依折麦布/PCSK9 抑制剂（按指南）。",
              },
              {
                title: "TG 高",
                text: "贝特类或高纯度鱼油；TG>5.6 时先极低脂饮食、禁酒、控制血糖。",
              },
              {
                title: "监测",
                text: "他汀开始后 4–12 周查血脂、肝酶、CK（有症状时）；贝特类查肝肾功能。",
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
                title: "他汀类（原书处方）",
                note: "主要降低 TC/LDL-C，兼降 TG；睡前服用。",
                items: [
                  { name: "阿托伐他汀片", detail: "20 mg 口服 qn" },
                  { name: "辛伐他汀片", detail: "20 mg 口服 qn", alt: true },
                  { name: "洛伐他汀片", detail: "20 mg 口服 qn", alt: true },
                  { name: "普伐他汀片", detail: "20 mg 口服 qn", alt: true },
                  { name: "氟伐他汀钠缓释片", detail: "40 mg 口服 qn", alt: true },
                ],
              },
              {
                title: "贝特类（原书处方）",
                note: "主要降低 TG，高甘油三酯血症首选；与他汀联用增加肌病风险。",
                items: [
                  { name: "非诺贝特片", detail: "100 mg 口服 tid" },
                  { name: "苯扎贝特片", detail: "200 mg 口服 tid", alt: true },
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
              "他汀与贝特联用、老年、肾功能不全、甲状腺功能减退时肌病风险增加；出现肌痛查 CK。",
              "他汀可致转氨酶升高，明显升高或肝病活动期停药并查因。",
              "妊娠、哺乳期禁用他汀；育龄女性需避孕。",
              "TG 极高时先禁酒、低脂饮食、控制血糖，单靠贝特不够。",
              "血脂正常后不要自行停药，需长期随访和调整。",
            ],
          },
        ],
      },
    ],
    source: { pages: "24–25", chapter: "第二章 症状用药 · 高脂血症" },
    related: ["hyperuricemia", "hypertension", "chest-pain", "low-glucose"],
  },
  {
    id: "hhs",
    title: "高渗高血糖状态（HHS）",
    subtitle: "血糖>33.3、渗透压>350、意识改变",
    aliases: ["高渗", "高渗性昏迷", "HHS", "糖尿病高渗", "高血糖昏迷", "血浆渗透压高"],
    pinyin: ["gaoshen", "gaoshenxinghunmi", "hhs", "gxt"],
    category: "endocrine",
    tags: ["高渗", "补液", "胰岛素", "电解质"],
    tldr:
      "血糖>33.3 mmol/L、血浆渗透压>350 mOsm/kg、意识改变：先补液（生理盐水，血钠高可 0.45% NaCl），胰岛素 0.1 U/kg/h，补钾，纠正诱因，避免下降过快。",
    redFlags: [
      "意识改变、抽搐、低血压、少尿：重度脱水/高渗，ICU 评估。",
      "血钠>145 mmol/L：可考虑 0.45% NaCl，但需频繁复查。",
      "血糖下降过快/渗透压骤降：脑水肿风险。",
    ],
    sections: [
      {
        id: "recognize",
        title: "识别",
        blocks: [
          {
            type: "list",
            items: [
              "血糖>33.3 mmol/L，血浆渗透压>350 mOsm/kg，血钠正常或升高（可达 155 mmol/L）。",
              "明显脱水、皮肤干燥、脉搏细速、低血压、少尿；意识改变、嗜睡、幻觉、震颤、抽搐。",
              "常见诱因：感染、心梗/卒中、胰腺炎、糖皮质激素、利尿剂、透析、不能进食/进水。",
              "与 DKA 可重叠：查血酮/血气；HHS 酮体通常不高、pH 可正常或轻度酸中毒。",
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
                title: "补液优先",
                text: "生理盐水 1000 ml 第一小时（心衰/肾病减量），随后按血压、血钠、尿量调整；血钠高/渗透压高可改用 0.45% NaCl。",
              },
              {
                title: "胰岛素",
                text: "普通胰岛素 0.1 U/kg/h 持续泵入；血糖降至 13.9–16.7 时加 5% 葡萄糖，避免低血糖。",
              },
              {
                title: "补钾",
                text: "胰岛素会降低血钾；有尿且血钾<5.2 时补钾，目标 4–5 mmol/L。",
              },
              {
                title: "纠正诱因",
                text: "感染、心梗、卒中、胰腺炎、药物；不要只降糖。",
              },
              {
                title: "监测",
                text: "每小时血糖，每 2–4 小时电解质/血气/渗透压；记录出入量。",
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
                title: "补液",
                note: "原书流程未给具体速度；按本院 HHS 规范，心衰/肾衰减量。",
                items: [
                  { name: "0.9% 氯化钠注射液", detail: "1000 ml 静滴 第 1 小时；随后按血压/血钠调整" },
                  { name: "0.45% 氯化钠注射液", detail: "血钠>145 mmol/L 时可选用", alt: true },
                ],
              },
              {
                title: "胰岛素/补钾",
                items: [
                  { name: "普通胰岛素", detail: "0.1 U/kg/h 持续泵入，按血糖调整" },
                  { name: "氯化钾", detail: "血钾<5.2 且有尿时按本院补钾方案" },
                  { name: "5% 葡萄糖", detail: "血糖<13.9–16.7 时与胰岛素同用", alt: true },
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
              "补液比降糖更急：低血压/休克先补液，胰岛素暂缓。",
              "血糖/渗透压下降过快可致脑水肿；目标平稳下降。",
              "HHS 死亡率高，老年/合并症患者要 ICU 评估。",
              "恢复期注意低钾、低磷、低镁；复查电解质。",
              "长期卧床/脱水患者注意深静脉血栓和横纹肌溶解。",
            ],
          },
        ],
      },
    ],
    source: { pages: "107", chapter: "第三章 处理流程 · 糖尿病高渗性昏迷" },
    related: ["hyperglycemia", "altered-mental", "low-bp", "low-potassium"],
  },
];
