import base64
import datetime
import http.server
import json
import mimetypes
import os
import re
import socket
import threading
import urllib.parse
import webbrowser
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
WEB_DIR = BASE_DIR / "web"
RECORDINGS_DIR = BASE_DIR / "recordings"
CUSTOM_Q_FILE = RECORDINGS_DIR / "custom_questions.json"
INDEX_MD_FILE = RECORDINGS_DIR / "복습노트_인덱스.md"

FILE_LOCK = threading.RLock()

# Ensure modern MIME types are registered across Windows environments
mimetypes.add_type("text/html; charset=utf-8", ".html")
mimetypes.add_type("text/css; charset=utf-8", ".css")
mimetypes.add_type("application/javascript; charset=utf-8", ".js")
mimetypes.add_type("application/json; charset=utf-8", ".json")
mimetypes.add_type("application/manifest+json; charset=utf-8", ".webmanifest")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("audio/webm", ".webm")
mimetypes.add_type("audio/mp4", ".m4a")
mimetypes.add_type("audio/mp4", ".mp4")
mimetypes.add_type("audio/ogg", ".ogg")
mimetypes.add_type("audio/wav", ".wav")

RATING_TAGS = {
    "green": "GREEN",
    "yellow": "YELLOW",
    "red": "RED",
    "unrated": "UNRATED",
}

RATING_BADGES = {
    "green": "🟢 스무스함",
    "yellow": "🟡 살짝 버벅임",
    "red": "🔴 멘붕(재도전)",
    "unrated": "⚪ 미평가",
}


def find_free_port(preferred: int = 8780) -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        if s.connect_ex(("127.0.0.1", preferred)) != 0:
            return preferred
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def get_lan_ip() -> str:
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("8.8.8.8", 80))
            return s.getsockname()[0]
    except Exception:
        return "127.0.0.1"


def sanitize_slug(value: str, fallback: str = "Topic") -> str:
    cleaned = re.sub(r"[^A-Za-z0-9가-힣_-]+", "_", str(value or "").strip())
    cleaned = re.sub(r"_+", "_", cleaned).strip("_")
    return cleaned[:40] if cleaned else fallback


def detect_ext(mime_type: str, fallback_ext: str = "") -> str:
    m = (mime_type or "").lower()
    if fallback_ext in (".webm", ".m4a", ".mp4", ".ogg", ".wav"):
        return fallback_ext
    if "mp4" in m or "aac" in m or "m4a" in m:
        return ".m4a"
    if "ogg" in m:
        return ".ogg"
    if "wav" in m:
        return ".wav"
    return ".webm"


def load_all_recordings() -> list[dict]:
    RECORDINGS_DIR.mkdir(parents=True, exist_ok=True)
    items = []
    for json_path in RECORDINGS_DIR.rglob("*.json"):
        if json_path.name == "custom_questions.json":
            continue
        try:
            meta = json.loads(json_path.read_text(encoding="utf-8"))
            if not isinstance(meta, dict) or "id" not in meta:
                continue
            ext = meta.get("ext", ".webm")
            audio_path = json_path.with_suffix(ext)
            if not audio_path.exists():
                # Fallback check for sibling audio files with same stem
                found = None
                for cand_ext in (".webm", ".m4a", ".mp4", ".ogg", ".wav"):
                    cand = json_path.with_suffix(cand_ext)
                    if cand.exists():
                        found = cand
                        ext = cand_ext
                        break
                if not found:
                    continue
                audio_path = found
            rel_audio = audio_path.relative_to(RECORDINGS_DIR).as_posix()
            meta["ext"] = ext
            meta["fileName"] = audio_path.name
            meta["relativePath"] = rel_audio
            meta["fileSize"] = audio_path.stat().st_size
            meta["audioUrl"] = f"/api/audio/{urllib.parse.quote(meta['id'])}"
            meta["savedOnPc"] = True
            items.append(meta)
        except Exception:
            continue
    items.sort(key=lambda x: x.get("createdAt", ""), reverse=True)
    return items


