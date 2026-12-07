import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 内容模型：一个风格 = 一个 markdown 文件。
// 这里定义的字段就是"契约"——写错字段名、少写必填项，构建时直接报错，
// 不会等到页面上才发现缺一块。
const styles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/styles' }),
  schema: z.object({
    name: z.string(), // 中文名
    nameEn: z.string(), // 英文名（排版用）
    era: z.string(), // 活跃年代
    origin: z.string(), // 发源地 / 代表人物语境
    tagline: z.string(), // 一句话概括，卡片上显示
    visual: z
      .enum(['editorial', 'bauhaus', 'swiss', 'y2k', 'brutal'])
      .default('editorial'), // 这个风格自己的"视觉系统"，决定详情页长什么样
    palette: z
      .array(
        z.object({
          hex: z.string().regex(/^#[0-9a-fA-F]{6}$/),
          name: z.string(),
        })
      )
      .min(3), // 至少 3 个颜色，否则不算"色板"
    fonts: z.array(z.string()).min(1),
    traits: z.array(z.string()).min(3), // 可识别的形式特征
    refs: z.array(z.string()).default([]), // 代表作 / 参考
    order: z.number().default(99), // 首页排序
  }),
});

export const collections = { styles };
