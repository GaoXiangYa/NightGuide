import type { Drug, DrugHit } from "@/types";
import { stripPunct } from "./search";

/**
 * 药物检索：药名/商品名/别名/拼音/适应证/剂量全文。
 * 与症状检索分开，避免把“发热”与“退热药”混在一起。
 */
export function searchDrugs(drugs: Drug[], rawQuery: string, category?: string): DrugHit[] {
  const q = stripPunct(rawQuery);
  if (!q) return [];
  const isLatin = /^[a-z0-9]+$/.test(q);
  const hits: DrugHit[] = [];

  for (const drug of drugs) {
    if (category && drug.category !== category) continue;
    const name = stripPunct(drug.name);
    const trades = (drug.tradeNames ?? []).map(stripPunct);
    const aliases = drug.aliases.map(stripPunct);
    let score = 0;

    if (name === q) score += 140;
    else if (name.startsWith(q)) score += 95;
    else if (name.includes(q)) score += 65;

    if (trades.includes(q)) score += 120;
    else if (trades.some((t) => t.includes(q))) score += 45;

    if (aliases.includes(q)) score += 110;
    else if (aliases.some((a) => a.includes(q))) score += 40;

    if (drug.indication.includes(q)) score += 18;
    if (drug.dose.includes(q)) score += 10;

    if (isLatin) {
      for (const p of drug.pinyin ?? []) {
        if (p === q) score += 110;
        else if (p.startsWith(q)) score += 65;
        else if (p.includes(q)) score += 20;
      }
    }

    // 中文双字片段兜底，避免“胺碘”搜不到“胺碘酮”
    if (q.length >= 2) {
      for (let i = 0; i < q.length - 1; i++) {
        const gram = q.slice(i, i + 2);
        if (name.includes(gram)) score += 8;
        if (aliases.some((a) => a.includes(gram))) score += 4;
      }
    }

    if (score >= 24) hits.push({ drug, score });
  }

  return hits.sort((a, b) => b.score - a.score || a.drug.name.localeCompare(b.drug.name, "zh"));
}
