@echo off
chcp 65001 >nul
setlocal
set "PORT=8765"
set "APPDIR=%~dp0musicbox-park\dist"

if not exist "%APPDIR%\index.html" (
  echo [ERROR] Build output not found: %APPDIR%\index.html
  pause
  exit /b 1
)

cd /d "%APPDIR%"
echo.
echo   Music Box Park is starting...
echo   Browser will open automatically at http://127.0.0.1:%PORT%/
echo   Keep this window open; close it (or press Ctrl+C) to stop the server.
echo.

where python >nul 2>nul
if not errorlevel 1 (
  python -c "import threading,webbrowser,functools,http.server as s; threading.Timer(1.2,webbrowser.open,['http://127.0.0.1:%PORT%/']).start(); s.ThreadingHTTPServer(('127.0.0.1',%PORT%),functools.partial(s.SimpleHTTPRequestHandler,directory='.')).serve_forever()"
  goto :end
)
where py >nul 2>nul
if not errorlevel 1 (
  py -c "import threading,webbrowser,functools,http.server as s; threading.Timer(1.2,webbrowser.open,['http://127.0.0.1:%PORT%/']).start(); s.ThreadingHTTPServer(('127.0.0.1',%PORT%),functools.partial(s.SimpleHTTPRequestHandler,directory='.')).serve_forever()"
  goto :end
)
where node >nul 2>nul
if not errorlevel 1 (
  node -e "const h=require('http'),f=require('fs'),p=require('path'),r=process.cwd(),cp=require('child_process'),m={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.wav':'audio/wav','.mp4':'video/mp4'};h.createServer((q,s)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';const x=p.join(r,u);if(!x.startsWith(r)){s.writeHead(403).end();return}f.readFile(x,(e,d)=>{if(e){s.writeHead(404).end();return}s.writeHead(200,{'Content-Type':m[p.extname(x).toLowerCase()]||'application/octet-stream'});s.end(d)})}).listen(%PORT%,'127.0.0.1',()=>cp.exec('rundll32 url.dll,FileProtocolHandler http://127.0.0.1:%PORT%/'))"
  goto :end
)
echo [ERROR] Python 3 or Node.js is required to run the local server.
pause

:end
endlocal
