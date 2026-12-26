"""Verify the exported video and save a few frames for visual review."""

import argparse
import json
import re
import subprocess
from fractions import Fraction
from pathlib import Path

from preflight import probe, read_project, require


def validate(data, mode, seconds):
    expected = min(seconds, 5) if mode == "preview" else seconds
    size = (540, 960) if mode == "draft" else (1080, 1920)
    container = data["format"]
    require("mp4" in container["format_name"].split(",") and
            container["tags"]["major_brand"].strip() != "qt", "Expected MP4")
    require(abs(float(container["duration"]) - expected) <= 0.1, "Wrong MP4 duration")
    streams = data["streams"]
    require(len(streams) == 2, "Expected one video and one audio stream")
    for kind, codec in (("video", "h264"), ("audio", "aac")):
        stream = next((s for s in streams if s["codec_type"] == kind), None)
        require(stream and stream["codec_name"] == codec, f"Expected {codec}")
        require(abs(float(stream["start_time"])) <= 0.04, f"Unexpected {kind} start")
        require(abs(float(stream["duration"]) - expected) <= 0.08, f"Wrong {kind} duration")
        if kind == "video":
            require((stream["width"], stream["height"]) == size, f"Expected {size}")
            require(Fraction(stream["avg_frame_rate"]) == 30, "Expected 30 fps")
            require(abs(int(stream["nb_frames"]) - expected * 30) < 1, "Wrong frame count")
        else:
            require(int(stream["sample_rate"]) == 48000, "Expected 48 kHz audio")
    print(f"OK {expected:g}s {size} 30 fps H.264 + AAC 48 kHz, {container['size']} bytes")
    return expected


def main():
    cli = argparse.ArgumentParser()
    cli.add_argument("mode", choices=("preview", "draft", "final"))
    cli.add_argument("file", type=Path)
    args = cli.parse_args()
    video = args.file
    data = probe(video)
    video.with_suffix(".json").write_text(json.dumps(data, indent=2), encoding="utf-8")
    expected = validate(data, args.mode, read_project()[1])
    decode = subprocess.run([
        "ffmpeg", "-nostdin", "-hide_banner", "-nostats", "-xerror", "-i", str(video),
        "-af", "volumedetect", "-f", "null", "-"
    ], stderr=subprocess.PIPE, text=True, check=True)
    peak = re.search(r"max_volume: ([-0-9.]+) dB", decode.stderr)
    require(peak and float(peak[1]) > -90, "Silent or unreadable soundtrack")
    print(peak[0])
    for i, fraction in enumerate((0.12, 0.5, 0.91), 1):
        time = min(expected * fraction, max(0, expected - 1 / 30))
        target = video.with_name(f"{video.stem}-frame-{i}-{time:.3f}s.png")
        subprocess.run([
            "ffmpeg", "-v", "error", "-y", "-ss", str(time), "-i", str(video),
            "-frames:v", "1", "-update", "1", str(target)
        ], check=True)
        require(target.is_file() and target.stat().st_size > 0, f"No frame at {time}")


if __name__ == "__main__":
    main()
