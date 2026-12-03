#!/bin/bash
# Renderuje public/og.jpg (PL) i public/og-en.jpg (EN) z og.html przez Chrome bez okna.
set -e
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for v in "pl:og.jpg:" "en:og-en.jpg:?lang=en"; do
  IFS=: read lang out q <<<"$v"
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --window-size=1200,630 --virtual-time-budget=3000 --screenshot=/tmp/og-$lang.png "file://$PWD/og.html$q" >/dev/null 2>&1
  sips -s format jpeg -s formatOptions 88 /tmp/og-$lang.png --out ../../public/$out >/dev/null
  echo "public/$out"
done
