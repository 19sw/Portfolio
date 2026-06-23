#!/bin/zsh

cd "$(dirname "$0")" || exit 1

PORT=5500
URL="http://127.0.0.1:${PORT}/index.html"

echo "Starting local preview for DiFeng Liu Video Editor Portfolio..."
echo "Open this address if the browser does not open automatically:"
echo "$URL"
echo ""
echo "Keep this window open while previewing the website."
echo "Press Control + C in this window when you want to stop the preview."
echo ""

open "$URL"
python3 -m http.server "$PORT"
