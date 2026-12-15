#!/usr/bin/env python3
"""Lokale Oberfläche für das Chemie-Quiz. Start: python3 server.py  →  http://127.0.0.1:8765"""
import json, os, sys, webbrowser
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler

import quiz

PORT = 8765
URL = f"http://127.0.0.1:{PORT}/"
HOSTS = {f"127.0.0.1:{PORT}", f"localhost:{PORT}"}
ITEMS = {x["id"]: x for x in quiz.Q + quiz.F}
MODELS = {"haiku", "sonnet"}


class H(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def send(self, code, body, ctype="application/json"):
        b = body if isinstance(body, bytes) else body.encode()
        self.send_response(code)
        self.send_header("Content-Type", ctype + "; charset=utf-8")
        self.send_header("Content-Length", str(len(b)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(b)

    def file(self, name, ctype):
        with open(os.path.join(quiz.DIR, name), "rb") as f:
            self.send(200, f.read(), ctype)

    def do_GET(self):
        if self.headers.get("Host") not in HOSTS:
            return self.send(403, "{}")
        p = self.path.split("?")[0]
        if p in ("/", "/index.html"):
            return self.file("ui.html", "text/html")
        if p == "/fragen.json":
            return self.file("fragen.json", "application/json")
        if p == "/extra.css":
            return self.file("extra.css", "text/css")
        if p in ("/visuals.js", "/stoffe.js"):
            return self.file(p[1:], "application/javascript")
        if p == "/api/state":
            return self.send(200, json.dumps(quiz.load()))
        self.send(404, "{}")

    def do_POST(self):
        # Nur die eigene Seite darf schreiben: Host prüfen und eigenen Header verlangen
        if self.headers.get("Host") not in HOSTS or self.headers.get("X-Quiz") != "1":
            return self.send(403, "{}")
        try:
            d = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))) or b"{}")
        except ValueError:
            return self.send(400, "{}")
        if self.path == "/api/state":
            st = {k: d.get(k, {}) for k in ("box", "seen", "due")}
            st["t"] = int(d.get("t", 0))
            quiz.save(st)
            return self.send(200, '{"ok":true}')
        if self.path == "/api/grade":
            item = ITEMS.get(d.get("id"))
            ans = str(d.get("answer", ""))[:4000]
            model = d.get("model") if d.get("model") in MODELS else "haiku"
            if not item or not ans.strip():
                return self.send(400, '{"error":"keine Antwort"}')
            res = (quiz.claude_s if "a" in item else quiz.claude_p)(item, ans, model)
            return self.send(200, json.dumps(res or {"error": "Claude hat nicht geantwortet"}))
        self.send(404, "{}")


def main():
    try:
        srv = ThreadingHTTPServer(("127.0.0.1", PORT), H)
    except OSError:
        print(f"Läuft schon: {URL}")
        webbrowser.open(URL)
        return
    print(f"Chemie-Quiz läuft auf {URL}  (beenden mit Strg+C)")
    if not quiz.CLAUDE:
        print(quiz.NO_CLI)
    if "--no-browser" not in sys.argv:
        webbrowser.open(URL)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print()


if __name__ == "__main__":
    main()
