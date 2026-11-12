// Full-page screenshots of one route at the review widths.
// Usage: npm run shots -- <route>   e.g. npm run shots -- /team
// Uses BASE_URL if set (e.g. a running `next start`); otherwise starts `next dev` on a free port.
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { createServer } from "node:net";
import path from "node:path";
import { chromium } from "@playwright/test";

const WIDTHS = [375, 768, 1280, 1920];
const HEIGHT = { 375: 812, 768: 1024, 1280: 800, 1920: 1080 };

const route = process.argv[2] ?? "/";
if (!route.startsWith("/")) {
  console.error(`Route must start with "/": ${route}`);
  process.exit(1);
}
const outDir = path.join(".shots", route === "/" ? "home" : route.slice(1).replaceAll("/", "__"));

function freePort() {
  return new Promise((resolve, reject) => {
    const srv = createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });
}

async function waitFor(url, timeoutMs = 60_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.status < 500) return;
    } catch {
      // server not up yet
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Server did not respond at ${url} within ${timeoutMs / 1000}s`);
}

let server;
let baseUrl = process.env.BASE_URL;
if (!baseUrl) {
  const port = await freePort();
  baseUrl = `http://localhost:${port}`;
  server = spawn("npx", ["next", "dev", "--port", String(port)], { stdio: "ignore", detached: true });
}

const stopServer = () => {
  if (server?.pid) {
    try {
      process.kill(-server.pid); // whole process group: npx + next
    } catch {
      // already gone
    }
  }
};
process.on("SIGINT", () => {
  stopServer();
  process.exit(130);
});

try {
  const url = new URL(route, baseUrl).toString();
  await waitFor(url);
  await mkdir(outDir, { recursive: true });

  const browser = await chromium.launch();
  try {
    for (const width of WIDTHS) {
      const page = await browser.newPage({ viewport: { width, height: HEIGHT[width] } });
      const res = await page.goto(url, { waitUntil: "networkidle" });
      if (!res || res.status() >= 500) throw new Error(`${url} returned ${res?.status()}`);
      if (res.status() === 404 && width === WIDTHS[0]) console.warn(`note: ${url} is a 404 (capturing the not-found page)`);
      await page.evaluate(() => document.fonts.ready);
      // Scroll through once so scroll-triggered reveals and lazy images run, then return to top.
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight / 2) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo(0, document.documentElement.scrollHeight);
        await new Promise((r) => setTimeout(r, 400)); // let the last reveals fire
        window.scrollTo(0, 0);
      });
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(900);
      const file = path.join(outDir, `${width}.png`);
      await page.screenshot({ path: file, fullPage: true, animations: "disabled" });
      console.log(file);
      await page.close();
    }
  } finally {
    await browser.close();
  }
} finally {
  stopServer();
}
