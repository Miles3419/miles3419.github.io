# 美学风格分享站

把「美」拆成可以抄的参数：一种风格长什么样、由哪几个参数构成、怎么复现。
每种风格一页，内容全部来自 markdown，加一种风格 = 加一个文件。

---

## 一、跑起来

```bash
cd aesthetic-site
npm install          # 第一次
npm run dev          # 开发：http://127.0.0.1:4321
npm run build        # 构建：产物在 dist/
npm run preview      # 预览构建产物
```

---

## 二、页面结构

```
/                              一级页：介绍这个站（怎么用、目录、关于）
/styles/                       风格库：四宫格，每格是那个风格自己的视觉语言
/styles/bauhaus/               二级页：包豪斯
/styles/swiss-international/   二级页：瑞士国际主义
/styles/y2k/                   二级页：Y2K 千禧未来
/styles/brutalism/             二级页：粗野主义
```

**站头是吸顶的**，右上角常驻「风格库 / 关于」，任何页面都能随时跳回选风格。

---

## 三、加一种新风格（三步）

### 第 1 步：新建内容文件

`src/content/styles/你的slug.md`（slug 就是网址最后一段，用英文小写连字符）：

```md
---
name: 孟菲斯
nameEn: Memphis
era: 1981–1988
origin: 意大利 · 米兰
tagline: 反规则，把装饰重新放回桌面
visual: bauhaus            # 见下面「visual 取值」
palette:
  - { hex: '#F5F3EF', name: 石灰白 }
  - { hex: '#D62828', name: 孟菲斯红 }
  - { hex: '#1B4D9B', name: 普鲁士蓝 }
fonts:
  - Bodoni；中文替代：思源宋体
traits:
  - 不对称、故意错位
  - 高饱和撞色 + 黑白格
  - 装饰性图案重新合法
  - 几何与手绘混用
refs:
  - Memphis Group 1981 首展
order: 5
---

正文（markdown）。这一段会渲染成二级页的「简介」，建议四段：
① 它是什么、怎么来的
② 怎么认出来
③ 怎么用
④ 容易翻车的地方
```

**字段说明**

| 字段 | 必填 | 说明 |
|---|---|---|
| `name` / `nameEn` | ✅ | 中文名 / 英文名 |
| `era` / `origin` | ✅ | 年代 / 发源地，会显示在标题区与规格表 |
| `tagline` | ✅ | 一句话定位（不超过 20 字最好） |
| `visual` | ✅ | 用哪套视觉，见下表 |
| `palette` | ✅ | 至少 3 个色块，`hex` 必须写 `#RRGGBB` |
| `fonts` | ✅ | 至少 1 条字体建议（含中文替代） |
| `traits` | ✅ | 至少 3 条形式特征，二级页会自动编号 |
| `refs` | 可选 | 代表作 |
| `order` | ✅ | 排序号，决定首页目录顺序和「下一件」 |

`visual` 现在有四个取值：`bauhaus` / `swiss` / `y2k` / `brutal`。
**新风格先用现成的其中一个**，页面就能跑起来；想要它有自己的版式，见第 3 步。

### 第 2 步：给它一张封面图（可选）

1. 图片放到 `public/img/<slug>/ref-1.jpg`（横构图或 3:4 竖构图都行）
2. 打开 `src/pages/styles/index.astro`，在顶部 `cover` 对象里加一行：

```ts
const cover = {
  // ...
  memphis: { img: '/img/memphis/ref-1.jpg', alt: '孟菲斯展览海报' },
};
```

不加快封面图也能跑，只是四宫格里那一格没有图。

### 第 3 步（可选）：给它独立的版式

如果新风格需要和其他四个不一样的骨架，做两件事：

1. 新建 `src/components/pages/Memphis.astro`（可以复制一个现成的改）
2. 在 `src/pages/styles/[slug].astro` 里加一个分支：

```astro
{
  visual === 'memphis' ? (
    <Memphis name={name} ... >
      <Content />
    </Memphis>
  ) : visual === 'y2k' ? (
    // ...原有分支
```

同时在 `src/content.config.ts` 的 `visual` 枚举里加上 `'memphis'`。

---

## 四、改视觉 / 改颜色

