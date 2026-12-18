// 手机首屏优先正文，目录仍能用键盘或触屏展开。
for(const nav of document.querySelectorAll('.chapter-nav')) nav.open=!matchMedia('(max-width:740px)').matches;
