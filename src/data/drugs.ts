import type { Drug, DrugCategoryId, DrugCategoryMeta } from "@/types";
import { formularyDrugs } from "./drugs/formulary";
import { pumpDrugs } from "./drugs/pumps";
import { ch5ExtraDrugs } from "./drugs/ch5-extra";

export const DRUG_CATEGORIES: DrugCategoryMeta[] = [
  { id: "cardio", label: "心内科", short: "心内", desc: "抗血小板、降压、利尿、抗凝", color: "#f2c879" },
  { id: "resp", label: "呼吸内科", short: "呼吸", desc: "抗感染、平喘、祛痰", color: "#7fb4ff" },
  { id: "gi", label: "消化内科", short: "消化", desc: "抑酸、保肝、促动力", color: "#f0a46a" },
  { id: "renal", label: "肾脏内科", short: "肾内", desc: "排毒护肾、改善循环", color: "#9fb7d8" },
  { id: "endocrine", label: "内分泌科", short: "内分泌", desc: "降糖、甲状腺、神经病变", color: "#ffb3c8" },
  { id: "heme", label: "血液内科", short: "血液", desc: "升白、升板、铁剂、止吐", color: "#f3a6c0" },
  { id: "neuro", label: "神经内科", short: "神经", desc: "脑保护、头痛、睡眠", color: "#c4a7ff" },
  { id: "infect", label: "感染科", short: "感染", desc: "抗病毒、抗感染、退黄", color: "#6ee7d8" },
  { id: "icu", label: "重症/ICU", short: "ICU", desc: "镇静、镇痛、营养、脱水", color: "#ff8a8a" },
  { id: "uro", label: "泌尿/其他", short: "泌尿", desc: "前列腺、排尿", color: "#a4b2c6" },
  { id: "pump", label: "静脉泵", short: "泵入", desc: "升压、降压、镇静、止血", color: "#ff6b6b" },
];

export const DRUG_CATEGORY_MAP: Record<DrugCategoryId, DrugCategoryMeta> = DRUG_CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<DrugCategoryId, DrugCategoryMeta>,
);

export const DRUGS: Drug[] = [...formularyDrugs, ...ch5ExtraDrugs, ...pumpDrugs];

export const DRUG_MAP: Record<string, Drug> = DRUGS.reduce(
  (acc, drug) => {
    acc[drug.id] = drug;
    return acc;
  },
  {} as Record<string, Drug>,
);

if (Object.keys(DRUG_MAP).length !== DRUGS.length) {
  console.warn("[NightGuide] duplicate drug id detected");
}

export function getDrug(id: string): Drug | undefined {
  return DRUG_MAP[id];
}

export const DRUG_COUNT = DRUGS.length;
export const DRUG_CATEGORY_COUNT = new Set(DRUGS.map((drug) => drug.category)).size;