- 全站基础变量（纸色、墨色、字体、间距）：`src/styles/tokens.css`
- 每个风格的主题覆盖（`[data-visual="xxx"]` 开头）：`src/styles/themes.css`
- 站头站脚：`src/layouts/Base.astro` + `src/styles/base.css`

---

## 五、几个必须知道的坑

### 1. 改了 `.astro` 里的样式没生效 → 重启 dev server

```bash
# Ctrl+C 停掉，然后
rm -rf .astro          # 删缓存（Windows: rmdir /s /q .astro）
npm run dev
```

Astro 的 scoped CSS 在文件被外部工具（脚本、编辑器批量替换）改动后经常不重新编译，
**改完样式页面没变化，先重启，再怀疑代码**。

### 2. `git checkout -- 文件` 会撤销该文件的全部未提交改动

不是「撤销上一步」，是「回到上次提交」。改到一半的文件会被整份改回去。

```bash
git status                 # 先看改了什么
git diff 文件名             # 看具体改动
git checkout -- 文件名      # 确认要丢弃才执行
```

### 3. 图片版权

`public/img/` 下的例图多是设计师原作（魏因加特、卡森、鲁德尼克等），
**仅作教学引用**。要商用必须换成自己拍的或取得授权的素材，否则是侵权。

### 4. 图片别太大

单张控制在 **300KB 以内**、宽度 **900px 左右**就够。
图片总量到 MB 级时，滚动会开始卡（尤其 Y2K 那种带颗粒和发光的页面）。

---

## 六、上线

1. 把 `astro.config.mjs` 里的 `site` 改成真实域名
2. `npm run build`，把 `dist/` 部署到任意静态托管（Vercel / Cloudflare Pages / Netlify）
3. 托管平台填：构建命令 `npm run build`，输出目录 `dist`

---

## 七、目录速查

```
src/
  content/styles/*.md        每种风格一个文件（内容唯一来源）
  content.config.ts          内容字段的校验规则
  layouts/Base.astro         全站外壳：站头、站脚、注入主题
  pages/index.astro          一级页（介绍站）
  pages/styles/index.astro   风格库（四宫格）
  pages/styles/[slug].astro  二级页分发器：按 visual 选择模板
  components/pages/*.astro   四个独立模板（Brutal / Bauhaus / Swiss / Y2k）
  styles/tokens.css          设计变量
  styles/base.css            重置 + 站头站脚
  styles/themes.css          每个风格的覆盖样式
public/
  img/<style>/               各风格例图
  design/                    MiniMax 出的原始设计稿与 HTML（存档，不参与构建）
```

---

## 部署到 Cloudflare Pages

本项目是纯静态站，构建命令 `npm run build`，输出目录 `dist`。

1. 登录 https://dash.cloudflare.com/ → 左侧 **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. 授权 GitHub，选中仓库 `Miles3419/-`
3. 构建配置填：

   | 字段 | 值 |
   |---|---|
   | Framework preset | Astro |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Node version | 20（环境变量 `NODE_VERSION=20`，或仓库里的 `.nvmrc` 自动生效） |

4. 环境变量（Settings → Environment variables）：

   ```
   SITE_URL = https://<项目名>.pages.dev
   ```

   sitemap、canonical、og:url 都读这个变量。以后换自定义域名，改这一条再重新部署即可。

5. 点 **Save and Deploy**，首次约 1–2 分钟。

### 之后每次更新

```bash
git add -A && git commit -m "改了点什么" && git push
```

Cloudflare 会自动构建并发布。本地预览仍然用 `npm run dev`。

## 本地预览（离线）

双击 `启动网站.cmd` → 自动起一个本地服务器并打开浏览器（http://127.0.0.1:8099/）。

- 关掉那个黑色窗口即停止
- 不能直接双击 `index.html`：页面里是 `/img/...` 这类绝对路径，`file://` 下会全部失效，页面变白板
- 脚本源码也在仓库里：`scripts/preview-server.mjs` 和 `scripts/启动预览.cmd`

---

## 部署到 GitHub Pages（当前方案）

Cloudflare 的 `pages.dev` 在这台机器上被加速器（Steam++/Watt Toolkit）的 hosts 规则拦成了 `0.0.0.0`，
`dash.cloudflare.com` 也连不通，所以改用 GitHub Pages——实测 `miles3419.github.io` 可以正常打开。

