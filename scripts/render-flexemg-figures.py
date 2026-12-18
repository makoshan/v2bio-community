#!/usr/bin/env python3
"""生成 FlexEMG 周刊 #001 论文级配图（严格遵循 mako-figure §1 规范）。

规则对齐：
- 纯白底 >= 75%，一主（钢蓝 #2F5D8A）一辅（砖红 #B5563A），墨色 #1F2328，次级 #57606A，细线 #D0D7DE；
- 禁止红绿对立、大标题框、PPT 多色卡片、渐变阴影与文字轰炸；
- 颜色与纹理/符号双编码（45° 斜纹 + 实心/空心），转灰度仍清晰可读；
- 经 rsvg-convert 导出 2200px 视网膜 PNG。
"""
from __future__ import annotations

import pathlib
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
SVG_DIR = ROOT / "evidence" / "2026-11-29-flexemg-figs"
OUT_DIR = ROOT / "forum" / "public" / "press"
SVG_DIR.mkdir(parents=True, exist_ok=True)
OUT_DIR.mkdir(parents=True, exist_ok=True)

INK = "#1F2328"
MUTED = "#57606A"
RULE = "#D0D7DE"
GRID = "#EAECEF"
BLUE = "#2F5D8A"
BLUE_SOFT = "#EEF3F8"
RED = "#B5563A"

SANS = "'PingFang SC', 'Hiragino Sans GB', 'Helvetica Neue', sans-serif"
MONO = "Menlo, 'SF Mono', Consolas, monospace"


