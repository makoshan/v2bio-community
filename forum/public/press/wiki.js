// 静态长文共享论坛的界面语言，保留当前段落和中英并排的正文。
// 导航目录中的链接直接打开，词条正文继续使用 Gwern 的触屏注解。
if (document.body.matches(".press-library, .press-catalog")) {
  document.querySelectorAll("#markdownBody a").forEach(link => link.classList.add("extract-not"));
}
if (location.pathname.startsWith("/en/")) document.documentElement.lang = "en";

const header = document.querySelector(".press-wiki");
if (header) {
  const toggle = header.querySelector("[data-language]");
  const isEnglish = document.cookie.split(/;\s*/).includes("v2_lang=en") ||
    (!document.cookie.includes("v2_lang=") && location.pathname.startsWith("/en/"));
  if (isEnglish) {
    document.querySelectorAll("[data-en]").forEach(node => node.textContent = node.dataset.en);
    if (document.body.classList.contains("press-catalog")) {
      document.documentElement.lang = "en";
      document.querySelector("article > header h1").textContent = "Tool catalog";
      const search = document.querySelector(".resource-controls input");
      search.placeholder = "Search by name, task or signal";
      search.setAttribute("aria-label", "Search the catalog");
      const selects = document.querySelectorAll(".resource-controls select");
      selects[0].setAttribute("aria-label", "Resource type");
      selects[1].setAttribute("aria-label", "Signal");
    }
    if (document.body.classList.contains("press-weekly-archive")) document.querySelector("article > header h1").textContent = "Weekly & translations";
    toggle.textContent = "中文";
    header.querySelector('.press-nav a[href="/wiki/"]').href = "/en/";
  }
  toggle.addEventListener("click", event => {
    event.preventDefault();
    document.cookie = "v2_lang=" + (isEnglish ? "zh" : "en") + "; Path=/; Max-Age=31536000; SameSite=Lax";
    if (document.body.classList.contains("press-library")) {
      location.assign(isEnglish ? "/wiki/" : "/en/");
    } else {
      location.reload();
    }
  });
  const path = location.pathname;
  const section = path.startsWith("/weekly") ? "/weekly/" : path.includes("/catalog") ? "/biohci/catalog/" : (isEnglish ? "/en/" : "/wiki/");
  header.querySelector('.press-nav a[href="' + section + '"]').setAttribute("aria-current", "page");
}

// 资源正文由 Wiki 输出，只有脚本可用时才显示筛选控件。
const controls = document.querySelector(".resource-controls");
if (controls) {
  const query = controls.querySelector("input");
  const [kind, signal] = controls.querySelectorAll("select");
  const groups = document.querySelectorAll(".resource-section");
  const empty = document.querySelector(".resource-empty");
  const filter = () => {
    let total = 0;
    for (const group of groups) {
      let count = 0;
      for (const row of group.querySelectorAll(".resource-row")) {
        const kinds = row.dataset.types.split(" ");
        row.hidden = Boolean((kind.value && !kinds.includes(kind.value)) ||
          (signal.value && row.dataset.signal !== signal.value) ||
          !row.textContent.toLowerCase().includes(query.value.trim().toLowerCase()));
        if (!row.hidden) count++;
      }
      group.hidden = !count;
      total += count;
    }
    empty.hidden = total > 0;
  };
  controls.hidden = false;
  controls.addEventListener("input", filter);
  empty.querySelector("button").addEventListener("click", () => {
    query.value = kind.value = signal.value = "";
    filter();
    query.focus();
  });
}

// 保留原目录及锚点，脚本关闭时读者仍可使用静态目录。
const articleOutline = document.querySelector("main article > #TOC");
if (articleOutline?.querySelector("a[href]") && !document.body.matches(".press-library, .press-catalog, .press-weekly-archive")) {
  const margin = document.createElement("div");
  margin.className = "press-outline";
  const details = document.createElement("details");
  const summary = document.createElement("summary");
  summary.textContent = header?.querySelector("[data-language]")?.textContent === "中文" ? "Contents" : "本文目录";
  articleOutline.before(margin);
  margin.append(details);
  details.append(summary, articleOutline);
  const wide = matchMedia("(min-width: 1160px)");
  details.open = wide.matches;
  wide.addEventListener("change", () => { details.open = wide.matches; });
}

// 复用 Gwern 的模式设置与持久化，工具放在页面流内，避免浮层遮住论坛入口。
function installReadingSettings() {
  const nav = header?.querySelector(".press-nav");
  if (!nav || !window.ReaderMode?.setMode || !window.Extracts?.setMode) return;
  const en = header.querySelector("[data-language]").textContent === "中文";
  const text = (zh, english) => en ? english : zh;
  const toggle = document.createElement("button");
  const panel = document.createElement("div");
  panel.id = "press-reading-settings";
  panel.hidden = true;
  toggle.type = "button";
  toggle.className = "press-settings-toggle";
  toggle.textContent = text("阅读设置", "Reading settings");
  toggle.setAttribute("aria-controls", panel.id);
  toggle.setAttribute("aria-expanded", "false");
  const sync = [];
  function addSelect(title, options, read, write) {
    const label = document.createElement("label");
    label.append(title);
    const select = document.createElement("select");
    for (const [value, name] of options) select.add(new Option(name, value));
    const refresh = () => { select.value = read(); };
    sync.push(refresh);
    refresh();
    select.addEventListener("change", () => write(select.value));
    label.append(select);
    panel.append(label);
  }
  const auto = text("自动", "Auto");
  const on = text("开启", "On");
  const off = text("关闭", "Off");
  addSelect(text("专注阅读", "Reader mode"), [["auto", auto], ["on", on], ["off", off]], ReaderMode.currentMode, ReaderMode.setMode);
  addSelect(text("链接预览", "Link previews"), [["on", on], ["off", off]],
    () => Extracts.extractPopFramesEnabled() ? "on" : "off", Extracts.setMode);
  const search = document.createElement("a");
  search.href = "/search";
  search.className = "extract-not";
  search.textContent = text("搜索论坛", "Search forum");
  panel.append(search);
  function show(open) {
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    if (open) sync.forEach(refresh => refresh());
  }
  toggle.addEventListener("click", () => show(panel.hidden));
  header.addEventListener("keydown", event => {
    if (event.key === "Escape" && !panel.hidden) {
      show(false);
      toggle.focus();
    }
  });
  nav.append(toggle);
  nav.after(panel);
  document.body.classList.add("press-reading-controls");
}
if (document.readyState === "complete") installReadingSettings();
else window.addEventListener("load", installReadingSettings, { once: true });
