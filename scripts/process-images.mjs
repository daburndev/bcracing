// Generates every web image in public/images/ from the originals in media/ (never modified).
// Usage: npm run images   — re-runnable; output is fully reproduced each run.
// Rules: docs/context/assets.md. car.JPG: nothing above y = 460 may ever be output (royal tribute billboard).
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import sharp from "sharp";

const MEDIA = "media";
const OUT = "public/images";
const BG = { r: 10, g: 10, b: 10 }; // --bc-bg
const CAR_SAFE_TOP = 460; // forbidden zone: y < 460 of car.JPG

/** Exact boxes from assets.md → "Verified safe crops": [left, top, right, bottom]. */
const CAR_CROPS = {
  "car-hero-wide": [0, 620, 1720, 1357],
  "car-square": [560, 480, 1576, 1496],
  "car-tile": [380, 600, 1736, 1363],
};

/**
 * Other photos: [left, top, right, bottom] in original pixels.
 * team.JPG: start below the garage nameplate (driver's name, y ≤ 324) and above heads (y ≈ 418).
 * story.JPG: exclude both clusters of circular seals/emblems (x 134–435 and 1619–1940, y 238–327);
 *   a centre crop keeps every driver's head, which a crop below the seal row would cut.
 */
const PHOTO_CROPS = {
  "team-wide": ["team.JPG", [0, 336, 2048, 1360]], // 2:1, whole group
  "team-4x3": ["team.JPG", [230, 336, 1771, 1492]], // mobile hero
  "story-4x3": ["story.JPG", [440, 230, 1610, 1108]], // podium, seals excluded
};

const GRADE = {
  photo: { exposure: 0.95, gamma: 1.02, saturation: 0.92, warm: 0.05, vignette: 0.22 },
  portrait: { exposure: 0.9, gamma: 1.08, saturation: 0.88, warm: 0.04, vignette: 0 },
};

const JOBS = [
  { type: "car", crop: "car-hero-wide", out: "home/hero-wide.webp" },
  { type: "car", crop: "car-square", out: "home/hero-square.webp" },
  { type: "car", crop: "car-tile", out: "racing/car-tile.webp" },
  { type: "driver", src: "driver.PNG", out: "drivers/driver-cutout" },
  { type: "driverIntro", src: "drivers.gif", out: "drivers/intro" },
  { type: "logo", src: "bcracinglogo.png", out: "logo" },
  { type: "plate", src: "titlesponsor.jpg", out: "partners/ymc-plate.png" },
  { type: "plate", src: "fia.svg", out: "racing/fia-plate.png" }, // navy on white: keep its white plate
  { type: "onDark", src: "ptrs.webp", out: "racing/ptrs.png" }, // white/colour on black: trimmed, shown with mix-blend: screen
  { type: "photo", crop: "team-wide", out: "team/team-wide.webp" },
  { type: "photo", crop: "team-4x3", out: "team/team-4x3.webp" },
  { type: "photo", crop: "story-4x3", out: "home/stories-tile.webp" },
  { type: "video", src: "hero.gif", out: "home/hero" },
  { type: "og", crop: "car-hero-wide", out: "og/og-base.jpg" }, // wide crop: car sits right, logo gets clear space
];

// ---------------------------------------------------------------------------

function carExtract(name) {
  const box = CAR_CROPS[name];
  if (!box) throw new Error(`Unknown car crop: ${name}`);
  const [left, top, right, bottom] = box;
  // Hard stop: no pixel from the forbidden zone, ever.
  if (top < CAR_SAFE_TOP) throw new Error(`${name}: top ${top} is inside the forbidden zone (< ${CAR_SAFE_TOP})`);
  if (left < 0 || right > 2048 || bottom > 1536 || right <= left || bottom <= top) {
    throw new Error(`${name}: box ${box} is outside car.JPG (2048×1536)`);
  }
  return sharp(path.join(MEDIA, "car.JPG"))
    .rotate() // honour EXIF before using pixel coordinates
    .extract({ left, top, width: right - left, height: bottom - top });
}

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Dark cinematic grade: desaturate, darken (exposure + gamma crushes shadows),
 * warm the highlights, lift the floor to --bc-bg so blacks match the page, vignette.
 * Alpha, if present, passes through untouched.
 */
