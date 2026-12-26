"""Check composition metadata and local media before starting Chromium."""

import json
import math
import subprocess
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


def require(ok, message):
    if not ok:
        raise ValueError(message)


def probe(path):
    return json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(path)
    ]))


class Composition(HTMLParser):
    def __init__(self):
        super().__init__()
        self.root = None
        self.audio = []
        self.resources = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        require(len(a) == len(attrs), f"Duplicate attributes in <{tag}>")
        if "data-composition-id" in a and self.root is None:
            self.root = a
        if tag == "audio":
            self.audio.append(a)
        if "src" in a:
            self.resources.append(a["src"])


def read_project():
    html = Composition()
    html.feed(Path("index.html").read_text(encoding="utf-8-sig"))
    html.close()
    require(html.root and html.root.get("data-composition-id"), "No root composition")
    require((html.root["data-width"], html.root["data-height"]) == ("1080", "1920"),
            "Expected 1080x1920 source")
    seconds = float(html.root["data-duration"])
    require(math.isfinite(seconds) and seconds > 0, "Invalid composition duration")
    return html, seconds


def local_path(src):
    url = urlsplit(src)
    path = Path(unquote(url.path))
    require(not url.scheme and not url.netloc and path.resolve().is_relative_to(Path.cwd()),
            f"Expected a local project asset: {src}")
    require(path.is_file() and path.stat().st_size, f"Missing or empty asset: {src}")
    return path


def main():
    html, seconds = read_project()
    for src in html.resources:
        if not src.startswith("data:"):
            local_path(src)
    require(html.audio, "Missing soundtrack")
    for element in html.audio:
        source = local_path(element["src"])
        data = probe(source)
        require(any(s["codec_type"] == "audio" for s in data["streams"]), "Missing audio stream")
        duration = float(data["format"]["duration"])
        start = float(element.get("data-start", 0))
        clip = float(element.get("data-duration", duration))
        require(0 <= start < seconds and 0 < clip <= duration + 0.05, f"Invalid clip: {source}")
        if len(html.audio) == 1:
            require(start == 0 and abs(clip - seconds) < 0.05, "Soundtrack must cover timeline")
    subprocess.run(["node", "preflight.cjs", str(seconds)], check=True)
    print(f"{seconds:g}")


if __name__ == "__main__":
    main()
