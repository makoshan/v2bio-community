#!/usr/bin/env node
// 生成 FlexEMG 周刊 #001 三张纯科学图版（零卡片、零 AI 信息图腔、零版权风险）：
// 1. fig-001-sleeve-v5.png : 公版 Gray 1918 前臂解剖版画 + 4×16 (64 路) 水凝胶袖套几何 + 同比例窄腕带对照
// 2. fig-001-fig6b-v5.png  : 垂臂/支肘双姿极简线稿 + 原论文 Fig. 6b 400 DPI 全部 60 个个体试次散点与组均值
// 3. fig-001-fig5a-v5.png  : 原论文 Fig. 5a 完整 13×13 单色混淆矩阵热图（精确还原全部非零误差）

import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SVG_DIR = path.join(ROOT, "evidence", "2026-11-29-flexemg-figs");
const OUT_DIR = path.join(ROOT, "forum", "public", "press");
const FOREARM_PNG =
  path.join(process.cwd(), "tmp", "ref-assets");
const HANGING_ENGRAVING =
  path.join(process.cwd(), "tmp", "ref-assets");
const ARMREST_ENGRAVING =
  path.join(process.cwd(), "tmp", "ref-assets");

mkdirSync(SVG_DIR, { recursive: true });
mkdirSync(OUT_DIR, { recursive: true });

const C = {
  paper: "#f8f5ec",
  cellEmpty: "#fbf9f2",
  ink: "#23241e",
  muted: "#575b50",
  faint: "#83867a",
  rule: "#d4cfc1",
  grid: "#e5e0d3",
  green: "#2b4a3e",
  greenFill: "#c9d9cf",
  greenMid: "#4d6f60",
  accent: "#a13e2b",
  accentFill: "#e4beb2",
  accentSoft: "#f3e3dd",
};

