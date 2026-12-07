@echo off
chcp 65001 >nul
title 午夜 404 号旧档案室 · 本地服务
cd /d "%~dp0"

set "PY="
where python >nul 2>nul && set "PY=python"
if "%PY%"=="" ( where py >nul 2>nul && set "PY=py" )

if "%PY%"=="" (
  echo.
  echo   [错误] 未检测到 Python。
  echo   请先安装 Python 3 ^(https://www.python.org/^)，或在当前目录用任意静态服务器打开 index.html。
  echo.
  pause
  exit /b 1
)

echo.
echo   正在启动本地服务： http://localhost:8040/
echo   浏览器会自动打开；关闭本窗口即可停止服务。
echo.

start "" "http://localhost:8040/"
%PY% -m http.server 8040
pause
