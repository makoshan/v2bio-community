"""从实际 HTML 收集本站资源；样式表里的图片、导入样式和字体也须能读取。"""
import re
import sys
from html.parser import HTMLParser
from urllib.error import HTTPError, URLError
from urllib.parse import urldefrag, urljoin, urlsplit
from urllib.request import urlopen


class Assets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = []
        self.in_style = False

    def handle_starttag(self, tag, attrs):
        fields = dict(attrs)
        if tag == "style":
            self.in_style = True
        if fields.get("style"):
            self.urls.extend(css_urls(fields["style"]))
        if tag == 'link':
            rel = set((fields.get('rel') or '').lower().split())
            if rel.intersection({'stylesheet', 'icon', 'apple-touch-icon', 'preload', 'modulepreload', 'manifest'}):
                self.urls.append(fields.get('href'))
        if tag in ('script', 'img', 'source', 'audio', 'video'):
            self.urls.extend([fields.get('src'), fields.get('poster')])
        if tag in ('img', 'source') and fields.get('srcset') and 'data:' not in fields['srcset']:
            self.urls.extend(item.split()[0] for item in fields['srcset'].split(',') if item.strip())

    def handle_data(self, data):
        if self.in_style:
            self.urls.extend(css_urls(data))

    def handle_endtag(self, tag):
        if tag == "style":
            self.in_style = False


def css_urls(css):
    # 只查浏览器会加载的资源，忽略注释、内联 data URL 和当前文档中的 SVG 符号。
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    return [m.group(2) for m in re.finditer(r'''url\(\s*(["']?)(.*?)\1\s*\)''', css, re.I | re.S)] + [
        m.group(2) for m in re.finditer(r'''@import\s+(["'])(.*?)\1''', css, re.I)]


def check(base, routes):
    origin = urlsplit(base)[:2]
    queue = {}
    seen = set()

    def enqueue(parent, refs):
        for ref in refs:
            if not ref or ref.startswith(('#', 'data:', 'blob:')):
                continue
            url = urldefrag(urljoin(parent, ref)).url
            if urlsplit(url)[:2] == origin and url not in seen:
                queue.setdefault(url, parent)

    for route in routes:
        with urlopen(urljoin(base, route), timeout=15) as response:
            if response.status != 200 or urlsplit(response.url)[:2] != origin:
                raise ValueError(f'页面响应异常 {route}')
            parser = Assets()
            parser.feed(response.read().decode())
            enqueue(response.url, parser.urls)
    if not queue:
        raise ValueError('页面未发现任何本站静态资源')
    failures = []
    while queue:
        url, parent = queue.popitem()
        seen.add(url)
        try:
            with urlopen(url, timeout=15) as response:
                kind = response.headers.get_content_type()
                if response.status != 200 or kind == 'text/html' or urlsplit(response.url)[:2] != origin:
                    raise ValueError(f'响应不符 {response.status} {kind}')
                data = response.read()
                if not data:
                    raise ValueError('空资源')
                if kind == 'text/css':
                    enqueue(response.url, css_urls(data.decode()))
        except (ValueError, OSError, HTTPError, URLError) as exc:
            failures.append(f'{url}，来源 {parent}，{exc}')
    if failures:
        raise SystemExit('\n'.join(failures))
    return len(seen)


def selftest():
    from functools import partial
    from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
    from pathlib import Path
    from tempfile import TemporaryDirectory
    from threading import Thread

    class QuietHandler(SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

    with TemporaryDirectory() as folder:
        root = Path(folder)
        (root / 'index.html').write_text('<link rel="stylesheet" href="a.css">')
        (root / 'a.css').write_text('p { background: url("paper.png") }')
        (root / 'paper.png').write_bytes(b'asset')
        with ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=folder)) as server:
            thread = Thread(target=server.serve_forever, daemon=True)
            thread.start()
            base = f'http://127.0.0.1:{server.server_port}/'
            try:
                if check(base, ['/']) != 2:
                    raise RuntimeError('没有逐项读取 CSS 与其引用文件')
                (root / 'paper.png').unlink()
                try:
                    check(base, ['/'])
                except SystemExit as exc:
                    if 'paper.png' not in str(exc) or '404' not in str(exc):
                        raise
                else:
                    raise RuntimeError('资源缺失时仍然返回通过')
            finally:
                server.shutdown()
                thread.join()


if __name__ == '__main__':
    if sys.argv[1:] == ['--selftest']:
        selftest()
    else:
        print(check(sys.argv[1], sys.argv[2:]))
