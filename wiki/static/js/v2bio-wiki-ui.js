/**
 * v2bio Wiki 双端一致性控制器（对齐 DESIGN.md D2–D5）
 * 1. 与 Forum 共享 v2_lang Cookie（切语言留在同一页；/wiki/ 与 /en/ 互跳；单语词条标明原文语言）
 * 2. 自动设置四栏导航 aria-current="page"（知识库 / 周刊与精译 / 工具目录）
 * 3. 桌面端将 #TOC 提升为右侧 sticky .v2bio-chapter-nav，窄屏和平板 <=960px 自动收起置于正文前
 * 4. 在 /wiki/、/en/ 挂载《腕部肌电实验手册》封面选章，在 /biohci/catalog/ 挂载研究资源组合筛选面板
 */
(function () {
  function readLangCookie() {
    var m = document.cookie.match(/(?:^|;\s*)v2_lang=(en|zh)\b/);
    if (m) return m[1];
    return location.pathname.indexOf("/en") === 0 ? "en" : "zh";
  }

  function writeLangCookie(lang) {
    document.cookie = "v2_lang=" + lang + "; path=/; max-age=31536000; samesite=lax";
  }

  var pathname = location.pathname;
  var lang = pathname.indexOf("/en") === 0 ? "en" : readLangCookie();
  var isEn = lang === "en";

  function applyChromeLanguage() {
    isEn = lang === "en";
    document.documentElement.lang = isEn ? "en" : "zh-CN";
    var nodes = document.querySelectorAll("[data-i18n-zh][data-i18n-en]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = isEn ? nodes[i].getAttribute("data-i18n-en") : nodes[i].getAttribute("data-i18n-zh");
    }
    var btn = document.getElementById("v2bio-wiki-lang");
    if (btn) btn.textContent = isEn ? "EN / 中" : "中 / EN";

    var eyebrow = document.getElementById("v2bio-wiki-eyebrow");
    if (eyebrow) {
      if (pathname.indexOf("/weekly/") === 0) {
        eyebrow.textContent = isEn ? "Digest & translations" : "周刊与精译";
      } else if (pathname.indexOf("/biohci/catalog") === 0) {
        eyebrow.textContent = isEn ? "Tools & resources" : "工具目录";
      } else if (pathname.indexOf("/sequences/") === 0) {
        eyebrow.textContent = isEn ? "Field Manual Sequence" : "在线成书 · Sequence";
      } else {
        eyebrow.textContent = isEn ? "Library · Wiki" : "知识库 · Wiki";
      }
    }

    var langNote = document.getElementById("v2bio-source-lang-note");
    if (langNote) {
      if (pathname.indexOf("/wiki") !== 0 && pathname.indexOf("/en") !== 0 && pathname.indexOf("/biohci/catalog") !== 0) {
        langNote.hidden = false;
        langNote.textContent = isEn
          ? "Source language: Bilingual ZH/EN technical entry (switch stays on this entry)."
          : "原文语言：中英对照工程词条（切换语言保持在当前词条）";
      } else {
        langNote.hidden = true;
      }
    }

    var statusEl = document.querySelector(".page-metadata-fields .page-status");
    if (statusEl) {
      var rawStatus = (statusEl.getAttribute("data-raw-status") || statusEl.textContent || "").replace(/^(状态|Status)\s*:\s*/i, "").trim();
      statusEl.setAttribute("data-raw-status", rawStatus);
      var zhStatusMap = { "in progress": "持续维护", "finished": "已定稿", "draft": "草稿", "notes": "实验笔记" };
      var displayVal = isEn ? rawStatus : (zhStatusMap[rawStatus.toLowerCase()] || rawStatus);
      statusEl.innerHTML = (isEn ? "Status: " : "状态：") + "<em>" + displayVal + "</em>";
    }
  }

  function highlightActiveNav() {
    var activeKey = "wiki";
    if (pathname.indexOf("/weekly/") === 0) activeKey = "weekly";
    else if (pathname.indexOf("/biohci/catalog") === 0) activeKey = "catalog";
    var links = document.querySelectorAll("nav.v2bio-mainnav a[data-nav]");
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute("data-nav") === activeKey) {
        links[i].setAttribute("aria-current", "page");
      } else {
        links[i].removeAttribute("aria-current");
      }
    }
  }

  function splitBilingualHeading() {
    var h1 = document.querySelector(".v2bio-reader-head h1");
    if (!h1 || document.querySelector(".v2bio-reader-head .v2bio-translation")) return;
    var raw = (h1.textContent || "").trim();
    var m = raw.match(/^(.+?)\s+[（(]([A-Za-z][^()（）]+)[)）]$/);
    if (m) {
      h1.textContent = m[1];
      var sub = document.createElement("p");
      sub.className = "v2bio-translation";
      sub.setAttribute("lang", "en");
      sub.textContent = m[2];
      h1.insertAdjacentElement("afterend", sub);
    }
  }

  function setupTocAndTables() {
    var article = document.getElementById("v2bio-wiki-article");
    var toc = document.getElementById("TOC");
    var head = document.querySelector(".v2bio-reader-head");
    if (article && toc && head) {
      var details = document.createElement("details");
      details.className = "v2bio-chapter-nav";
      // 仅在跨过断点时更新；同一布局内保留读者手动开合的状态。
      var compactToc = window.matchMedia("(max-width: 960px)");
      details.open = !compactToc.matches;
      compactToc.addEventListener("change", function (event) { details.open = !event.matches; });
      var summary = document.createElement("summary");
      summary.setAttribute("data-i18n-zh", "本页目录");
      summary.setAttribute("data-i18n-en", "Contents");
      summary.textContent = isEn ? "Contents" : "本页目录";
      details.appendChild(summary);
      details.appendChild(toc);
      head.insertAdjacentElement("afterend", details);
    } else if (article) {
      article.classList.remove("v2bio-wiki-reader");
      article.classList.add("v2bio-wiki-single");
    }

    var tables = document.querySelectorAll("#markdownBody table");
    for (var i = 0; i < tables.length; i++) {
      var tbl = tables[i];
      if (tbl.parentElement && tbl.parentElement.classList.contains("v2bio-table-scroll")) continue;
      var wrap = document.createElement("div");
      wrap.className = "v2bio-table-scroll";
      wrap.setAttribute("tabindex", "0");
      tbl.parentNode.insertBefore(wrap, tbl);
      wrap.appendChild(tbl);
    }
  }

  function mountCollectionsIfNeeded() {
    var mount = document.getElementById("v2bio-collection-mount");
    var article = document.getElementById("v2bio-wiki-article");
    if (!mount || !article || typeof V2Collections === "undefined") return;

    var isWikiHome = pathname === "/wiki/" || pathname === "/wiki" || pathname === "/en/" || pathname === "/en" || pathname === "/index.html";
    var isCatalog = pathname.indexOf("/biohci/catalog") === 0;
    if (!isWikiHome && !isCatalog) return;

    if (isWikiHome) {
      mount.innerHTML = V2Collections.library({
        english: isEn,
        image: "/skin-assets/forearm.webp",
        url: function (p) { return p; },
        terms: [
          [isEn ? "Classic papers on surface EMG" : "表面肌电经典文献导读", "/biohci/semg-classic-papers/"],
          [isEn ? "Cross-donning generalization" : "跨佩戴泛化", "/biohci/cross-donning/"],
          [isEn ? "AFE & dry electrodes" : "前端与干电极", "/biohci/afe-and-electrodes/"],
          [isEn ? "Controlled EN⇄ZH glossary" : "中英工程词表", "/biohci/glossary/"],
          [isEn ? "Community charter & safety" : "社区章程与电安全", "/wiki-about/"]
        ]
      });
    } else if (isCatalog) {
      mount.innerHTML = V2Collections.catalog(isEn);
      var panel = mount.querySelector(".resource-list");
      if (panel && V2Collections.restoreFilters) V2Collections.restoreFilters(panel);
    }

    var wrapper = document.getElementById("v2bio-original-index-wrap");
    if (!wrapper) {
      wrapper = document.createElement("details");
      wrapper.id = "v2bio-original-index-wrap";
      wrapper.className = "v2bio-original-index";
      wrapper.open = Boolean(location.hash);
      var sum = document.createElement("summary");
      sum.id = "v2bio-original-index-summary";
      wrapper.appendChild(sum);
      article.parentNode.insertBefore(wrapper, article);
      wrapper.appendChild(article);
    }
    var sumEl = document.getElementById("v2bio-original-index-summary");
    if (sumEl) {
      sumEl.textContent = isWikiHome
        ? (isEn ? "Full Wiki Index & Reading Notes" : "展开知识库完整索引与导读")
        : (isEn ? "Full Engineering Tables: Boards, AFEs, Isolation, Electrodes, Software & Datasets" : "展开完整工程对照表：采集板、AFE 与隔离、电极、软件框架与数据集");
    }
  }

  function bindLanguageSwitch() {
    var btn = document.getElementById("v2bio-wiki-lang");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var nextLang = lang === "en" ? "zh" : "en";
      writeLangCookie(nextLang);
      if (pathname === "/wiki/" || pathname === "/wiki") {
        if (nextLang === "en") {
          location.href = "/en/";
          return;
        }
      } else if (pathname === "/en/" || pathname === "/en") {
        if (nextLang === "zh") {
          location.href = "/wiki/";
          return;
        }
      }
      lang = nextLang;
      applyChromeLanguage();
      mountCollectionsIfNeeded();
    });
  }

  // 禁用离线未生成 annotation 的无效预取与 404 上报，保留站内词条实时预览
  window.GWServerLogError = function () {};
  var annotatedLinks = document.querySelectorAll("a.link-annotated, a.link-annotated-partial");
  for (var k = 0; k < annotatedLinks.length; k++) {
    annotatedLinks[k].classList.remove("link-annotated", "link-annotated-partial");
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.GWServerLogError = function () {};
    highlightActiveNav();
    splitBilingualHeading();
    setupTocAndTables();
    applyChromeLanguage();
    mountCollectionsIfNeeded();
    bindLanguageSwitch();
  });
})();
