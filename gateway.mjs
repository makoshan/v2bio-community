#!/usr/bin/env node
/**
 * v2bio 同源统一网关 (Port 3420)
 * - 将 /wiki, /en, /biohci/*, /sequences/*, /weekly/*, /static/*, /metadata/* 映射至 Gwern Hakyll 编译产物 wiki/_site
 * - 将其余社区路由 (/, /t/*, /s/*, /~*, /users, /invitations/*, /gate/* 等) 反向代理至 Lobsters Rails (Port 3421)
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WIKI_SITE_DIR = path.join(__dirname, 'wiki', '_site');
const PORT = Number(process.env.V2BIO_PORT || 3420);
const FORUM_PORT = Number(process.env.V2BIO_FORUM_PORT || 3421);
const PRIMARY_BIND = (process.env.V2BIO_BIND || '127.0.0.1').trim();
const EXTRA_BIND = (process.env.V2BIO_EXTRA_BIND || '').trim();

const originStateFile = process.env.V2BIO_ORIGIN_STATE_FILE || path.join(__dirname, 'data', 'run', 'origin-state');

function originMode() {
  try {
    return fs.readFileSync(originStateFile, 'utf8').trim();
  } catch (error) {
    return error.code === 'ENOENT' ? 'active' : 'frozen';
  }
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.otf': 'font/otf',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
  '.xml': 'application/xml; charset=utf-8',
};

const WIKI_PREFIXES = [
  '/wiki',
  '/en',
  '/biohci',
  '/sequences',
  '/weekly',
  '/static',
  '/metadata',
  '/images',
  '/Docs-assets',
];

function isWikiRoute(urlPath) {
  if (
    urlPath === '/wiki-about' ||
    urlPath.startsWith('/wiki-about/') ||
    urlPath === '/index/' ||
    urlPath === '/index.html'
  ) {
    return true;
  }
  return WIKI_PREFIXES.some((p) => urlPath === p || urlPath.startsWith(`${p}/`));
}

function resolveWikiFile(rawPath) {
  let rel = decodeURIComponent(rawPath);
  if (rel === '/wiki' || rel === '/wiki/') {
    rel = '/index.html';
  } else if (rel.startsWith('/wiki/')) {
    rel = rel.slice('/wiki'.length);
  } else if (rel === '/wiki-about' || rel === '/wiki-about/') {
    rel = '/about.html';
  }

  const normalized = path.posix.normalize(rel);
  if (normalized.includes('..')) {
    return null;
  }

  const candidates = [
    path.join(WIKI_SITE_DIR, normalized),
    path.join(WIKI_SITE_DIR, normalized, 'index.html'),
    path.join(WIKI_SITE_DIR, `${normalized.replace(/\/$/, '')}.html`),
  ];

  for (const c of candidates) {
    if (c.startsWith(WIKI_SITE_DIR) && fs.existsSync(c) && fs.statSync(c).isFile()) {
      return c;
    }
  }
  return null;
}

const COMPRESSIBLE_EXTS = new Set(['.html', '.css', '.js', '.json', '.svg', '.xml', '.otf']);

// 按路径分层设置缓存：只有带 ?v= 版本戳的资产才长缓存（文件一改版本号就变，不怕旧缓存）；
// 不带版本号的静态资产缓存 1 小时；HTML 每次回源校验（配 ETag 走 304），保证新一期周刊发布即可见。
function wikiCacheControl(urlPath, ext, search) {
  const versioned = /[?&]v=/.test(search || '');
  const isFont = ext === '.woff2' || ext === '.woff' || ext === '.ttf' || ext === '.otf';
  const isAssetPath =
    urlPath.startsWith('/static/') || urlPath.startsWith('/images/') || urlPath.startsWith('/Docs-assets/');
  if (ext === '.html') {
    return 'no-cache';
  }
  if ((isAssetPath && versioned) || isFont) {
    return 'public, max-age=31536000, immutable';
  }
  if (isAssetPath) {
    return 'public, max-age=3600, stale-while-revalidate=86400';
  }
  return 'no-cache';
}

// 为透传给 Rails 的静态资源目录补齐缓存头（不动论坛动态 HTML/API 路由）
function forumStaticCacheControl(urlPath, search) {
  const ext = path.extname(urlPath).toLowerCase();
  const versioned = /[?&]v=/.test(search || '');
  const immutableMedia = new Set(['.woff2', '.woff', '.ttf', '.otf', '.webp', '.mp3', '.mp4', '.ico', '.svg']);
  if (urlPath.startsWith('/assets/')) {
    // Rails 指纹资产（文件名含 8 位以上十六进制哈希）永久不变
    if (/-[0-9a-f]{8,}\.[a-z0-9]+$/i.test(urlPath)) {
      return 'public, max-age=31536000, immutable';
    }
    return 'public, max-age=3600, stale-while-revalidate=86400';
  }
  if (urlPath.startsWith('/skin-assets/')) {
    return 'public, max-age=31536000, immutable';
  }
  if (urlPath.startsWith('/brand/')) {
    return 'public, max-age=604800, stale-while-revalidate=86400';
  }
  if (urlPath === '/v2bio-hover.js') {
    return 'public, max-age=3600, stale-while-revalidate=86400';
  }
  if (urlPath.startsWith('/press/')) {
    if (versioned || immutableMedia.has(ext)) {
      return 'public, max-age=31536000, immutable';
    }
    return 'public, max-age=3600, stale-while-revalidate=86400';
  }
  return null;
}

// 安全精简 CSS：去注释和行首尾空白，不动 data URI、calc() 等值内空格
function minifyCssSafe(css, basePrefix = '') {
  let out = css.replace(/\/\*[\s\S]*?\*\//g, '');
  if (basePrefix) {
    out = out.replace(/url\(\s*(['"]?)(?!\/|data:|https?:|#)([^)'"]+)\1\s*\)/g, `url($1${basePrefix}$2$1)`);
  }
  out = out
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n')
    .replace(/<\/style/gi, '<\\/style');
  return out;
}

function fetchLocalForumText(urlPath, timeoutMs = 1500) {
  return new Promise((resolve) => {
    const req = http.get(
      { hostname: '127.0.0.1', port: FORUM_PORT, path: urlPath, timeout: timeoutMs },
      (res) => {
        if (res.statusCode !== 200) {
          res.resume();
          resolve(null);
          return;
        }
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      }
    );
    req.on('timeout', () => {
      req.destroy();
      resolve(null);
    });
    req.on('error', () => resolve(null));
  });
}

// 关键首屏 CSS 与全站 WebP 映射内存缓存（60s 周期刷新；拉取失败时优雅降级保留原 <link> / .png）
let inlineCssState = { expiresAt: 0, head: null, letterpress: null, wiki: null, webpSet: new Set(), ver: 'none', loading: null };
const htmlRenderCache = new Map();
const HTML_CACHE_MAX = 64;
const forumAssetCssCache = new Map();
const FORUM_ASSET_CACHE_MAX = 64;

async function getForumAssetCss(assetPath) {
  if (forumAssetCssCache.has(assetPath)) return forumAssetCssCache.get(assetPath);
  const raw = await fetchLocalForumText(assetPath);
  if (!raw) return null;
  const min = minifyCssSafe(raw, '/assets/');
  if (forumAssetCssCache.size >= FORUM_ASSET_CACHE_MAX) {
    forumAssetCssCache.delete(forumAssetCssCache.keys().next().value);
  }
  forumAssetCssCache.set(assetPath, min);
  return min;
}

async function inlineForumHtmlAssets(rawHtml, nonce = '') {
  const linkRe = /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["'](\/assets\/[a-zA-Z0-9_./-]+-[0-9a-f]{8,}\.css)["'][^>]*\/?>/gi;
  const matches = [...rawHtml.matchAll(linkRe)];
  if (!matches.length) return { html: rawHtml, inlinedPaths: [] };
  const uniquePaths = [...new Set(matches.map((m) => m[1]))];
  const entries = await Promise.all(uniquePaths.map(async (p) => [p, await getForumAssetCss(p)]));
  const cssMap = new Map(entries);
  const inlinedPaths = [];
  const nonceAttr = nonce ? ` nonce="${nonce}"` : '';
  let html = rawHtml.replace(linkRe, (full, assetPath) => {
    const css = cssMap.get(assetPath);
    if (!css) return full;
    inlinedPaths.push(assetPath);
    return `<style${nonceAttr} data-inlined="${assetPath}">${css}</style>`;
  });
  // 给论坛首页主视觉图提升拉取优先级
  html = html.replace(
    /<img\b(?![^>]*fetchpriority=)([^>]*src=["']\/skin-assets\/forearm\.webp["'][^>]*)>/i,
    '<img fetchpriority="high" decoding="async"$1>'
  );
  return { html, inlinedPaths };
}

async function getInlineCssBundle() {
  const now = Date.now();
  if (now < inlineCssState.expiresAt && inlineCssState.head !== null) {
    return inlineCssState;
  }
  if (inlineCssState.loading) return inlineCssState.loading;
  inlineCssState.loading = (async () => {
    let head = inlineCssState.head;
    try {
      const headPath = path.join(WIKI_SITE_DIR, 'static', 'css', 'head.css');
      if (fs.existsSync(headPath)) {
        head = minifyCssSafe(fs.readFileSync(headPath, 'utf8'));
      }
    } catch {
      head = null;
    }
    const [lpRaw, wikiRaw, manifestRaw] = await Promise.all([
      fetchLocalForumText('/press/letterpress.css'),
      fetchLocalForumText('/press/wiki.css'),
      fetchLocalForumText('/press/webp-manifest.json'),
    ]);
    const letterpress = lpRaw ? minifyCssSafe(lpRaw, '/press/') : inlineCssState.letterpress;
    const wiki = wikiRaw ? minifyCssSafe(wikiRaw, '/press/') : inlineCssState.wiki;
    let webpSet = inlineCssState.webpSet;
    if (manifestRaw) {
      try {
        const list = JSON.parse(manifestRaw);
        if (Array.isArray(list)) webpSet = new Set(list);
      } catch {
        // 保持旧表
      }
    }
    const ver = crypto
      .createHash('sha1')
      .update(`${head ? head.length : 0}:${letterpress ? letterpress.length : 0}:${wiki ? wiki.length : 0}:${webpSet.size}:${(letterpress || '').slice(0, 64)}:${(wiki || '').slice(0, 64)}`)
      .digest('hex')
      .slice(0, 10);
    inlineCssState = {
      expiresAt: Date.now() + 60_000,
      head,
      letterpress,
      wiki,
      webpSet,
      ver,
      loading: null,
    };
    return inlineCssState;
  })();
  return inlineCssState.loading;
}

function buildInlinedHtml(rawHtml, css) {
  let html = rawHtml;
  if (css.head) {
    html = html.replace(
      /<link\s+rel="stylesheet"\s+href="\/static\/css\/head\.css(?:\?[^"]*)?"\s*\/?>/i,
      () => `<style data-inlined="head.css">${css.head}</style>`
    );
  }
  if (css.letterpress) {
    html = html.replace(
      /<link\s+rel="stylesheet"\s+href="\/press\/letterpress\.css(?:\?[^"]*)?"\s*\/?>/i,
      () => `<style data-inlined="letterpress.css">${css.letterpress}</style>`
    );
  }
  if (css.wiki) {
    html = html.replace(
      /<link\s+rel="stylesheet"\s+href="\/press\/wiki\.css(?:\?[^"]*)?"\s*\/?>/i,
      () => `<style data-inlined="wiki.css">${css.wiki}</style>`
    );
  }
  // 顺带为尚未重编的旧页面补上 head.js defer 并去除重复下载的 icons.svg preload
  html = html
    .replace(/<script\s+src="(\/static\/js\/head\.js(?:\?[^"]*)?)"\s*><\/script>/i, '<script src="$1" defer></script>')
    .replace(/<link\s+rel="preload"\s+href="\/static\/img\/icon\/icons\.svg(?:\?[^"]*)?"\s+as="image"\s*\/?>\s*/i, '');

  // 全站图片自动优化：已知有 .webp 副本的 /press/*.png 改用 .webp；第 1 张高优，第 2 张起懒加载
  let imgIdx = 0;
  html = html.replace(/<img\b([^>]*)>/gi, (full, attrs) => {
    let nextAttrs = attrs;
    if (css.webpSet && css.webpSet.size > 0) {
      nextAttrs = nextAttrs.replace(/src=(["'])\/press\/([^/"'?]+\.png)(\?[^"']*)?\1/i, (m, q, name, qs = '') =>
        css.webpSet.has(name) ? `src=${q}/press/${name.slice(0, -4)}.webp${qs}${q}` : m
      );
    }
    if (/src=["']data:/i.test(nextAttrs)) return `<img${nextAttrs}>`;
    imgIdx += 1;
    if (imgIdx === 1) {
      if (!/\bfetchpriority=/i.test(nextAttrs)) nextAttrs += ' fetchpriority="high"';
      if (!/\bdecoding=/i.test(nextAttrs)) nextAttrs += ' decoding="async"';
    } else {
      if (!/\bloading=/i.test(nextAttrs)) nextAttrs += ' loading="lazy"';
      if (!/\bdecoding=/i.test(nextAttrs)) nextAttrs += ' decoding="async"';
    }
    return `<img${nextAttrs}>`;
  });
  return html;
}

async function serveWikiHtml(req, res, filePath, stat, cacheControl) {
  const css = await getInlineCssBundle();
  const cacheKey = `${filePath}:${stat.size}:${Math.floor(stat.mtimeMs)}:${css.ver}`;
  let entry = htmlRenderCache.get(cacheKey);
  if (!entry) {
    const rawHtml = fs.readFileSync(filePath, 'utf8');
    const inlined = buildInlinedHtml(rawHtml, css);
    const rawBuf = Buffer.from(inlined, 'utf8');
    const etag = `W/"${rawBuf.length.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}-${css.ver}"`;
    entry = { rawBuf, etag, brBuf: null, gzipBuf: null };
    if (htmlRenderCache.size >= HTML_CACHE_MAX) {
      const firstKey = htmlRenderCache.keys().next().value;
      htmlRenderCache.delete(firstKey);
    }
    htmlRenderCache.set(cacheKey, entry);
  }

  if (req.headers['if-none-match'] === entry.etag) {
    res.writeHead(304, { ETag: entry.etag, 'Cache-Control': cacheControl, Vary: 'Accept-Encoding' });
    res.end();
    return;
  }

  const acceptEnc = String(req.headers['accept-encoding'] || '');
  const encoding = /\bbr\b/i.test(acceptEnc) ? 'br' : /\bgzip\b/i.test(acceptEnc) ? 'gzip' : null;
  const headers = {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': cacheControl,
    ETag: entry.etag,
    Vary: 'Accept-Encoding',
  };

  let body = entry.rawBuf;
  if (encoding === 'br') {
    if (!entry.brBuf) {
      entry.brBuf = zlib.brotliCompressSync(entry.rawBuf, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } });
    }
    body = entry.brBuf;
    headers['Content-Encoding'] = 'br';
  } else if (encoding === 'gzip') {
    if (!entry.gzipBuf) {
      entry.gzipBuf = zlib.gzipSync(entry.rawBuf, { level: 6 });
    }
    body = entry.gzipBuf;
    headers['Content-Encoding'] = 'gzip';
  }
  headers['Content-Length'] = body.length;
  res.writeHead(200, headers);
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  res.end(body);
}

