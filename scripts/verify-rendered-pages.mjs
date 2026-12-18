#!/usr/bin/env node
/**
 * v2bio 真实浏览器运行期 DOM 与整页（fullPage）截图门禁。
 * 零外部 npm 依赖：通过本机 Chrome CDP 协议在 JS（rewrite.js / extracts.js / wiki.js）执行完毕后，
 * 校验全站无可见 Gwern 图标、前置竖钩、英文年份下标（ya）、浮动返回按钮、周刊目录多余 #TOC、
 * 文末英文块与写稿自白，并导出整页 PNG 供人工与独立复核审阅。
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

function findChromeBinary() {
  const candidates = [
    process.env.V2BIO_CHROME,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const bin of candidates) {
    if (fs.existsSync(bin)) return bin;
  }
  throw new Error('未找到本机 Chrome / Chromium 可执行文件（可设 V2BIO_CHROME）');
}

async function launchChrome() {
  const chromeBin = findChromeBinary();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'v2bio-chrome-'));
  const child = spawn(
    chromeBin,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-background-networking',
      '--remote-debugging-port=0',
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] }
  );

  const wsUrl = await new Promise((resolve, reject) => {
    let buf = '';
    const timer = setTimeout(() => reject(new Error('等待 Chrome DevTools 端口超时')), 15000);
    child.stderr.on('data', (chunk) => {
      buf += chunk.toString('utf8');
      const m = buf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolve(m[1]);
      }
    });
    child.once('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome 提前退出 (code=${code}): ${buf.slice(-400)}`));
    });
  });

  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', (e) => reject(new Error(`CDP 连接失败: ${e.message || e}`)), { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  const listeners = new Map();

  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data.toString());
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
      else resolve(msg.result);
    } else if (msg.method) {
      const key = `${msg.sessionId || ''}:${msg.method}`;
      const list = listeners.get(key) || [];
      for (const fn of list) fn(msg.params || {});
    }
  });

  const send = (method, params = {}, sessionId = undefined) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject });
      const payload = sessionId ? { id, method, params, sessionId } : { id, method, params };
      ws.send(JSON.stringify(payload));
    });

  const waitEvent = (sessionId, method, timeoutMs = 20000) =>
    new Promise((resolve, reject) => {
      const key = `${sessionId}:${method}`;
      const timer = setTimeout(() => {
        off();
        reject(new Error(`等待事件 ${method} 超时`));
      }, timeoutMs);
      const fn = (params) => {
        clearTimeout(timer);
        off();
        resolve(params);
      };
      const off = () => {
        const arr = listeners.get(key) || [];
        listeners.set(key, arr.filter((x) => x !== fn));
      };
      const arr = listeners.get(key) || [];
      arr.push(fn);
      listeners.set(key, arr);
    });

  const close = async () => {
    try {
      ws.close();
    } catch {}
    if (!child.killed) {
      child.kill('SIGTERM');
      await new Promise((r) => setTimeout(r, 250));
      if (child.exitCode === null) child.kill('SIGKILL');
    }
    fs.rmSync(userDataDir, { recursive: true, force: true });
  };

  return { send, waitEvent, close };
}

const AUDIT_EXPR = `(() => {
  const isVisible = (el) => {
    if (!el) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0.5 && r.height > 0.5;
  };
  const countVisible = (sel) => Array.from(document.querySelectorAll(sel)).filter(isVisible).length;
  const staleBgSet = new Set(['rgb(255, 255, 255)', 'rgb(246, 246, 246)', 'rgb(248, 248, 248)', 'rgb(250, 250, 250)']);
  const countStaleBg = (sel) =>
    Array.from(document.querySelectorAll(sel)).filter((el) => isVisible(el) && staleBgSet.has(getComputedStyle(el).backgroundColor)).length;
  const text = document.body ? document.body.innerText : '';
  const path = location.pathname;
  const archivePage = document.body && document.body.classList.contains('press-weekly-archive');
  return {
    url: location.href,
    title: document.title,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    scrollHeight: Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0),
    visibleLinkIcons: countVisible('#markdownBody .link-icon-hook'),
    visibleIndicatorHooks: countVisible('#markdownBody .indicator-hook'),
    visibleDateRangeSubs: countVisible('span.date-range sub'),
    visibleBackToTop: countVisible('#back-to-top'),
    weeklyArchiveTocVisible: archivePage ? countVisible('#TOC') : 0,
    staleWhiteTableCells: countStaleBg('#markdownBody table :is(td, th)'),
    staleWhiteInlineCodes: countStaleBg('#markdownBody :not(pre) > code'),
    hasTrailingEnglishSummary:
      Boolean(document.getElementById('en-summary') || document.getElementById('english-takeaway')) ||
      /(?:^|\\n)\\s*English\\s+summary[.:：]|(?:^|\\n)\\s*English\\s+(?:Summary|Takeaway)\\b|English\\s+Summary\\s+for\\s+Global\\s+Builders|English\\s+reading\\s+note[.:：]/im.test(text),
    hasDraftingDiary: /写这篇草稿时|这篇备忘(?:最初)?动笔前|During\\s+drafting,?\\s+an\\s+automated\\s+AI|AI\\s*摘要(?:的)?现场翻车|AI\\s*错接线表/i.test(text),
  };
})()`;

async function auditRoute(cdp, baseUrl, route, width, outPath) {
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  try {
    await cdp.send('Page.enable', {}, sessionId);
    await cdp.send('Runtime.enable', {}, sessionId);
    await cdp.send(
      'Emulation.setDeviceMetricsOverride',
      { width, height: 900, deviceScaleFactor: width <= 420 ? 2 : 1, mobile: width <= 420 },
      sessionId
    );
    const loaded = cdp.waitEvent(sessionId, 'Page.loadEventFired', 25000);
    const fullUrl = new URL(route, baseUrl).toString();
    await cdp.send('Page.navigate', { url: fullUrl }, sessionId);
    await loaded;
    // 等待延迟脚本（rewrite.js / extracts.js / wiki.js）完成 DOM 注入
    await new Promise((r) => setTimeout(r, 900));

    const evalRes = await cdp.send(
      'Runtime.evaluate',
      { expression: AUDIT_EXPR, returnByValue: true },
      sessionId
    );
    if (evalRes.exceptionDetails) {
      throw new Error(`页面脚本求值异常: ${JSON.stringify(evalRes.exceptionDetails)}`);
    }
    const metrics = evalRes.result.value;

    if (outPath) {
      const capHeight = Math.min(Math.max(metrics.scrollHeight, 900), 16000);
      const shot = await cdp.send(
        'Page.captureScreenshot',
        {
          format: 'png',
          captureBeyondViewport: true,
          clip: { x: 0, y: 0, width, height: capHeight, scale: 1 },
        },
        sessionId
      );
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
    }

    const errors = [];
    if (metrics.visibleLinkIcons > 0) errors.push(`发现 ${metrics.visibleLinkIcons} 处可见 .link-icon-hook（Gwern 链接图标穿透）`);
    if (metrics.visibleIndicatorHooks > 0) errors.push(`发现 ${metrics.visibleIndicatorHooks} 处可见 .indicator-hook（前置竖钩穿透）`);
    if (metrics.visibleDateRangeSubs > 0) errors.push(`发现 ${metrics.visibleDateRangeSubs} 处可见 span.date-range sub（英文 ya 下标穿透）`);
    if (metrics.visibleBackToTop > 0) errors.push(`发现 ${metrics.visibleBackToTop} 处可见 #back-to-top（Gwern 浮动按钮穿透）`);
    if (metrics.weeklyArchiveTocVisible > 0) errors.push(`周刊目录页露出多余 #TOC`);
    if (metrics.staleWhiteTableCells > 0) errors.push(`发现 ${metrics.staleWhiteTableCells} 处表格单元格残留纯白/冷灰底色`);
    if (metrics.staleWhiteInlineCodes > 0) errors.push(`发现 ${metrics.staleWhiteInlineCodes} 处行内代码残留纯白/冷灰底色`);
    if (metrics.hasTrailingEnglishSummary) errors.push(`页面正文露出无厘头英文摘要块（English summary/Takeaway）`);
    if (metrics.hasDraftingDiary) errors.push(`页面正文露出内部写稿/AI 检索翻车自白`);
    if (metrics.scrollWidth > metrics.innerWidth + 2) {
      errors.push(`出现横向溢出 scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`);
    }
    return { route, width, metrics, errors };
  } finally {
    await cdp.send('Target.closeTarget', { targetId }).catch(() => {});
  }
}

async function runSelftest(cdp) {
  const brokenHtml = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>
    .link-icon-hook,.indicator-hook,#back-to-top,#TOC{display:inline-block;width:12px;height:12px;}
  </style></head><body class="press-weekly-archive">
    <div id="TOC">1 目录</div>
    <div id="markdownBody">
      <a class="link-page"><span class="indicator-hook">|</span>测试<span class="link-icon-hook">G</span></a>
      <p>从 <span class="date-range">1848<sub>178ya</sub></span> 年，含 <code style="background:#fafafa">/s/test</code></p>
      <table><tbody><tr><td style="background:#f6f6f6">斑马纹白底单元格</td></tr></tbody></table>
      <p>写这篇草稿时 AI 摘要的现场翻车</p>
      <p><strong>English summary.</strong> During drafting, an automated AI search summary failed.</p>
    </div>
    <a id="back-to-top">↑</a>
  </body></html>`;
  const colonAndAnchorHtml = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"></head><body>
    <div id="markdownBody">
      <section id="en-summary"><h1>English Summary</h1><p><strong>English summary:</strong> Colon variant should fail.</p></section>
    </div>
  </body></html>`;
  const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(req.url === '/colon' ? colonAndAnchorHtml : brokenHtml);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();
  try {
    const res = await auditRoute(cdp, `http://127.0.0.1:${port}`, '/', 1440, null);
    if (res.errors.length < 9) {
      throw new Error(`SELFTEST FAIL: 预期至少命中 9 类运行期缺陷，实测 ${res.errors.length}: ${res.errors.join('; ')}`);
    }
    const resColon = await auditRoute(cdp, `http://127.0.0.1:${port}`, '/colon', 1440, null);
    if (!resColon.metrics.hasTrailingEnglishSummary || resColon.errors.length < 1) {
      throw new Error(`SELFTEST FAIL: #en-summary 与冒号版 English summary: 未被拦截`);
    }
    console.log(`✓ verify-rendered-pages.mjs selftest passed (${res.errors.length} + ${resColon.errors.length} runtime probes turned RED as expected)`);
  } finally {
    server.close();
  }
}

async function main() {
  const args = process.argv.slice(2);
  const selftest = args.includes('--selftest');
  const getArg = (flag, fallback) => {
    const idx = args.indexOf(flag);
    return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
  };
  const baseUrl = getArg('--base', '');
  const outDir = getArg('--out-dir', '');
  const routesRaw = getArg(
    '--routes',
    '/weekly/,/weekly/flexemg/,/weekly/issue-001/,/weekly/issue-002/,/weekly/issue-003/,/weekly/issue-004/,/biohci/afe-and-electrodes/,/biohci/catalog/,/biohci/emg-canon/,/biohci/cross-donning/'
  );
  const widths = getArg('--widths', '1440,390')
    .split(',')
    .map((x) => Number(x.trim()))
    .filter((n) => n > 0);

  const cdp = await launchChrome();
  try {
    if (selftest) {
      await runSelftest(cdp);
      if (!baseUrl) return;
    }
    if (!baseUrl) {
      console.error('用法: node scripts/verify-rendered-pages.mjs [--selftest] --base http://127.0.0.1:3420 [--out-dir evidence/...] [--routes /weekly/,...]');
      process.exit(2);
    }
    const routes = routesRaw.split(',').map((s) => s.trim()).filter(Boolean);
    const allFailures = [];
    const summary = [];
    for (const route of routes) {
      const slug = route.replace(/^\/|\/$/g, '').replace(/[^a-zA-Z0-9_-]+/g, '_') || 'home';
      for (const width of widths) {
        const shotPath = outDir ? path.join(outDir, `${slug}-${width}-full.png`) : null;
        const result = await auditRoute(cdp, baseUrl, route, width, shotPath);
        summary.push({
          route,
          width,
          scrollHeight: result.metrics.scrollHeight,
          errors: result.errors,
          screenshot: shotPath,
        });
        if (result.errors.length > 0) {
          allFailures.push(`${route} @${width}px: ${result.errors.join(' | ')}`);
        } else {
          console.log(`PASS ${route} @${width}px (fullHeight=${result.metrics.scrollHeight}px${shotPath ? `, shot=${shotPath}` : ''})`);
        }
      }
    }
    if (outDir) {
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'rendered-audit.json'), JSON.stringify(summary, null, 2), 'utf8');
    }
    if (allFailures.length > 0) {
      console.error('✗ 真实浏览器运行期门禁 FAILED:');
      for (const f of allFailures) console.error(`  - ${f}`);
      process.exit(1);
    }
    console.log(`✓ ALL ${summary.length} RENDERED FULL-PAGE CHECKS PASSED`);
  } finally {
    await cdp.close();
  }
}

main().catch((err) => {
  console.error(err.stack || err.message || String(err));
  process.exit(1);
});
