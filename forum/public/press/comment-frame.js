// 让新增回复、展开的子楼和输入框随着正文一起滚动。
const frame = window.frameElement;
const thread = document.querySelector(".v2bio-comment-frame");
if (frame && thread) {
  const resize = () => { frame.height = String(Math.ceil(thread.getBoundingClientRect().height + 2)); };
  new ResizeObserver(resize).observe(thread);
  resize();
}
