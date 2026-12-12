// 一次性把「MOSS-Image 提示词」区块插进四个风格组件：
//  1) frontmatter 里加 import + const
//  2) 在 ticker / marquee 之前插入标记
//  3) 在 </style> 前追加该页风格的 CSS
import { readFileSync, writeFileSync } from 'node:fs';

const DIR = 'src/components/pages/';

const blocks = {
  Swiss: {
    visual: 'swiss',
    anchor: '    <div class="row">\n      <div class="ticker">',
    markup: `    <div class="row">
      <section class="mod prompts">
        <h2 class="mod__head"><span class="cn">提示词</span><span class="en">Prompts</span></h2>
        <ol class="pmt">
          {prompts.map((p, i) => (
            <li>
              <details>
                <summary>
                  <span class="pmt__no">{p.id}</span>
                  <span class="pmt__use">{p.use}</span>
                  <span class="pmt__title">{p.title}</span>
                  <span class="pmt__meta">{sizing(p)}</span>
                </summary>
                <p class="pmt__body">{p.prompt}</p>
              </details>
            </li>
          ))}
        </ol>
      </section>
    </div>

`,
    css: `
  /* ---------- 提示词 ---------- */
  .prompts { grid-column: 1 / 13; }

  .pmt { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--ink); }

  .pmt li { border-bottom: 1px solid var(--line); }

  .pmt summary {
    display: grid;
    grid-template-columns: 58px 96px minmax(0, 1fr) 200px;
    gap: 14px;
    align-items: baseline;
    padding: 9px 0;
    cursor: pointer;
    list-style: none;
  }

  .pmt summary::-webkit-details-marker { display: none; }
  .pmt summary:hover .pmt__title { color: var(--red); }

  .pmt__no { font-family: var(--mono); font-size: 10px; letter-spacing: 0.1em; color: var(--red); }
  .pmt__use { font-family: var(--mono); font-size: 10.5px; letter-spacing: 0.1em; color: var(--grey); }
  .pmt__title { font-size: 14px; letter-spacing: 0.01em; }
  .pmt__meta { font-family: var(--mono); font-size: 10px; color: var(--grey); text-align: right; }

  .pmt__body {
    margin: 0 0 12px 168px;
    padding: 10px 12px;
    background: var(--light);
    border-left: 2px solid var(--red);
    font-family: var(--mono);
    font-size: 11.5px;
    line-height: 1.75;
    color: #33302a;
  }
`,
  },

  Bauhaus: {
    visual: 'bauhaus',
    anchor: '    <div class="ticker">',
    markup: `    <section class="block prompts">
      <h2 class="block__head"><span class="sq" style="background:var(--blue);"></span><span class="cn">提示词</span><span class="en">Prompts</span></h2>
      <ol class="pmt">
        {prompts.map((p, i) => (
          <li>
            <details>
              <summary>
                <span class="pmt__no">{p.id}</span>
                <span class="pmt__use">{p.use}</span>
                <span class="pmt__title">{p.title}</span>
                <span class="pmt__meta">{sizing(p)}</span>
              </summary>
              <p class="pmt__body">{p.prompt}</p>
            </details>
          </li>
        ))}
      </ol>
    </section>

`,
    css: `
  /* ---------- 提示词 ---------- */
  .prompts { margin-bottom: 0; }

  .pmt { margin: 0; padding: 0; list-style: none; }

  .pmt li { border-bottom: 1px solid var(--rule); }

  .pmt summary {
    display: grid;
    grid-template-columns: 62px 104px minmax(0, 1fr) 190px;
    gap: 12px;
    align-items: baseline;
    padding: 9px 12px;
    cursor: pointer;
    list-style: none;
  }

  .pmt summary::-webkit-details-marker { display: none; }
  .pmt summary:hover { background: rgba(0, 0, 0, 0.035); }
  .pmt summary:hover .pmt__title { color: var(--red); }

  .pmt__no { font-family: var(--mono); font-size: 10px; letter-spacing: 0.1em; color: var(--red); }
  .pmt__use { font-family: var(--mono); font-size: 10.5px; letter-spacing: 0.08em; color: #6b645c; }
  .pmt__title { font-size: 14px; }
  .pmt__meta { font-family: var(--mono); font-size: 10px; color: #6b645c; text-align: right; }

  .pmt__body {
    margin: 0 12px 12px 12px;
    padding: 10px 12px;
    background: #efece4;
    border-left: 3px solid var(--blue);
    font-family: var(--mono);
    font-size: 11.5px;
    line-height: 1.75;
    color: #33302a;
  }
`,
  },

  Y2k: {
    visual: 'y2k',
    anchor: '    <div class="ticker">',
    markup: `    <section class="prompts-row">
      <section class="panel frost prompts">
        <h2 class="panel__head"><span class="cn">提示词</span><span class="en">Prompts</span></h2>
        <ol class="pmt">
          {prompts.map((p, i) => (
            <li>
              <details>
                <summary>
                  <span class="pmt__no">{p.id}</span>
                  <span class="pmt__use">{p.use}</span>
                  <span class="pmt__title">{p.title}</span>
                  <span class="pmt__meta">{sizing(p)}</span>
                </summary>
                <p class="pmt__body">{p.prompt}</p>
              </details>
            </li>
          ))}
        </ol>
      </section>
    </section>

`,
    css: `
  /* ---------- 提示词 ---------- */
  .prompts-row {
    display: grid;
    grid-template-columns: 1fr;
    margin-bottom: 18px;
  }

  .pmt { margin: 0; padding: 0; list-style: none; }

  .pmt li { border-bottom: 1px solid rgba(212, 255, 0, 0.16); }
  .pmt li:first-child { border-top: 1px solid rgba(212, 255, 0, 0.16); }

  .pmt summary {
    display: grid;
    grid-template-columns: 64px 104px minmax(0, 1fr) 200px;
    gap: 14px;
    align-items: baseline;
    padding: 9px 2px;
    cursor: pointer;
    list-style: none;
  }

  .pmt summary::-webkit-details-marker { display: none; }
  .pmt summary:hover .pmt__title { color: #d4ff00; }

  .pmt__no { font-family: var(--mono); font-size: 10px; letter-spacing: 0.14em; color: #d4ff00; }
  .pmt__use { font-family: var(--mono); font-size: 10.5px; letter-spacing: 0.06em; color: var(--dim); }
  .pmt__title { font-size: 14px; color: var(--txt); }
  .pmt__meta { font-family: var(--mono); font-size: 10px; color: var(--dim); text-align: right; }

  .pmt__body {
    margin: 0 0 12px 182px;
    padding: 11px 13px;
    background: rgba(0, 0, 0, 0.55);
    border-left: 2px solid #d4ff00;
    border-radius: 0 4px 4px 0;
    font-family: var(--mono);
    font-size: 11.5px;
    line-height: 1.8;
    color: #e8f2cf;
  }
`,
  },

  Brutal: {
    visual: 'brutal',
    anchor: '    <div class="marquee">',
    markup: `    <section class="module prompts">
      <h2 class="module__head">
        <span class="idx">05</span><span class="cn">提示词</span><span class="idx">PROMPTS</span>
      </h2>
      <div class="module__body">
        <ol class="pmt">
          {prompts.map((p, i) => (
            <li>
              <details>
                <summary>
                  <span class="pmt__no">{p.id}</span>
                  <span class="pmt__use">{p.use}</span>
                  <span class="pmt__title">{p.title}</span>
                  <span class="pmt__meta">{sizing(p)}</span>
                </summary>
                <p class="pmt__body">{p.prompt}</p>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>

`,
    css: `
  /* ---------- 提示词 ---------- */
  .module.prompts { margin-top: 14px; }

  .pmt { margin: 0; padding: 0; list-style: none; }

  .pmt li { border-bottom: 1px solid var(--hair); }

  .pmt summary {
    display: grid;
    grid-template-columns: 66px 110px minmax(0, 1fr) 200px;
    gap: 14px;
    align-items: baseline;
    padding: 8px 0;
    cursor: pointer;
    list-style: none;
  }

  .pmt summary::-webkit-details-marker { display: none; }
  .pmt summary:hover .pmt__title { color: var(--accent); }

  .pmt__no { font-family: var(--mono); font-size: 10px; letter-spacing: 0.14em; color: var(--accent); font-weight: 700; }
  .pmt__use { font-family: var(--mono); font-size: 10.5px; letter-spacing: 0.06em; color: var(--ink-dim); }
  .pmt__title { font-size: 14px; color: var(--ink); }
  .pmt__meta { font-family: var(--mono); font-size: 10px; color: var(--ink-dim); text-align: right; }

  .pmt__body {
    margin: 0 0 12px 190px;
    padding: 10px 12px;
    background: #0d0d0d;
    border-left: 3px solid var(--accent);
    font-family: var(--mono);
    font-size: 11.5px;
    line-height: 1.8;
    color: #d9d6cf;
  }
`,
  },
};

