import type { Topic } from "@/types";

export const otherTopics: Topic[] = [
  {
    id: "low-urine",
    title: "尿量减少",
    subtitle: "先确认尿管，再分肾前/肾性/肾后",
    aliases: ["少尿", "无尿", "没尿", "尿量减少", "尿潴留", "急性肾衰"],
    pinyin: ["niaoliangjianshao", "nljs", "shaoniao", "wuniao"],
    category: "general",
    tags: ["少尿", "容量", "梗阻", "透析"],
    tldr:
      "少尿<400 ml/d、无尿<100 ml/d。先确认尿量记录和尿管通畅，再查容量、梗阻、肾实质；膀胱残余尿>200 ml 提示尿潴留。",
    redFlags: [
      "突然无尿：首先想到尿路梗阻，放尿管/床旁超声。",
      "少尿 + 高钾/酸中毒/容量负荷过多：急诊透析指征。",
      "少尿 + 低血压/感染/肾毒性药物：急性肾损伤。",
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
                title: "确认尿量",
                text: "正常至少 0.5 ml/kg/h；少尿<400 ml/d，无尿<100 ml/d。先确认记录是否可信。",
              },
              {
                title: "检查尿管",
                text: "留置尿管者冲洗/检查是否堵塞、扭曲、脱出；无尿管者询问尿量趋势、每日体重。",
              },
              {
                title: "查容量",
                text: "神志、口腔黏膜、皮肤弹性、颈静脉、肺啰音、水肿、皮温、口渴；测卧位/立位血压。",
              },
              {
                title: "查梗阻",
                text: "下腹能否扪及膀胱、老年男性查前列腺；排尿后放尿管测残余尿，>200 ml 提示尿潴留。",
              },
              {
                title: "查肾性与全身因素",
                text: "慢性肾病急性加重、肾小球疾病、心衰、感染、造影剂、肾毒性药物（NSAIDs、氨基糖苷、万古霉素、造影剂）。",
              },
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
                title: "解除梗阻",
                text: "尿潴留留置尿管；前列腺肥大/尿道狭窄请泌尿外科；双侧梗阻可能需要肾造瘘。",
              },
              {
                title: "容量负荷试验",
                text: "无容量过负荷、无梗阻、无心衰史：0.9% NaCl 250–500 ml 30 分钟内静滴，观察尿量；有效继续按肾前性处理。",
              },
              {
                title: "容量过多",
                text: "心衰/水肿者利尿：呋塞米 20–80 mg 静推；不要单纯为增加尿量而利尿。",
              },
              {
                title: "避免肾毒性",
                text: "停 NSAIDs、氨基糖苷、造影剂等；按肾功能调整药物剂量。",
              },
              {
                title: "透析",
                text: "无尿/少尿型肾衰、高钾、严重酸中毒、容量负荷过多、尿毒症症状：及时透析。",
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
                title: "容量负荷试验",
                note: "仅用于无容量过负荷、无梗阻、无心衰的患者；试验后复评血压、尿量、肺啰音。",
                items: [{ name: "0.9% 氯化钠注射液", detail: "250–500 ml 静滴 30 分钟内" }],
              },
              {
                title: "利尿/导尿",
                items: [
                  { name: "呋塞米", detail: "20–80 mg 静推 st（容量过多/心衰）" },
                  { name: "留置尿管", detail: "尿潴留/精确记尿量" },
                  { name: "膀胱残余尿测定", detail: "排尿后导尿，>200 ml 提示尿潴留", alt: true },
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
              "突然无尿大多是梗阻，不要先利尿。",
              "少尿 + 高钾 + 酸中毒 + 容量过多 = 急诊透析，不要等肌酐。",
              "造影剂肾病重在预防：水化、停肾毒性药、控制造影剂用量。",
              "很多药物需按肾功能减量：抗生素、低分子肝素、镇痛药、降糖药。",
              "记录每小时尿量，观察尿色、比重、有无血尿/管型。",
            ],
          },
        ],
      },
    ],
    source: { pages: "62–63", chapter: "第三章 处理流程 · 尿量减少" },
    related: ["high-potassium", "low-bp", "hypovolemic-shock", "low-sodium"],
  },
];
