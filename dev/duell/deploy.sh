#!/bin/sh
# Baut das Spiel neu, legt die App ins GitHub-Repo und veröffentlicht sie (GitHub Pages über den Zweig gh-pages).
# Aufruf: sh deploy.sh "Was sich geändert hat"
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
TESTS=$(cd "$HERE/../tests" 2>/dev/null && pwd || echo "")
SITE=${SITE:-/home/claude/the-duel}
MSG=${1:-"Update"}
cd "$HERE"
python3 build.py | tail -1
python3 pwa_build.py
# 1) App-Dateien ins Hauptverzeichnis (das ist die Seite, die GitHub Pages ausliefert)
for f in index.html manifest.webmanifest sw.js icon-192.png icon-512.png icon-maskable-512.png apple-touch-icon.png .nojekyll; do
  cp "$HERE/app/$f" "$SITE/$f"
done
# 2) Quellen + Tests nach dev/, damit jede spätere Sitzung weiterbauen kann
mkdir -p "$SITE/dev/duell" "$SITE/dev/tests"
find "$SITE/dev/duell" -maxdepth 1 -type f -delete
for f in "$HERE"/*; do
  b=$(basename "$f")
  case "$b" in app|index.html) continue;; esac
  [ -f "$f" ] && cp "$f" "$SITE/dev/duell/$b"
done
if [ -n "$TESTS" ]; then
  find "$SITE/dev/tests" -maxdepth 1 -type f -delete
  for f in "$TESTS"/*; do
    b=$(basename "$f")
    case "$b" in node_modules|package-lock.json) continue;; esac
    [ -f "$f" ] && cp "$f" "$SITE/dev/tests/$b"
  done
fi
cd "$SITE"
git add -A
if git diff --cached --quiet; then echo "Keine Änderungen."; exit 0; fi
git commit -q -m "$MSG

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01TMaKavw1jE199yhBcPW8hS"
echo "Commit erstellt: $(git log -1 --format=%h)"
git -c push.negotiate=true push origin main
git -c push.negotiate=true push origin main:gh-pages
echo "Veröffentlicht."
