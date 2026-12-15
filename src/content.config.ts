import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const heroes = defineCollection({
  loader: glob({ base: "./src/content/heroes", pattern: "**/*.md" }),
  schema: z.object({
    name: z.string(),
    nickname: z.string().optional(),
    category: z.enum(["网络反诈", "消费打假", "调查揭露", "公益互助", "网络安全", "社区守护", "其他"]).default("其他"),
    description: z.string(),
    avatar: z.string().optional(),
    avatarAlt: z.string().optional(),
    activeYears: z.string().optional(),
    location: z.string().optional(),
    relatedHeroes: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false)
  })
});

const events = defineCollection({
  loader: glob({ base: "./src/content/events", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    date: z.string().optional(),
    category: z.string().default("事件记录"),
    summary: z.string(),
    participants: z.array(z.string()).default([]),
    draft: z.boolean().default(false)
  })
});

export const collections = { heroes, events };