def find_recording_files(rec_id: str) -> tuple[Path | None, Path | None, dict | None]:
    RECORDINGS_DIR.mkdir(parents=True, exist_ok=True)
    for json_path in RECORDINGS_DIR.rglob("*.json"):
        if json_path.name == "custom_questions.json":
            continue
        try:
            meta = json.loads(json_path.read_text(encoding="utf-8"))
            if isinstance(meta, dict) and meta.get("id") == rec_id:
                ext = meta.get("ext", ".webm")
                audio_path = json_path.with_suffix(ext)
                if not audio_path.exists():
                    for cand_ext in (".webm", ".m4a", ".mp4", ".ogg", ".wav"):
                        cand = json_path.with_suffix(cand_ext)
                        if cand.exists():
                            audio_path = cand
                            meta["ext"] = cand_ext
                            break
                return json_path, audio_path, meta
        except Exception:
            continue
    return None, None, None


def rebuild_markdown_index() -> None:
    items = load_all_recordings()
    lines = [
        "# 🎙️ OPIc Combo Studio — 녹음 복습 인덱스",
        "",
        f"- **최종 업데이트**: {datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')}",
        f"- **총 저장 녹음 수**: {len(items)}건",
        "",
        "| 일시 | 자가평가 | 주제 | 슬롯 | 발화시간 | 3초+침묵 | 메모 | 오디오 파일 |",
        "| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |",
    ]
    for it in items:
        dt_str = str(it.get("createdAtLocal") or it.get("createdAt", ""))[:16].replace("T", " ")
        rating_str = RATING_BADGES.get(it.get("rating", "unrated"), "⚪ 미평가")
        topic_ko = str(it.get("topicKo") or it.get("topicSlug") or "-").replace("|", "/")
        slot_lbl = str(it.get("slotLabel") or it.get("slotShort") or "-").replace("|", "/")
        dur = f"{float(it.get('durationSec', 0)):.1f}초"
        pauses = f"{int(it.get('pauseCount', 0))}회 ({float(it.get('pauseTotalSec', 0)):.1f}초)"
        memo = str(it.get("memo") or "-").replace("\n", " ").replace("|", "/")
        rel_path = it.get("relativePath", "")
        fname = it.get("fileName", "audio")
        lines.append(
            f"| {dt_str} | {rating_str} | {topic_ko} | {slot_lbl} | {dur} | {pauses} | {memo} | [{fname}](./{rel_path}) |"
        )
    INDEX_MD_FILE.write_text("\n".join(lines) + "\n", encoding="utf-8")


def build_base_stem(meta: dict, rating_key: str) -> str:
    ts_compact = sanitize_slug(meta.get("timestampCompact", ""), "")
    if not ts_compact:
        now = datetime.datetime.now()
        ts_compact = now.strftime("%Y%m%d_%H%M%S")
    topic_slug = sanitize_slug(meta.get("topicSlug") or meta.get("topicId") or meta.get("topicKo"), "Topic")
    slot_short = sanitize_slug(meta.get("slotShort") or meta.get("slot"), "Slot")
    r_tag = RATING_TAGS.get(rating_key, "UNRATED")
    short_uid = sanitize_slug(str(meta.get("id", ""))[-4:], "0000")
    return f"{ts_compact}_{topic_slug}_{slot_short}_{r_tag}_{short_uid}"


def load_custom_questions() -> list[dict]:
    RECORDINGS_DIR.mkdir(parents=True, exist_ok=True)
    if not CUSTOM_Q_FILE.exists():
        return []
    try:
        data = json.loads(CUSTOM_Q_FILE.read_text(encoding="utf-8"))
        return data if isinstance(data, list) else []
    except Exception:
        return []


def save_custom_questions(items: list[dict]) -> None:
    RECORDINGS_DIR.mkdir(parents=True, exist_ok=True)
    CUSTOM_Q_FILE.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")


