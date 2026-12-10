#!/usr/bin/env bash
# Build gaurikrit-hostinger-deploy.zip from dist-hostinger/.
# The zip contains the SITE FILES at its root (no folder prefix), exactly
# what the HOSTINGER_DEPLOYMENT.md quick-deploy expects to extract into
# public_html. Dotfiles (.htaccess) are included; config.php/logs are not.
set -euo pipefail

REPO="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$REPO/dist-hostinger"
OUT="$REPO/gaurikrit-hostinger-deploy.zip"

command -v zip >/dev/null || { echo "zip binary not found"; exit 1; }

rm -f "$OUT"
(cd "$SRC" && zip -r -q -X "$OUT" . \
    -x "*.log" \
    -x ".DS_Store" \
    -x "config.php" \
    -x "*.bak" \
    -x "__MACOSX/*")

echo "--- zip built ---"
ls -la "$OUT"
echo "entries: $(unzip -l "$OUT" | tail -1 | awk '{print $2}') files"
echo "htaccess present: $(unzip -l "$OUT" | grep -c ' \.htaccess$')"
unzip -l "$OUT" | grep -E "story-product-showcase-640.avif|story-farmer-cow-14-640.avif|cow-dung-pile1-640.avif|about/index.php|includes/bootstrap.php" | head -8
