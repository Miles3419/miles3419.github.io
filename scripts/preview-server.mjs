// 极简静态服务器：把当前文件夹当成网站根目录，只依赖 Node（不需要联网装任何东西）。
// 启动后会自动用默认浏览器打开页面；关掉窗口即停止。
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { exec } from 'node:child_process';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
const PORT = Number(process.env.PORT || 8099);
const URL_ = `http://127.0.0.1:${PORT}/`;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

const openBrowser = () => {
  // Windows 桌面脚本：服务起来之后再开浏览器，避免 "打不开" 的空白页
  exec(`start "" "${URL_}"`, { shell: 'cmd.exe' });
};

const server = createServer(async (req, res) => {
  try {
    const url = decodeURIComponent((req.url || '/').split('?')[0]);
    let filePath = join(ROOT, normalize(url).replace(/^(\.\.[/\\])+/, ''));

    const info = await stat(filePath).catch(() => null);
    if (info && info.isDirectory()) filePath = join(filePath, 'index.html');

    const data = await readFile(filePath);
    res.writeHead(200, {
      'Content-Type': MIME[extname(filePath).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    res.end(data);
  } catch {
    // 找不到就回 404 页面（站点自带 404.html）
    try {
      const data = await readFile(join(ROOT, '404.html'));
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(data);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<h1>404</h1><p><a href="/">回首页</a></p>');
    }
  }
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`端口 ${PORT} 已被占用——可能网站已经在运行，直接打开浏览器。`);
    openBrowser();
    setTimeout(() => process.exit(0), 800);
  } else {
    console.error('启动失败:', err.message);
    process.exitCode = 1;
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log('==============================================');
  console.log('  美学风格分享站 已启动');
  console.log(`  ${URL_}`);
  console.log('');
  console.log('  浏览器没自动打开？手动访问上面的地址。');
  console.log('  关掉这个窗口就停止网站。');
  console.log('==============================================');
  openBrowser();
});