function serveWiki(req, res, urlPath, search = '') {
  const filePath = resolveWikiFile(urlPath);
  if (!filePath) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found (Wiki)');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  const stat = fs.statSync(filePath);
  const cacheControl = wikiCacheControl(urlPath, ext, search);
  if (ext === '.html') {
    serveWikiHtml(req, res, filePath, stat, cacheControl).catch((err) => {
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      }
      res.end(`Wiki HTML error: ${err.message}`);
    });
    return;
  }
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;

  if (req.headers['if-none-match'] === etag) {
    res.writeHead(304, { ETag: etag, 'Cache-Control': cacheControl, Vary: 'Accept-Encoding' });
    res.end();
    return;
  }

  const acceptEnc = String(req.headers['accept-encoding'] || '');
  const canCompress = COMPRESSIBLE_EXTS.has(ext) && stat.size >= 1024;
  // 优先 Brotli（比 gzip 小 15–25%，且避免 Cloudflare 锁死在 gzip），其次降级 gzip
  const encoding = canCompress
    ? /\bbr\b/i.test(acceptEnc)
      ? 'br'
      : /\bgzip\b/i.test(acceptEnc)
        ? 'gzip'
        : null
    : null;

  const headers = {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
    ETag: etag,
    Vary: 'Accept-Encoding',
  };

  if (req.method === 'HEAD') {
    if (!encoding) headers['Content-Length'] = stat.size;
    else headers['Content-Encoding'] = encoding;
    res.writeHead(200, headers);
    res.end();
    return;
  }

  if (encoding === 'br') {
    headers['Content-Encoding'] = 'br';
    res.writeHead(200, headers);
    fs.createReadStream(filePath)
      .pipe(zlib.createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }))
      .pipe(res);
  } else if (encoding === 'gzip') {
    headers['Content-Encoding'] = 'gzip';
    res.writeHead(200, headers);
    fs.createReadStream(filePath).pipe(zlib.createGzip({ level: 6 })).pipe(res);
  } else {
    headers['Content-Length'] = stat.size;
    res.writeHead(200, headers);
    fs.createReadStream(filePath).pipe(res);
  }
}