async function grade(img, { exposure, gamma, saturation, warm, vignette }) {
  const { data, info } = await img
    .modulate({ saturation })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: W, height: H, channels: C } = info;
  const floor = BG.r;
  const lut = [0, 1, 2].map((c) =>
    Uint8Array.from({ length: 256 }, (_, v) => {
      let x = (v / 255) ** gamma * exposure;
      if (c === 0) x *= 1 + warm * x; // warm highlights: more red…
      if (c === 2) x *= 1 - warm * 1.5 * x; // …less blue, scaled by brightness
      return Math.round(floor + Math.min(1, x) * (255 - floor));
    }),
  );
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const d = Math.hypot((x - W / 2) / (W / 2), (y - H / 2) / (H / 2)) / Math.SQRT2;
      const f = 1 - vignette * smoothstep(0.4, 1, d);
      const i = (y * W + x) * C;
      for (let c = 0; c < 3; c++) data[i + c] = Math.round(floor + (lut[c][data[i + c]] - floor) * f);
    }
  }
  return sharp(data, { raw: { width: W, height: H, channels: C } });
}

/**
 * Crop to pixels with alpha > minAlpha, ignoring the logo's faint drop shadow
 * (alpha ≈ 20, invisible on --bc-bg). Note: the logo artwork itself touches the
 * left and right canvas edges of the source PNG, so the lockup is full width.
 */
async function trimAlpha(input, minAlpha = 40) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  let [x0, y0, x1, y1] = [W, H, -1, -1];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (data[(y * W + x) * 4 + 3] > minAlpha) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  if (x1 < 0) throw new Error("trimAlpha: image is empty");
  return sharp(input)
    .extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
    .png()
    .toBuffer();
}

async function write(img, rel) {
  const file = path.join(OUT, rel);
  await mkdir(path.dirname(file), { recursive: true });
  const ext = path.extname(rel);
  if (ext === ".webp") await img.webp({ quality: 88, effort: 6 }).toFile(file);
  else if (ext === ".jpg") await img.jpeg({ quality: 86, mozjpeg: true }).toFile(file);
  else await img.png({ compressionLevel: 9 }).toFile(file);
  const meta = await sharp(file).metadata();
  console.log(`${file}  ${meta.width}×${meta.height}`);
  return file;
}

function photoExtract(name) {
  const entry = PHOTO_CROPS[name];
  if (!entry) throw new Error(`Unknown photo crop: ${name}`);
  const [src, [left, top, right, bottom]] = entry;
  if (src === "car.JPG") throw new Error("car.JPG crops must go through CAR_CROPS (forbidden-zone check)");
  return sharp(path.join(MEDIA, src))
    .rotate()
    .extract({ left, top, width: right - left, height: bottom - top });
}

// --- handlers --------------------------------------------------------------

async function car({ crop, out }) {
  await write(await grade(carExtract(crop), GRADE.photo), out);
}

async function photo({ crop, out }) {
  await write(await grade(photoExtract(crop), GRADE.photo), out);
}

/** Chroma-key the green screen, despill, light grade, trim, export WebP + PNG. */
async function driver({ src, out }) {
  const { data, info } = await sharp(path.join(MEDIA, src))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const LO = 10; // spill below this: fully opaque (suit, hair, skin)
  const HI = 48; // spill above this: fully transparent (screen)
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const spill = g - Math.max(r, b);
    data[i + 3] = Math.round(255 * (1 - smoothstep(LO, HI, spill)));
    if (spill > 0) data[i + 1] = Math.max(r, b); // despill edges and reflections
  }
  const { width, height } = info;
  // Soften the matte by a fraction of a pixel so edges don't stair-step.
  const rgb = await sharp(data, { raw: { width, height, channels: 4 } }).removeAlpha().raw().toBuffer();
  const alpha = await sharp(data, { raw: { width, height, channels: 4 } })
    .extractChannel(3)
    .blur(0.6)
    .raw()
    .toBuffer();
  const keyed = await sharp(rgb, { raw: { width, height, channels: 3 } })
    .joinChannel(alpha, { raw: { width, height, channels: 1 } })
    .png()
    .toBuffer();
  const graded = await (await grade(sharp(keyed), GRADE.portrait)).png().toBuffer();
  const trimmed = await trimAlpha(graded);
  await write(sharp(trimmed), `${out}.png`);
  await write(sharp(trimmed), `${out}.webp`);
}

