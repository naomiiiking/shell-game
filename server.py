import json
import sqlite3
from contextlib import closing
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATABASE = ROOT / "data" / "progress.sqlite3"
ADDRESS = ("127.0.0.1", 4173)
PROGRESS_URL = "/api/progress"
MAX_PROGRESS_BYTES = 1024 * 1024
ASSETS = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/index.html": ("index.html", "text/html; charset=utf-8"),
    "/style.css": ("style.css", "text/css; charset=utf-8"),
    "/app.js": ("app.js", "text/javascript; charset=utf-8"),
    "/catalog.js": ("catalog.js", "text/javascript; charset=utf-8"),
    "/engine.js": ("engine.js", "text/javascript; charset=utf-8"),
    "/progress.js": ("progress.js", "text/javascript; charset=utf-8"),
    "/assets/terminal-hero.jpg": ("assets/terminal-hero.jpg", "image/jpeg"),
}


def initialize_database(path):
    path.parent.mkdir(parents=True, exist_ok=True)
    with closing(sqlite3.connect(path)) as db, db:
        db.execute("""
            CREATE TABLE IF NOT EXISTS progress (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                revision INTEGER NOT NULL,
                snapshot TEXT
            )
        """)
        db.execute("INSERT OR IGNORE INTO progress VALUES (1, 0, NULL)")


def read_progress(path):
    with closing(sqlite3.connect(path)) as db:
        revision, snapshot = db.execute(
            "SELECT revision, snapshot FROM progress WHERE id = 1"
        ).fetchone()
    return {"revision": revision, "state": json.loads(snapshot) if snapshot else None}


def write_progress(path, revision, state):
    snapshot = json.dumps(state, sort_keys=True, separators=(",", ":"), allow_nan=False)
    with closing(sqlite3.connect(path)) as db, db:
        updated = db.execute("""
            UPDATE progress SET snapshot = ?, revision = revision + 1
            WHERE id = 1 AND revision = ?
        """, (snapshot, revision)).rowcount
        if updated:
            return revision + 1
        current, saved = db.execute(
            "SELECT revision, snapshot FROM progress WHERE id = 1"
        ).fetchone()
        # A retry can arrive after the previous response was lost.
        return current if current == revision + 1 and saved == snapshot else None


def valid_snapshot(state):
    return (
        isinstance(state, dict)
        and all(type(state.get(key)) is int and state[key] >= 0 for key in ("xp", "rounds"))
        and all(isinstance(state.get(key), dict) for key in ("history", "days"))
        and "active" in state
        and (state["active"] is None or isinstance(state["active"], dict))
    )


class Handler(BaseHTTPRequestHandler):
    database = DATABASE

    def send_bytes(self, status, media_type, body):
        self.send_response(status)
        self.send_header("Content-Type", media_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_bytes(status, "application/json; charset=utf-8", body)

    def valid_host(self):
        return self.headers.get("Host", "").lower() in {
            f"localhost:{ADDRESS[1]}", f"{ADDRESS[0]}:{ADDRESS[1]}",
        }

    def do_GET(self):
        if not self.valid_host():
            self.send_error(403)
        elif self.path == PROGRESS_URL:
            try:
                self.send_json(200, read_progress(self.database))
            except sqlite3.Error:
                self.send_json(503, {"error": "Database unavailable"})
        elif self.path in ASSETS:
            filename, media_type = ASSETS[self.path]
            try:
                body = (ROOT / filename).read_bytes()
            except FileNotFoundError:
                self.send_error(404)
                return
            self.send_bytes(200, media_type, body)
        else:
            self.send_error(404)

    def do_PUT(self):
        if not self.valid_host():
            self.send_error(403)
            return
        if self.path != PROGRESS_URL:
            self.send_error(404)
            return
        if self.headers.get_content_type() != "application/json":
            self.send_json(415, {"error": "Expected JSON"})
            return
        try:
            length = int(self.headers.get("Content-Length", 0))
            if not 0 < length <= MAX_PROGRESS_BYTES:
                self.send_json(413, {"error": "Invalid progress size"})
                return
            payload = json.loads(self.rfile.read(length))
            revision = payload["revision"]
            state = payload["state"]
            if type(revision) is not int or not 0 <= revision < 2**53 or not valid_snapshot(state):
                raise ValueError("Invalid progress")
            saved_revision = write_progress(self.database, revision, state)
        except (ValueError, TypeError, KeyError, RecursionError):
            self.send_json(400, {"error": "Invalid progress"})
            return
        except sqlite3.Error:
            self.send_json(503, {"error": "Database unavailable"})
            return
        if saved_revision is None:
            self.send_json(409, {"error": "Progress changed in another tab"})
        else:
            self.send_json(200, {"revision": saved_revision})


if __name__ == "__main__":
    initialize_database(DATABASE)
    with ThreadingHTTPServer(ADDRESS, Handler) as server:
        print(f"Shell Quest running at http://{ADDRESS[0]}:{ADDRESS[1]}", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
