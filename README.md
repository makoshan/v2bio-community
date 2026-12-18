# v2bio — 生物电与人机交互中英双语社区与知识库

> **Live Site**：[https://v2bio.org](https://v2bio.org)  
> 面向表面肌电（sEMG）、脑电（EEG）、眼电（EOG）、低噪模拟前端与多模态人机交互建造者的**开源双语论坛 + 超文本 Wiki + 双语周刊一体化系统**。

采用**单仓一体（Monorepo）**组织，将 **Lobsters**（高质量讨论、邀请树与作者实验手记）与 **Gwern.net**（超文本 Wiki 词条、页边旁注、悬浮预览、双语周刊与 Sequence 在线成书）融合在同一个域名、同一套纸本印刷排版体系下。

---

## 实机预览

| 论坛首页（Lobsters Rails 8 定制纸本版式） | 双语周刊与超文本知识库（Gwern Hakyll） |
| :---: | :---: |
| ![v2bio 论坛首页](assets/v2bio-forum-home.png) | ![v2bio 双语周刊](assets/v2bio-weekly.png) |

---

## 系统架构

```mermaid
flowchart LR
  U["Browser / Reader"] --> GW["gateway.mjs\n同源统一网关 (:3420)\n缓存 / ETag / Gzip"]
  GW -->|"/, /t/*, /s/*, /~*, /gate/*, /invitations/*"| F["forum/\nLobsters (Rails 8 + Ruby 4 + SQLite3 FTS5)\n(:3421)"]
  GW -->|"/wiki/*, /en/*, /biohci/*, /sequences/*, /weekly/*"| W["wiki/_site\nGwern-style Hakyll / Pandoc 静态产物"]
  W -.->|"前端拉取 /t/*.json 动态聚合实验手记"| F
```

---

## 核心特性

1. **同一套纸本视觉，双引擎无缝切换**：暖纸底色、深墨正文、朱砂与古典科学图版，论坛讨论与 Wiki 长文共用刊头、导航、字体层级与响应式布局（详见 [`DESIGN.md`](DESIGN.md)）。
2. **定向约稿邀请（Prompted Invitations）**：沿用 Lobsters 公开邀请树，邀请人可在发邀时附带具体工程命题，无熟人引荐者可通过 `/invitations/request` 公开投稿入站。
3. **硬件安全准入门禁（`/gate`）**：与作者邀请解耦，用 1 道非隔离 USB 市电漏电流安全题拦截无防护接人体的危险操作。
4. **Gwern 超文本知识库与在线成书（Sequence）**：支持冰山摘要（`abstract`）、页边旁注（`sidenotes`）、悬浮预览（`extracts.js`）以及通过 `/t/*.json` 把论坛实验手记动态聚合回概念词条。
5. **与一源三发视频/图文管线联动**：配合开源的 [editorial-paper-video](https://github.com/makoshan/editorial-paper-video)，可把英文顶会论文与一手访谈直接转化为双语周刊、古典图版配图与精讲短视频。

---

## 目录结构

| 路径 | 职责 |
| :--- | :--- |
| `gateway.mjs` | Node.js 同源统一网关（默认 `127.0.0.1:3420`），按路径分发至 `wiki/_site` 或反向代理到 `forum`（`:3421`） |
| `forum/` | 基于 `lobsters/lobsters`（Rails 8 + SQLite3 + FTS5）定制的纸本杂志社区、作者手记页与 `/gate` 安全门禁 |
| `wiki/` | 基于 `gwern/gwern.net`（Hakyll / Pandoc）定制的双语知识库、周刊与《腕部肌电实验手册》Sequence |
| `scripts/ctl.sh` | 脱离控制终端（`setsid`）的论坛与网关启停、状态与健康检查脚本 |
| `scripts/check.mjs` | 静态语义 Token、页面资产与路由完整性检查 |
| `scripts/deploy/` | 生产容器化部署模板（`forum.Dockerfile`、`forum.compose.yml`、`compose.gateway.yml` 与切流脚本） |
| `DESIGN.md` | D1–D5 设计与机制规范真源 |
| `UPSTREAM.lock` | 上游 `lobsters/lobsters` 与 `gwern/gwern.net` 对齐基线 |

---

## 本机快速启动

> 前置环境：Node.js 20+、Ruby 4.0 + Bundler（用于 `forum/`）；如需本地重编 Wiki，另需 GHC + Cabal（或通过 `V2BIO_HAKYLL` 指定已编译的 Hakyll 路径）。

```bash
# 1. 启动 Forum (:3421, SQLite3 + FTS5) 与统一网关 (:3420)
bash scripts/ctl.sh start

# 2. 查看服务运行状态
bash scripts/ctl.sh status

# 3. 运行静态与集成自检
npm test

# 4. 单独编译 Wiki 静态站
bash wiki/build-production.sh --local

# 5. 停止本机全部服务
bash scripts/ctl.sh stop-all
```

### 导入双语经典文献帖

```bash
bash scripts/import-posts.sh "$PWD/forum/content/semg-classics" --dry-run
bash scripts/import-posts.sh "$PWD/forum/content/semg-classics" --apply
```

> 生产容器与零停机切换流程见 [`scripts/deploy/README.md`](scripts/deploy/README.md)。

---

## 相关开源项目

- **AI 论文/硬核科技视频与一源三发工作流**：[makoshan/editorial-paper-video](https://github.com/makoshan/editorial-paper-video)
- **开源 16 通道表面肌电手环社区**：[https://v2bio.org](https://v2bio.org)

---

## 开源协议与上游致谢

- 根目录统一网关、脚手架与设计稿采用 **MIT License**（见 [`LICENSE`](LICENSE)）。
- `forum/` 基于 [Lobsters](https://github.com/lobsters/lobsters)（**BSD-3-Clause**，见 [`forum/LICENSE`](forum/LICENSE)）。
- `wiki/` 基于 [Gwern.net](https://github.com/gwern/gwern.net) / Hakyll 体系（见 [`wiki/LICENSE`](wiki/LICENSE)）。
