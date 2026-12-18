/**
 * v2bio 跨端超文本悬浮预览 (Forum -> Gwern Wiki Abstract Popover)
 * 严格遵循 Lobsters 2026-11 CSP (script-src 'self'; style-src 'self'，零行内 style 属性)
 */
(function () {
  var WIKI_PATH_RE = /^\/(biohci|sequences|weekly|wiki)\//;
  var cache = Object.create(null);
  var card = null;
  var activeLink = null;

  function ensureCard() {
    if (card) return card;
    card = document.createElement("aside");
    card.className = "v2bio-hover-card v2bio-hover-hidden";
    card.setAttribute("role", "tooltip");
    document.body.appendChild(card);
    return card;
  }

  function renderPreview(data) {
    var el = ensureCard();
    el.textContent = "";
    var badge = document.createElement("div");
    badge.className = "v2bio-hover-kicker";
    badge.textContent = "Wiki / Sequence 词条摘要";
    var h4 = document.createElement("div");
    h4.className = "v2bio-hover-title";
    h4.textContent = data.title;
    var p = document.createElement("p");
    p.className = "v2bio-hover-body";
    p.textContent = data.summary;
    el.appendChild(badge);
    el.appendChild(h4);
    el.appendChild(p);
    el.className = "v2bio-hover-card";
  }

  function hideCard() {
    if (card) card.className = "v2bio-hover-card v2bio-hover-hidden";
    activeLink = null;
  }

  function extractWikiSummary(htmlText, fallbackHref) {
    // 剥离被抓取 HTML 中的 <style> 与内联 style 属性，避免 DOMParser 在严格 CSP style-src 'self' 下触发告警
    var sanitized = htmlText
      .replace(/<style\b[\s\S]*?<\/style>/gi, "")
      .replace(/\sstyle\s*=\s*(?:"[^"]*"|'[^']*')/gi, "");
    var doc = new DOMParser().parseFromString(sanitized, "text/html");
    var h1 = doc.querySelector("main header h1") || doc.querySelector("h1") || doc.querySelector("title");
    var abs =
      doc.querySelector(".abstract blockquote p") ||
      doc.querySelector("#markdownBody blockquote p") ||
      doc.querySelector("#markdownBody p");
    return {
      title: h1 ? h1.textContent.trim() : fallbackHref,
      summary: abs ? abs.textContent.trim().slice(0, 220) : "点击进入 Gwern 知识库阅读完整定义、测试边界与聚合讨论。"
    };
  }

  document.addEventListener("mouseover", function (ev) {
    var a = ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (!WIKI_PATH_RE.test(href)) return;
    activeLink = a;
    var cleanUrl = href.split("#")[0];
    if (cache[cleanUrl]) {
      renderPreview(cache[cleanUrl]);
      return;
    }
    fetch(cleanUrl, { credentials: "same-origin" })
      .then(function (r) { return r.ok ? r.text() : ""; })
      .then(function (txt) {
        if (!txt) return;
        cache[cleanUrl] = extractWikiSummary(txt, cleanUrl);
        if (activeLink === a) renderPreview(cache[cleanUrl]);
      })
      .catch(function () {});
  });

  document.addEventListener("mouseout", function (ev) {
    var a = ev.target.closest ? ev.target.closest("a[href]") : null;
    if (a && a === activeLink) hideCard();
  });
})();