class ComboStudioHandler(http.server.BaseHTTPRequestHandler):
    server_version = "OPIcComboStudio/1.0"

    def log_message(self, fmt: str, *args) -> None:
        # Keep terminal log clean & readable
        path = getattr(self, "path", "")
        if path.startswith("/api/"):
            print(f"  [API] {self.command} {path}")

    def _send_json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self) -> None:
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Recording-Meta, Range")
        self.end_headers()

    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        route = parsed.path

        if route == "/api/health":
            with FILE_LOCK:
                count = len(load_all_recordings())
            self._send_json(
                200,
                {
                    "ok": True,
                    "mode": "pc-server",
                    "recordingsDir": str(RECORDINGS_DIR),
                    "lanIp": get_lan_ip(),
                    "port": self.server.server_port,
                    "savedCount": count,
                },
            )
            return

        if route == "/api/recordings":
            with FILE_LOCK:
                items = load_all_recordings()
            self._send_json(200, {"ok": True, "items": items})
            return

        if route.startswith("/api/audio/"):
            rec_id = urllib.parse.unquote(route[len("/api/audio/") :])
            with FILE_LOCK:
                _, audio_path, meta = find_recording_files(rec_id)
            if not audio_path or not audio_path.exists():
                self._send_json(404, {"ok": False, "error": "Recording audio not found"})
                return
            self._serve_file_with_range(audio_path, (meta or {}).get("mimeType"))
            return

        if route == "/api/custom-questions":
            with FILE_LOCK:
                items = load_custom_questions()
            self._send_json(200, {"ok": True, "items": items})
            return

        self._serve_static(route)

    def do_POST(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        route = parsed.path

        if route == "/api/open-folder":
            RECORDINGS_DIR.mkdir(parents=True, exist_ok=True)
            client_ip = self.client_address[0]
            if client_ip in ("127.0.0.1", "::1"):
                try:
                    os.startfile(str(RECORDINGS_DIR))
                    self._send_json(200, {"ok": True, "opened": str(RECORDINGS_DIR)})
                except Exception as e:
                    self._send_json(500, {"ok": False, "error": str(e)})
            else:
                self._send_json(403, {"ok": False, "error": "Folder open only allowed on host PC"})
            return

        if route == "/api/recordings":
            self._handle_upload_recording()
            return

        if route == "/api/custom-questions":
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length) if length > 0 else b"{}"
            try:
                q_obj = json.loads(raw.decode("utf-8"))
                with FILE_LOCK:
                    items = load_custom_questions()
                    items = [x for x in items if x.get("id") != q_obj.get("id")]
                    items.insert(0, q_obj)
                    save_custom_questions(items)
                self._send_json(200, {"ok": True, "item": q_obj, "items": items})
            except Exception as e:
                self._send_json(400, {"ok": False, "error": str(e)})
            return

        self._send_json(404, {"ok": False, "error": "Unknown endpoint"})

    def do_PATCH(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        route = parsed.path
        if not route.startswith("/api/recordings/"):
            self._send_json(404, {"ok": False, "error": "Unknown endpoint"})
            return

        rec_id = urllib.parse.unquote(route[len("/api/recordings/") :])
        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length) if length > 0 else b"{}"
        try:
            patch = json.loads(raw.decode("utf-8"))
        except Exception as e:
            self._send_json(400, {"ok": False, "error": f"Invalid JSON: {e}"})
            return

        with FILE_LOCK:
            json_path, audio_path, meta = find_recording_files(rec_id)
            if not json_path or not audio_path or not meta:
                self._send_json(404, {"ok": False, "error": "Recording not found"})
                return

            if "rating" in patch and patch["rating"] in RATING_TAGS:
                meta["rating"] = patch["rating"]
            if "memo" in patch:
                meta["memo"] = str(patch["memo"] or "").strip()
            if "transcript" in patch:
                meta["transcript"] = str(patch["transcript"] or "").strip()
            meta["updatedAt"] = datetime.datetime.now(datetime.timezone.utc).isoformat()

            ext = meta.get("ext", audio_path.suffix or ".webm")
            new_stem = build_base_stem(meta, meta.get("rating", "unrated"))
            target_dir = json_path.parent
            new_audio_path = target_dir / f"{new_stem}{ext}"
            new_json_path = target_dir / f"{new_stem}.json"

            if new_audio_path != audio_path and audio_path.exists():
                audio_path.replace(new_audio_path)
            if new_json_path != json_path and json_path.exists():
                json_path.unlink(missing_ok=True)

            meta["fileName"] = new_audio_path.name
            meta["relativePath"] = new_audio_path.relative_to(RECORDINGS_DIR).as_posix()
            meta["audioUrl"] = f"/api/audio/{urllib.parse.quote(rec_id)}"
            meta["savedOnPc"] = True

            new_json_path.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
            rebuild_markdown_index()

        self._send_json(200, {"ok": True, "item": meta})

    def do_DELETE(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        route = parsed.path

        if route.startswith("/api/recordings/"):
            rec_id = urllib.parse.unquote(route[len("/api/recordings/") :])
            with FILE_LOCK:
                json_path, audio_path, _ = find_recording_files(rec_id)
                if not json_path:
                    self._send_json(404, {"ok": False, "error": "Recording not found"})
                    return
                parent = json_path.parent
                json_path.unlink(missing_ok=True)
                if audio_path:
                    audio_path.unlink(missing_ok=True)
                # Clean empty topic/date folders if needed
                try:
                    if parent != RECORDINGS_DIR and not any(parent.iterdir()):
                        parent.rmdir()
                    if parent.parent != RECORDINGS_DIR and parent.parent.exists() and not any(parent.parent.iterdir()):
                        parent.parent.rmdir()
                except Exception:
                    pass
                rebuild_markdown_index()
            self._send_json(200, {"ok": True, "deletedId": rec_id})
            return

        if route.startswith("/api/custom-questions/"):
            qid = urllib.parse.unquote(route[len("/api/custom-questions/") :])
            with FILE_LOCK:
                items = [x for x in load_custom_questions() if x.get("id") != qid]
                save_custom_questions(items)
            self._send_json(200, {"ok": True, "items": items})
            return

        self._send_json(404, {"ok": False, "error": "Unknown endpoint"})

    def _handle_upload_recording(self) -> None:
        meta_b64 = self.headers.get("X-Recording-Meta", "")
        if not meta_b64:
            self._send_json(400, {"ok": False, "error": "Missing X-Recording-Meta header"})
            return

        try:
            meta_json = base64.b64decode(meta_b64).decode("utf-8")
            meta = json.loads(meta_json)
        except Exception as e:
            self._send_json(400, {"ok": False, "error": f"Invalid metadata header: {e}"})
            return

        length = int(self.headers.get("Content-Length", "0"))
        audio_bytes = self.rfile.read(length) if length > 0 else b""
        if not audio_bytes:
            self._send_json(400, {"ok": False, "error": "Empty audio payload"})
            return

        now = datetime.datetime.now()
        rec_id = str(meta.get("id") or f"rec_{int(now.timestamp() * 1000)}")
        meta["id"] = rec_id

        with FILE_LOCK:
            # Idempotent overwrite check if syncing existing ID
            old_json, old_audio, _ = find_recording_files(rec_id)
            if old_json:
                old_json.unlink(missing_ok=True)
            if old_audio:
                old_audio.unlink(missing_ok=True)

            date_folder = sanitize_slug(meta.get("dateFolder") or now.strftime("%Y-%m-%d"), now.strftime("%Y-%m-%d"))
            topic_folder = sanitize_slug(
                meta.get("topicSlug") or meta.get("topicId") or meta.get("topicKo"),
                "General",
            )
            target_dir = RECORDINGS_DIR / date_folder / topic_folder
            target_dir.mkdir(parents=True, exist_ok=True)

            rating_key = meta.get("rating") if meta.get("rating") in RATING_TAGS else "unrated"
            meta["rating"] = rating_key
            if not meta.get("timestampCompact"):
                meta["timestampCompact"] = now.strftime("%Y%m%d_%H%M%S")
            if not meta.get("createdAt"):
                meta["createdAt"] = datetime.datetime.now(datetime.timezone.utc).isoformat()
            if not meta.get("createdAtLocal"):
                meta["createdAtLocal"] = now.strftime("%Y-%m-%d %H:%M:%S")

            ext = detect_ext(meta.get("mimeType", ""), meta.get("ext", ""))
            meta["ext"] = ext

            stem = build_base_stem(meta, rating_key)
            audio_path = target_dir / f"{stem}{ext}"
            json_path = target_dir / f"{stem}.json"

            audio_path.write_bytes(audio_bytes)
            meta["fileName"] = audio_path.name
            meta["relativePath"] = audio_path.relative_to(RECORDINGS_DIR).as_posix()
            meta["fileSize"] = len(audio_bytes)
            meta["audioUrl"] = f"/api/audio/{urllib.parse.quote(rec_id)}"
            meta["savedOnPc"] = True

            json_path.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
            rebuild_markdown_index()

        self._send_json(201, {"ok": True, "item": meta})

    def _serve_static(self, route: str) -> None:
        rel = route.lstrip("/") or "index.html"
        target = (WEB_DIR / rel).resolve()
        try:
            target.relative_to(WEB_DIR.resolve())
        except ValueError:
            self.send_error(403, "Forbidden")
            return

        if target.is_dir():
            target = target / "index.html"

        if not target.exists() or not target.is_file():
            self.send_error(404, "Not Found")
            return

        self._serve_file_with_range(target)

    def _serve_file_with_range(self, file_path: Path, explicit_mime: str | None = None) -> None:
        ctype = explicit_mime or mimetypes.guess_type(str(file_path))[0] or "application/octet-stream"
        file_size = file_path.stat().st_size
        range_header = self.headers.get("Range")

        if range_header and range_header.startswith("bytes="):
            try:
                spec = range_header[6:].split(",")[0].strip()
                start_s, end_s = spec.split("-")
                start = int(start_s) if start_s else 0
                end = int(end_s) if end_s else file_size - 1
                start = max(0, min(start, file_size - 1))
                end = max(start, min(end, file_size - 1))
                chunk_len = end - start + 1

                self.send_response(206)
                self.send_header("Content-Type", ctype)
                self.send_header("Accept-Ranges", "bytes")
                self.send_header("Content-Range", f"bytes {start}-{end}/{file_size}")
                self.send_header("Content-Length", str(chunk_len))
                self.send_header("Cache-Control", "no-cache")
                self.end_headers()

                with file_path.open("rb") as f:
                    f.seek(start)
                    self.wfile.write(f.read(chunk_len))
                return
            except Exception:
                pass

        data = file_path.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        self.wfile.write(data)


def main() -> None:
    RECORDINGS_DIR.mkdir(parents=True, exist_ok=True)
    WEB_DIR.mkdir(parents=True, exist_ok=True)

    port = find_free_port(8780)
    local_url = f"http://localhost:{port}"
    lan_ip = get_lan_ip()

    server = http.server.ThreadingHTTPServer(("0.0.0.0", port), ComboStudioHandler)

    print("=" * 64)
    print("  🎙️ OPIc Combo Studio — 실전 콤보 & 녹음 아카이빙 스튜디오")
    print(f"  ▶ PC 접속 주소     : {local_url}")
    print(f"  ▶ 내부망 IP 참고   : http://{lan_ip}:{port} (모바일 마이크는 HTTPS 필요)")
    print(f"  ▶ 녹음 자동 저장소 : {RECORDINGS_DIR}")
    print("  종료하려면 이 창을 닫거나 Ctrl+C를 누르세요.")
    print("=" * 64)

    if os.environ.get("OPIC_NO_BROWSER") != "1":
        webbrowser.open(local_url)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n서버를 종료합니다.")
        server.server_close()


if __name__ == "__main__":
    main()
