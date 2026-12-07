#!/bin/bash
cd "$(dirname "$0")/musicbox-park/dist" || exit 1

PORT=8765
URL="http://127.0.0.1:${PORT}/"

echo ""
echo "  Music Box Park is starting..."
echo "  Browser will open automatically at $URL"
echo "  Keep this window open; press Ctrl+C to stop the server."
echo ""

if command -v python3 >/dev/null 2>&1; then
  exec python3 -c "import threading,webbrowser,functools,http.server as s; threading.Timer(1.2,webbrowser.open,['$URL']).start(); s.ThreadingHTTPServer(('127.0.0.1',$PORT),functools.partial(s.SimpleHTTPRequestHandler,directory='.')).serve_forever()"
elif command -v node >/dev/null 2>&1; then
  exec node -e 'const h=require("http"),f=require("fs"),p=require("path"),r=process.cwd(),cp=require("child_process"),m={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json",".glb":"model/gltf-binary",".jpg":"image/jpeg",".png":"image/png",".wav":"audio/wav",".mp4":"video/mp4"};h.createServer((q,s)=>{let u=decodeURIComponent(q.url.split("?")[0]);if(u==="/")u="/index.html";const x=p.join(r,u);if(!x.startsWith(r)){s.writeHead(403).end();return}f.readFile(x,(e,d)=>{if(e){s.writeHead(404).end();return}s.writeHead(200,{"Content-Type":m[p.extname(x).toLowerCase()]||"application/octet-stream"});s.end(d)})}).listen(Number(process.argv[1]||8765),"127.0.0.1",()=>cp.exec("open http://127.0.0.1:"+process.argv[1]+"/"))' "$PORT"
else
  echo "[ERROR] Python 3 or Node.js is required to run the local server."
  read -r
  exit 1
fi
