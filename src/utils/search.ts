import type { SearchHit, Topic } from "@/types";

/**
 * 口语化查询归一化：
 * 「发烧怎么办」→「发热」；「拉肚子」→「腹泻」；「fashao」→ 拼音命中。
 * 只做一次同义词替换，避免「恶心呕吐」被二次替换成「恶心恶心呕吐」。
 */
const SYNONYMS: Record<string, string> = {
  // 先保护“规范名”，避免「过敏性休克」被「过敏」二次替换成「过敏性休克性休克」
  过敏性休克: "过敏性休克",
  低钾血症: "低钾血症",
  高钾血症: "高钾血症",
  低钠血症: "低钠血症",
  上消化道出血: "上消化道出血",
  失眠与镇静: "失眠与镇静",
  感染性休克: "感染性休克",
  低血容量性休克: "低血容量性休克",
  心源性休克: "心源性休克",
  高血糖: "高血糖",
  糖尿病酮症酸中毒: "高血糖",
  糖尿病高渗性昏迷: "高血糖",
  呼吸困难: "呼吸困难",
  心动过速: "心动过速",
  心动过缓: "心动过缓",
  发烧: "发热",
  高热: "发热",
  退烧: "发热",
  体温高: "发热",
  发热待查: "发热",
  血压高: "高血压",
  血压低: "低血压",
  胸口痛: "胸痛",
  心口痛: "胸痛",
  心前区痛: "胸痛",
  喘不上气: "呼吸困难",
  喘不过气: "呼吸困难",
  气短: "呼吸困难",
  憋气: "呼吸困难",
  气喘: "呼吸困难",
  意识不清: "意识改变",
  意识障碍: "意识改变",
  昏迷: "意识改变",
  叫不醒: "意识改变",
  谵妄: "意识改变",
  拉肚子: "腹泻",
  拉稀: "腹泻",
  恶心呕吐: "恶心呕吐",
  呕吐: "恶心呕吐",
  恶心: "恶心呕吐",
  咳血: "咯血",
  呕血: "上消化道出血",
  黑便: "上消化道出血",
  消化道出血: "上消化道出血",
  血钾低: "低钾血症",
  低钾: "低钾血症",
  血钾高: "高钾血症",
  高钾: "高钾血症",
  血钠低: "低钠血症",
  低钠: "低钠血症",
  血糖低: "低血糖",
  低血糖: "低血糖",
  血糖高: "高血糖",
  酮症酸中毒: "高血糖",
  dka: "高血糖",
  脓毒症: "感染性休克",
  败血症: "感染性休克",
  睡不着: "失眠与镇静",
  失眠: "失眠与镇静",
  镇静: "失眠与镇静",
  止痛: "疼痛",
  镇痛: "疼痛",
  心跳快: "心动过速",
  心慌: "心动过速",
  心悸: "心动过速",
  心跳慢: "心动过缓",
  没尿: "尿量减少",
  少尿: "尿量减少",
  无尿: "尿量减少",
  大便干: "便秘",
  头疼: "头痛",
  胃出血: "上消化道出血",
  过敏反应: "过敏性休克",
};

const QUESTION_WORDS =
  /(怎么办|怎么处理|如何处理|如何治疗|怎么治疗|用什么药|吃什么药|如何用药|咋办|咋整|怎么弄|怎么办啊|处理流程|处理|治疗|用药|请问|求助|病人|患者)/g;