**前提：仓库要叫 `miles3419.github.io`**（GitHub 用户站），这样站点在根路径 `/`，
代码里的 `/img/...`、`/styles/...` 这些绝对路径不用改。

1. 仓库 Settings → 顶部 Rename → 改成 `miles3419.github.io`
2. Settings → Pages → Source 选 **GitHub Actions**（不要选 Deploy from a branch）
3. push 之后工作流自动构建，地址是 `https://miles3419.github.io/`

工作流文件：`.github/workflows/deploy.yml`
站点域名：`astro.config.mjs` 里的 `site`，或仓库 Settings → Variables 里加 `SITE_URL` 覆盖。

---

## 提示词（MOSS-Image）

四个风格页底部各有一个「提示词」区块，内容来自：

- `src/data/moss-prompts.json`（原始文件：`D:\minimax工作区\MOSS-Image_提示词库.json`）
- `src/lib/prompts.ts` 按 `visual` 取对应风格的条目并生成参数摘要

每条提示词用原生 `<details>` 折叠：标题行显示 `编号 / 用途 / 标题 / 尺寸·steps·CFG`，
点开显示英文提示词全文。**不需要 JS**，第一条默认展开。

要更新提示词：替换 `src/data/moss-prompts.json` 后重新推送即可——
`style` 字段的值必须仍是 `Y2K` / `Brutalism` / `Swiss International Style` / `Bauhaus`。

---

## 国内访问优化

### 已做：图片压到实际显示尺寸

海报统一压到 **640px 宽 / q80**（页面里实际只显示 250–320px，2 倍屏够用）。

| 页面 | 改前 | 改后 |
|---|---|---|
| 粗野 | 639 KB | 473 KB |
| 包豪斯 | 504 KB | 319 KB |
| 瑞士 | 462 KB | 255 KB |
| Y2K | 685 KB | 333 KB |
| **合计** | **2291 KB** | **1381 KB（-40%）** |

### 待做：Gitee Pages 国内镜像（解决跨境延迟）

实测：GitHub Pages 的 HTML 500–800 ms 尚可，但**一张 84 KB 的图片要 4 秒**——
瓶颈是到 Fastly 节点的跨境链路，压图片治不了根。

步骤：

1. gitee.com 注册并**实名认证**（个人中心 → 实名认证）
2. 新建**公开**仓库，例如 `aesthetic-site`
3. 改 `scripts/deploy-gitee.ps1` 开头的 `$GiteeRepo` 为你的仓库地址
4. 运行 `pwsh -File scripts/deploy-gitee.ps1`
5. Gitee 仓库 → 服务 → **Gitee Pages** → 分支选 `pages` → 启动

地址形如 `https://用户名.gitee.io/aesthetic-site/`。

> 脚本已处理一个坑：Gitee Pages 会忽略 `_` 开头的目录，而 Astro 的资源目录叫 `_astro`，
> 脚本会把它改名成 `assets` 并同步改写 HTML 里的引用路径。

---

## 性能（2026-12 优化记录）

四个风格页的**单页载荷**变化：

| 页面 | 优化前 | 优化后 | 降幅 |
|---|---|---|---|
| 粗野 | ~660 KB | 202 KB | -69% |
| 瑞士 | ~580 KB | 202 KB | -65% |
| Y2K | ~740 KB | 296 KB | -60% |
| 包豪斯 | ~640 KB | 214 KB | -67% |

做了四件事：

1. **图片转 WebP**，并压到实际显示尺寸（640px 宽，页面里只显示 250–320px）→ 1381 KB → 846 KB
2. **CSS 按页拆分**：原来四个组件打进同一个 69 KB 包，每页都全量加载；拆成独立页面后每页只带自己那份（30–38 KB）
3. 删掉 17 个旧 JPG；生成图移到 `local-assets/`，不再随站点上传（省 17 MB）
4. 图片统一 `loading="lazy" decoding="async"`

⚠️ 因为拆了 CSS，**新加一种风格现在是两步**：
1. 加 `src/content/styles/<slug>.md`
2. 复制 `src/pages/styles/bauhaus.astro` 改三处：`loadStyle('你的slug')`、import 的组件名、组件标签名

（原来那个"只加 md 就自动出页"的动态路由 `[slug].astro` 已删除——它会把四个组件的 CSS 全打进每一页。）