let report = [];

for (const [file, spec] of Object.entries(blocks)) {
  const path = DIR + file + '.astro';
  let src = readFileSync(path, 'utf8');

  if (src.includes('class="pmt"')) {
    report.push(`${file}: 已有提示词区块，跳过`);
    continue;
  }

  // 1) frontmatter：插在结束的 --- 之前
  const fmEnd = src.indexOf('\n---', 3);
  if (fmEnd < 0) throw new Error(file + ' 找不到 frontmatter 结束');
  const fmEol = src.includes('\r\n') ? '\r\n' : '\n';
  const inject =
    `import { promptsFor, sizing } from '../../lib/prompts';` + fmEol +
    fmEol + `const prompts = promptsFor('${spec.visual}');` + fmEol;
  src = src.slice(0, fmEnd) + '\n' + inject + src.slice(fmEnd);

  // 2) 标记（按文件实际的换行符匹配，避免 CRLF 锚点失配）
  const eol = src.includes('\r\n') ? '\r\n' : '\n';
  const anchor = spec.anchor.replace(/\n/g, eol);
  const markup = spec.markup.replace(/\n/g, eol);
  if (!src.includes(anchor)) throw new Error(file + ' 锚点未命中');
  src = src.replace(anchor, markup + anchor);

  // 3) CSS
  const styleEnd = src.lastIndexOf('</style>');
  if (styleEnd < 0) throw new Error(file + ' 找不到 </style>');
  src = src.slice(0, styleEnd) + spec.css + '\n' + src.slice(styleEnd);

  writeFileSync(path, src, 'utf8');
  report.push(`${file}: 已插入（${spec.markup.split('\n').length} 行标记）`);
}

console.log(report.join('\n'));