def build_fig2_fig6b_svg() -> str:
    """图 2：原论文 Fig. 6b 论文级分组柱状图（0–100% 诚实零基线，4 项单行图例）。"""
    W, H = 920, 500
    ML, MR, MT, MB = 72, 36, 92, 82
    PW = W - ML - MR
    PH = H - MT - MB

    def y_of(val: float) -> float:
        return MT + PH * (1.0 - val / 100.0)

    # 精确读数（Moin et al., Nature Electronics 4, 54–63 (2021) Fig. 6b，400 DPI 逐柱实测，n = 2×3 = 6）
    groups = [
        {
            "label": "换臂姿",
            "sub": "垂臂 → 支肘",
            "bars": [
                ("init", 96.0, None),
                ("old_new", 76.9, 55.0),
                ("upd_old", 90.8, None),
                ("upd_new", 92.6, None),
            ],
        },
        {
            "label": "持续佩戴 2 h",
            "sub": "日常活动未脱",
            "bars": [
                ("init", 96.0, None),
                ("old_new", 85.3, 70.0),
                ("upd_new", 92.6, None),
            ],
        },
        {
            "label": "隔天重戴",
            "sub": "脱下均 19 h",
            "bars": [
                ("init", 97.9, None),
                ("old_new", 92.1, None),
                ("upd_new", 97.7, None),
            ],
        },
    ]

    bar_styles = {
        "init": (BLUE_SOFT, BLUE, "1.3"),
        "old_new": (RED, RED, "1.2"),
        "upd_old": ("url(#hatch-blue-white)", BLUE, "1.3"),
        "upd_new": ("url(#hatch-white-on-blue)", BLUE, "1.2"),
    }

    lines = [
        f'<?xml version="1.0" encoding="UTF-8"?>',
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">',
        f'  <defs>',
        f'    <pattern id="hatch-blue-white" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">',
        f'      <rect width="7" height="7" fill="#FFFFFF"/>',
        f'      <line x1="0" y1="0" x2="0" y2="7" stroke="{BLUE}" stroke-width="1.8"/>',
        f'    </pattern>',
        f'    <pattern id="hatch-white-on-blue" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">',
        f'      <rect width="7" height="7" fill="{BLUE}"/>',
        f'      <line x1="0" y1="0" x2="0" y2="7" stroke="#FFFFFF" stroke-width="1.4" stroke-opacity="0.72"/>',
        f'    </pattern>',
        f'  </defs>',
        f'  <rect width="{W}" height="{H}" fill="#FFFFFF"/>',
    ]

    # 顶部单行灰副标（单图不加多余 (a) 角标，无大标题框）
    lines.append(
        f'  <text x="{ML}" y="30" font-family="{SANS}" font-size="13" fill="{MUTED}">三种佩戴变化下的实时稳态准确率（13 类手势，n = 2 人 × 3 轮 = 6 次试次均值）</text>'
    )

    # 图内单行图例（严格 4 项）
    legend = [
        ("init", "初始基线（原条件）"),
        ("old_new", "旧模型直测（新条件）"),
        ("upd_old", "更新后回测原条件"),
        ("upd_new", "片上更新后测新条件"),
    ]
    lx = ML
    ly = 54
    for key, text in legend:
        fill, stroke, sw = bar_styles[key]
        lines.append(
            f'  <rect x="{lx}" y="{ly - 10}" width="14" height="11" rx="1" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
        )
        lines.append(
            f'  <text x="{lx + 20}" y="{ly}" font-family="{SANS}" font-size="11.5" fill="{INK}">{text}</text>'
        )
        lx += 20 + len(text) * 12 + 24

    # Y 轴与水平细网格线（0–100%）
    for tick in (0, 20, 40, 60, 80, 100):
        yt = y_of(tick)
        if tick > 0:
            lines.append(
                f'  <line x1="{ML}" y1="{yt:.1f}" x2="{W - MR}" y2="{yt:.1f}" stroke="{GRID}" stroke-width="1"/>'
            )
        lines.append(
            f'  <line x1="{ML - 5}" y1="{yt:.1f}" x2="{ML}" y2="{yt:.1f}" stroke="{INK}" stroke-width="1.2"/>'
        )
        lines.append(
            f'  <text x="{ML - 10}" y="{yt + 4:.1f}" text-anchor="end" font-family="{MONO}" font-size="11" fill="{MUTED}">{tick}</text>'
        )

    # 坐标轴 L 形主轴（左 + 底）
    lines.append(f'  <line x1="{ML}" y1="{MT}" x2="{ML}" y2="{MT + PH}" stroke="{INK}" stroke-width="1.4"/>')
    lines.append(f'  <line x1="{ML}" y1="{MT + PH}" x2="{W - MR}" y2="{MT + PH}" stroke="{INK}" stroke-width="1.4"/>')

    # Y 轴标题
    lines.append(
        f'  <text x="20" y="{MT + PH / 2:.1f}" transform="rotate(-90 20 {MT + PH / 2:.1f})" '
        f'text-anchor="middle" font-family="{SANS}" font-size="12" fill="{INK}">分类准确率（%）</text>'
    )

    # 三组柱状图
    bar_w = 42
    gap = 10
    centers = [ML + PW * 0.21, ML + PW * 0.54, ML + PW * 0.84]
    y_base = y_of(0)

    for grp, cx in zip(groups, centers):
        n = len(grp["bars"])
        total_w = n * bar_w + (n - 1) * gap
        x0 = cx - total_w / 2.0

        for idx, (kind, val, min_val) in enumerate(grp["bars"]):
            bx = x0 + idx * (bar_w + gap)
            by = y_of(val)
            bh = y_base - by
            fill, stroke, sw = bar_styles[kind]
            lines.append(
                f'  <rect x="{bx:.1f}" y="{by:.1f}" width="{bar_w}" height="{bh:.1f}" '
                f'rx="1.5" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
            )
            val_color = RED if kind == "old_new" else INK
            lines.append(
                f'  <text x="{bx + bar_w / 2:.1f}" y="{by - 7:.1f}" text-anchor="middle" '
                f'font-family="{MONO}" font-size="11" font-weight="600" fill="{val_color}">{val:.1f}</text>'
            )
            # 最差单次试次下限标记（简洁空心菱形，无文字轰炸）
            if min_val is not None:
                ym = y_of(min_val)
                mx = bx + bar_w / 2
                lines.append(
                    f'  <line x1="{mx:.1f}" y1="{by + 4:.1f}" x2="{mx:.1f}" y2="{ym - 4:.1f}" '
                    f'stroke="#FFFFFF" stroke-width="1.3" stroke-dasharray="3 2.5"/>'
                )
                lines.append(
                    f'  <polygon points="{mx:.1f},{ym - 4.5:.1f} {mx + 4.5:.1f},{ym:.1f} '
                    f'{mx:.1f},{ym + 4.5:.1f} {mx - 4.5:.1f},{ym:.1f}" fill="#FFFFFF" stroke="{INK}" stroke-width="1.3"/>'
                )
                lines.append(
                    f'  <text x="{mx:.1f}" y="{ym + 16:.1f}" text-anchor="middle" '
                    f'font-family="{MONO}" font-size="10" fill="#FFFFFF">min {min_val:.0f}</text>'
                )

        # X 轴分组标签（两行：中文短名 + 次级条件）
        lines.append(
            f'  <text x="{cx:.1f}" y="{y_base + 22:.1f}" text-anchor="middle" '
            f'font-family="{SANS}" font-size="13" font-weight="600" fill="{INK}">{grp["label"]}</text>'
        )
        lines.append(
            f'  <text x="{cx:.1f}" y="{y_base + 38:.1f}" text-anchor="middle" '
            f'font-family="{SANS}" font-size="11" fill="{MUTED}">{grp["sub"]}</text>'
        )

    # 底部单行图注来源
    lines.append(
        f'  <text x="{ML}" y="{H - 16}" font-family="{SANS}" font-size="11" fill="{MUTED}">'
        f'数据：Moin et al., Nature Electronics 4, 54–63 (2021) Fig. 6b；菱形标出最差单次试次（换臂姿 ~55%，持续 2 h ~70%）。</text>'
    )
    lines.append("</svg>")
    return "\n".join(lines)


