"""Open C Lab in the default browser."""
import errno
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
import webbrowser


class PreviewHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def main():
    folder = Path(__file__).resolve().parent / "dist"
    if not (folder / "index.html").is_file():
        raise SystemExit("A pasta dist está incompleta. Extraia o ZIP inteiro antes de abrir.")

    handler = functools.partial(PreviewHandler, directory=folder)
    for port in (8000, 8001, 0):
        try:
            server = ThreadingHTTPServer(("127.0.0.1", port), handler)
            break
        except OSError as error:
            if error.errno != errno.EADDRINUSE or port == 0:
                raise

    with server:
        url = f"http://127.0.0.1:{server.server_port}/"
        print(f"C Lab v1.0.0 está em {url}", flush=True)
        print("Deixe este terminal aberto. Ctrl+C encerra apenas o servidor local.", flush=True)
        threading.Thread(target=webbrowser.open, args=(url,), daemon=True).start()
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
