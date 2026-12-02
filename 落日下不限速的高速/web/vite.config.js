import { defineConfig } from "vite";
import { execSync, spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const BLENDER_DIR = path.join(ROOT_DIR, "blender");
const MODELS_DIR = path.join(__dirname, "public", "models");
const RENDERS_DIR = path.join(__dirname, "public", "renders");

function detectBlenderExe() {
  const candidates = [
    process.env.BLENDER_PATH,
    "C:\\Program Files (x86)\\blender-5.3.0-windows-x64\\blender.exe",
    "C:\\Program Files\\Blender Foundation\\Blender 5.3\\blender.exe",
    "C:\\Program Files\\Blender Foundation\\Blender 4.4\\blender.exe",
    "C:\\Program Files\\Blender Foundation\\Blender 4.3\\blender.exe",
    "C:\\Users\\7ddggh\\blender\\blender.exe",
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  try {
    const cmd = process.platform === "win32" ? "where blender" : "which blender";
    const out = execSync(cmd, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    const first = out.split(/\r?\n/)[0]?.trim();
    if (first && fs.existsSync(first)) return first;
  } catch {
    // Ignore if blender is not on PATH
  }
  return candidates[0] || "blender";
}

const BLENDER_EXE = detectBlenderExe();

function readJsonBody(req) {
  return new Promise((resolve) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch {
        resolve({});
      }
    });
  });
}

function runProcess(cmd, args, cwd) {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const child = spawn(cmd, args, { cwd, windowsHide: true });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => (stdout += d.toString()));
    child.stderr.on("data", (d) => (stderr += d.toString()));
    child.on("error", reject);
    child.on("close", (code) => {
      resolve({
        code,
        durationMs: Date.now() - start,
        stdout: stdout.slice(-4000),
        stderr: stderr.slice(-2000),
      });
    });
  });
}

function blenderBridgePlugin() {
  return {
    name: "blender-bridge-api",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith("/api/blender/")) {
          return next();
        }
        res.setHeader("Content-Type", "application/json; charset=utf-8");

        if (req.url === "/api/blender/status" && req.method === "GET") {
          const blenderExists = fs.existsSync(BLENDER_EXE);
          const blendFile = path.join(BLENDER_DIR, "highway_pov.blend");
          const models = fs.existsSync(MODELS_DIR)
            ? fs
                .readdirSync(MODELS_DIR)
                .filter((f) => f.endsWith(".glb"))
                .map((f) => {
                  const st = fs.statSync(path.join(MODELS_DIR, f));
                  return { name: f, sizeKB: Math.round(st.size / 1024), mtime: st.mtimeMs };
                })
            : [];
          const renders = fs.existsSync(RENDERS_DIR)
            ? fs
                .readdirSync(RENDERS_DIR)
                .filter((f) => f.endsWith(".png"))
                .sort()
                .map((f) => `/renders/${f}`)
            : [];

          res.end(
            JSON.stringify({
              blenderAvailable: blenderExists,
              blenderExe: BLENDER_EXE,
              blendProjectExists: fs.existsSync(blendFile),
              blendSizeMB: fs.existsSync(blendFile)
                ? Number((fs.statSync(blendFile).size / 1048576).toFixed(2))
                : 0,
              models,
              renders,
            })
          );
          return;
        }

        if (req.url === "/api/blender/reexport" && req.method === "POST") {
          if (!fs.existsSync(BLENDER_EXE)) {
            res.statusCode = 404;
            res.end(JSON.stringify({ ok: false, error: "Blender executable not found" }));
            return;
          }
          try {
            const result = await runProcess(
              BLENDER_EXE,
              ["--background", "--python", path.join(BLENDER_DIR, "build_scene.py"), "--", "--no-render"],
              BLENDER_DIR
            );
            res.end(JSON.stringify({ ok: result.code === 0, ...result }));
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ ok: false, error: String(err) }));
          }
          return;
        }

        if (req.url === "/api/blender/render-frame" && req.method === "POST") {
          if (!fs.existsSync(BLENDER_EXE)) {
            res.statusCode = 404;
            res.end(JSON.stringify({ ok: false, error: "Blender executable not found" }));
            return;
          }
          const body = await readJsonBody(req);
          const frame = Math.max(1, Math.min(360, Number(body.frame) || 1));
          const samples = Math.max(8, Math.min(128, Number(body.samples) || 32));
          const blendFile = path.join(BLENDER_DIR, "highway_pov.blend");
          const outPng = path.join(RENDERS_DIR, "live_preview.png");
          const pyExpr = [
            "import bpy",
            "s = bpy.context.scene",
            `s.frame_set(${frame})`,
            `if s.render.engine == 'CYCLES': s.cycles.samples = ${samples}`,
            "s.render.resolution_x = 1280",
            "s.render.resolution_y = 720",
            `s.render.filepath = ${JSON.stringify(outPng)}`,
            "bpy.ops.render.render(write_still=True)",
          ].join("\n");
          try {
            const result = await runProcess(
              BLENDER_EXE,
              ["--background", "--python-exit-code", "1", blendFile, "--python-expr", pyExpr],
              BLENDER_DIR
            );
            if (result.code !== 0 || !fs.existsSync(outPng)) {
              res.statusCode = 500;
              res.end(JSON.stringify({ ok: false, error: result.stderr || result.stdout || "Blender render failed" }));
              return;
            }
            res.end(
              JSON.stringify({
                ok: result.code === 0,
                frame,
                url: `/renders/live_preview.png?t=${Date.now()}`,
                durationMs: result.durationMs,
              })
            );
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ ok: false, error: String(err) }));
          }
          return;
        }

        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Unknown endpoint" }));
      });
    },
  };
}

export default defineConfig({
  plugins: [blenderBridgePlugin()],
  server: {
    host: "127.0.0.1",
    port: 5173,
  },
});