const SYN_KEYS = Object.keys(SYNONYMS).sort((a, b) => b.length - a.length);
const SYN_RE = new RegExp(SYN_KEYS.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g");

export function stripPunct(input: string): string {
  return (input || "")
    .toLowerCase()
    .replace(/[\s\u3000，。,.!?！？、；;：:"'“”‘’()（）[\]【】<>《》·—\-_/\\|]/g, "")
    .trim();
}

export function normalizeQuery(raw: string): string {
  const cleaned = stripPunct(raw).replace(QUESTION_WORDS, "");
  if (!cleaned) return stripPunct(raw);
  return cleaned.replace(SYN_RE, (m) => SYNONYMS[m] ?? m);
}

function bigrams(input: string): string[] {
  if (input.length <= 1) return input ? [input] : [];
  const out: string[] = [];
  for (let i = 0; i < input.length - 1; i++) out.push(input.slice(i, i + 2));
  return Array.from(new Set(out));
}

const bodyCache = new WeakMap<Topic, string>();

export function topicBody(topic: Topic): string {
  const cached = bodyCache.get(topic);
  if (cached) return cached;
  const parts: string[] = [topic.title, topic.subtitle, topic.tldr, ...topic.aliases, ...topic.tags];
  for (const section of topic.sections) {
    parts.push(section.title);
    for (const block of section.blocks) {
      if (block.type === "p") parts.push(block.text);
      else if (block.type === "list") parts.push(...block.items);
      else if (block.type === "steps") parts.push(...block.items.map((s) => `${s.title} ${s.text}`));
      else if (block.type === "alert") parts.push(block.text);
      else if (block.type === "kv") parts.push(...block.rows.map((r) => `${r.k} ${r.v}`));
      else if (block.type === "orders") {
        for (const g of block.groups) {
          parts.push(g.title, g.note ?? "");
          for (const item of g.items) parts.push(`${item.name} ${item.detail ?? ""}`);
        }
      }
    }
  }
  const body = parts.filter(Boolean).join(" ");
  bodyCache.set(topic, body);
  return body;
}

const proseCache = new WeakMap<Topic, string>();

function topicProse(topic: Topic): string {
  const cached = proseCache.get(topic);
  if (cached) return cached;
  const parts: string[] = [topic.tldr];
  for (const section of topic.sections) {
    parts.push(section.title);
    for (const block of section.blocks) {
      if (block.type === "p") parts.push(block.text);
      else if (block.type === "list") parts.push(...block.items);
      else if (block.type === "steps") parts.push(...block.items.map((s) => `${s.title}：${s.text}`));
      else if (block.type === "alert") parts.push(block.text);
      else if (block.type === "kv") parts.push(...block.rows.map((r) => `${r.k}：${r.v}`));
      else if (block.type === "orders") {
        for (const group of block.groups) {
          parts.push(group.title);
          for (const item of group.items) parts.push(`${item.name} ${item.detail ?? ""}`);
        }
      }
    }
  }
  const prose = parts.filter(Boolean).join("。");
  proseCache.set(topic, prose);
  return prose;
}

function truncate(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max)}…` : clean;
}

function makeSnippet(topic: Topic, q: string, strong: boolean): string {
  if (strong) return truncate(topic.tldr, 118);
  const prose = topicProse(topic);
  let index = q ? prose.indexOf(q) : -1;
  if (index < 0) {
    for (const alias of topic.aliases) {
      const i = prose.indexOf(alias);
      if (i >= 0) {
        index = i;
        break;
      }
    }
  }
  if (index < 0) return truncate(topic.tldr, 118);
  const start = Math.max(0, index - 36);
  const end = Math.min(prose.length, index + q.length + 66);
  let text = prose.slice(start, end).replace(/\s+/g, " ").trim();
  if (start > 0) text = `…${text}`;
  if (end < prose.length) text = `${text}…`;
  return text;
}

function findMatchedSection(topic: Topic, q: string, grams: string[]): string | undefined {
  let best: { title: string; score: number } | undefined;
  for (const section of topic.sections) {
    const text =
      section.title +
      section.blocks
        .map((b) => {
          if (b.type === "p") return b.text;
          if (b.type === "list") return b.items.join(" ");
          if (b.type === "steps") return b.items.map((s) => `${s.title} ${s.text}`).join(" ");
          if (b.type === "alert") return b.text;
          if (b.type === "kv") return b.rows.map((r) => `${r.k} ${r.v}`).join(" ");
          return b.groups.map((g) => `${g.title} ${g.items.map((i) => `${i.name} ${i.detail ?? ""}`).join(" ")}`).join(" ");
        })
        .join(" ");
    let score = 0;
    if (section.title.includes(q)) score += 10;
    for (const g of grams) if (text.includes(g)) score += 1;
    if (!best || score > best.score) best = { title: section.title, score };
  }
  return best && best.score > 1 ? best.title : undefined;
}

export function searchTopics(topics: Topic[], rawQuery: string, category?: string): SearchHit[] {
  const raw = stripPunct(rawQuery);
  if (!raw) return [];
  const q = normalizeQuery(raw);
  if (!q) return [];
  const grams = bigrams(q);
  const isLatin = /^[a-z0-9]+$/.test(q);

  function collect(minScore: number, weakOnly: boolean): SearchHit[] {
    const hits: SearchHit[] = [];
    for (const topic of topics) {
      if (category && topic.category !== category) continue;
      const title = stripPunct(topic.title);
      const aliases = topic.aliases.map(stripPunct);
      const tags = topic.tags.map(stripPunct);
      const body = topicBody(topic);
      let score = 0;
      let strong = false;

      if (title === q) {
        score += 140;
        strong = true;
      } else if (title.startsWith(q)) {
        score += 90;
        strong = true;
      } else if (title.includes(q)) {
        score += 64;
        strong = true;
      }

      if (aliases.includes(q)) {
        score += 120;
        strong = true;
      } else if (aliases.some((a) => a.includes(q))) {
        score += 52;
        strong = true;
      }

      if (tags.some((t) => t.includes(q))) score += 10;
      if (topic.tldr.includes(q)) score += 10;

      if (isLatin) {
        for (const p of topic.pinyin ?? []) {
          if (p === q) {
            score += 110;
            strong = true;
          } else if (p.startsWith(q)) {
            score += 70;
            strong = true;
          } else if (p.includes(q)) {
            score += 25;
          }
        }
      }

      if (body.includes(q)) score += 8;
      for (const g of grams) {
        if (title.includes(g)) score += 6;
        if (aliases.some((a) => a.includes(g))) score += 4;
        if (body.includes(g)) score += 1.2;
      }

      if (topic.featured) score += 2;
      if (weakOnly && strong) continue;
      if (!weakOnly && !strong) continue;

      if (score >= minScore) {
        hits.push({
          topic,
          score,
          snippet: makeSnippet(topic, q, strong),
          matchedSection: strong ? undefined : findMatchedSection(topic, q, grams),
          weak: !strong,
        });
      }
    }
    return hits.sort((a, b) => b.score - a.score || a.topic.title.localeCompare(b.topic.title, "zh"));
  }

  // 第一层：标题/别名/拼音命中，避免正文里的“发热”把腹泻、头痛都带出来。
  const primary = collect(30, false);
  if (primary.length) return primary;

  // 第二层：正文命中（例如搜“乳酸”“低镁”），只返回前 5 条并标记为“正文相关”。
  return collect(6, true).slice(0, 5);
}

export const HOT_QUERIES = [
  "发烧怎么办",
  "血压高",
  "低钾",
  "胸痛",
  "呼吸困难",
  "意识改变",
  "上消化道出血",
  "过敏",
];

export const SEARCH_EXAMPLES = ["发烧", "拉肚子", "喘不上气", "血钾高", "睡不着", "fashao"];

export function splitHighlight(text: string, terms: string[]): { text: string; hit: boolean }[] {
  const valid = Array.from(new Set(terms.filter((t) => t && t.length > 0))).sort((a, b) => b.length - a.length);
  if (!valid.length || !text) return [{ text, hit: false }];
  const re = new RegExp(valid.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "gi");
  const parts: { text: string; hit: boolean }[] = [];
  let last = 0;
  for (const match of text.matchAll(re)) {
    const index = match.index ?? 0;
    if (index > last) parts.push({ text: text.slice(last, index), hit: false });
    parts.push({ text: match[0], hit: true });
    last = index + match[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last), hit: false });
  return parts.length ? parts : [{ text, hit: false }];
}
