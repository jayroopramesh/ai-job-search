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

# --- Day markers: derive, patch, then GUARD -------------------------------
# Added 2026-12-06 after the Sunday claim check. The six tiles above had been
# correct in every window since 29 Nov while the PROSE around them sat thirteen
# days stale: the page carried two different present days (68 and 75), a bank
# count of 37 against a real 77, and a five-question panel for two assessments
# that had already happened. Cause: this script existed, ran, reported success,
# and that was taken as the page being fine. Automating part of a check can
# retire the whole check. So the script now owns the day markers too, and FAILS
# LOUDLY on any it could not reach rather than leaving one to rot quietly.
python3 - "$D" study/SCHEDULE.md <<'PY'
import re, sys, io, datetime
d, sched = sys.argv[1], sys.argv[2]
sc = io.open(sched, encoding='utf-8').read()

m = re.search(r'D1 — campaign start \|\s*\*\*(\d{4}-\d{2}-\d{2})\*\*', sc)
assert m, 'FATAL: D1 not found in SCHEDULE.md — refusing to guess'
D1 = datetime.date.fromisoformat(m.group(1))

m = re.search(r'CV assessment\*\*\s*\|\s*\*\*\w+\s+(\d{1,2})\s+(\w+)\*\*', sc)
assert m, 'FATAL: CV assessment date not found in SCHEDULE.md — refusing to guess'
MON = dict(Jan=1,Feb=2,Mar=3,Apr=4,May=5,Jun=6,Jul=7,Aug=8,Sep=9,Oct=10,Nov=11,Dec=12)
exam = datetime.date(D1.year, MON[m.group(2)[:3]], int(m.group(1)))

today = datetime.date.today()
day   = (today - D1).days + 1
left  = (exam - today).days
stamp = today.strftime('%a %-d %b')

s = io.open(d, encoding='utf-8').read()
before = s
s = re.sub(r'<b>\d+ days</b>', f'<b>{left} days</b>', s, count=1)
s = re.sub(r'<span>Day \d+ — CV only · \d+ days to the one assessment left</span><span class="mono">\d+ / 100 days</span>',
           f'<span>Day {day} — CV only · {left} days to the one assessment left</span><span class="mono">{day} / 100 days</span>', s)
s = re.sub(r'(<h2>Where things stand · )[^<]*?( · CV only</h2>)', rf'\g<1>{stamp} — Day {day}\g<2>', s)
s = re.sub(r'(Updated <span class="mono">)\d{4}-\d{2}-\d{2} · Day \d+',
           rf'\g<1>{today.isoformat()} · Day {day}', s)
if s != before:
    io.open(d, 'w', encoding='utf-8').write(s)
print(f'  {"Day markers":<18} Day {day} · {left} days to {exam} · {stamp}')

# RELATIVE TIME — "(N days ago" after a done-assessment date.
# These rotted silently for ~17 days while every absolute marker stayed green:
# the guard below only ever knew about "Day N". A phrase that ages is a marker.
MONTHS = {m: i + 1 for i, m in enumerate(
    ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'])}

def _ago(m):
    d = datetime.date(today.year, MONTHS[m.group(3)], int(m.group(2)))
    if d > today:                      # a date later in the year is last year's
        d = datetime.date(today.year - 1, d.month, d.day)
    return f'{m.group(1)}{(today - d).days} days ago'

before_rel = s2 = s
s2 = re.sub(r'(<b class="mono">\w{3} (\d{1,2}) (\w{3})</b> · <b>done</b> <span style="opacity:\.6">\()\d+ days ago',
            _ago, s2)
if s2 != before_rel:
    io.open(d, 'w', encoding='utf-8').write(s2)
s = s2
print(f'  {"Relative markers":<18} re-derived from the dates beside them')

# GUARD — anything the patches could not reach
bad = []
for n in set(re.findall(r'Day (\d+)', s)):
    if int(n) not in (1, day):
        bad.append(f'stale "Day {n}" (today is Day {day})')
for n in set(re.findall(r'(\d+) / 100 days', s)):
    if int(n) != day:
        bad.append(f'stale progress "{n} / 100 days"')
for iso in set(re.findall(r'(\d{4}-\d{2}-\d{2}) · Day', s)):
    if iso != today.isoformat():
        bad.append(f'stale footer date {iso}')
for phr in set(re.findall(r'\b(?:five|four|three|two|six|seven|eight|nine|ten)\s+weeks?\s+(?:out|away|from)', s)):
    bad.append(f'hand-written relative span "{phr}" — spell it as a date or a derived number')
if bad:
    print('\n  !! STALE DAY MARKERS THE PATCHES COULD NOT REACH:')
    for b in bad: print(f'     - {b}')
    print('  !! Fix them by hand, then run again. A dated panel is rewritten or deleted, never left.\n')
    sys.exit(1)
print(f'  {"Staleness guard":<18} clean')
PY
