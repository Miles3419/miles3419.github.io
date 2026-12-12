# 把 dist/ 推到 Gitee 的 pages 分支（Gitee Pages 只发布仓库里的静态文件）
#
# 用前先做两件事：
#   1. gitee.com 新建一个**公开**仓库，例如 aesthetic-site
#   2. 把下面 $GiteeRepo 改成你的地址
#
# 用法：
#   pwsh -File scripts/deploy-gitee.ps1
#   首次会要求输入 Gitee 用户名 / 密码（或私人令牌）

param(
  [string]$GiteeRepo = "https://gitee.com/你的用户名/aesthetic-site.git",
  [string]$Branch = "pages"
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

Write-Host "1/4 构建…" -ForegroundColor Cyan
npm run build
if (-not (Test-Path "dist/index.html")) { throw "构建失败：dist/index.html 不存在" }

$tmp = Join-Path $env:TEMP ("gitee-pages-" + [guid]::NewGuid().ToString("N").Substring(0, 8))
New-Item -ItemType Directory -Force -Path $tmp | Out-Null

Write-Host "2/4 复制产物到临时目录 $tmp" -ForegroundColor Cyan
Copy-Item "dist/*" $tmp -Recurse -Force
# Gitee Pages 会忽略下划线开头的目录，Astro 的资源目录正好是 _astro，需要改名
if (Test-Path "$tmp/_astro") {
  Copy-Item "$tmp/_astro" "$tmp/assets" -Recurse -Force
  Remove-Item "$tmp/_astro" -Recurse -Force
  Get-ChildItem $tmp -Recurse -File -Include *.html | ForEach-Object {
    $c = Get-Content $_.FullName -Raw -Encoding UTF8
    $c = $c.Replace("/_astro/", "/assets/")
    Set-Content -Path $_.FullName -Value $c -Encoding UTF8 -NoNewline
  }
}

Write-Host "3/4 提交到临时仓库（分支 $Branch）" -ForegroundColor Cyan
Push-Location $tmp
git init -q
git checkout -q -b $Branch
git add -A
git -c user.name="deploy" -c user.email="deploy@local" commit -q -m "deploy: $(Get-Date -Format 'yyyy-MM-dd HH:mm')"

Write-Host "4/4 推送到 Gitee" -ForegroundColor Cyan
git remote add origin $GiteeRepo
git push -f origin $Branch
Pop-Location

Remove-Item $tmp -Recurse -Force

Write-Host ""
Write-Host "推送完成。接下来在 Gitee 网页上：" -ForegroundColor Green
Write-Host "  仓库 → 服务 → Gitee Pages → 部署分支选 $Branch → 勾选强制 HTTPS → 启动/更新"
Write-Host "  地址形如 https://你的用户名.gitee.io/aesthetic-site/"
Write-Host ""
Write-Host "以后每次改完，重跑这个脚本，再到 Pages 页面点一次「更新」即可。" -ForegroundColor Yellow
