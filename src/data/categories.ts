import type { CategoryId, CategoryMeta } from "@/types";

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "emergency",
    label: "急症与休克",
    short: "急症",
    desc: "休克分型、过敏、复苏",
    color: "#ff8a8a",
  },
  {
    id: "cardio",
    label: "心血管",
    short: "心血管",
    desc: "血压、胸痛、心衰",
    color: "#f2c879",
  },
  {
    id: "resp",
    label: "呼吸",
    short: "呼吸",
    desc: "呼吸困难、咳嗽、咯血",
    color: "#7fb4ff",
  },
  {
    id: "gi",
    label: "消化",
    short: "消化",
    desc: "出血、呕吐、腹泻",
    color: "#f0a46a",
  },
  {
    id: "neuro",
    label: "神经与精神",
    short: "神经",
    desc: "意识、头痛、自伤",
    color: "#c4a7ff",
  },
  {
    id: "electrolyte",
    label: "电解质",
    short: "电解质",
    desc: "钾、钠、镁",
    color: "#6ee7d8",
  },
  {
    id: "endocrine",
    label: "内分泌与代谢",
    short: "内分泌",
    desc: "血糖、尿酸、血脂",
    color: "#ffb3c8",
  },
  {
    id: "heme",
    label: "血液与凝血",
    short: "血液",
    desc: "贫血、白细胞、血小板",
    color: "#f3a6c0",
  },
  {
    id: "support",
    label: "支持与姑息",
    short: "支持",
    desc: "营养、液体、临终",
    color: "#c9b6ff",
  },
  {
    id: "general",
    label: "症状与用药",
    short: "综合",
    desc: "发热、疼痛、老年",
    color: "#a4b2c6",
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>,
);