function proxyToForum(req, res) {
  const incomingHost = req.headers.host || `127.0.0.1:${PORT}`;
  const remoteAddr = req.socket?.remoteAddress || '127.0.0.1';
  const priorXff = req.headers['x-forwarded-for'];
  const headers = {
    ...req.headers,
    host: incomingHost,
    'x-forwarded-host': req.headers['x-forwarded-host'] || incomingHost,
    'x-forwarded-for': priorXff ? `${priorXff}, ${remoteAddr}` : remoteAddr,
  };
  if (req.headers['x-forwarded-proto']) {
    headers['x-forwarded-proto'] = req.headers['x-forwarded-proto'];
  }
  const proxyReq = http.request(
    {
      hostname: '127.0.0.1',
      port: FORUM_PORT,
      path: req.url,
      method: req.method,
      headers,
    },
    (proxyRes) => {
      const respHeaders = { ...proxyRes.headers };
      const status = proxyRes.statusCode || 502;
      if ((status === 200 || status === 206) && !respHeaders['cache-control']) {
        const reqUrl = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
        const staticCc = forumStaticCacheControl(reqUrl.pathname, reqUrl.search);
        if (staticCc) respHeaders['cache-control'] = staticCc;
      }
      const ctype = String(respHeaders['content-type'] || '');
      const shouldInlineForumHtml =
        req.method === 'GET' &&
        status === 200 &&
        ctype.includes('text/html') &&
        !respHeaders['content-encoding'];
      if (!shouldInlineForumHtml) {
        res.writeHead(status, respHeaders);
        proxyRes.pipe(res);
        return;
      }
      const chunks = [];
      proxyRes.on('data', (c) => chunks.push(c));
      proxyRes.on('end', () => {
        const rawHtml = Buffer.concat(chunks).toString('utf8');
        const csp = String(respHeaders['content-security-policy'] || '');
        const nonceMatch = csp.match(/'nonce-([^']+)'/);
        // 若响应有严格 style-src 'self' 但没有随机 nonce 可复用，则不内联，避免被 CSP 拦截
        const hasStrictStyleCsp = /\bstyle-src\b/i.test(csp) && !/'unsafe-inline'/i.test(csp);
        if (hasStrictStyleCsp && !nonceMatch) {
          const origBuf = Buffer.from(rawHtml, 'utf8');
          delete respHeaders['transfer-encoding'];
          respHeaders['content-length'] = String(origBuf.length);
          res.writeHead(status, respHeaders);
          res.end(origBuf);
          return;
        }
        const nonce = nonceMatch ? nonceMatch[1] : '';
        inlineForumHtmlAssets(rawHtml, nonce)
          .then(({ html: outHtml, inlinedPaths }) => {
            if (inlinedPaths.length > 0) {
              // 复用本次请求 Rails 生成的随机 nonce 放行已内联样式，不引入 unsafe-inline
              if (hasStrictStyleCsp && nonce) {
                respHeaders['content-security-policy'] = csp.replace(
                  /\bstyle-src\b([^;]*)/i,
                  (m, rest) => (rest.includes(`'nonce-${nonce}'`) ? m : `style-src${rest} 'nonce-${nonce}'`)
                );
              }
              // 移除已内联 CSS 的 Link preload 头，避免浏览器重复下载
              if (respHeaders.link) {
                const inlinedSet = new Set(inlinedPaths);
                const kept = String(respHeaders.link)
                  .split(',')
                  .map((s) => s.trim())
                  .filter((part) => {
                    const m = part.match(/^<([^>]+)>/);
                    return !(m && inlinedSet.has(m[1]));
                  });
                if (kept.length) respHeaders.link = kept.join(', ');
                else delete respHeaders.link;
              }
            }
            const outBuf = Buffer.from(outHtml, 'utf8');
            delete respHeaders['transfer-encoding'];
            respHeaders['content-length'] = String(outBuf.length);
            res.writeHead(status, respHeaders);
            res.end(outBuf);
          })
          .catch(() => {
            const origBuf = Buffer.from(rawHtml, 'utf8');
            delete respHeaders['transfer-encoding'];
            respHeaders['content-length'] = String(origBuf.length);
            res.writeHead(status, respHeaders);
            res.end(origBuf);
          });
      });
    }
  );

  proxyReq.on('error', (err) => {
    res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Forum upstream unavailable: ${err.message}`);
  });

  req.pipe(proxyReq);
}

function serveAvatarMonogram(res, username) {
  const initial = (username || 'v').replace(/^[^a-zA-Z0-9]/, '').slice(0, 2).toUpperCase() || 'VB';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" rx="8" fill="#F2EFE8" stroke="#DDD6CA" stroke-width="2"/><text x="48" y="57" text-anchor="middle" font-family="Georgia, serif" font-size="32" font-weight="700" fill="#9E2A2B">${initial}</text></svg>`;
  res.writeHead(200, {
    'Content-Type': 'image/svg+xml; charset=utf-8',
    'Cache-Control': 'public, max-age=3600',
  });
  res.end(svg);
}

// 统一请求入口，供本机回环与可选内网隧道监听复用
function handleRequest(req, res) {
  const urlObj = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  const mode = originMode();
  if (mode !== 'active') {
    // 切换期间任何旧入口都不能写旧库。公网仍回旧站时返回 503，避免自跳循环。
    const host = (req.headers.host || '').split(':')[0].toLowerCase();
    if (mode === 'redirect' && host !== 'v2bio.org' && host !== 'www.v2bio.org') {
      res.writeHead(307, {Location: 'https://v2bio.org' + urlObj.pathname + urlObj.search, 'Cache-Control': 'no-store'});
    } else {
      res.writeHead(503, {'Retry-After': '60', 'Cache-Control': 'no-store', 'Content-Type': 'text/plain; charset=utf-8'});
    }
    res.end();
    return;
  }
  const avatarMatch = urlObj.pathname.match(/^\/avatars\/([a-zA-Z0-9_-]+)-\d+\.png$/);
  if (avatarMatch) {
    serveAvatarMonogram(res, avatarMatch[1]);
  } else if (isWikiRoute(urlObj.pathname)) {
    serveWiki(req, res, urlObj.pathname, urlObj.search);
  } else {
    proxyToForum(req, res);
  }
}

const server = http.createServer(handleRequest);

server.listen(PORT, PRIMARY_BIND, () => {
  console.log(`v2bio unified gateway listening on http://${PRIMARY_BIND}:${PORT} -> wiki(_site) + forum(:${FORUM_PORT})`);
});

// 仅在主监听非 0.0.0.0 且显式配置 V2BIO_EXTRA_BIND 时附加监听（如 Tailnet IP），不对局域网全网卡暴露
if (
  PRIMARY_BIND !== '0.0.0.0' &&
  EXTRA_BIND &&
  EXTRA_BIND !== PRIMARY_BIND &&
  EXTRA_BIND !== '127.0.0.1' &&
  EXTRA_BIND !== 'localhost'
) {
  const extraServer = http.createServer(handleRequest);
  extraServer.on('error', (err) => {
    console.error(`v2bio extra bind (${EXTRA_BIND}:${PORT}) failed: ${err.message}`);
  });
  extraServer.listen(PORT, EXTRA_BIND, () => {
    console.log(`v2bio extra gateway listener on http://${EXTRA_BIND}:${PORT}`);
  });
}
