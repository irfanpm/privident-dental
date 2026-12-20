"""Local static preview with a larger request queue for image-heavy pages."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class PreviewServer(ThreadingHTTPServer):
    request_queue_size = 128
    daemon_threads = True


class PreviewHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


root = Path(__file__).resolve().parent.parent / "out"
if not (root / "index.html").exists():
    raise SystemExit("Build the site first: npm run build")

with PreviewServer(("127.0.0.1", 3009), partial(PreviewHandler, directory=str(root))) as server:
    print("Provident preview: http://localhost:3009/", flush=True)
    server.serve_forever()
