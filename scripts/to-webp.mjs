// 把四个风格目录里的海报 JPG 转成 WebP（更小，国内加载更快）
// 用法：node scripts/to-webp.mjs
import sharp from 'sharp';
import { readdir, stat, unlink } from 'node:fs/promises';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const DIRS = ['brutal', 'bauhaus', 'swiss', 'y2k'];

let before = 0;
let after = 0;

for (const d of DIRS) {
  const dir = join(ROOT, 'public', 'img', d);
  const files = (await readdir(dir)).filter((f) => f.endsWith('.jpg'));
  for (const f of files) {
    const src = join(dir, f);
    const out = src.replace(/\.jpg$/, '.webp');
    const b = (await stat(src)).size;
    await sharp(src).resize({ width: 640, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
    const a = (await stat(out)).size;
    before += b;
    after += a;
    console.log(`${d}/${f.padEnd(18)} ${String(Math.round(b / 1024)).padStart(4)} KB → ${String(Math.round(a / 1024)).padStart(4)} KB webp`);
  }
}

console.log(`\n合计 ${Math.round(before / 1024)} KB → ${Math.round(after / 1024)} KB（省 ${Math.round((1 - after / before) * 100)}%）`);
console.log('JPG 原文件先保留，确认页面无问题后再手动删除。');