def build_fig1_hd_svg() -> str:
    """图 1：论文级 (a) 超维编码正交四框流 + (b) Fig. 5a / 6a 准确率边界极简单色图。"""
    W, H = 920, 540
    ML, MR = 36, 36

    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">',
        f'  <defs>',
        f'    <marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">',
        f'      <path d="M0,1 L7,4 L0,7 Z" fill="{BLUE}"/>',
        f'    </marker>',
        f'  </defs>',
        f'  <rect width="{W}" height="{H}" fill="#FFFFFF"/>',
    ]

    # (a) 四步极简正交流程（框内严格两行：编号/算式 + <=8字名词短语）
    lines.append(
        f'  <text x="{ML}" y="30" font-family="{SANS}" font-size="13" font-weight="700" fill="{BLUE}">(a)</text>'
        f'<text x="{ML + 26}" y="30" font-family="{SANS}" font-size="13" fill="{MUTED}">1,000 维超维计算片上流水线（26 µs / 50 ms 步进，无反向传播）</text>'
    )

    nodes = [
        ("64 ch · 6-bit MAV", "特征量化", False),
        ("St = σ(Σ IM·f)", "空间编码", False),
        ("Gt = Π ρ^k(St+k)", "时间绑定", False),
        ("AM 21 槽 · 50% 融合", "单遍更新与判别", True),
    ]
    bw, bh, gap = 186, 58, 34
    ny = 50
    for i, (top, bot, highlight) in enumerate(nodes):
        nx = ML + i * (bw + gap)
        fill = BLUE_SOFT if highlight else "#FFFFFF"
        stroke = BLUE if highlight else INK
        sw = "2.2" if highlight else "1.3"
        lines.append(
            f'  <rect x="{nx}" y="{ny}" width="{bw}" height="{bh}" rx="2" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
        )
        lines.append(
            f'  <text x="{nx + bw / 2:.1f}" y="{ny + 23}" text-anchor="middle" font-family="{MONO}" font-size="11" fill="{MUTED}">{top}</text>'
        )
        lines.append(
            f'  <text x="{nx + bw / 2:.1f}" y="{ny + 44}" text-anchor="middle" font-family="{SANS}" font-size="13" font-weight="600" fill="{INK}">{bot}</text>'
        )
        if i < len(nodes) - 1:
            x1 = nx + bw
            x2 = x1 + gap - 3
            yc = ny + bh / 2
            lines.append(
                f'  <line x1="{x1}" y1="{yc:.1f}" x2="{x2}" y2="{yc:.1f}" stroke="{BLUE}" stroke-width="1.5" marker-end="url(#arr)"/>'
            )

    # 分隔细线
    lines.append(f'  <line x1="{ML}" y1="136" x2="{W - MR}" y2="136" stroke="{RULE}" stroke-width="1"/>')

    # (b) Fig. 5a 与 Fig. 6a 实测边界水平柱/点图（85%–100%）
    lines.append(
        f'  <text x="{ML}" y="168" font-family="{SANS}" font-size="13" font-weight="700" fill="{BLUE}">(b)</text>'
        f'<text x="{ML + 26}" y="168" font-family="{SANS}" font-size="13" fill="{MUTED}">实测准确率边界：Fig. 5a 静息态地板与 Fig. 6a 片上扩词表</text>'
    )

    plot_l = 198
    plot_r = W - 96
    plot_t = 196
    plot_b = 464

    def x_of(val: float) -> float:
        return plot_l + (val - 85.0) / 15.0 * (plot_r - plot_l)

    # 垂直网格与 X 轴刻度
    for tick in (85, 90, 95, 100):
        xt = x_of(tick)
        lines.append(
            f'  <line x1="{xt:.1f}" y1="{plot_t}" x2="{xt:.1f}" y2="{plot_b}" stroke="{GRID}" stroke-width="1"/>'
        )
        lines.append(
            f'  <line x1="{xt:.1f}" y1="{plot_b}" x2="{xt:.1f}" y2="{plot_b + 5}" stroke="{INK}" stroke-width="1.2"/>'
        )
        lines.append(
            f'  <text x="{xt:.1f}" y="{plot_b + 20}" text-anchor="middle" font-family="{MONO}" font-size="11" fill="{MUTED}">{tick}%</text>'
        )

    # 13 类均值参考虚线 97.12%
    x_mean = x_of(97.12)
    lines.append(
        f'  <line x1="{x_mean:.1f}" y1="{plot_t}" x2="{x_mean:.1f}" y2="332" stroke="{MUTED}" stroke-width="1.2" stroke-dasharray="3 3"/>'
    )
    lines.append(
        f'  <text x="{x_mean:.1f}" y="{plot_t - 7}" text-anchor="middle" font-family="{MONO}" font-size="10.5" fill="{MUTED}">13 类均值 97.12%</text>'
    )

    rows = [
        ("无名指屈伸（最高）", 99.95, False, 218),
        ("中指伸展（典型单指）", 99.79, False, 248),
        ("食指屈曲（倒数第二）", 92.97, False, 278),
        ("静息态 Rest（地板）", 87.97, True, 308),
        ("初始 13 类单自由度", 98.34, False, 376),
        ("仅训 8 类多指手势", 95.04, False, 406),
        ("片上扩充至 21 类", 92.87, True, 436),
    ]

    # 组间轻虚线分隔 Fig. 5a 与 Fig. 6a
    lines.append(f'  <line x1="{ML}" y1="336" x2="{W - MR}" y2="336" stroke="{RULE}" stroke-width="1" stroke-dasharray="4 3"/>')
    lines.append(f'  <text x="{ML}" y="200" font-family="{MONO}" font-size="10.5" fill="{MUTED}">Fig. 5a</text>')
    lines.append(f'  <text x="{ML}" y="356" font-family="{MONO}" font-size="10.5" fill="{MUTED}">Fig. 6a</text>')

    for label, val, accent, ry in rows:
        xv = x_of(val)
        color = RED if accent else BLUE
        fill = RED if accent else BLUE
        lines.append(
            f'  <text x="{plot_l - 12}" y="{ry + 4}" text-anchor="end" font-family="{SANS}" font-size="12" '
            f'font-weight="{"600" if accent else "400"}" fill="{RED if accent else INK}">{label}</text>'
        )
        lines.append(
            f'  <line x1="{plot_l}" y1="{ry}" x2="{xv:.1f}" y2="{ry}" stroke="{color}" stroke-width="2.2"/>'
        )
        lines.append(
            f'  <circle cx="{xv:.1f}" cy="{ry}" r="4.5" fill="{fill}" stroke="#FFFFFF" stroke-width="1"/>'
        )
        lines.append(
            f'  <text x="{plot_r + 14}" y="{ry + 4}" font-family="{MONO}" font-size="11.5" '
            f'font-weight="{"700" if accent else "500"}" fill="{color}">{val:.2f}%</text>'
        )

    # L 形坐标轴
    lines.append(f'  <line x1="{plot_l}" y1="{plot_t}" x2="{plot_l}" y2="{plot_b}" stroke="{INK}" stroke-width="1.3"/>')
    lines.append(f'  <line x1="{plot_l}" y1="{plot_b}" x2="{plot_r}" y2="{plot_b}" stroke="{INK}" stroke-width="1.3"/>')

    # 底部来源
    lines.append(
        f'  <text x="{ML}" y="{H - 14}" font-family="{SANS}" font-size="11" fill="{MUTED}">'
        f'数据：Moin et al., Nature Electronics 4, 54–63 (2021) Fig. 3–4, Fig. 5a 与 Fig. 6a；横轴截断自 85% 以展示高分区间差异。</text>'
    )
    lines.append("</svg>")
    return "\n".join(lines)


def render(name: str, svg_text: str) -> pathlib.Path:
    svg_path = SVG_DIR / f"{name}.svg"
    png_path = OUT_DIR / f"{name}.png"
    svg_path.write_text(svg_text, encoding="utf-8")
    subprocess.run(
        ["rsvg-convert", "--width=2200", "--format=png", str(svg_path), "-o", str(png_path)],
        check=True,
    )
    print(f"rendered {png_path} ({png_path.stat().st_size} B)")
    return png_path


if __name__ == "__main__":
    render("fig-001-hd-math-v4", build_fig1_hd_svg())
    render("fig-001-flexemg-v4", build_fig2_fig6b_svg())
