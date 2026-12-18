// 导入稿里全角冒号紧贴汉字时，有些 Markdown 渲染器会留下段首的加粗符号。
// 只处理普通文本节点，引用、代码、链接和持久化正文保留原貌。
(() => {
  const settings = document.currentScript.dataset;
  const article = document.querySelector(".v2bio-entry, #inside > .v2bio-maincol");
  if (!article) return;
  for (const paragraph of article.querySelectorAll(".story_text > p")) {
    const text = paragraph.firstChild;
    if (text?.nodeType !== Node.TEXT_NODE) continue;
    const label = text.data.match(/^\*\*([^*\n]{1,24}：)\*\*(?=\S)/u);
    if (!label) continue;
    const strong = document.createElement("strong");
    strong.textContent = label[1];
    text.deleteData(0, label[0].length);
    paragraph.prepend(strong);
  }
  // 原生评论脚本插入回复后，两处计数采用服务端随该楼层返回的值。
  const discussion = article.querySelector("#discussion");
  if (discussion) {
    new MutationObserver(changes => {
      for (const change of changes) {
        for (const node of change.addedNodes) {
          if (node.nodeType !== Node.ELEMENT_NODE || node.dataset.discussionId !== discussion.dataset.discussionId || !node.hasAttribute("data-replies")) continue;
          discussion.querySelector("h2 em").textContent = node.dataset.replies;
          const byline = article.querySelector('.byline a[href="#discussion"]');
          if (byline) byline.textContent = node.dataset.repliesLabel;
        }
      }
    }).observe(discussion, { childList: true, subtree: true });
  }
  // 未登录时提供实际可点击的入口；已登录读者继续使用原生回复表单。
  for (const field of article.querySelectorAll(".comment_form_container textarea[disabled]")) {
    if (document.body.dataset.username) continue;
    const link = document.createElement("a");
    link.className = "v2bio-reply-login";
    link.href = settings.loginPath;
    link.textContent = settings.loginLabel;
    field.closest("form")?.replaceWith(link);
  }
})();