/** Trimmed lockup @1x/@2x, monogram crop @1x/@2x, favicon/app icons. */
async function logo({ src, out }) {
  const trimmed = await trimAlpha(path.join(MEDIA, src));
  const { data, info } = await sharp(trimmed).raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H, channels: C } = info;

  // Find the largest fully transparent band of rows: it separates monogram from wordmark.
  const rowEmpty = (y) => {
    for (let x = 0; x < W; x++) if (data[(y * W + x) * C + 3] > 40) return false;
    return true;
  };
  let best = { start: -1, len: 0 };
  for (let y = 0, start = -1; y <= H; y++) {
    if (y < H && rowEmpty(y)) {
      if (start < 0) start = y;
    } else if (start >= 0) {
      if (y - start > best.len) best = { start, len: y - start };
      start = -1;
    }
  }
  if (best.len < 4) throw new Error("logo: no gap found between monogram and wordmark");

  const monogram = await trimAlpha(
    await sharp(trimmed).extract({ left: 0, top: 0, width: W, height: best.start }).png().toBuffer(),
  );

  // Header lockup ≈ 52px tall on desktop (mockup); 2× for retina.
  for (const [suffix, h] of [["", 52], ["@2x", 104]]) {
    await write(sharp(trimmed).resize({ height: h }), `${out}/lockup${suffix}.png`);
  }
  for (const [suffix, h] of [["", 32], ["@2x", 64]]) {
    await write(sharp(monogram).resize({ height: h }), `${out}/monogram${suffix}.png`);
  }
  await write(sharp(monogram), `${out}/monogram-full.png`); // for PhotoPlaceholder / OG at large sizes

  // App icons: monogram centred on --bc-bg with breathing room.
  const icon = async (size, padRatio) => {
    const inner = Math.round(size * (1 - padRatio * 2));
    const mark = await sharp(monogram)
      .resize({ width: inner, height: inner, fit: "inside" })
      .png()
      .toBuffer();
    return sharp({ create: { width: size, height: size, channels: 4, background: { ...BG, alpha: 1 } } })
      .composite([{ input: mark, gravity: "centre" }])
      .png();
  };
  await write(await icon(512, 0.14), `${out}/icon-512.png`);
  await write(await icon(192, 0.14), `${out}/icon-192.png`);
  await write(await icon(180, 0.14), `${out}/apple-touch-icon.png`);

  // favicon.ico with PNG-encoded 16/32/48 entries.
  const sizes = [16, 32, 48];
  const pngs = await Promise.all(sizes.map(async (s) => (await icon(s, 0.06)).toBuffer()));
  const header = Buffer.alloc(6 + 16 * sizes.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  sizes.forEach((s, i) => {
    const e = 6 + i * 16;
    header.writeUInt8(s, e);
    header.writeUInt8(s, e + 1);
    header.writeUInt16LE(1, e + 4); // planes
    header.writeUInt16LE(32, e + 6); // bpp
    header.writeUInt32LE(pngs[i].length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += pngs[i].length;
  });
  const ico = path.join(OUT, out, "favicon.ico");
  await writeFile(ico, Buffer.concat([header, ...pngs]));
  console.log(`${ico}  ${sizes.join("/")}`);
}

/** Partner logo kept as supplied (no recolouring), trimmed onto a white plate. */
async function plate({ src, out }) {
  const trimmed = await sharp(path.join(MEDIA, src))
    .trim({ background: "#ffffff", threshold: 24 })
    .toBuffer();
  const { width } = await sharp(trimmed).metadata();
  const pad = Math.round(width * 0.08);
  await write(
    sharp(trimmed).extend({ top: pad, bottom: pad, left: pad, right: pad, background: "#ffffff" }),
    out,
  );
}

/** Logo supplied on a black background: trim the black margin only (no recolouring). */
async function onDark({ src, out }) {
  const trimmed = await sharp(path.join(MEDIA, src)).trim({ background: "#000000", threshold: 20 }).toBuffer();
  const { width } = await sharp(trimmed).metadata();
  const pad = Math.round(width * 0.04);
  await write(sharp(trimmed).extend({ top: pad, bottom: pad, left: pad, right: pad, background: "#000000" }), out);
}

/** 1200×630 share image: graded wide crop anchored right, left scrim, logo lockup on the clear left side. */
async function og({ crop, out }) {
  const W = 1200;
  const H = 630;
  const photo = await (await grade(carExtract(crop), GRADE.photo))
    .resize(W, H, { fit: "cover", position: "right" }) // only removes pixels — stays below y = 460
    .png()
    .toBuffer();
  const scrim = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
      <defs><linearGradient id="s" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#0a0a0a" stop-opacity=".88"/>
        <stop offset=".4" stop-color="#0a0a0a" stop-opacity=".55"/>
        <stop offset=".7" stop-color="#0a0a0a" stop-opacity="0"/>
      </linearGradient></defs>
      <rect width="100%" height="100%" fill="url(#s)"/>
    </svg>`,
  );
  const lockup = await sharp(await trimAlpha(path.join(MEDIA, "bcracinglogo.png")))
    .resize({ height: 130 })
    .png()
    .toBuffer();
  const { height: lh } = await sharp(lockup).metadata();
  await write(
    sharp(photo).composite([
      { input: scrim, top: 0, left: 0 },
      { input: lockup, top: Math.round((H - lh) / 2), left: 56 },
    ]),
    out,
  );
}

/** Story covers: media/stories/<slug>.(jpg|png) → public/images/stories/<slug>.webp, graded, 16:9 centre crop. */
async function storyCovers() {
  const dir = path.join(MEDIA, "stories");
  let files = [];
  try {
    files = (await readdir(dir)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  } catch {
    return; // no covers yet
  }
  for (const f of files) {
    const img = sharp(path.join(dir, f)).rotate().resize(1600, 900, { fit: "cover", position: "attention" });
    const graded = await grade(sharp(await img.toBuffer()), GRADE.photo);
    await write(graded, `stories/${f.replace(/\.[^.]+$/, "").toLowerCase()}.webp`);
  }
}

/**
 * Hero video: media/hero.gif → graded MP4 (H.264) + WebM (VP9), no audio, native size.
 * Needs ffmpeg on PATH (dev machine only; outputs are committed). The grade mirrors GRADE.photo.
 * Every frame was reviewed: no royal imagery (see decisions.md, 2026-11-12).
 */
async function video({ src, out }) {
  // Grade mirrors GRADE.photo.
  const grade = "eq=gamma=1.0:saturation=0.95,curves=all='0/0.039 0.5/0.5 1/1',colorbalance=rh=0.02:bh=-0.03,vignette=angle=PI/8";
  await encodeVideo(path.join(MEDIA, src), out, grade);
}

/** MP4 (H.264) + WebM (VP9), no audio, native size. `vf` is an optional ffmpeg filter chain. */
async function encodeVideo(input, out, vf) {
  const which = spawnSync("ffmpeg", ["-version"], { stdio: "ignore" });
  if (which.error || which.status !== 0) throw new Error("video: ffmpeg not found on PATH (brew install ffmpeg)");
  await mkdir(path.join(OUT, path.dirname(out)), { recursive: true });
  const encodes = [
    [`${out}.mp4`, ["-c:v", "libx264", "-preset", "slow", "-crf", "28", "-pix_fmt", "yuv420p", "-movflags", "+faststart"]],
    [`${out}.webm`, ["-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "47", "-row-mt", "1", "-pix_fmt", "yuv420p"]],
  ];
  for (const [file, codec] of encodes) {
    const target = path.join(OUT, file);
    const filter = vf ? ["-vf", vf] : [];
    const r = spawnSync("ffmpeg", ["-loglevel", "error", "-y", "-i", input, ...filter, ...codec, "-an", target], {
      stdio: "inherit",
    });
    if (r.status !== 0) throw new Error(`video: ffmpeg failed for ${file}`);
    console.log(target);
  }
}

/**
 * /drivers intro: media/drivers.gif (5 MB) → ungraded MP4 + WebM, plus a still poster (first frame)
 * that is the LCP image and the paused / reduced-motion state. Frames reviewed 2026-12-09: no royal imagery.
 */
async function driverIntro({ src, out }) {
  const input = path.join(MEDIA, src);
  await mkdir(path.join(OUT, path.dirname(out)), { recursive: true });
  await sharp(input).webp({ quality: 85 }).toFile(path.join(OUT, `${out}-poster.webp`));
  await encodeVideo(input, out);
}

const HANDLERS = { car, photo, driver, driverIntro, logo, plate, onDark, og, video };

await rm(OUT, { recursive: true, force: true });
for (const job of JOBS) await HANDLERS[job.type](job);
await storyCovers();