const FONT = {
  sans: "'PingFang SC', 'Hiragino Sans GB', -apple-system, sans-serif",
  serif: "'Songti SC', Georgia, serif",
  mono: "'SF Mono', Menlo, Consolas, monospace",
};

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// ===========================================================================
// 图 1：fig-001-sleeve-v5.png — Gray 1918 前臂解剖叠 64 路柔性袖套 + 同比例尺度对比
// ===========================================================================
function buildSleeveAnatomySvg() {
  const W = 820;
  const H = 470;
  const forearmB64 = readFileSync(FOREARM_PNG).toString("base64");

  // Panel a (left 0..536): Gray 1918 engraving rotated to gentle horizontal diagonal
  // Panel b (right 556..808): 1:1 true-scale unfolded electrode sheet vs narrow consumer wristband
  // Scale in Panel b: 1 cm = 7.4 px => 29.3 cm = 216.8 px, 8.2 cm = 60.7 px; narrow 2.5 cm strap = 18.5 px
  const sc = 7.4;
  const bx = 574;
  const sleeveW = 29.3 * sc; // 216.8 px
  const sleeveH = 8.2 * sc; // 60.7 px
  const bTop = 76;

  // Build 4×16 staggered electrode dots on the unfolded 29.3×8.2 cm sheet (Panel b)
  let sheetDots = "";
  const cols = 16;
  const rows = 4;
  const padX = 11;
  const padY = 9;
  const dx = (sleeveW - padX * 2) / (cols - 1);
  const dy = (sleeveH - padY * 2) / (rows - 1);
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const cx = bx + padX + c * dx;
      const stagger = c % 2 === 1 ? 2.6 : -2.6;
      const cy = bTop + padY + r * dy + stagger;
      sheetDots += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="1.9" fill="${C.ink}" opacity="0.82"/>`;
    }
  }

  // Build 4×6 visible staggered electrode grid wrapping over the forearm engraving (Panel a)
  // Forearm image placed around (18, 34) width 500 height 355, rotated slightly +26 deg to lie nearly horizontal!
  // Wait: forearm.webp runs from bottom-left (elbow) to top-right (fingers) at ~-30 deg.
  // Rotating +26 deg around center makes the forearm nearly horizontal (elbow on left, hand on right)!
  let armGrid = "";
  // Sleeve overlay band centered over the mid-forearm muscle bellies (x: 134..274, y: 174..278)
  const gx0 = 148;
  const gy0 = 182;
  const gCols = 4; // proximal -> distal (4 electrodes per column, 14.3 mm spacing)
  const gRows = 7; // visible face of the 16 circumferential columns
  const gDx = 30;
  const gDy = 15.5;
  for (let c = 0; c < gCols; c++) {
    for (let r = 0; r < gRows; r++) {
      const x = gx0 + c * gDx + (r % 2 === 1 ? 7 : 0);
      const y = gy0 + r * gDy;
      // Slight perspective taper along forearm
      const taper = 1 - c * 0.045;
      const yc = 230 + (y - 230) * taper;
      armGrid += `<circle cx="${x.toFixed(1)}" cy="${yc.toFixed(1)}" r="3.4" fill="${C.paper}" stroke="${C.accent}" stroke-width="1.35"/>`;
      // Fine silver trace leading down to FFC collector tab
      armGrid += `<line x1="${x.toFixed(1)}" y1="${(yc + 3.4).toFixed(1)}" x2="${(x - 2).toFixed(1)}" y2="${(286 - c * 4).toFixed(1)}" stroke="${C.accent}" stroke-width="0.45" opacity="0.45"/>`;
    }
  }

  // Panel b bottom: 1:1 scale comparison with typical 8-ch narrow dry-electrode wrist strap (~18 cm × 2.5 cm)
  const strapTop = 216;
  const strapW = 18.0 * sc; // 133.2 px
  const strapH = 2.5 * sc; // 18.5 px
  let strapDots = "";
  for (let i = 0; i < 8; i++) {
    const cx = bx + 11 + i * ((strapW - 22) / 7);
    const cy = strapTop + strapH / 2;
    strapDots += `<rect x="${(cx - 3.5).toFixed(1)}" y="${(cy - 4.5).toFixed(1)}" width="7" height="9" rx="1.2" fill="none" stroke="${C.green}" stroke-width="1.2"/>`;
  }

  // Panel b bottom-most: magnified 2×2 electrode cell pitch geometry (exact paper specs: 14.3 mm, 17.8 mm, 7.15 mm, Ø 4.3 mm)
  const magTop = 304;
  const mX1 = bx + 36;
  const mX2 = bx + 122;
  const mY1 = magTop + 44;
  const mY2 = magTop + 98;
  const mOff = 22; // represents 7.15 mm stagger

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <clipPath id="armClip">
      <rect x="8" y="34" width="532" height="392"/>
    </clipPath>
  </defs>
  <rect width="${W}" height="${H}" fill="${C.paper}"/>

  <!-- Panel a label -->
  <text x="12" y="24" font-family="${FONT.sans}" font-size="14.5" font-weight="700" fill="${C.ink}">a</text>
  <text x="29" y="24" font-family="${FONT.sans}" font-size="13.5" font-weight="600" fill="${C.ink}">64 路丝网印刷银浆 PET 前臂袖套佩戴位置与参考电极</text>

  <!-- Gray 1918 public-domain forearm engraving rotated horizontally -->
  <g clip-path="url(#armClip)">
    <image href="data:image/png;base64,${forearmB64}" x="14" y="42" width="510" height="362"
           transform="rotate(24 270 225)" opacity="0.88"/>
  </g>

  <!-- Translucent PET flexible sleeve polygon wrapped over mid-forearm -->
  <path d="M 134 170 L 266 179 L 258 281 L 128 292 Z"
        fill="${C.accentSoft}" fill-opacity="0.48" stroke="${C.accent}" stroke-width="1.5" stroke-dasharray="4 2.5"/>

  <!-- 4x7 visible staggered silver-ink electrode array & traces -->
  ${armGrid}

  <!-- FFC collector tab & 8-layer rigid PCB -->
  <path d="M 178 288 L 214 285 L 212 316 L 180 316 Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.2"/>
  <rect x="172" y="316" width="48" height="34" rx="2" fill="${C.green}" opacity="0.92"/>
  <rect x="178" y="322" width="14" height="12" fill="#e8e4d8" opacity="0.9"/>
  <rect x="196" y="322" width="18" height="22" fill="#23241e" opacity="0.65"/>
  <line x1="220" y1="333" x2="262" y2="333" stroke="${C.ink}" stroke-width="0.9"/>
  <text x="267" y="330" font-family="${FONT.sans}" font-size="11.5" font-weight="600" fill="${C.ink}">8 层刚性主板 + 电池</text>
  <text x="267" y="346" font-family="${FONT.mono}" font-size="10.5" fill="${C.muted}">64 ch ASIC · SmartFusion2 FPGA · 26 g</text>

  <!-- Elbow Ag/AgCl wet reference electrode -->
  <circle cx="72" cy="212" r="9.5" fill="${C.paper}" stroke="${C.green}" stroke-width="1.6"/>
  <circle cx="72" cy="212" r="3.6" fill="${C.green}"/>
  <path d="M 72 222 C 74 286, 128 332, 172 332" fill="none" stroke="${C.green}" stroke-width="1.25" stroke-dasharray="3 2"/>
  <line x1="72" y1="202" x2="72" y2="128" stroke="${C.green}" stroke-width="0.9"/>
  <text x="24" y="106" font-family="${FONT.sans}" font-size="11.5" font-weight="600" fill="${C.green}">肘部 Ag/AgCl 参考电极</text>
  <text x="24" y="121" font-family="${FONT.sans}" font-size="10.5" fill="${C.muted}">单端采样共同参考电位</text>

  <!-- Sleeve width drafting dimension line (8.2 cm) -->
  <line x1="134" y1="150" x2="266" y2="150" stroke="${C.accent}" stroke-width="1.1"/>
  <line x1="134" y1="145" x2="134" y2="165" stroke="${C.accent}" stroke-width="0.9"/>
  <line x1="266" y1="145" x2="266" y2="174" stroke="${C.accent}" stroke-width="0.9"/>
  <text x="200" y="143" text-anchor="middle" font-family="${FONT.mono}" font-size="11.5" font-weight="700" fill="${C.accent}">8.2 cm（轴向 4 列）</text>

  <!-- Circumferential wrap arrow + clean label in wide open space above forearm -->
  <path d="M 282 184 C 294 212, 294 248, 280 276" fill="none" stroke="${C.accent}" stroke-width="1.25"/>
  <path d="M 278 191 L 282 183 L 287 190" fill="none" stroke="${C.accent}" stroke-width="1.1"/>
  <path d="M 276 269 L 280 277 L 286 271" fill="none" stroke="${C.accent}" stroke-width="1.1"/>
  <path d="M 289 194 L 316 96 L 328 96" fill="none" stroke="${C.accent}" stroke-width="0.9"/>
  <text x="333" y="93" font-family="${FONT.mono}" font-size="11" font-weight="700" fill="${C.accent}">29.3 cm 绕臂全圈</text>
  <text x="333" y="109" font-family="${FONT.sans}" font-size="10.5" fill="${C.muted}">16 列 · 逐点涂 SignaGel 水凝胶</text>

  <!-- Vertical separator between Panel a and Panel b -->
  <line x1="552" y1="14" x2="552" y2="432" stroke="${C.rule}" stroke-width="1"/>

  <!-- Panel b: 1:1 true-scale unfolded area comparison -->
  <text x="568" y="24" font-family="${FONT.sans}" font-size="14.5" font-weight="700" fill="${C.ink}">b</text>
  <text x="585" y="24" font-family="${FONT.sans}" font-size="13.5" font-weight="600" fill="${C.ink}">1:1 展开面积与电极排布对照</text>

  <!-- Unfolded FlexEMG 29.3 x 8.2 cm sheet -->
  <text x="${bx}" y="${bTop - 10}" font-family="${FONT.sans}" font-size="11.5" font-weight="600" fill="${C.accent}">FlexEMG 水凝胶袖套（4×16 = 64 ch）</text>
  <rect x="${bx}" y="${bTop}" width="${sleeveW.toFixed(1)}" height="${sleeveH.toFixed(1)}" fill="${C.accentSoft}" fill-opacity="0.55" stroke="${C.accent}" stroke-width="1.3"/>
  ${sheetDots}
  <!-- Dimension ticks for unfolded sheet -->
  <line x1="${bx}" y1="${bTop + sleeveH + 12}" x2="${(bx + sleeveW).toFixed(1)}" y2="${bTop + sleeveH + 12}" stroke="${C.muted}" stroke-width="0.9"/>
  <line x1="${bx}" y1="${bTop + sleeveH + 8}" x2="${bx}" y2="${bTop + sleeveH + 16}" stroke="${C.muted}" stroke-width="0.9"/>
  <line x1="${(bx + sleeveW).toFixed(1)}" y1="${bTop + sleeveH + 8}" x2="${(bx + sleeveW).toFixed(1)}" y2="${bTop + sleeveH + 16}" stroke="${C.muted}" stroke-width="0.9"/>
  <text x="${(bx + sleeveW / 2).toFixed(1)}" y="${bTop + sleeveH + 26}" text-anchor="middle" font-family="${FONT.mono}" font-size="10.5" fill="${C.muted}">29.3 cm × 8.2 cm = 240.3 cm²</text>

  <!-- Same-scale typical 8-ch dry narrow wrist strap -->
  <text x="${bx}" y="${strapTop - 10}" font-family="${FONT.sans}" font-size="11.5" font-weight="600" fill="${C.green}">同比例对照：8 路干电极窄腕带</text>
  <rect x="${bx}" y="${strapTop}" width="${strapW.toFixed(1)}" height="${strapH.toFixed(1)}" fill="${C.greenFill}" fill-opacity="0.45" stroke="${C.green}" stroke-width="1.2"/>
  ${strapDots}
  <text x="${bx}" y="${strapTop + strapH + 17}" font-family="${FONT.mono}" font-size="10.5" fill="${C.muted}">~18 × 2.5 cm ≈ 45 cm²（仅 1/5 接触面积）</text>

  <!-- Divider before electrode pitch detail -->
  <line x1="${bx}" y1="${magTop - 22}" x2="${W - 16}" y2="${magTop - 22}" stroke="${C.grid}" stroke-width="1"/>
  <text x="${bx}" y="${magTop - 5}" font-family="${FONT.sans}" font-size="11.5" font-weight="600" fill="${C.ink}">局部阵列节距（mm）</text>

  <!-- 2x2 magnified staggered electrode pads -->
  <circle cx="${mX1}" cy="${mY1}" r="11" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.4"/>
  <circle cx="${mX1}" cy="${mY2}" r="11" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.4"/>
  <circle cx="${mX2}" cy="${mY1 + mOff}" r="11" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.4"/>
  <circle cx="${mX2}" cy="${mY2 + mOff}" r="11" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.4"/>

  <!-- Horizontal pitch 17.8 mm -->
  <line x1="${mX1}" y1="${mY1 - 20}" x2="${mX2}" y2="${mY1 - 20}" stroke="${C.muted}" stroke-width="0.9"/>
  <line x1="${mX1}" y1="${mY1 - 24}" x2="${mX1}" y2="${mY1 - 12}" stroke="${C.muted}" stroke-width="0.9"/>
  <line x1="${mX2}" y1="${mY1 - 24}" x2="${mX2}" y2="${mY1 + mOff - 12}" stroke="${C.muted}" stroke-width="0.9"/>
  <text x="${(mX1 + mX2) / 2}" y="${mY1 - 25}" text-anchor="middle" font-family="${FONT.mono}" font-size="10.2" fill="${C.ink}">17.8 mm</text>

  <!-- Vertical pitch 14.3 mm -->
  <line x1="${mX1 - 22}" y1="${mY1}" x2="${mX1 - 22}" y2="${mY2}" stroke="${C.muted}" stroke-width="0.9"/>
  <line x1="${mX1 - 26}" y1="${mY1}" x2="${mX1 - 12}" y2="${mY1}" stroke="${C.muted}" stroke-width="0.9"/>
  <line x1="${mX1 - 26}" y1="${mY2}" x2="${mX1 - 12}" y2="${mY2}" stroke="${C.muted}" stroke-width="0.9"/>
  <text x="${mX1 - 26}" y="${(mY1 + mY2) / 2 + 4}" text-anchor="end" font-family="${FONT.mono}" font-size="10" fill="${C.ink}">14.3</text>

  <!-- Stagger offset 7.15 mm + pad diameter 4.3 mm -->
  <line x1="${mX2 + 20}" y1="${mY1}" x2="${mX2 + 20}" y2="${mY1 + mOff}" stroke="${C.accent}" stroke-width="1"/>
  <line x1="${mX1 + 12}" y1="${mY1}" x2="${mX2 + 24}" y2="${mY1}" stroke="${C.grid}" stroke-width="0.8" stroke-dasharray="2 2"/>
  <line x1="${mX2 + 12}" y1="${mY1 + mOff}" x2="${mX2 + 24}" y2="${mY1 + mOff}" stroke="${C.accent}" stroke-width="0.8"/>
  <text x="${mX2 + 28}" y="${mY1 + mOff / 2 + 4}" font-family="${FONT.mono}" font-size="10.2" fill="${C.accent}">错位 7.15 mm</text>
  <text x="${mX2 + 28}" y="${mY2 + 14}" font-family="${FONT.mono}" font-size="10.2" fill="${C.ink}">电极 Ø 4.3 mm</text>
  <text x="${mX2 + 28}" y="${mY2 + 29}" font-family="${FONT.sans}" font-size="10.2" fill="${C.muted}">15 µm 封装开窗</text>

  <!-- Minimal bottom source hairline -->
  <line x1="12" y1="${H - 28}" x2="${W - 12}" y2="${H - 28}" stroke="${C.rule}" stroke-width="0.9"/>
  <text x="12" y="${H - 11}" font-family="${FONT.sans}" font-size="10.5" fill="${C.faint}">底图：Henry Gray, Anatomy of the Human Body (1918, 公版) · 电极尺寸与参数据 Moin et al., Nature Electronics 4, 54–63 (2021) Fig. 1 与 Methods</text>
</svg>`;
}

