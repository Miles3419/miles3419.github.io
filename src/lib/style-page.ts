// 二级页的公共取数逻辑：读一个风格、算出序号 / 总数 / 下一个、
// 并把 markdown 正文渲染成 <Content />。
// 抽出来是为了让四个风格页各自只 import 自己的组件——那样每页只会加载
// 自己那份 CSS（约 20KB），而不是四个组件合计 69KB。
import { getCollection, render } from 'astro:content';

export async function loadStyle(id: string) {
  const all = (await getCollection('styles')).sort((a, b) => a.data.order - b.data.order);
  const entry = all.find((s) => s.id === id);
  if (!entry) throw new Error(`找不到风格：${id}`);

  const index = all.indexOf(entry);
  const next = all[(index + 1) % all.length];
  const { Content } = await render(entry);

  return {
    data: entry.data,
    index,
    total: all.length,
    nextId: next.id,
    Content,
  };
}

/** 四个有独立视觉的风格，各自有专门的页面文件 */
export const DEDICATED = ['bauhaus', 'swiss-international', 'y2k', 'brutalism'];
