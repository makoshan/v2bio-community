# v2bio.org 运行手册

Vultr 上的 HTTPS 由现有 nginx 站点终止。其回环端口 13420 在迁移期间转发到原站，完成后指向 VPS 网关 13422。网关从 `release/wiki/_site` 读取编译好的 Wiki，并把论坛流量交给回环 13421 的 Rails production。账户、帖子、评论及投票都在同一个论坛主库。

## 更新网站

在同步任何代码或编译产物到 VPS `~/v2bio-live/release/` 之前，**必须先通过前置发布门禁**：

```bash
bash scripts/deploy/preflight-release.sh --base http://127.0.0.1:3420
```

门禁硬性拦截以下四类事故：
1. **未提交/未跟踪文件直推生产**：`wiki/`、`forum/public/press/`、`scripts/` 等发布路径存在未跟踪（`??`）或未提交改动时拒绝放行；
2. **静态与编辑纯净度失败**：`bash scripts/check-all.sh` 覆盖上游 Gwern 穿透屏蔽、文末禁拼英文大段落与禁写稿自白；
3. **运行期 JS 注入穿透**：`node scripts/verify-rendered-pages.mjs` 在真实无头浏览器跑完 `script.js` 后校验可见 `.link-icon-hook == 0`、`.indicator-hook == 0`、`span.date-range sub == 0`、`#back-to-top == 0`、`/weekly/` `#TOC == 0` 与 0 横向溢出，并落盘**整页（`fullPage: true`）截图**（禁止只截首屏视口）；
4. **越权直发生产**：新内容或版式改动须先经整页截图核验与 Mako 放行，再由独立只读复核确认后同步生产；同步后须清 Cloudflare 缓存并对 `https://v2bio.org` 复跑 `verify-rendered-pages.mjs`。

在新版本目录中保留同一版论坛源码、`gateway.mjs`、`scripts/deploy/` 与已编译的 `wiki/_site/`。VPS 当前的版本目录是 `~/v2bio-live/release/`。用户数据、站点密钥以及 Rails 运行文件独立保存在 `~/v2bio-live/data/`，更新版本时只同步 release。论坛使用 `start-forum.sh` 构建依赖、预编译资源并启动服务，网关使用 `start-gateway.sh`。数据库的常规备份应使用 SQLite 在线备份接口。

## 从旧源站迁移一次

1. 让 VPS 的预演服务读取私有数据库副本。确认 13422 可返回 Wiki 文献索引、正确的论坛原帖、静态资源、登录页和普通 404。执行 `select-origin.sh bridge`，再由管理员执行 `switch-nginx-origin.sh --apply`，此时原站继续接收写入。
2. 在旧源站执行 `scripts/ctl.sh origin-freeze`，确认旧入口返回 503。用 `scripts/deploy/snapshot-forum.sh` 指向一个全新的私有目录。脚本检查数据库文件占用，生成四库和 SHA256SUMS，并封存旧库。
3. 用 SSH 把该目录传至 VPS 的 `~/v2bio-live/backup/` 下。在 VPS 运行 `install-forum-snapshot.sh`，参数使用快照的绝对路径。它校验文件、停预演容器、整体换入新目录并保留预演备份。
4. 确认新容器健康，按期望短码读取原帖，核对作者、楼层、投票及全文检索。执行 `select-origin.sh local` 让公网接受新写入，再在旧机运行 `scripts/ctl.sh origin-redirect`。从外网实测 HTTPS、索引和原帖，并确认同一次请求进入 VPS 容器日志。

正式接管后，以 VPS 的 SQLite 为准。回迁前先冻结当前写入端，备份其最新数据，再选择新的活动源站。旧快照只供核对。

## 查看运行状态

在 VPS 使用 `docker ps --filter name=v2bio`、`systemctl --user status v2bio-origin.socket`、`systemctl status nginx` 检查三段服务。Docker 的服务设为自动恢复，回环入口使用启用了 linger 的用户级 systemd。要验证外网，打开文献索引和其中一篇原帖，核对具体标题和正文，再检查一个不存在的链接确实返回 404。
