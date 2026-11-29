#!/usr/bin/env bash
# Recompute every dashboard scoreboard tile FROM SOURCE and patch the HTML.
#
# Why this exists: on 2026-11-29 the "Windows logged" tile read 183 against 188
# actual log rows. It was wrong because every window hand-incremented it, three
# times a day, for six days. "Store the pointer, not the value" was written on
# 2026-11-22 for trigger prompts; a tile you bump by hand is the same fault with
# a nicer font. Run this before every republish. Never edit a tile by hand.
set -euo pipefail
cd "$(dirname "$0")/.."
D=study/dashboard/study-hq.html
P=study/student_progress.md

windows=$(grep -cE '^\| 2026-' "$P")
banked=$(( $(grep -c '^### QB-' study/question-banks/introml.md) \
         + $(grep -c '^### QB-' study/question-banks/dl4h.md) \
         + $(grep -c '^### QB-CV-' study/question-banks/cv.md) ))
ledger=$(grep -oE 'Ledger items: \*\*[0-9]+' "$P" | head -1 | grep -oE '[0-9]+$')
live=$(grep -oE 'Ledger items: \*\*[0-9]+\*\* · \*\*[0-9]+ live' "$P" | head -1 | grep -oE '[0-9]+ live' | grep -oE '[0-9]+')
flags=$(grep -oE 'Flag points — open: \*\*[0-9]+' "$P" | head -1 | grep -oE '[0-9]+$')
moving=$(grep -oE '\*\*[0-9]+ now moving' "$P" | head -1 | grep -oE '[0-9]+')

patch() { # label, value, [wrapped]
  local k="$1" v="$2" cur
  cur=$(grep -oE "<div class=\"v\">[^|]*?</div><div class=\"k\">$k</div>" "$D" | grep -oE '>[0-9]+<' | head -1 | tr -d '><')
  if [ "$cur" != "$v" ]; then printf '  %-18s %s -> %s\n' "$k" "${cur:-?}" "$v"; else printf '  %-18s %s (unchanged)\n' "$k" "$v"; fi
  python3 - "$D" "$k" "$v" <<'PY'
import re,sys,io
d,k,v=sys.argv[1],sys.argv[2],sys.argv[3]
s=io.open(d,encoding='utf-8').read()
s=re.sub(r'(<div class="v">)(?:<span class="flagdot">)?\d+(?:</span>)?(</div><div class="k">%s</div>)'%re.escape(k),
         lambda m: m.group(1)+('<span class="flagdot">%s</span>'%v if 'flagdot' in m.group(0) else v)+m.group(2), s)
io.open(d,'w',encoding='utf-8').write(s)
PY
}
echo "recomputing tiles from source:"
patch "Windows logged"   "$windows"
patch "Questions banked" "$banked"
patch "Ledger items"     "$ledger"
patch "Waiting on you"   "$live"
patch "Flags open"       "$flags"
patch "Flags moving"     "$moving"
