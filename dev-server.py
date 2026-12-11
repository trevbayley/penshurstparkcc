#!/usr/bin/env python3
"""
Local preview server with clean-URL support, for people without Node.
Addresses such as /history/ fall back to index.html, as they do on the live site.

Usage (from anywhere):   py scripts/dev-server.py        (Windows)
                         python3 scripts/dev-server.py   (Mac/Linux)
Then open http://localhost:8080/
"""
import http.server, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        path = self.translate_path(self.path)
        if not os.path.exists(path) and not os.path.splitext(path)[1]:
            # clean URL such as /history/: serve index.html with a base so relative links still resolve
            with open(os.path.join(ROOT, "index.html"), encoding="utf-8") as f:
                html = f.read()
            html = re.sub(r'(<meta name="viewport"[^>]*>)', r'\1\n<base href="/">', html, count=1)
            body = html.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()


if __name__ == "__main__":
    print(f"Preview: http://localhost:{PORT}/  (Ctrl+C to stop)")
    http.server.ThreadingHTTPServer(("", PORT), Handler).serve_forever()
