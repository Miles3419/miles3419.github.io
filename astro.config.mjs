import { defineConfig } from 'astro/config';

// 站点配置：现在先保持最小。以后上线时把 site 换成你的域名，
// 加 `output: 'static'` 是默认行为，不用写。
export default defineConfig({
  site: 'https://example.com',
  server: {
    port: 4321,
    host: '127.0.0.1',
  },
});