// ===========================================================================
// 图 2：fig-001-fig6b-v5.png — 极简双姿线稿 + Fig. 6b 全部 60 个 400 DPI 真实试次散点
// ===========================================================================
function markerSvg(shape, cx, cy, r = 4.2) {
  const stroke = `fill="${C.paper}" stroke="${C.ink}" stroke-width="1.3"`;
  if (shape === "O") {
    return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}" ${stroke}/>`;
  }
  if (shape === "U") {
    // Up triangle △
    const p = `${cx},${cy - r - 0.6} ${cx - r - 0.4},${cy + r * 0.85} ${cx + r + 0.4},${cy + r * 0.85}`;
    return `<polygon points="${p}" ${stroke} stroke-linejoin="round"/>`;
  }
  if (shape === "D") {
    // Down triangle ▽
    const p = `${cx},${cy + r + 0.6} ${cx - r - 0.4},${cy - r * 0.85} ${cx + r + 0.4},${cy - r * 0.85}`;
    return `<polygon points="${p}" ${stroke} stroke-linejoin="round"/>`;
  }
  if (shape === "M") {
    // Diamond ◇
    const p = `${cx},${cy - r - 0.7} ${cx + r + 0.2},${cy} ${cx},${cy + r + 0.7} ${cx - r - 0.2},${cy}`;
    return `<polygon points="${p}" ${stroke} stroke-linejoin="round"/>`;
  }
  if (shape === "S") {
    // Square □
    const s = r * 1.7;
    return `<rect x="${(cx - s / 2).toFixed(1)}" y="${(cy - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" ${stroke}/>`;
  }
  if (shape === "T") {
    // 5-point star ☆
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r + 1.1 : (r + 1.1) * 0.44;
      pts.push(`${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(" ")}" ${stroke} stroke-linejoin="round"/>`;
  }
  return "";
}

