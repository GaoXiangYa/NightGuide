export type CategoryId =
  | "emergency"
  | "cardio"
  | "resp"
  | "gi"
  | "neuro"
  | "electrolyte"
  | "endocrine"
  | "heme"
  | "support"
  | "general";

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  short: string;
  desc: string;
  color: string;
}

export interface OrderItem {
  /** 药品名 / 处置名 */
  name: string;
  /** 剂量、途径、频次 */
  detail?: string;
  /** 是否为“或”备选 */
  alt?: boolean;
}

export interface OrderGroup {
  title: string;
  note?: string;
  items: OrderItem[];
}

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "orders"; groups: OrderGroup[] }
  | { type: "alert"; tone: "danger" | "warn" | "info"; title?: string; text: string }
  | { type: "kv"; rows: { k: string; v: string }[] };

export interface TopicSection {
  id: string;
  title: string;
  blocks: Block[];
}

export interface TopicSource {
  /** 原书页码（非 PDF 页码），多段来源用「5–6 / 52–54」表示 */
  pages: string;
  chapter: string;
}

export interface Topic {
  id: string;
  title: string;
  subtitle: string;
  aliases: string[];
  /** 无声调全拼，用于 fashao / fs 这类输入 */
  pinyin?: string[];
  category: CategoryId;
  tags: string[];
  tldr: string;
  redFlags?: string[];
  sections: TopicSection[];
  source: TopicSource;
  related: string[];
  featured?: boolean;
}

export interface SearchHit {
  topic: Topic;
  score: number;
  matchedSection?: string;
  snippet: string;
  /** 仅正文命中（标题/别名未命中）时为 true */
  weak?: boolean;
}

export type DrugCategoryId =
  | "cardio"
  | "resp"
  | "gi"
  | "renal"
  | "endocrine"
  | "heme"
  | "neuro"
  | "infect"
  | "icu"
  | "uro"
  | "pump";

export interface DrugCategoryMeta {
  id: DrugCategoryId;
  label: string;
  short: string;
  desc: string;
  color: string;
}

export interface Drug {
  id: string;
  /** 通用名 */
  name: string;
  tradeNames?: string[];
  aliases: string[];
  pinyin?: string[];
  category: DrugCategoryId;
  /** 一句话适应证 */
  indication: string;
  /** 常用剂量/配置 */
  dose: string;
  notes?: string[];
  source: { pages: string; chapter: string };
}

export interface DrugHit {
  drug: Drug;
  score: number;
}
