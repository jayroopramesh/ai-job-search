#!/usr/bin/env bash
# Checks the cards, the scheduler and the page, about 15 seconds.  The first run also fetches three npm packages.
cd "$(dirname "$0")" || exit 1
export LIB=${LIB:-/tmp/trainer-lib}
if [ ! -d "$LIB/node_modules/ts-fsrs" ]; then
  mkdir -p "$LIB" && npm i --silent --no-audit --no-fund --prefix "$LIB" katex@0.16.22 @fontsource/atkinson-hyperlegible@5.3.1 ts-fsrs@6.0.1 || exit 1
fi
out=$(mktemp -d); failed=0
python3 -I check.py >"$out/cards" 2>&1 & a=$!
node fsrs.test.cjs >"$out/scheduler" 2>&1 & b=$!
node trainer.test.cjs >"$out/page" 2>&1 & c=$!
wait $a || failed=1; wait $b || failed=1; wait $c || failed=1
for f in cards scheduler page; do echo "== $f"; tail -40 "$out/$f"; done
rm -r "$out"; exit $failed