function buildFig6bScatterSvg() {
  const W = 840;
  const H = 588;
  const hangB64 = readFileSync(HANGING_ENGRAVING).toString("base64");
  const armB64 = readFileSync(ARMREST_ENGRAVING).toString("base64");

  // Panel a (left 0..204): Authentic 19th-century copperplate anatomical engravings (matched head/torso scale)
  // Hanging: 288x1091 -> h=222, w=59 (centered at x=100 -> x=70.5, y=42)
  // Armrest: 640x878  -> h=164, w=120 (torso aligned to match hanging figure -> x=50, y=322)
  const panelA = `
  <text x="12" y="24" font-family="${FONT.sans}" font-size="14.5" font-weight="700" fill="${C.ink}">a</text>
  <text x="29" y="24" font-family="${FONT.sans}" font-size="13.5" font-weight="600" fill="${C.ink}">换臂姿实验对照</text>

  <!-- Vintage copperplate engraving 1: relaxed arm hanging naturally -->
  <image href="data:image/png;base64,${hangB64}" x="66" y="42" width="62" height="232" preserveAspectRatio="xMidYMid meet"/>
  <text x="98" y="290" text-anchor="middle" font-family="${FONT.sans}" font-size="12" font-weight="600" fill="${C.green}">原姿势：自然垂臂</text>
  <text x="98" y="305" text-anchor="middle" font-family="${FONT.sans}" font-size="10.6" fill="${C.muted}">初始训练 + 原条件基线</text>

  <!-- Minimal hairline transition arrow -->
  <line x1="98" y1="314" x2="98" y2="334" stroke="${C.accent}" stroke-width="1.2"/>
  <path d="M 94.5 329.5 L 98 334.5 L 101.5 329.5" fill="none" stroke="${C.accent}" stroke-width="1.2" stroke-linecap="round"/>

  <!-- Vintage copperplate engraving 2: elbow supported on chair armrest, forearm raised -->
  <image href="data:image/png;base64,${armB64}" x="42" y="340" width="122" height="167" preserveAspectRatio="xMidYMid meet"/>
  <text x="98" y="523" text-anchor="middle" font-family="${FONT.sans}" font-size="12" font-weight="600" fill="${C.accent}">新姿势：手肘支扶手</text>
  <text x="98" y="538" text-anchor="middle" font-family="${FONT.sans}" font-size="10.6" fill="${C.muted}">桡尺骨旋前 · 肌腹错位</text>
  <text x="98" y="553" text-anchor="middle" font-family="${FONT.mono}" font-size="10" fill="${C.faint}">更新：1×4 s · 50% 融合</text>

  <line x1="202" y1="14" x2="202" y2="554" stroke="${C.rule}" stroke-width="1"/>
  `;

  // Panel b (right 220..824): Pure Nature statistical bar + 60 individual scatter points plot (50%-100% scale)
  const plotL = 268;
  const plotR = 822;
  const plotT = 118;
  const plotB = 492;
  const yOf = (v) => plotB - ((v - 50) / 50) * (plotB - plotT);

  // Verified 400 DPI 6-trial scatter readings (○ ▽ △ = P1, ◇ □ ☆ = P2)
  // Ordered by engineering severity: Arm position (-19.1) -> Prolonged 2h (-10.8) -> New day (-5.8)
  const groups = [
    {
      label: "换臂姿",
      sub: "Arm position · 垂臂 → 支肘",
      xCenter: 372,
      bars: [
        {
          kind: "base",
          mean: 96.0,
          pts: [
            ["M", 99.7, -5],
            ["S", 99.3, 5],
            ["T", 98.8, -1],
            ["O", 97.6, 4],
            ["U", 94.0, -3],
            ["D", 86.8, 1],
          ],
        },
        {
          kind: "direct",
          mean: 76.9,
          pts: [
            ["T", 93.3, 0],
            ["S", 90.0, 0],
            ["U", 87.1, 0],
            ["M", 76.2, 0],
            ["O", 60.5, 0],
            ["D", 54.3, 0],
          ],
        },
        {
          kind: "retain",
          mean: 90.8,
          pts: [
            ["T", 97.8, 0],
            ["S", 94.4, 0],
            ["U", 92.2, -4],
            ["O", 90.9, 4],
            ["M", 88.4, 0],
            ["D", 81.1, 0],
          ],
        },
        {
          kind: "updated",
          mean: 92.6,
          pts: [
            ["T", 99.0, 0],
            ["S", 96.7, -5],
            ["D", 96.5, 5],
            ["U", 94.1, 0],
            ["M", 86.4, 0],
            ["O", 82.9, 0],
          ],
        },
      ],
    },
    {
      label: "持续佩戴 2 h",
      sub: "Prolonged · 日常活动未脱",
      xCenter: 576,
      bars: [
        {
          kind: "base",
          mean: 96.0,
          pts: [
            ["S", 99.8, -5],
            ["M", 99.5, 5],
            ["O", 99.4, 0],
            ["T", 96.6, 0],
            ["U", 94.0, 0],
            ["D", 86.7, 0],
          ],
        },
        {
          kind: "direct",
          mean: 85.3,
          pts: [
            ["M", 96.1, 0],
            ["O", 93.0, 0],
            ["U", 85.9, -4],
            ["T", 84.4, 4],
            ["D", 81.9, 0],
            ["S", 70.4, 0],
          ],
        },
        {
          kind: "updated",
          mean: 92.6,
          pts: [
            ["T", 99.5, 0],
            ["M", 98.8, -5],
            ["O", 98.6, 5],
            ["D", 89.9, 0],
            ["U", 85.5, 0],
            ["S", 83.2, 0],
          ],
        },
      ],
    },
    {
      label: "隔天重戴",
      sub: "New day · 脱下 >16 h（均 19 h）",
      xCenter: 748,
      bars: [
        {
          kind: "base",
          mean: 97.9,
          pts: [
            ["T", 99.8, -6],
            ["U", 99.6, 6],
            ["S", 99.3, -2],
            ["O", 99.2, 3],
            ["D", 98.8, -5],
            ["M", 90.8, 0],
          ],
        },
        {
          kind: "direct",
          mean: 92.1,
          pts: [
            ["S", 96.3, -4],
            ["O", 95.9, 4],
            ["T", 94.7, 0],
            ["U", 90.3, 0],
            ["D", 88.2, -4],
            ["M", 87.3, 4],
          ],
        },
        {
          kind: "updated",
          mean: 97.7,
          pts: [
            ["O", 99.8, 0],
            ["D", 98.4, -5],
            ["S", 98.2, 5],
            ["U", 97.6, -2],
            ["M", 96.4, 4],
            ["T", 95.8, -4],
          ],
        },
      ],
    },
  ];

  let panelB = `
  <text x="220" y="24" font-family="${FONT.sans}" font-size="14.5" font-weight="700" fill="${C.ink}">b</text>
  <text x="237" y="24" font-family="${FONT.sans}" font-size="13.5" font-weight="600" fill="${C.ink}">原论文 Fig. 6b 逐组实测：均值柱与全部 6 次独立试次分布（n = 2 人 × 3 轮）</text>

  <!-- Clean two-row compact legend (bar series + participant markers) -->
  <g transform="translate(220, 46)">
    <rect x="0" y="-8" width="12" height="10" fill="${C.greenFill}" stroke="${C.green}" stroke-width="1.2"/>
    <text x="17" y="1" font-family="${FONT.sans}" font-size="11.2" fill="${C.ink}">初始基线（原条件）</text>

    <rect x="134" y="-8" width="12" height="10" fill="${C.accentFill}" stroke="${C.accent}" stroke-width="1.2"/>
    <text x="151" y="1" font-family="${FONT.sans}" font-size="11.2" fill="${C.ink}">旧模型直测新条件</text>

    <rect x="260" y="-8" width="12" height="10" fill="${C.paper}" stroke="${C.green}" stroke-width="1.8"/>
    <text x="277" y="1" font-family="${FONT.sans}" font-size="11.2" fill="${C.ink}">更新后回测原条件</text>

    <rect x="386" y="-8" width="12" height="10" fill="${C.greenMid}" stroke="${C.green}" stroke-width="1.2"/>
    <text x="403" y="1" font-family="${FONT.sans}" font-size="11.2" fill="${C.ink}">更新后测新条件</text>
  </g>
  <g transform="translate(220, 70)">
    ${markerSvg("O", 5, -3, 3.6)}
    ${markerSvg("D", 18, -3, 3.6)}
    ${markerSvg("U", 31, -3, 3.6)}
    <text x="41" y="1" font-family="${FONT.sans}" font-size="11" fill="${C.muted}">受试者 1（3 次独立试次）</text>

    ${markerSvg("M", 192, -3, 3.6)}
    ${markerSvg("S", 205, -3, 3.6)}
    ${markerSvg("T", 218, -3, 3.6)}
    <text x="228" y="1" font-family="${FONT.sans}" font-size="11" fill="${C.muted}">受试者 2（3 次独立试次）</text>

    <text x="602" y="1" text-anchor="end" font-family="${FONT.mono}" font-size="10.5" fill="${C.faint}">注：纵轴起自 50%</text>
  </g>
  `;

  // Horizontal gridlines & Y axis
  [50, 60, 70, 80, 90, 100].forEach((t) => {
    const y = yOf(t);
    panelB += `
    <line x1="${plotL}" y1="${y.toFixed(1)}" x2="${plotR}" y2="${y.toFixed(1)}" stroke="${t === 50 ? C.ink : C.grid}" stroke-width="${t === 50 ? 1.2 : 0.9}"/>
    <line x1="${plotL - 5}" y1="${y.toFixed(1)}" x2="${plotL}" y2="${y.toFixed(1)}" stroke="${C.ink}" stroke-width="1.1"/>
    <text x="${plotL - 9}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="${FONT.mono}" font-size="11.5" fill="${C.muted}">${t}</text>
    `;
  });

  // Left Y-axis spine + label
  panelB += `
  <line x1="${plotL}" y1="${plotT}" x2="${plotL}" y2="${plotB}" stroke="${C.ink}" stroke-width="1.2"/>
  <text x="232" y="${(plotT + plotB) / 2}" text-anchor="middle" transform="rotate(-90 232 ${(plotT + plotB) / 2})" font-family="${FONT.sans}" font-size="12" fill="${C.ink}">实时稳态分类准确率（%）</text>
  `;

  const barW = 34;
  const barGap = 11;

  groups.forEach((g) => {
    const n = g.bars.length;
    const totalW = n * barW + (n - 1) * barGap;
    const xStart = g.xCenter - totalW / 2;

    g.bars.forEach((b, bi) => {
      const bx = xStart + bi * (barW + barGap);
      const cx = bx + barW / 2;
      const yMean = yOf(b.mean);
      const barH = plotB - yMean;

      let fill = C.greenFill;
      let stroke = C.green;
      let sw = 1.2;
      let numColor = C.green;

      if (b.kind === "direct") {
        fill = C.accentFill;
        stroke = C.accent;
        numColor = C.accent;
      } else if (b.kind === "retain") {
        fill = C.paper;
        stroke = C.green;
        sw = 1.9;
        numColor = C.green;
      } else if (b.kind === "updated") {
        fill = C.greenMid;
        stroke = C.green;
        numColor = C.green;
      }

      // Clean architectural column (no diagonal hatch noise)
      panelB += `
      <rect x="${bx.toFixed(1)}" y="${yMean.toFixed(1)}" width="${barW}" height="${barH.toFixed(1)}"
            fill="${fill}" fill-opacity="${b.kind === "updated" ? "0.42" : b.kind === "retain" ? "0.95" : "0.78"}"
            stroke="${stroke}" stroke-width="${sw}"/>
      <line x1="${(bx - 1).toFixed(1)}" y1="${yMean.toFixed(1)}" x2="${(bx + barW + 1).toFixed(1)}" y2="${yMean.toFixed(1)}" stroke="${stroke}" stroke-width="2.2"/>
      `;

      // Plot all 6 individual trial scatter markers
      b.pts.forEach(([sh, val, dx]) => {
        panelB += markerSvg(sh, cx + dx, yOf(val), 4.0);
      });

      // Exact mean number placed cleanly above the top of the bar/scatter
      const maxPt = Math.max(b.mean, ...b.pts.map((p) => p[1]));
      const labelY = Math.min(yOf(maxPt) - 10, yMean - 10);
      const clampedY = Math.max(plotT - 14, labelY);
      panelB += `
      <text x="${cx.toFixed(1)}" y="${clampedY.toFixed(1)}" text-anchor="middle" font-family="${FONT.mono}" font-size="11.2" font-weight="700" fill="${numColor}">${b.mean.toFixed(1)}</text>
      `;
    });

    // Group x-axis label & clean delta line
    panelB += `
    <text x="${g.xCenter}" y="${plotB + 22}" text-anchor="middle" font-family="${FONT.sans}" font-size="13" font-weight="700" fill="${C.ink}">${esc(g.label)}</text>
    <text x="${g.xCenter}" y="${plotB + 39}" text-anchor="middle" font-family="${FONT.sans}" font-size="10.8" fill="${C.muted}">${esc(g.sub)}</text>
    `;
  });

  // Clean in-column worst-trial callouts (zero crossing adjacent bar borders)
  const armDirectCx = 372 - 22.5;
  const proDirectCx = 576;
  panelB += `
  <text x="${armDirectCx.toFixed(1)}" y="${(yOf(51.4)).toFixed(1)}" text-anchor="middle" font-family="${FONT.mono}" font-size="10" font-weight="700" fill="${C.accent}">54%</text>
  <text x="${proDirectCx.toFixed(1)}" y="${(yOf(66.2)).toFixed(1)}" text-anchor="middle" font-family="${FONT.mono}" font-size="10" font-weight="700" fill="${C.accent}">70%</text>
  `;

  const footer = `
  <line x1="12" y1="${H - 28}" x2="${W - 12}" y2="${H - 28}" stroke="${C.rule}" stroke-width="0.9"/>
  <text x="12" y="${H - 11}" font-family="${FONT.sans}" font-size="10.5" fill="${C.faint}">数据：Moin et al., Nature Electronics 4, 54–63 (2021) Fig. 6b · 400 DPI 还原全部 60 个个体试次与组均值（三组均降 11.89%、更新回升 9.50%）</text>
  `;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${C.paper}"/>
  ${panelA}
  ${panelB}
  ${footer}
</svg>`;
}

// ===========================================================================
// 图 3：fig-001-fig5a-v5.png — 原论文 Fig. 5a 完整 13×13 单色混淆矩阵热图
// 全部 13 行精确逐格核对自原论文 Fig. 5a，每行之和为 99.99%–100.00%
// ===========================================================================
function buildFig5aMatrixSvg() {
  const W = 820;
  const H = 640;

  const classes = [
    "静息 Rest",
    "食指屈 Index flex.",
    "食指伸 Index ext.",
    "中指屈 Middle flex.",
    "中指伸 Middle ext.",
    "无名指屈 Ring flex.",
    "无名指伸 Ring ext.",
    "小指屈 Pinky flex.",
    "小指伸 Pinky ext.",
    "拇指屈 Thumb flex.",
    "拇指伸 Thumb ext.",
    "拇指内收 Thumb add.",
    "拇指外展 Thumb abd.",
  ];
  const shortCols = [
    "静息",
    "食指屈",
    "食指伸",
    "中指屈",
    "中指伸",
    "无名指屈",
    "无名指伸",
    "小指屈",
    "小指伸",
    "拇指屈",
    "拇指伸",
    "拇指内收",
    "拇指外展",
  ];

  // Exact sparse matrix from Nature Electronics 2021 Fig. 5a
  const M = [
    { 0: 87.97, 1: 1.82, 2: 0.05, 3: 0.1, 4: 0.42, 5: 0.05, 6: 0.63, 7: 3.13, 9: 5.47, 10: 0.1, 12: 0.26 },
    { 0: 0.05, 1: 92.97, 2: 0.1, 7: 0.36, 9: 0.1, 10: 1.67, 11: 3.49, 12: 1.25 },
    { 0: 0.31, 2: 98.44, 6: 0.05, 7: 1.09, 9: 0.1 },
    { 1: 1.88, 3: 96.46, 5: 0.05, 7: 1.51, 11: 0.1 },
    { 1: 0.05, 4: 99.95 },
    { 3: 0.16, 5: 99.79, 7: 0.05 },
    { 6: 99.95, 10: 0.05 },
    { 1: 0.21, 2: 1.61, 3: 0.05, 7: 96.72, 9: 0.1, 10: 0.05, 11: 1.25 },
    { 8: 100 },
    { 0: 0.05, 1: 0.21, 3: 0.1, 7: 0.31, 9: 97.5, 10: 0.47, 11: 1.15, 12: 0.21 },
    { 8: 0.31, 10: 97.71, 11: 0.16, 12: 1.82 },
    { 1: 0.21, 7: 0.21, 9: 0.1, 10: 2.6, 11: 96.77, 12: 0.1 },
    { 0: 0.52, 1: 0.31, 9: 0.42, 10: 0.1, 11: 0.26, 12: 98.39 },
  ];

  const cell = 38.5;
  const gridX = 166;
  const gridY = 52;
  const gridW = cell * 13; // 500.5
  const gridH = cell * 13; // 500.5

  const fmtCell = (v) => {
    if (v === 100) return "100";
    if (v === 97.5) return "97.5";
    if (v === 2.6) return "2.6";
    return v.toFixed(2);
  };

  let cellsSvg = "";
  for (let r = 0; r < 13; r++) {
    const y = gridY + r * cell;
    // Row label (highlight Rest row in accent)
    const isRest = r === 0;
    cellsSvg += `
    <text x="${gridX - 10}" y="${(y + cell / 2 + 4).toFixed(1)}" text-anchor="end"
          font-family="${FONT.sans}" font-size="11.2" font-weight="${isRest ? 700 : 500}"
          fill="${isRest ? C.accent : C.ink}">${esc(classes[r])}</text>
    <line x1="${gridX - 4}" y1="${(y + cell / 2).toFixed(1)}" x2="${gridX}" y2="${(y + cell / 2).toFixed(1)}" stroke="${C.ink}" stroke-width="0.8"/>
    `;

    for (let c = 0; c < 13; c++) {
      const x = gridX + c * cell;
      const val = M[r][c];
      let bg = C.cellEmpty;
      if (val !== undefined) {
        if (r === c) {
          // Deep charcoal-ink for high diagonal accuracy; dark terracotta-slate for Rest 87.97%
          bg = isRest ? "#8c3322" : val >= 99 ? "#1f2421" : val >= 96 ? "#2a312c" : "#404842";
        } else {
          // Subtle warm-red wash proportional to off-diagonal leakage
          const alpha = Math.min(0.32, 0.04 + (val / 6.0) * 0.26);
          bg = `rgba(161, 62, 43, ${alpha.toFixed(2)})`;
        }
      }
      cellsSvg += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cell}" height="${cell}" fill="${bg}"/>`;
      if (val !== undefined) {
        const isDiag = r === c;
        cellsSvg += `
        <text x="${(x + cell / 2).toFixed(1)}" y="${(y + cell / 2 + 4).toFixed(1)}" text-anchor="middle"
              font-family="${FONT.mono}" font-size="${isDiag ? "10.6" : "9.8"}" font-weight="${isDiag || val >= 2.5 ? 700 : 500}"
              fill="${isDiag ? "#fbf9f2" : C.accent}">${fmtCell(val)}</text>
        `;
      }
    }
  }

  // Faint cell hairlines on Rest row to draw the eye cleanly without grid clutter
  cellsSvg += `
  <rect x="${gridX}" y="${gridY}" width="${gridW}" height="${cell}" fill="none" stroke="${C.accent}" stroke-width="1.2" opacity="0.55"/>
  <rect x="${gridX}" y="${gridY}" width="${gridW}" height="${gridH}" fill="none" stroke="${C.ink}" stroke-width="1.2"/>
  `;

  // Bottom column labels (45-deg rotated crisp Chinese short labels)
  for (let c = 0; c < 13; c++) {
    const cx = gridX + c * cell + cell / 2;
    const cy = gridY + gridH + 10;
    cellsSvg += `
    <line x1="${cx.toFixed(1)}" y1="${(gridY + gridH).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${(gridY + gridH + 4).toFixed(1)}" stroke="${C.ink}" stroke-width="0.8"/>
    <text x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" text-anchor="end" transform="rotate(-38 ${cx.toFixed(1)} ${cy.toFixed(1)})"
          font-family="${FONT.sans}" font-size="10.8" fill="${c === 0 ? C.accent : C.ink}">${esc(shortCols[c])}</text>
    `;
  }

  // Right side: monochrome scale bar + surgical minimal callout pointing to Rest row
  const cbX = gridX + gridW + 26;
  const cbY = gridY + 184;
  const cbH = 180;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="monoGrad" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="${C.cellEmpty}"/>
      <stop offset="100%" stop-color="#1f2421"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${C.paper}"/>

  <!-- Header -->
  <text x="12" y="26" font-family="${FONT.sans}" font-size="14" font-weight="700" fill="${C.ink}">原论文 Fig. 5a · 13 类基线实时混淆矩阵（总均分 97.12%）</text>
  <text x="${W - 12}" y="26" text-anchor="end" font-family="${FONT.mono}" font-size="11" fill="${C.muted}">4 s 稳态窗 · 预测分布 (%)</text>

  <!-- Axis titles -->
  <text x="20" y="${(gridY + gridH / 2).toFixed(1)}" text-anchor="middle" transform="rotate(-90 20 ${(gridY + gridH / 2).toFixed(1)})" font-family="${FONT.sans}" font-size="12" fill="${C.muted}">实际手势（Actual gesture）</text>
  <text x="${(gridX + gridW / 2).toFixed(1)}" y="${(gridY + gridH + 54).toFixed(1)}" text-anchor="middle" font-family="${FONT.sans}" font-size="12" fill="${C.muted}">片上预测类别（Predicted gesture）</text>

  ${cellsSvg}

  <!-- Minimal Rest-floor annotation aligned to Row 0 -->
  <line x1="${(gridX + gridW + 4).toFixed(1)}" y1="${(gridY + cell / 2).toFixed(1)}" x2="${(cbX - 2).toFixed(1)}" y2="${(gridY + cell / 2).toFixed(1)}" stroke="${C.accent}" stroke-width="1.2"/>
  <text x="${cbX}" y="${(gridY + 14).toFixed(1)}" font-family="${FONT.sans}" font-size="11.5" font-weight="700" fill="${C.accent}">静息地板 87.97%</text>
  <text x="${cbX}" y="${(gridY + 31).toFixed(1)}" font-family="${FONT.sans}" font-size="10.5" fill="${C.muted}">12.03% 漏成误触发</text>
  <text x="${cbX}" y="${(gridY + 47).toFixed(1)}" font-family="${FONT.mono}" font-size="10.2" fill="${C.accent}">5.47% → 拇指屈</text>
  <text x="${cbX}" y="${(gridY + 62).toFixed(1)}" font-family="${FONT.mono}" font-size="10.2" fill="${C.accent}">3.13% → 小指屈</text>
  <text x="${cbX}" y="${(gridY + 77).toFixed(1)}" font-family="${FONT.mono}" font-size="10.2" fill="${C.muted}">1.82% → 食指屈</text>

  <!-- Monochrome colorbar -->
  <rect x="${cbX}" y="${cbY}" width="12" height="${cbH}" fill="url(#monoGrad)" stroke="${C.ink}" stroke-width="0.9"/>
  <text x="${cbX + 18}" y="${cbY + 5}" font-family="${FONT.mono}" font-size="10.5" fill="${C.ink}">100%</text>
  <text x="${cbX + 18}" y="${cbY + cbH / 2 + 4}" font-family="${FONT.mono}" font-size="10.5" fill="${C.muted}">50%</text>
  <text x="${cbX + 18}" y="${cbY + cbH + 3}" font-family="${FONT.mono}" font-size="10.5" fill="${C.muted}">0%</text>

  <!-- Minimal bottom source hairline -->
  <line x1="12" y1="${H - 26}" x2="${W - 12}" y2="${H - 26}" stroke="${C.rule}" stroke-width="0.9"/>
  <text x="12" y="${H - 10}" font-family="${FONT.sans}" font-size="10.5" fill="${C.faint}">数据：Moin et al., Nature Electronics 4, 54–63 (2021) Fig. 5a · 对角线为正确率（白字），非对角线为误判占比（红字，空格为 0）</text>
</svg>`;
}

const plates = [
  { name: "fig-001-sleeve-v5", svg: buildSleeveAnatomySvg() },
  { name: "fig-001-fig6b-v6", svg: buildFig6bScatterSvg() },
  { name: "fig-001-fig5a-v5", svg: buildFig5aMatrixSvg() },
];

for (const p of plates) {
  const svgPath = path.join(SVG_DIR, `${p.name}.svg`);
  const pngPath = path.join(OUT_DIR, `${p.name}.png`);
  writeFileSync(svgPath, p.svg, "utf8");
  execFileSync("rsvg-convert", ["--width=2460", "--format=png", svgPath, "-o", pngPath], {
    stdio: "inherit",
  });
  console.log(`rendered ${pngPath}`);
}
