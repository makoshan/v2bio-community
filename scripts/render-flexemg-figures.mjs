#!/usr/bin/env node
// 生成 FlexEMG 周刊 #001 的两张期刊级矢量配图（760px 正文栏等比画布 -> 2280px 3x 视网膜 PNG）。
// 专为 684px 纸本阅读栏字号校准，保证正文原位不放大即可清晰阅读，零灰框、零斜纹、零截断。

import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SVG_DIR = path.join(ROOT, "evidence", "2026-11-29-flexemg-figs");
const OUT_DIR = path.join(ROOT, "forum", "public", "press");
mkdirSync(SVG_DIR, { recursive: true });
mkdirSync(OUT_DIR, { recursive: true });

const C = {
  paper: "#f8f5ec",
  ink: "#262620",
  muted: "#53584d",
  faint: "#7b7e72",
  rule: "#d5d0c2",
  grid: "#e5e0d2",
  green: "#2c4a3e",
  greenSoft: "#e7eee9",
  accent: "#9e402d",
  accentSoft: "#f5e8e3",
};

const FONT = {
  sans: "'PingFang SC', 'Hiragino Sans GB', -apple-system, sans-serif",
  mono: "'SF Mono', Menlo, Consolas, monospace",
};

const HALO = `paint-order="stroke" stroke="${C.paper}" stroke-width="5" stroke-linejoin="round"`;

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// ---------------------------------------------------------------------------
// 图 2：fig-001-flexemg-v3.png（760 × 860，适配 684px 阅读栏 0.90x 等比）
// Panel a：5 步水平闭环 + 2×2 硬件口径台账
// Panel b：图 6b 三组掉分与片上恢复双轨哑铃图（50%–100% 刻度）
// ---------------------------------------------------------------------------
function buildFlexEmgFig6bSvg() {
  const W = 760;
  const H = 868;
  const ML = 12;
  const MR = 12;
  const CW = W - ML - MR; // 736

  const steps = [
    { n: "01", title: "初始训练", sub: "13 类各 1×4 s", tone: C.ink },
    { n: "02", title: "原条件基线", sub: "均分 96–98%", tone: C.green },
    { n: "03", title: "换条件直测", sub: "直测 −11.89%", tone: C.accent },
    { n: "04", title: "片上更新", sub: "50% 位融合", tone: C.ink },
    { n: "05", title: "复测验证", sub: "回升 +9.50%", tone: C.green },
  ];

  const railY = 104;
  const nodeXs = steps.map((_, i) => ML + 62 + i * ((CW - 124) / 4));

  let panelA = `
  <text x="${ML}" y="30" font-family="${FONT.sans}" font-size="16" font-weight="700" fill="${C.ink}">a</text>
  <text x="${ML + 20}" y="30" font-family="${FONT.sans}" font-size="15.5" font-weight="600" fill="${C.ink}">FlexEMG 片上超维计算自适应闭环与硬件边界</text>
  <text x="${W - MR}" y="30" text-anchor="end" font-family="${FONT.mono}" font-size="11" fill="${C.faint}">ON-CHIP · 26 µs</text>

  <path d="M ${nodeXs[2]} ${railY - 22} C ${nodeXs[2] + 24} ${railY - 52}, ${nodeXs[4] - 24} ${railY - 52}, ${nodeXs[4]} ${railY - 22}"
        fill="none" stroke="${C.rule}" stroke-width="1.25" stroke-dasharray="3 3"/>
  <rect x="${(nodeXs[2] + nodeXs[4]) / 2 - 118}" y="${railY - 56}" width="236" height="18" fill="${C.paper}"/>
  <text x="${(nodeXs[2] + nodeXs[4]) / 2}" y="${railY - 43}" text-anchor="middle" font-family="${FONT.sans}" font-size="11.5" fill="${C.muted}">免云端回传 · 无反向传播 · 零历史样本</text>
  `;

  for (let i = 0; i < nodeXs.length - 1; i++) {
    const x1 = nodeXs[i] + 20;
    const x2 = nodeXs[i + 1] - 22;
    panelA += `
    <line x1="${x1}" y1="${railY}" x2="${x2}" y2="${railY}" stroke="${C.rule}" stroke-width="1.5"/>
    <path d="M ${x2 - 6} ${railY - 4} L ${x2} ${railY} L ${x2 - 6} ${railY + 4}" fill="none" stroke="${C.faint}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    `;
  }

  steps.forEach((s, i) => {
    const x = nodeXs[i];
    const fillBg = s.tone === C.accent ? C.accentSoft : s.tone === C.green ? C.greenSoft : C.paper;
    panelA += `
    <circle cx="${x}" cy="${railY}" r="17" fill="${fillBg}" stroke="${s.tone}" stroke-width="1.6"/>
    <text x="${x}" y="${railY + 4.5}" text-anchor="middle" font-family="${FONT.mono}" font-size="12" font-weight="700" fill="${s.tone}">${s.n}</text>
    <text x="${x}" y="${railY + 38}" text-anchor="middle" font-family="${FONT.sans}" font-size="13.5" font-weight="600" fill="${C.ink}">${esc(s.title)}</text>
    <text x="${x}" y="${railY + 56}" text-anchor="middle" font-family="${FONT.sans}" font-size="11.5" fill="${C.muted}">${esc(s.sub)}</text>
    `;
  });

  // 2×2 clean typographic hardware spec ledger (big readable text, zero box clutter)
  const specs = [
    { k: "电极形态（非干电极窄腕带）", v: "64 路银浆 PET 袖套 + 水凝胶 · 29.3×8.2 cm" },
    { k: "模拟前端与参考", v: "1 kHz / 15-bit / 700 µW ASIC · 肘部参考" },
    { k: "片上超维计算（占整机 <6% 功耗）", v: "SmartFusion2 FPGA · 1,000D HD · 4.39 µJ" },
    { k: "整机重量与续航", v: "整机 26 g · 约 6 h（射频回传占 >90% 功耗）" },
  ];
  const spTop = 180;
  const spMidX = ML + CW / 2;
  panelA += `
  <line x1="${ML}" y1="${spTop}" x2="${W - MR}" y2="${spTop}" stroke="${C.rule}" stroke-width="1"/>
  <line x1="${ML}" y1="${spTop + 52}" x2="${W - MR}" y2="${spTop + 52}" stroke="${C.grid}" stroke-width="1"/>
  <line x1="${ML}" y1="${spTop + 104}" x2="${W - MR}" y2="${spTop + 104}" stroke="${C.rule}" stroke-width="1"/>
  <line x1="${spMidX}" y1="${spTop + 10}" x2="${spMidX}" y2="${spTop + 94}" stroke="${C.grid}" stroke-width="1"/>
  `;
  specs.forEach((sp, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const tx = col === 0 ? ML : spMidX + 16;
    const ty = spTop + row * 52;
    panelA += `
    <text x="${tx}" y="${ty + 19}" font-family="${FONT.sans}" font-size="11" fill="${C.faint}">${esc(sp.k)}</text>
    <text x="${tx}" y="${ty + 39}" font-family="${FONT.sans}" font-size="12.2" font-weight="600" fill="${C.ink}">${esc(sp.v)}</text>
    `;
  });

  // Panel b
  const bHeadY = 326;
  const plotLeft = ML + 158;
  const plotRight = W - MR - 134;
  const plotW = plotRight - plotLeft;
  const xOf = (pct) => plotLeft + ((pct - 50) / 50) * plotW;

  const rows = [
    {
      title: "换臂姿",
      desc: "垂臂 → 手肘支扶手",
      base: 96.0,
      direct: 76.9,
      drop: "−19.1 pp",
      worst: 55.0,
      worstLabel: "最差单次 ~55%",
      updated: 92.6,
      gain: "+15.7 pp",
      retain: 90.8,
      note: null,
    },
    {
      title: "持续佩戴 2 小时",
      desc: "不脱设备日常活动 2 h",
      base: 96.0,
      direct: 85.3,
      drop: "−10.8 pp",
      worst: 70.0,
      worstLabel: "最差单次 ~70%",
      updated: 92.6,
      gain: "+7.3 pp",
      retain: null,
      note: "2 h 前状态已过，无法回测",
    },
    {
      title: "隔天重戴",
      desc: "脱下 >16 h（均 19 h）",
      base: 97.9,
      direct: 92.1,
      drop: "−5.8 pp",
      worst: null,
      worstLabel: null,
      updated: 97.7,
      gain: "+5.6 pp",
      retain: null,
      note: "昨日状态已过，无法回测",
    },
  ];

  let panelB = `
  <text x="${ML}" y="${bHeadY}" font-family="${FONT.sans}" font-size="16" font-weight="700" fill="${C.ink}">b</text>
  <text x="${ML + 20}" y="${bHeadY}" font-family="${FONT.sans}" font-size="15.5" font-weight="600" fill="${C.ink}">原论文图 6b 逐组拆读：三种漂移下的稳态准确率（按掉分排序）</text>
  <text x="${W - MR}" y="${bHeadY}" text-anchor="end" font-family="${FONT.mono}" font-size="11" fill="${C.faint}">2×3 = 6 TRIALS</text>

  <!-- Two clean, generous legend lines -->
  <g transform="translate(${ML}, ${bHeadY + 26})">
    <circle cx="6" cy="0" r="5.5" fill="${C.green}"/>
    <text x="17" y="4" font-family="${FONT.sans}" font-size="12" fill="${C.ink}">初始基线（原条件）</text>

    <circle cx="156" cy="0" r="5.5" fill="${C.accent}"/>
    <text x="167" y="4" font-family="${FONT.sans}" font-size="12" fill="${C.ink}">旧模型直测新条件</text>

    <circle cx="294" cy="0" r="5.5" fill="${C.paper}" stroke="${C.green}" stroke-width="2.4"/>
    <text x="305" y="4" font-family="${FONT.sans}" font-size="12" fill="${C.ink}">片上 50% 更新后测新条件</text>

    <rect x="476" y="-5" width="9.5" height="9.5" transform="rotate(45 480.75 0)" fill="${C.paper}" stroke="${C.green}" stroke-width="1.8"/>
    <text x="493" y="4" font-family="${FONT.sans}" font-size="12" fill="${C.ink}">回测原条件</text>

    <line x1="576" y1="0" x2="598" y2="0" stroke="${C.accent}" stroke-width="1.5" stroke-dasharray="2.5 2.5"/>
    <line x1="576" y1="-4.5" x2="576" y2="4.5" stroke="${C.accent}" stroke-width="1.6"/>
    <text x="605" y="4" font-family="${FONT.sans}" font-size="12" fill="${C.muted}">最差单试次</text>
  </g>
  `;

  const gridTop = bHeadY + 70;
  const gridBottom = 770;
  const ticks = [50, 60, 70, 80, 90, 100];

  ticks.forEach((t) => {
    const x = xOf(t);
    const isEnd = t === 50 || t === 100;
    panelB += `
    <line x1="${x}" y1="${gridTop}" x2="${x}" y2="${gridBottom}" stroke="${isEnd ? C.rule : C.grid}" stroke-width="${isEnd ? 1.1 : 1}"/>
    <text x="${x}" y="${gridBottom + 20}" text-anchor="middle" font-family="${FONT.mono}" font-size="12" fill="${C.muted}">${t}%</text>
    `;
  });

  panelB += `
  <text x="${ML}" y="${gridTop - 10}" font-family="${FONT.sans}" font-size="11.5" font-weight="600" fill="${C.faint}">扰动条件（13 类手势）</text>
  <text x="${(plotLeft + plotRight) / 2}" y="${gridTop - 10}" text-anchor="middle" font-family="${FONT.sans}" font-size="11.5" font-weight="600" fill="${C.faint}">稳态准确率（50%–100% 刻度）</text>
  <text x="${W - MR}" y="${gridTop - 10}" text-anchor="end" font-family="${FONT.sans}" font-size="11.5" font-weight="600" fill="${C.faint}">掉分 / 回升</text>
  <line x1="${ML}" y1="${gridTop}" x2="${W - MR}" y2="${gridTop}" stroke="${C.ink}" stroke-width="1.3"/>
  <line x1="${ML}" y1="${gridBottom}" x2="${W - MR}" y2="${gridBottom}" stroke="${C.ink}" stroke-width="1.3"/>
  `;

  const rowCenters = [458, 586, 710];
  rows.forEach((r, idx) => {
    const cy = rowCenters[idx];
    const yDrop = cy - 16;
    const yRec = cy + 20;

    if (idx > 0) {
      const sepY = (rowCenters[idx - 1] + cy) / 2 + 6;
      panelB += `<line x1="${ML}" y1="${sepY}" x2="${W - MR}" y2="${sepY}" stroke="${C.grid}" stroke-width="1"/>`;
    }

    panelB += `
    <text x="${ML}" y="${cy - 4}" font-family="${FONT.sans}" font-size="14.5" font-weight="700" fill="${C.ink}">${esc(r.title)}</text>
    <text x="${ML}" y="${cy + 16}" font-family="${FONT.sans}" font-size="11.8" fill="${C.muted}">${esc(r.desc)}</text>
    `;

    const xBase = xOf(r.base);
    const xDir = xOf(r.direct);
    const xUpd = xOf(r.updated);

    if (r.worst !== null) {
      const xW = xOf(r.worst);
      panelB += `
      <line x1="${xW}" y1="${yDrop}" x2="${xDir - 8}" y2="${yDrop}" stroke="${C.accent}" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.78"/>
      <line x1="${xW}" y1="${yDrop - 5.5}" x2="${xW}" y2="${yDrop + 5.5}" stroke="${C.accent}" stroke-width="1.8"/>
      <text x="${xW + 2}" y="${yDrop - 11}" text-anchor="start" font-family="${FONT.sans}" font-size="11.5" font-weight="600" fill="${C.accent}" ${HALO}>${esc(r.worstLabel)}</text>
      `;
    }

    const baseLabelX = r.base >= 95 ? plotRight + 8 : xBase + 10;
    const updLabelX = r.updated >= 95 ? plotRight + 8 : xUpd + 10;

    panelB += `
    <line x1="${xBase - 7}" y1="${yDrop}" x2="${xDir + 9}" y2="${yDrop}" stroke="${C.accent}" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M ${xDir + 15} ${yDrop - 4.5} L ${xDir + 8} ${yDrop} L ${xDir + 15} ${yDrop + 4.5}" fill="none" stroke="${C.accent}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${xBase}" cy="${yDrop}" r="6" fill="${C.green}"/>
    <text x="${baseLabelX}" y="${yDrop + 4.5}" font-family="${FONT.mono}" font-size="12.5" font-weight="600" fill="${C.green}" ${HALO}>${r.base.toFixed(1)}%</text>
    <circle cx="${xDir}" cy="${yDrop}" r="6" fill="${C.accent}"/>
    <text x="${xDir}" y="${yDrop - 12}" text-anchor="middle" font-family="${FONT.mono}" font-size="12.5" font-weight="700" fill="${C.accent}" ${HALO}>${r.direct.toFixed(1)}%</text>
    <line x1="${xDir}" y1="${yDrop + 7}" x2="${xDir}" y2="${yRec - 3}" stroke="${C.rule}" stroke-width="1" stroke-dasharray="2 2"/>
    `;

    panelB += `
    <line x1="${xDir + 3}" y1="${yRec}" x2="${xUpd - 10}" y2="${yRec}" stroke="${C.green}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M ${xUpd - 16} ${yRec - 4.5} L ${xUpd - 9} ${yRec} L ${xUpd - 16} ${yRec + 4.5}" fill="none" stroke="${C.green}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${xDir}" cy="${yRec}" r="3" fill="${C.faint}"/>
    <circle cx="${xUpd}" cy="${yRec}" r="6" fill="${C.paper}" stroke="${C.green}" stroke-width="2.6"/>
    <text x="${updLabelX}" y="${yRec + 4.5}" font-family="${FONT.mono}" font-size="12.5" font-weight="700" fill="${C.green}" ${HALO}>${r.updated.toFixed(1)}%</text>
    `;

    if (r.retain !== null) {
      const xRet = xOf(r.retain);
      const yRet = yRec + 26;
      panelB += `
      <line x1="${xRet}" y1="${yRec + 7}" x2="${xRet}" y2="${yRet - 7}" stroke="${C.rule}" stroke-width="1" stroke-dasharray="2 2"/>
      <rect x="${xRet - 5}" y="${yRet - 5}" width="10" height="10" transform="rotate(45 ${xRet} ${yRet})" fill="${C.paper}" stroke="${C.green}" stroke-width="2"/>
      <text x="${xRet - 12}" y="${yRet + 4.5}" text-anchor="end" font-family="${FONT.sans}" font-size="12" font-weight="600" fill="${C.green}" ${HALO}>回测旧姿 ${r.retain.toFixed(1)}%（未灾难性遗忘）</text>
      `;
    } else {
      panelB += `
      <text x="${plotRight}" y="${yRec + 25}" text-anchor="end" font-family="${FONT.sans}" font-size="11.5" fill="${C.faint}" ${HALO}>${esc(r.note)}</text>
      `;
    }

    panelB += `
    <text x="${W - MR}" y="${yDrop + 4.5}" text-anchor="end" font-family="${FONT.mono}" font-size="13.5" font-weight="700" fill="${C.accent}">${esc(r.drop)}</text>
    <text x="${W - MR}" y="${yRec + 4.5}" text-anchor="end" font-family="${FONT.mono}" font-size="13.5" font-weight="700" fill="${C.green}">${esc(r.gain)}</text>
    `;
  });

  const footer = `
  <line x1="${ML}" y1="${H - 48}" x2="${W - MR}" y2="${H - 48}" stroke="${C.rule}" stroke-width="1"/>
  <text x="${ML}" y="${H - 25}" font-family="${FONT.sans}" font-size="11.5" fill="${C.muted}">来源：Moin et al., Nature Electronics 4, 54–63 (2021) Fig. 6b · 三组均值直测 −11.89%、更新回升 +9.50%</text>
  <text x="${W - MR}" y="${H - 25}" text-anchor="end" font-family="${FONT.mono}" font-size="11" fill="${C.faint}">v2bio #001</text>
  `;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${C.paper}"/>
  ${panelA}
  ${panelB}
  ${footer}
</svg>`;
}

// ---------------------------------------------------------------------------
// 图 1：fig-001-hd-math-v3.png（760 × 940，适配 684px 阅读栏 0.90x 等比）
// Panel a：2×2 数学流水线（真上下标） + 2×2 FPGA 实测账本
// Panel b：统一 85%–100% 纵轴对齐的上下双段点图（Fig. 5a 13 类基线 + Fig. 6a 13→21 类扩充）
// ---------------------------------------------------------------------------
function buildHdMathSvg() {
  const W = 760;
  const H = 958;
  const ML = 12;
  const MR = 12;
  const CW = W - ML - MR; // 736

  const stages = [
    {
      n: "01",
      title: "增量 MAV 量化",
      eqSvg: `64 ch × 1 kHz → 6-bit 整数`,
      note: "50 ms 均值 · 250 ms 窗（80% 重叠）· 20 Hz",
      tone: C.ink,
    },
    {
      n: "02",
      title: "空间编码（Spatial Bundling）",
      eqSvg: `S<tspan baseline-shift="sub" font-size="10">t</tspan> = σ(Σ IM(ch) · f<tspan baseline-shift="sub" font-size="10">ch</tspan>)`,
      note: "元胞自动机现场吐出正交基，省片上 SRAM",
      tone: C.green,
    },
    {
      n: "03",
      title: "时间绑定（Temporal Binding）",
      eqSvg: `G<tspan baseline-shift="sub" font-size="10">t</tspan> = Π ρ<tspan baseline-shift="super" font-size="10">k</tspan>(S<tspan baseline-shift="sub" font-size="10">t+k</tspan>)`,
      note: "5 帧循环移位后逐位 XOR → 1,000D 时空向量",
      tone: C.green,
    },
    {
      n: "04",
      title: "单遍读写与 50% 位融合",
      eqSvg: `AM 21 槽 · 汉明距离判别`,
      note: "新旧各取 500 bit 拼接，免存旧样本与重训",
      tone: C.accent,
    },
  ];

  const colW = (CW - 28) / 2;

  let panelA = `
  <text x="${ML}" y="30" font-family="${FONT.sans}" font-size="16" font-weight="700" fill="${C.ink}">a</text>
  <text x="${ML + 20}" y="30" font-family="${FONT.sans}" font-size="15.5" font-weight="600" fill="${C.ink}">1,000 维时空超向量片上编码链与 FPGA 实测账本</text>
  <text x="${W - MR}" y="30" text-anchor="end" font-family="${FONT.mono}" font-size="11" fill="${C.faint}">FIG. 3–4 · HD PIPELINE</text>
  `;

  stages.forEach((st, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = ML + col * (colW + 28);
    const y = 68 + row * 82;
    panelA += `
    <line x1="${x}" y1="${y}" x2="${x + colW}" y2="${y}" stroke="${st.tone}" stroke-width="2.2"/>
    <text x="${x}" y="${y - 8}" font-family="${FONT.mono}" font-size="11.5" font-weight="700" fill="${st.tone}">${st.n}</text>
    <text x="${x + 24}" y="${y - 8}" font-family="${FONT.sans}" font-size="13.5" font-weight="700" fill="${C.ink}">${esc(st.title)}</text>
    <text x="${x}" y="${y + 24}" font-family="${FONT.mono}" font-size="13.5" font-weight="600" fill="${C.ink}">${st.eqSvg}</text>
    <text x="${x}" y="${y + 45}" font-family="${FONT.sans}" font-size="11.8" fill="${C.muted}">${esc(st.note)}</text>
    `;
    if (col === 0) {
      const ax = x + colW + 6;
      panelA += `
      <line x1="${ax}" y1="${y}" x2="${ax + 15}" y2="${y}" stroke="${C.faint}" stroke-width="1.5"/>
      <path d="M ${ax + 10} ${y - 4} L ${ax + 15} ${y} L ${ax + 10} ${y + 4}" fill="none" stroke="${C.faint}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      `;
    }
  });

  // 2×2 FPGA measured ledger
  const metrics = [
    { k: "全息冗余自证（Fig. 3g PCA 90% 方差）", v: "~10 维 → ~500 维", d: "信息均匀弥散，剪半合并仍保类中心" },
    { k: "SmartFusion2 FPGA 推理延迟（20.48 MHz）", v: "539 周期 · 26 µs", d: "占 84% 逻辑资源，算完即时钟门控休眠" },
    { k: "单次分类能耗（Agilent B2902A 实测）", v: "4.39 µJ / 50 ms", d: "单采样 2.437 µJ · 片上算法占整机 <6%" },
    { k: "6 h 续航真正耗电大头", v: ">90% 在射频回传", d: "nRF51822 以 >1 Mbps 回传 64 路原始波形" },
  ];
  const ledTop = 216;
  const midX = ML + CW / 2;
  panelA += `
  <line x1="${ML}" y1="${ledTop}" x2="${W - MR}" y2="${ledTop}" stroke="${C.rule}" stroke-width="1"/>
  <line x1="${ML}" y1="${ledTop + 62}" x2="${W - MR}" y2="${ledTop + 62}" stroke="${C.grid}" stroke-width="1"/>
  <line x1="${ML}" y1="${ledTop + 124}" x2="${W - MR}" y2="${ledTop + 124}" stroke="${C.rule}" stroke-width="1"/>
  <line x1="${midX}" y1="${ledTop + 10}" x2="${midX}" y2="${ledTop + 114}" stroke="${C.grid}" stroke-width="1"/>
  `;
  metrics.forEach((m, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const tx = col === 0 ? ML : midX + 16;
    const ty = ledTop + row * 62;
    panelA += `
    <text x="${tx}" y="${ty + 18}" font-family="${FONT.sans}" font-size="11.2" fill="${C.faint}">${esc(m.k)}</text>
    <text x="${tx}" y="${ty + 38}" font-family="${FONT.mono}" font-size="14" font-weight="700" fill="${i === 3 ? C.accent : C.ink}">${esc(m.v)}</text>
    <text x="${tx}" y="${ty + 54}" font-family="${FONT.sans}" font-size="11.2" fill="${C.muted}">${esc(m.d)}</text>
    `;
  });

  // Panel b: Unified 85%-100% horizontal axis, stacked b1 (Fig. 5a) + b2 (Fig. 6a)
  const bHeadY = 384;
  const plotL = ML + 178;
  const plotR = W - MR - 108;
  const xOf = (v) => plotL + ((v - 85) / 15) * (plotR - plotL);
  const gridTop = bHeadY + 34;
  const secSplitY = 674;
  const gridBot = 854;

  let panelB = `
  <text x="${ML}" y="${bHeadY}" font-family="${FONT.sans}" font-size="16" font-weight="700" fill="${C.ink}">b</text>
  <text x="${ML + 20}" y="${bHeadY}" font-family="${FONT.sans}" font-size="15.5" font-weight="600" fill="${C.ink}">两条实测边界：静息态 Rest 地板（Fig. 5a）与片上词表扩充（Fig. 6a）</text>
  <text x="${W - MR}" y="${bHeadY}" text-anchor="end" font-family="${FONT.mono}" font-size="11" fill="${C.faint}">85%–100% SCALE</text>
  <line x1="${ML}" y1="${gridTop}" x2="${W - MR}" y2="${gridTop}" stroke="${C.ink}" stroke-width="1.3"/>
  <line x1="${ML}" y1="${gridBot}" x2="${W - MR}" y2="${gridBot}" stroke="${C.ink}" stroke-width="1.3"/>
  `;

  [85, 90, 95, 100].forEach((t) => {
    const x = xOf(t);
    const isEnd = t === 85 || t === 100;
    panelB += `
    <line x1="${x}" y1="${gridTop}" x2="${x}" y2="${gridBot}" stroke="${isEnd ? C.rule : C.grid}" stroke-width="${isEnd ? 1.1 : 1}"/>
    <text x="${x}" y="${gridBot + 20}" text-anchor="middle" font-family="${FONT.mono}" font-size="12" fill="${C.muted}">${t}%</text>
    `;
  });

  // Sub-section 1: Fig. 5a
  const xMean = xOf(97.12);
  panelB += `
  <text x="${ML}" y="${gridTop + 20}" font-family="${FONT.sans}" font-size="12.5" font-weight="700" fill="${C.green}">Fig. 5a · 13 类基线稳态准确率（均分 97.12%）</text>
  <line x1="${xMean}" y1="${gridTop + 28}" x2="${xMean}" y2="${secSplitY - 8}" stroke="${C.green}" stroke-width="1.3" stroke-dasharray="3 3"/>
  <text x="${xMean - 6}" y="${gridTop + 20}" text-anchor="end" font-family="${FONT.mono}" font-size="11.5" font-weight="600" fill="${C.green}" ${HALO}>均值 97.12%</text>
  `;

  const b1Rows = [
    { label: "无名指屈伸", sub: "全表最高", val: 99.95, tone: C.green },
    { label: "中指伸展", sub: "典型单指", val: 99.79, tone: C.green },
    { label: "其余 9 类单指", sub: "13 类主力区间", range: [96.5, 99.7], tone: C.green },
    { label: "食指屈曲", sub: "倒数第二", val: 92.97, tone: C.muted },
    { label: "静息态 Rest", sub: "全表地板 · σ 抹幅值", val: 87.97, tone: C.accent, alert: true },
  ];

  b1Rows.forEach((r, i) => {
    const y = gridTop + 52 + i * 44;
    if (i > 0) {
      panelB += `<line x1="${ML}" y1="${y - 22}" x2="${W - MR}" y2="${y - 22}" stroke="${C.grid}" stroke-width="0.85"/>`;
    }
    panelB += `
    <text x="${ML}" y="${y - 1}" font-family="${FONT.sans}" font-size="13.2" font-weight="${r.alert ? 700 : 600}" fill="${r.alert ? C.accent : C.ink}">${esc(r.label)}</text>
    <text x="${ML}" y="${y + 15}" font-family="${FONT.sans}" font-size="11" fill="${r.alert ? C.accent : C.faint}">${esc(r.sub)}</text>
    `;
    if (r.range) {
      const x1 = xOf(r.range[0]);
      const x2 = xOf(r.range[1]);
      panelB += `
      <line x1="${x1}" y1="${y + 3}" x2="${x2}" y2="${y + 3}" stroke="${C.green}" stroke-width="7" stroke-linecap="round" opacity="0.28"/>
      <circle cx="${x1}" cy="${y + 3}" r="4.5" fill="${C.green}"/>
      <circle cx="${x2}" cy="${y + 3}" r="4.5" fill="${C.green}"/>
      <text x="${W - MR}" y="${y + 7}" text-anchor="end" font-family="${FONT.mono}" font-size="12.2" fill="${C.muted}">96.5–99.7%</text>
      `;
    } else {
      const xv = xOf(r.val);
      panelB += `
      <line x1="${plotL}" y1="${y + 3}" x2="${xv}" y2="${y + 3}" stroke="${r.tone}" stroke-width="${r.alert ? 2.8 : 2}" opacity="${r.alert ? 0.9 : 0.45}"/>
      <circle cx="${xv}" cy="${y + 3}" r="${r.alert ? 6.5 : 5.4}" fill="${r.tone}"/>
      <text x="${W - MR}" y="${y + 7}" text-anchor="end" font-family="${FONT.mono}" font-size="13" font-weight="700" fill="${r.tone}">${r.val.toFixed(2)}%</text>
      `;
    }
  });

  // Sub-section 2: Fig. 6a (aligned on exact same 85%–100% scale!)
  panelB += `
  <line x1="${ML}" y1="${secSplitY}" x2="${W - MR}" y2="${secSplitY}" stroke="${C.rule}" stroke-width="1.2"/>
  <text x="${ML}" y="${secSplitY + 22}" font-family="${FONT.sans}" font-size="12.5" font-weight="700" fill="${C.ink}">Fig. 6a · 不重训旧模型，直接向 AM 追加 8 类多指手势</text>
  `;

  const b2Rows = [
    { label: "初始 13 类单自由度", sub: "片上 AM 基线", val: 98.34, extra: "基线", tone: C.green },
    { label: "仅训 8 类多指手势", sub: "独立训练对照", val: 95.04, extra: "对照", tone: C.muted },
    { label: "扩充至 21 类合并", sub: "直接追加 8 条原型", val: 92.87, extra: "−5.47 pp", tone: C.accent },
  ];

  const xBase13 = xOf(98.34);
  const xExt21 = xOf(92.87);
  const yB2_0 = secSplitY + 52;
  const yB2_2 = secSplitY + 52 + 2 * 48;
  panelB += `
  <line x1="${xBase13}" y1="${yB2_0 + 8}" x2="${xBase13}" y2="${yB2_2 + 3}" stroke="${C.rule}" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="${xBase13}" y1="${yB2_2 + 3}" x2="${xExt21 + 9}" y2="${yB2_2 + 3}" stroke="${C.accent}" stroke-width="2" stroke-dasharray="3 2"/>
  <path d="M ${xExt21 + 15} ${yB2_2 - 1.5} L ${xExt21 + 8} ${yB2_2 + 3} L ${xExt21 + 15} ${yB2_2 + 7.5}" fill="none" stroke="${C.accent}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  `;

  b2Rows.forEach((r, i) => {
    const y = secSplitY + 52 + i * 48;
    if (i > 0) {
      panelB += `<line x1="${ML}" y1="${y - 24}" x2="${W - MR}" y2="${y - 24}" stroke="${C.grid}" stroke-width="0.85"/>`;
    }
    const xv = xOf(r.val);
    panelB += `
    <text x="${ML}" y="${y - 1}" font-family="${FONT.sans}" font-size="13.2" font-weight="600" fill="${C.ink}">${esc(r.label)}</text>
    <text x="${ML}" y="${y + 15}" font-family="${FONT.sans}" font-size="11" fill="${C.faint}">${esc(r.sub)}</text>
    <line x1="${plotL}" y1="${y + 3}" x2="${xv}" y2="${y + 3}" stroke="${r.tone}" stroke-width="2.4" opacity="0.6"/>
    <circle cx="${xv}" cy="${y + 3}" r="5.8" fill="${r.tone}"/>
    <text x="${W - MR}" y="${y + 1}" text-anchor="end" font-family="${FONT.mono}" font-size="13" font-weight="700" fill="${r.tone}">${r.val.toFixed(2)}%</text>
    <text x="${W - MR}" y="${y + 17}" text-anchor="end" font-family="${FONT.mono}" font-size="11" fill="${i === 2 ? C.accent : C.faint}">${esc(r.extra)}</text>
    `;
  });

  panelB += `
  <text x="${ML}" y="${gridBot + 46}" font-family="${FONT.sans}" font-size="11.8" fill="${C.accent}">工程启示：纯符号超向量抹去绝对幅值，Rest 掉到 87.97%（>12% 误触窗）；落地必须前置能量门限 VAD。</text>
  `;

  const footer = `
  <line x1="${ML}" y1="${H - 44}" x2="${W - MR}" y2="${H - 44}" stroke="${C.rule}" stroke-width="1"/>
  <text x="${ML}" y="${H - 22}" font-family="${FONT.sans}" font-size="11.5" fill="${C.muted}">来源：Moin et al., Nature Electronics 4, 54–63 (2021) Fig. 3g, Fig. 4, Fig. 5a &amp; Fig. 6a</text>
  <text x="${W - MR}" y="${H - 22}" text-anchor="end" font-family="${FONT.mono}" font-size="11" fill="${C.faint}">v2bio #001</text>
  `;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${C.paper}"/>
  ${panelA}
  ${panelB}
  ${footer}
</svg>`;
}

const figs = [
  { name: "fig-001-flexemg-v3", svg: buildFlexEmgFig6bSvg() },
  { name: "fig-001-hd-math-v3", svg: buildHdMathSvg() },
];

for (const f of figs) {
  const svgPath = path.join(SVG_DIR, `${f.name}.svg`);
  const pngPath = path.join(OUT_DIR, `${f.name}.png`);
  writeFileSync(svgPath, f.svg, "utf8");
  execFileSync("rsvg-convert", ["--width=2280", "--format=png", svgPath, "-o", pngPath], {
    stdio: "inherit",
  });
  console.log(`rendered ${pngPath}`);
}
