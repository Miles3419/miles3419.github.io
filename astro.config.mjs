import { defineConfig } from 'astro/config';

// 站点配置。
// site 以后上线时换成你的域名。
//
// server.watch.ignored 是给 Windows 打的补丁：
// 编辑器用"临时文件 + 改名"的方式保存时，Vite 的文件监听会抓到那个临时目录
// 并报 EBUSY（文件被占用），结果样式热更新就断了——页面变成"半裸"的 HTML。
// 把临时文件排除掉，这类抽风就不会再出现。
export default defineConfig({
  // 部署时用环境变量覆盖：Cloudflare Pages 里加 SITE_URL=https://你的项目.pages.dev
  site: process.env.SITE_URL || 'https://miles3419.github.io',
  server: {
    port: 4321,
    host: '127.0.0.1',
    watch: {
      ignored: ['**/*.tmpdir/**', '**/.*.astro.*', '**/.~*'],
    },
  },
});
