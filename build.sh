#!/usr/bin/env bash
set -euo pipefail
lscpu | head -25
free -h
df -h "$RUNNER_TEMP"
cpu=$(nproc)
ram=$(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo)
disk=$(df -Pm "$RUNNER_TEMP" | awk 'END{print $4}')
workers=$(printf '%s\n' 4 "$cpu" "$(((ram-1600)/2000))" "$((disk/1024))" | sort -n | head -1)
(( workers >= 1 && disk >= 3000 )) || exit 1
echo "CPU=$cpu available_MiB=$ram disk_MiB=$disk workers=$workers"
args=()
quality=high
case "$MODE" in
  preview) if awk "BEGIN{exit !($DURATION > 5)}"; then args=(--start 0 --end 5); fi ;;
  draft)
    quality=draft
    # Only the runner's checkout changes. Keep canvas drawing coordinates intact.
    cp index.html "$RUNNER_TEMP/original.html"
    sed -i '0,/data-width="1080" data-height="1920"/s//data-width="540" data-height="960"/;s|</style>|#art{width:540px;height:960px}</style>|' index.html ;;
  final) ;;
  *) exit 2 ;;
esac
mkdir "$RUNNER_TEMP/result"
SECONDS=0
hyperframes render --workers "$workers" --fps 30 --quality "$quality" --no-browser-gpu "${args[@]}" -o "$RUNNER_TEMP/render.mp4"
if [[ "$MODE" == draft ]]; then cp "$RUNNER_TEMP/original.html" index.html; fi
echo "HyperFrames wall seconds: $SECONDS"
SECONDS=0
# Preserve video bitstream. Encode the approved full-length mix directly once.
ffmpeg -loglevel error -i "$RUNNER_TEMP/render.mp4" -i mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart "$RUNNER_TEMP/result/output.mp4"
echo "Audio and remux seconds: $SECONDS"
