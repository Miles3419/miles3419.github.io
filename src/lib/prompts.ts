// 读取 MOSS-Image 提示词库，按本站的 visual 名取对应风格的提示词。
// 数据源：src/data/moss-prompts.json（原始文件 D:\minimax工作区\MOSS-Image_提示词库.json）
import library from '../data/moss-prompts.json';

export interface MossPrompt {
  id: string;
  style: string;
  style_cn: string;
  use: string;
  title: string;
  width: number;
  height: number;
  steps: number;
  cfg: number;
  prompt: string;
}

/** 本站的 visual 名 → 提示词库里的 style 名 */
const STYLE_MAP: Record<string, string> = {
  brutal: 'Brutalism',
  bauhaus: 'Bauhaus',
  swiss: 'Swiss International Style',
  y2k: 'Y2K',
};

export function promptsFor(visual: string): MossPrompt[] {
  const key = STYLE_MAP[visual];
  if (!key) return [];
  return (library.prompts as MossPrompt[]).filter((p) => p.style === key);
}

export function sizing(p: MossPrompt): string {
  return `${p.width}×${p.height} · ${p.steps} steps · CFG ${p.cfg}`;
}