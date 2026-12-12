// 用 ComfyUI 的 MOSS-Image 跑四个风格 × 每风格两张图。
// 用法：node scripts/moss-gen.mjs [端口]
// 产物：public/img/gen/<style>-<id>.png
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const PORT = process.argv[2] || '8189';
const BASE = `http://127.0.0.1:${PORT}`;
const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const OUT_DIR = join(ROOT, 'public', 'img', 'gen');
const WF = 'D:/minimax工作区/ComfyUI_MOSS-Image_文生图工作流_API格式.json';
const LIB = join(ROOT, 'src', 'data', 'moss-prompts.json');

mkdirSync(OUT_DIR, { recursive: true });

const wf = JSON.parse(readFileSync(WF, 'utf8'));
const lib = JSON.parse(readFileSync(LIB, 'utf8'));

// 每个风格挑两张：一张“海报/字体类”，一张“场景/物件类”
const PICKS = ['Y2K-1', 'Y2K-3', 'BR-1', 'BR-3', 'CH-1', 'CH-4', 'BA-1', 'BA-4'];
const styleSlug = {
  Y2K: 'y2k',
  Brutalism: 'brutal',
  'Swiss International Style': 'swiss',
  Bauhaus: 'bauhaus',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function queue(p) {
  const g = structuredClone(wf);
  g['4'].inputs.text = p.prompt;
  g['5'].inputs.text = 'blurry, low quality, watermark, garbled text, deformed hands, extra fingers';
  g['6'].inputs.width = p.width;
  g['6'].inputs.height = p.height;
  g['8'].inputs.steps = p.steps;
  g['8'].inputs.cfg = p.cfg;
  g['8'].inputs.seed = Math.floor(Math.random() * 1e12);
  const name = `${styleSlug[p.style]}-${p.id}`;
  g['10'].inputs.filename_prefix = name;

  const res = await fetch(`${BASE}/prompt`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: g, client_id: 'dsh-moss' }),
  });
  if (!res.ok) throw new Error(`queue 失败 ${res.status}: ${await res.text()}`);
  return { id: (await res.json()).prompt_id, name };
}

async function waitFor(id) {
  for (let i = 0; i < 600; i++) {
    const r = await fetch(`${BASE}/history/${id}`);
    const h = await r.json();
    if (h[id] && h[id].outputs && Object.keys(h[id].outputs).length) return h[id];
    const q = await (await fetch(`${BASE}/queue`)).json();
    const busy = (q.queue_running || []).concat(q.queue_pending || []).some((x) => x[1] === id);
    if (!busy && i > 3) throw new Error('任务不在队列里，可能已失败');
    await sleep(2000);
  }
  throw new Error('超时');
}

async function download(img, name) {
  const u = `${BASE}/view?filename=${encodeURIComponent(img.filename)}&subfolder=${encodeURIComponent(img.subfolder || '')}&type=${img.type || 'output'}`;
  const buf = Buffer.from(await (await fetch(u)).arrayBuffer());
  const file = join(OUT_DIR, `${name}.png`);
  writeFileSync(file, buf);
  return { file, kb: Math.round(buf.length / 1024) };
}

const list = PICKS.map((id) => lib.prompts.find((x) => x.id === id)).filter(Boolean);
console.log(`共 ${list.length} 张，输出到 ${OUT_DIR}\n`);

const t0 = Date.now();
for (const p of list) {
  const started = Date.now();
  const { id, name } = await queue(p);
  process.stdout.write(`[${p.id}] ${p.use} · ${p.width}×${p.height} · ${p.steps} 步 … `);
  const hist = await waitFor(id);
  const node = Object.keys(hist.outputs).find((k) => hist.outputs[k].images);
  const img = hist.outputs[node].images[0];
  const { kb } = await download(img, name);
  console.log(`完成 ${((Date.now() - started) / 1000).toFixed(0)}s / ${kb} KB → ${name}.png`);
}

console.log(`\n全部完成，用时 ${((Date.now() - t0) / 60000).toFixed(1)} 分钟`);
