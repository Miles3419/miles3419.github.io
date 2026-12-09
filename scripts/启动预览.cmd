@echo off
chcp 65001 >nul
title 美学风格分享站 —— 关掉这个窗口就停止
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo 没有找到 Node.js。请先安装 Node.js ^(https://nodejs.org^)，再双击这个文件。
  echo.
  pause
  exit /b 1
)

echo 正在启动，浏览器会自动打开……
echo.
node server.mjs
echo.
echo 网站已停止。按任意键关闭。
pause >nul