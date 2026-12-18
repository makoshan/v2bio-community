---
title: "SENIAM：电极放置与测量规范的入口"
description: "Awesome EMG 肌电经典文库（教材与工程文档）：SENIAM：电极放置与测量规范的入口 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/merletti-farina-book/"
next: "/biohci/emg-library/oskoei-hu-2007/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「教材与工程文档」第 48 / 54 篇 · [English Version →](/en/biohci/emg-library/seniam/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Welcome to SENIAM |
| **作者 / 维护方** | 官方维护方（见原始资料链接） |
| **发表出处 / 仓库状态** | 官方文档/门户（HTTP 200 · Welcome to SENIAM） |
| **一手资料链接** | [http://www.seniam.org/](http://www.seniam.org/) |
| **配套代码与数据** | 官方规范站：[http://www.seniam.org/](http://www.seniam.org/)；对应共识论文见 [SENIAM 2000](/biohci/emg-library/hermens-2000/) 与站内讨论 [/s/he2000](/s/he2000)。 |
| **许可证与商业边界** | `http://www.seniam.org/` 实测 HTTP 200（`Welcome to SENIAM`）；**注意 `https://seniam.org/` 存在 TLS 证书主机名不匹配报错（curl 60）**。规范本身可供学术与工程遵循并引用 Hermens 等（2000），原站图文二次出版需另行核权。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 欧洲 Biomed II 资助项目 SENIAM（Surface ElectroMyoGraphy for the Non-Invasive Assessment of Muscles）的官方网站，提供按解剖部位查询的电极放置指引、传感器规格建议与信号处理共识。
- 本轮核验确认了一处实操排障细节：旧站仅 `http://www.seniam.org/` 可无错打开，`https://seniam.org/` 会触发 SSL 证书域名不匹配，因此链接与自动化抓取脚本需明确使用 HTTP 入口或标注浏览器证书提示。
- 对自研手环而言，SENIAM 的解剖坐标主要针对临床标准双极湿电极（如肱二头肌、桡侧腕屈肌等独立肌腹）；做环腕均匀干电极阵列时，应记录腕骨基准、周向序号与实际极距作为等价复现元数据。

> **电安全红线（人体采集通用禁令）**：凡涉及人体贴肤佩戴电极进行生物电采集或台架联调，严禁连接未经医用级隔离的市电供电电脑、调试器或充电适配器；必须采用纯电池无线供电或经独立核验的隔离与限流保护链路（详见 [台架与人体电安全门禁](/wiki-about/#safety-gate)）。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已实测 HTTP 200 与 HTTPS TLS 报错；原站各子页交互图文是否完整归档未逐页抓取，亦未申请原图站内转载授权。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/seniam/)
- [SENIAM 2000：如何正确放置表面肌电电极？](/biohci/emg-library/hermens-2000/)
- [站内既有双语论坛导读与讨论串（/s/he2000）](/s/he2000)
- [专题序列 #1：《腕部肌电实验手册》](/sequences/wrist-semg-manual/)
- [全球概览：生物电开源硬件、软件与数据集目录](/biohci/catalog/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)
