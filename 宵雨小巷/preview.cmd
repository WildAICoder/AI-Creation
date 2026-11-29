@echo off
cd /d "%~dp0"
where node > nul 2> nul
if errorlevel 1 (
  echo Node.js is required to serve the local Three.js preview.
  pause
  exit /b 1
)
if not defined DIORAMA_PORT set "DIORAMA_PORT=4175"
node serve.mjs --open
if errorlevel 1 pause
