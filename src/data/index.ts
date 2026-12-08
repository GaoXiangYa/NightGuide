import type { Topic } from "@/types";
import { generalTopics } from "./topics/general";
import { emergencyTopics } from "./topics/emergency";
import { cardioTopics } from "./topics/cardio";
import { respTopics } from "./topics/resp";
import { giTopics } from "./topics/gi";
import { neuroTopics } from "./topics/neuro";
import { electrolyteTopics } from "./topics/electrolyte";
import { endocrineTopics } from "./topics/endocrine";
import { hemeTopics } from "./topics/heme";
import { otherTopics } from "./topics/other";

export const TOPICS: Topic[] = [
  ...generalTopics,
  ...emergencyTopics,
  ...cardioTopics,
  ...respTopics,
  ...giTopics,
  ...neuroTopics,
  ...electrolyteTopics,
  ...endocrineTopics,
  ...hemeTopics,
  ...otherTopics,
];

export const TOPIC_MAP: Record<string, Topic> = TOPICS.reduce(
  (acc, topic) => {
    acc[topic.id] = topic;
    return acc;
  },
  {} as Record<string, Topic>,
);

if (Object.keys(TOPIC_MAP).length !== TOPICS.length) {
  console.warn("[NightGuide] duplicate topic id detected");
}

export const FEATURED_IDS = [
  "fever",
  "hypertension",
  "low-bp",
  "chest-pain",
  "dyspnea",
  "altered-mental",
];

export function getTopic(id: string): Topic | undefined {
  return TOPIC_MAP[id];
}

export function getTopicsByCategory(category: string): Topic[] {
  return TOPICS.filter((topic) => topic.category === category);
}

export const TOPIC_COUNT = TOPICS.length;
export const CATEGORY_COUNT = new Set(TOPICS.map((topic) => topic.category)).size;
