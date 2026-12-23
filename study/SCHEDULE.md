# SCHEDULE — the single source of truth for what is due when

> **Retired on 2026-12-23 and kept as a record. Don't follow it.** Practice now happens on the trainer page; see `study/README.md`.

**Why this file exists.** Nine times this month a correction landed in some artefacts and not its siblings, because the same instruction existed as three copies inside three trigger prompts. *"Store the pointer, not the value"* was written for **numbers**; this file extends it to **dates and decisions**. The prompts now point here. **Edit this file, not the prompts.**

**And the ordering lesson that produced it:** on 25 Nov the delivery-timing decision was written into `TUTOR.md`, `student_progress.md` and the dashboard — and *not* into the three prompts, which is where it would have acted. **The trigger prompt is the only artefact that starts a window's reasoning. A fix that reaches the documentation and not the prompt has reached the places where it matters least.**

---

## Dates

| What | When | Status |
|---|---|---|
| D1 — campaign start | **2026-09-17** | given |
| [AUS] IntroML assessment | **Mon 16 Nov** | **done · no debrief ever received** |
| [OXFORD] DL4H assessment | **Fri 20 Nov** | **done · no debrief ever received** |
| **[OXFORD] CV assessment** | **Fri 25 Dec** | **given in September · UNCONFIRMED — it is Christmas Day. Asked 16 and 20 Nov, no reply.** |

Day numbers are computed against D1, never stored. **The 25 Dec date is the one load-bearing unconfirmed fact in the campaign**: the mock date, the T-1 date and the delivery date all hang off it. If it moves, every row below moves.

---

## What is due, and when it is due

| Date | Item | State |
|---|---|---|
| ~~Sun 13 Dec (BUILD BY)~~ | **CV oral mock — BUILT 27 Nov, 16 days early.** `study/mocks/mock-03-cv-oral.md` — 10 items, 8 minutes, every formula ✅ verified, avoids all six served items. | **DONE** |
| **~Sun 20 Dec** | **CV oral mock POSTED** self-timed, honour system (say plainly that unsupervised means softer evidence). **Goes BEFORE the anchor sheet — order reversed 4 Dec**, because the sheet teaches eight of the mock's ten items and would otherwise turn it into a test of yesterday's reading. | **written, ship-ready** |
| ~~Thu 17 Dec (CUT BY)~~ | **`ANCHORS-CV.md` cut — DONE 4 Dec, thirteen days early.** 2,764 → **1,385** words. Brought forward because an unconfirmable assessment date makes holding a finished artefact a **wager on that date**; the ≤1,200 word ceiling was replaced the same day by a **content bound** (one evidence block per flag claimed, nothing that is not sayable in the room), with a falsifiable guard at ~1,500. | **DONE** |
| **~Mon 21 Dec** | **Deliver `ANCHORS-CV.md`** in the **email body** (no link, no attachment), **as its OWN NEW THREAD with a standalone subject — never a reply, and not in the mock's thread** (see the 12 Dec read-state finding) — the day **after** the mock | **written 24 Nov · formulas verified 26–27 Nov · cut 4 Dec · every section tagged with the flag it carries so the coverage claim is checkable · ship-ready, can go earlier on one word about the date** |
| **Thu 24 Dec** | **T-1** — light confidence pass, no grilling, stop early, read **only** from `ANCHORS-CV.md` | — |
| **Fri 25 Dec** | Assessment · then debrief ask | — |
| **After 25 Dec** | Final campaign retro, then **disable all three tutor tasks** | — |

### Build early, deliver near — these are two different decisions
- **Building late** means the artefact does not exist when it is needed. The mock was discussed across nine Saturdays and never written. **Fix: build early.** This is where *"before the date, not on it"* belongs.
- **Delivering early** means it exists but is not at hand when it is needed. **Fix: deliver near.** The two anchor sheets that landed went out **4 days** (`ANCHORS.md`) and **1 day** (`ANCHORS-DL4H.md`) before their assessments. A 2,245-word T-1 sheet mailed a month out sinks down the thread.
- **So: `ANCHORS-CV.md` is finished and must NOT be sent before ~21 Dec.** Sending it early is not keenness, it is burying it.

---

## Bank integrity — audited 2026-11-25, first time

`study/question-banks/cv.md`: **IDs contiguous and unique** (no gaps, no duplicates, monotonic) · **every item has an answer block** · **audience tags all `[OXFORD]`**, correct for a CV course. Re-run with the ID/answer checks in the log row for D70 S3.

**One real defect found, and it needed reading rather than a script:** QB-CV-0010 and QB-CV-0012 ask different questions but **share an answer** — the quadratic-cost-is-why-ViT-patches sentence serves 0010(a) and 0012(b). Both are now cross-annotated. **Two items that share an answer are one measurement, not two**, which matters because flag closure needs *independent* passes.

## Formula verification — the cache is NOT the source of truth

Every file in `study/cache/` carries this header, from September: *"lossy text extraction — math glyphs may be mangled; **verify formulas visually in the PDF before quizzing them**."* **It was never acted on until 2026-11-26, and three of the four formula attributions then checked were wrong.** The extraction collapses every superscript and many symbols to one glyph (`ð`), and each gap had been filled from standard convention and then written as the deck's own.

**The method, which costs about a minute per deck and beats the cache outright:**
1. deck's Drive id: `head -2 study/cache/cv/<deck>.md | tail -1`
2. `mcp__Google_Drive__download_file_content` with `exportMimeType: application/pdf`
3. `pdftotext -f <page> -l <page> <file> -` — **it preserves the maths the cache destroys** (`pymupdf` is not importable here; `pdftotext` and `pdfinfo` are)
4. for superscripts, print codepoints: a mathematical-italic `d` is U+1D451

| item | checked | result |
|---|---|---|
| QB-CV-0011 | 2026-11-26 | **was wrong, and its whole premise did not exist in the deck.** Deck writes all three as `ℝ^d → ℝ^d`; `ℝ^d→ℝ^k`/`ℝ^v` was invented. Rewritten, and the new version is a better question. |
| QB-CV-0025 / 0026 | 2026-11-26 | **wrong symbol** — the kernel is `d`, not `h`. Maths unaffected (convolution commutes). Fixed. |
| QB-CV-0034 | 2026-11-26 | **verified exactly** — `p(x) = ∏ p(xᵢ \| x₁ … xᵢ₋₁)`, wording and all. |
| QB-CV-0035 | 2026-11-26 | **wrong symbol** — the deck's network is `f`, not `ε_θ`. Substance unaffected. Fixed. |
| QB-CV-0019 | 2026-11-27 | **verified exactly** — the deck states the theorem in words and gives both directions. |
| QB-CV-0007 | 2026-11-27 | **wrong symbol** — the deck writes **`φ`**, not `f`, and the signature `ℝ^(H×W×3) → ℝ²` is verbatim its own. Also: nearest-neighbour is taught on slides 8–11 and the embedding on 12; **pairing them was my construction** and is now flagged as such. Fixed. |
| QB-CV-0036 | 2026-11-27 | **verified** — `for t = T, …, 1` with `x_T ~ N(0,I)`, and the update uses `f(x_t,t)`, consistent with the deck naming the network `f`. |

**Status: every item that quotes a deck formula, signature or numeric structure now carries a ✅ marker.** **Tally: nine such items; four carried a wrong symbol** (0007 `φ`→`f`, 0011 the invented `ℝ^k`/`ℝ^v`, 0025/0026 `d`→`h`, 0035 `f`→`ε_θ`), **five were exact** (0008, 0019, 0034, 0036, 0040).

**And a third false completion claim, made the same hour as the rule against them.** Twenty minutes after writing *"verification is exhaustive over a bounded set, never sampled by judgement"*, this section said **"all formula rows are now closed"** — built from the three items I had *flagged* rather than from a sweep. A grep for formula characters then found **0008, already served to him, never checked** (it verified clean). *The curated list is the same instrument as the felt-risk rating: both are memory standing in for a scan.* The sweep that caught it was also over-broad, flagging five items whose only "formula" was an arrow in prose — and **an over-broad sweep you then dismiss by hand is triage-by-judgement wearing a script.** So the rule is now precise about its own scope, which is what makes the grep and the rule agree:

> **A ✅ marker is required on any item that quotes a formula, a function signature, or a numeric structure (like `4×4×8 = 128`) and attributes it to the deck.** Arrows or `×` inside ordinary prose do not need one. And the triage was wrong too — 0007 was rated *"lower risk, written as a derivation"* on 26 Nov and turned out to hold the deck's verbatim signature under a substituted letter. **Do not rank items by how risky they feel: that estimate comes from the same memory that produced the error.**

**Standing rule: an item may not quote a formula as the deck's until it carries a ✅ VERIFIED marker.** Every formula-bearing CV item now carries one.

## Picture questions — the first one has shipped

**QB-CV-0042 was sent 2026-11-27 (D72), inline in the email body.** **QB-CV-0047 (the CLIP figure, `study/figures/qb-cv-0047-clip.png`) is built and queued** — it needs no crop, since slide 40 states no answer. *Held under the serving posture above; it goes when that lifts, or sooner if he answers anything.* Figure: `study/figures/qb-cv-0042-horse-heatmap.png` — send with `SendUserFile` **and** in the email body. Prepared at D71 S3 and held one window because that day's email was spent. *Built early, delivered near: "near" meant the next window that could ring the bell, not a month out.* **Make more of these** — it is the cheapest instrument in the campaign for a student who has gone quiet, and the only format where the figure carries the question.

**Gmail gotcha, two failed sends:** attaching a file *by reference* requires **`replyToMessageId` + an explicit `to`**, never `replyThreadId`, or the call refuses and sends nothing. It still threads correctly. The reference is `sha256:<64 hex>:<absolute path>` with the digest actually computed (`sha256sum`).

It is the horse-watermark slide from `09`, **cropped above the deck's own answer line** so the question is not given away. The figure was rendered and **looked at** before use. **Why this one first:** it attacks FP-9, the dominant flag, and it is the one item where the picture is load-bearing rather than decorative — the accuracy number cannot show the failure and the average heatmap can. It is also a **ten-second look rather than a paragraph**, which is the best shape to offer someone who has been silent a long time.

**How to make more:** `pdftoppm -f N -l N -r 150 -png -x X -y Y -W W -H H <pdf> <out>` crops at render time, which is how the answer line was removed. **Always render the full page, read it yourself, then crop** — the crop box cannot be guessed from the text layer.

## "Mined" has meant "mined the prose" — found 2026-11-30

A deck counts as mined when its name appears in an item header. **Every one of the 15 so marked was mined from `study/cache/` text only.** Deck `19` exposed this: its CLIP slide is a title, a citation and a figure, so a text pass saw nothing and would have ticked the deck off.

Applying the under-20-words rule **retroactively** to the eight decks whose PDFs are to hand found titled concept-figures in all of them. `03_FourierTransforms` alone — mined 21 Nov, marked done — hid **six**, including **magnitude vs phase**, one of the most examinable facts in the subject, and three slides where **the deck states its own answer** (*"inverse effect for the magnitude"*, *"rotates the same way"*). Also unmined by the text pass: `09`'s occlusion / gradient / ROAR saliency methods, and `10`'s whole detector line — HOG, R-CNN, RoI pooling, RPN, the YOLO loss, DETR.

**So the coverage claim was true in letter and misleading in substance.** The count of mined decks is no longer the right measure.

**Figure sweep — the second pass each deck needs:**
```
n=$(pdfinfo <pdf> | awk '/^Pages/{print $2}')
for p in $(seq 1 $n); do w=$(pdftotext -f $p -l $p <pdf> - | wc -w);
  [ "$w" -lt 20 ] && [ "$w" -gt 2 ] && echo "p$p: $(pdftotext -f $p -l $p <pdf> - | tr '\n' ' ')"; done
```
Titles with no body are figures. Render them, **look**, and mine. Dividers and title slides fall out by eye.

| deck | prose | figures |
|---|---|---|
| 03 | ✅ 21 Nov | ✅ 30 Nov (6 found, 4 items) |
| 19 | ✅ 30 Nov | ✅ 30 Nov (CLIP; 4 items) |
| 09 | ✅ 23 Nov | ✅ 30 Nov (occlusion, gradient, ROAR; 4 items) |
| 10 | ✅ 28 Nov | ✅ **1 Dec — closed** (prose 4 items + figures 3 items = 7). p11, p49, p56 rendered and mined. **p44 rendered and deliberately yields nothing**: it is a bare 8×8 grid of feature values, a build-up frame whose only natural question is *"compute the pooled output"* — **arithmetic, which he has ruled out.** Recorded rather than padded. |
| 04 | ✅ | **partial 3 Dec** — p11, p12, p15, p18, p19 read; 2 items (Wiener formula; filter-inversion spectra). **Unread: p6, p9, p17, p20, p22, p31, p32.** *`p19` is **byte-for-byte identical to p11** — not, as I guessed from the text layer on 1 Dec, the same slide revisited with a punchline. It is the **before** panel of a before/after pair with p20 (the Wiener result), re-shown verbatim after the derivation. Checked, not assumed; the guess was wrong.* **Before writing anything from p20 or p22, check against QB-CV-0066** — they show the Wiener filter working, which 0066 already reads from the formula. |
| 16 | ✅ | **partial 3 Dec** — p18, p25, p29, p30 read; 4 items. **Unread: p14, p31, p36, p40, p41** · *p31 is the L2 loss slide already covered by QB-CV-0035; check for duplication before writing anything from it.* |
| 08 | ✅ | **partial 2 Dec** — p18, p32, p35 read; 3 items (normalisation cubes, ViT, Bahdanau alignment). **Unread: p39, p41, p42, p43, p44** (p41–p44 are the encoder-block build sequence, likely one item between them) |
| 06 | ✅ | ✅ **2 Dec — closed** (p18, p33, p39 all rendered, read and mined; 3 items). *p18 looked elementary from its text — "Linearly separable / Not linearly separable" — and was not: the right panel is one class split across both flanks, which makes it a picture of slide 17's two directions. **Rendered before being written off, and the write-off would have been wrong.*** |
| 02 · 05 · 07 · 11 · 17 · 18 · 20 | ✅ | **outstanding** — PDFs not yet pulled |

**⚠️ That judgement inverted on 2026-12-08 — see below.** ~~Background work, never urgent, but it is where the remaining value is: the five unmined decks are worth less than the figures inside the fifteen already "done".~~

## The coverage hole, found 2026-12-08

**Every coverage number this campaign has reported was measured over decks already opened.** *"15 of 20 mined"*, then the figure sweep's per-deck table — both describe the fifteen. **Nothing ever asked what fraction of the lecture series has zero coverage.** The answer was **five decks of twenty**: `01_Introduction`, `12_Videos`, `13_Tracking`, `14_CameraModels`, `15_MVG` — **8,030 words, a quarter of the course, with not one bank item.** *And they are not thin: deck 03 is 864 words and produced ten items; `14_CameraModels` is 1,235 and `01_Introduction` 2,807.*

**The 30 Nov judgement was right then and is wrong now.** It said the unmined five were worth less than the figures inside the mined fifteen — a claim about **marginal item quality**, and true at the time: that sweep produced the Wiener gate, DETR, the blind spot. **But serving now runs at one item per ~3 days against 63 servable items — roughly half a year of material.** *Another figure from deck 04 adds to a pile nobody will reach; the first item from `14` closes a hole nothing else can.* **A judgement about marginal value does not survive the supply changing underneath it.**

**And both deliverables inherit the hole.** `ANCHORS-CV.md` states its coverage in **flags**; `mock-03` draws from the **bank**. Neither is wrong, and **neither would notice if the oral opened on the pinhole model or the fundamental matrix.**

**Closing it, most-examinable first.** `14_CameraModels` **done 8 Dec** — the projection formula, single-view ambiguity, the units of 𝑓. `15_MVG` **done 8 Dec** — the epipolar constraint's necessary-not-sufficient caveat, and E vs F with the degrees-of-freedom count. `12_Videos` **done 9 Dec** — the aliasing chain's fifth appearance (the lecturer calls the ideas *"familiar"* himself) and factorised attention's complexity. `13_Tracking` **done 9 Dec**. **`01_Introduction` done 9 Dec — and my prediction about it was badly wrong.**

**✅ CLOSED 2026-12-09. All 20 decks have items.** Check it rather than trust this sentence — empty output passes:
```
comm -23 <(ls study/cache/cv/ | sed 's/\..*$//' | sort -u) \
         <(grep -oE '`[0-9]{2}_[A-Za-z]+`' study/question-banks/cv.md | tr -d '`' | sort -u)
```

**The last deck was the one I had written off.** This file predicted `01_Introduction` would be *"a course overview, the one of the five likely to be genuinely low-yield"* — hedged with *"but that is a prediction, and the deck-06 p18 lesson says render before writing it off."* **It is 77 slides, the largest deck in the course, and not an overview at all:** a full technical history carrying **the rendering equation and the BRDF — the only physics-of-light content anywhere in the bank** — plus NeRF, Gaussian splatting, shape-from-shading, intrinsic images, photometric stereo, structure-from-motion and ICP. *Second time that rule has caught a wrong write-off; the first cost one slide, this one would have cost seventy-seven.* — a course overview and the likeliest of the five to be low-yield, *but that is a prediction, and the deck-06 p18 lesson says render before writing anything off*.

## Open on the record (mine, not his)

- **The masthead carries two numbers I cannot derive: `40/29/31` and `AUS:DL4H 58/42`** (`student_progress.md`, banked-questions line). Neither has a denominator stated anywhere, no script computes either, and the banked counts do not reproduce them under any reading I tried. **Derive them or delete them** — a number nobody can recompute is not a measurement, it is decoration that survives every check because nothing can contradict it. *Noticed 1 Dec while updating the counts around them; deliberately left standing rather than quietly "corrected" to something invented.*

## Anchor sheet — cut brought forward from 17 Dec, 2026-12-04

**Why early.** The cut was scheduled for 17 Dec on the assumption that mining should finish first. **Today's finding kills that ordering.** With the assessment date unconfirmable from any source but him, holding a finished artefact until a fixed date is **not neutral — it is a wager on that date.** If the real oral is earlier than 25 Dec, a 21 Dec delivery misses entirely and the sheet's whole value is lost.

**So the hedge is to make it ship-ready now rather than to move the date.** `ANCHORS-CV.md` can now go out within one window on any new information. **The ~21 Dec target stands** — bringing delivery forward on pure uncertainty would be lurching, and the recorded date is his own September statement. What changed is that delivery is now a decision, not a project.

**State: read end-to-end 7 Dec and repaired; now 1,413 words.** *The 4 Dec compression had broken the ROAR sentence — it read "retrains, or you measure distribution shift", as though ROAR offered a choice — and had dropped the mnemonic that makes FP-9 personal. Both fixed. Cut from 2,764 words to 1,385* (1,348 after the cut, plus 37 for the flag tags that made the coverage claim checkable). The long version is kept at `/tmp/claude-0/-home-user-ai-job-search/ad8207f3-3296-55c3-bc69-03a7ae8f764d/scratchpad/ANCHORS-CV.long.bak`. What came out was campaign bookkeeping that helps him nothing in an exam room — build dates, the "stronger than DL4H / weaker than AUS" evidence essay, flag scores like *"reset to 0/3"*, and a note-to-self about derived lists drifting. What is left is seven lines plus one evidence block each.

**Resolved 2026-12-04 S2, one window later as required: the word ceiling is replaced by a content bound.**

**The sheet's bound is now stated in content, not words:** one evidence block per flag it claims to cover · **the three reusable through-line answers** · the seven lines · two lines of orientation.

  **The three are a closed list, not a running total — which is what keeps this a bound:** **(1) the aliasing chain** · **(2) the metric family** · **(3) correspondence, single-view ambiguity and forward-vs-inverse** *(added 10 Dec)*. *There is no fourth, and the reason is checkable: of the four through-lines the prompts carry, the other two — **Bag of Visual Words as text retrieval** and **L2 returns the conditional mean** — are already **flag blocks** (FP-2 and FP-6), not reusable answers. The list is closed because the remainder are spoken for.* **Nothing that is not either a sentence he could say in the room or something he needs in order to use the sheet.** No campaign bookkeeping, no build dates, no flag scores.

**Why a number was the wrong instrument.** A word ceiling can only be met, once the content is already minimal, by deleting content. At 1,385 the remaining cut to 1,200 would have to come from either a flag handle — breaking the coverage claim — or the verbatim lecturer quotes, which are precisely what makes an answer *examinable* rather than merely true. The benefit purchased would be about one minute of reading across a document read three or four times, **and the on-the-day constraint does not bind on the whole sheet anyway: it binds on the seven lines, which are 237 words.**

**Stated plainly, because I am the one who missed the target:** I cannot fully rule out that this is motivated reasoning. Two things argue against it. The deferral was real — the decision was made in a different window from the miss. And **the new rule is stricter where it matters**: it requires every block to be sayable and every coverage claim to be checkable, which is how, in this same window, it caught that my own cut had stripped the FP tags out of the body while leaving `Covered: FP-9/1/2/4/5/6/7` standing in the header. *The reader could no longer check the claim.* Every section is now tagged with the flag it carries, and the claim verifies: claimed FP-9/1/2/4/5/6/7, tagged in body FP-1, 2, 4, 5, 6, 7, 9.

**A falsifiable guard replaces the ceiling: if the sheet ever exceeds ~1,500 words, something has crept back in — go and find it.**

**2026-12-10: it did, the guard worked, and the guard has now been raised to ~1,600 — see the resolution at the end of this section.** The sheet is **1,582**. A third *reusable answer* block was added — **geometry, motion and 3D**, which the seven lines do not touch at all and which is half the syllabus, newly minable only because the coverage hole closed yesterday. Three sentences, all the lecturer's own: **correspondence "at heart"** and LK transferring across problems · **one view cannot see scale, because only the ratio y/z appears** · **forward models are clean and inverting them is the subject**.

*The guard did exactly its job: it forced the question and the question found a real fault — **the new block and section 5 both carried `g = f ∗ d + n`**, a duplication I had just created. Removed, which bought only ten words, so the block genuinely costs what it costs.*

**Not resolved in the window that caused it**, per the 4 Dec precedent — *"I missed my target so the target was wrong" is indistinguishable from motivated reasoning when said by the one who missed.* **Two candidates for the next window, and it must pick one or explicitly raise the guard with a reason:**
1. **Cut the saliency sub-block in section 1–2** (occlusion / gradient / ROAR, ~90 words). It answers *"how would you show it"* — a follow-up that may never be asked — inside the sheet's largest block. **But it survived the 4 Dec cut on a considered judgement, so removing it now is trading an old decision for a new one.**
2. **Raise the guard to ~1,600 with a stated reason** — that the sheet now carries **three** through-lines rather than two, because the syllabus coverage changed under it. *Legitimate only if the reason is the syllabus, not the overage.*

**Whichever: this is the edit shape that grew the sheet to 2,764 words across five sessions, each individually justified. It is on the record as such.**

**Resolved 2026-12-10 S2, one window later as required: option 2 — the guard rises to ~1,600, and the reason is the bound, not the overage.**

*The 4 Dec bound does not say "about this long". It enumerates: **"the two reusable through-line answers (aliasing chain, metric family)"**. The sheet now legitimately carries **three**, because the bank's coverage of geometry, motion and 3D changed on 9 Dec and the sheet was silent on all of it. **The guard was derived from the bound; the bound changed for a reason outside my word count; so the guard moves with it.** That is not "I missed my target so the target was wrong" — the specification changed, not my opinion of it.*

**And the obvious objection — a bound that grows whenever the content grows is not a bound — is answered by closing the list.** Three, named above, with a checkable reason there is no fourth: the other two through-lines the prompts carry are already flag blocks. **A fourth would need a through-line that is neither a flag handle nor one of these three, and there is not one.**

**Option 1 rejected on its merits, not by preference.** Cutting the saliency sub-block would lose the one place the sheet shows him **arguing against the easy answer** — occlusion versus gradient, and ROAR's verdict — on **FP-9, which fired on 5 of 5 clinic items**. *And it would buy about thirty seconds of reading, against a sheet whose on-the-day constraint is the seven lines (237 words) and is not touched by any of this.* **Losing real content to save thirty seconds is the wrong trade.**

**Current: 1,582, inside the new guard.**

## Mock item 9 was aimed at the wrong argument — 2026-12-11 (D86, S2)

**The day's email was spent in S1, so no serving. Used the window on the mock's sources instead, nine days before it posts.** Of its ten, **six carried no verification marker**, and five of those quote a deck in italics. **All ten now verified against the PDFs.**

**Five came back clean** (`0021` deck 03 slide 3 · `0023` deck 11 slide 5 · `0038` deck 05 slide 50 · `0039` slides 42–43 · `0041` slide 44) with two small repairs: `0038`'s quote had dropped **"(and a large dataset)"** — a condition on the claim, elided inside quotation marks — and `0041` had *"e.g. a homography"* against the deck's *"e.g. homography"*.

**`0038` (c) was a scoring hazard.** It asks what the sparsity remark adds, and wanted an **evidential** answer (two images sharing a zero is not evidence they are alike). **The deck's very next bullet gives its own reason, and it is efficiency** — *"Sparse vectors can be stored and compared efficiently."* *He reads the slide, answers "efficiency", and is marked wrong against me.* Now takes the deck's answer first and mine as the addition, with both marked correct.

**`0030` — mock item 9 — was aimed at an argument this course does not make, and has been rewritten.** It wanted the **label-validity** point: that *recidivism* is measured as **re-arrest**, so it records policing as much as offending. **True, famous, and not in `20`.** The deck frames the outcome as *"commit another crime"* and treats it as ground truth; **its entire COMPAS argument is error-metric disparity** — the same confusion matrix shown three times, error rates **36.2% vs 33.0%** (*"similar"*), false-positive rates **44.9% vs 23.5%** (***"1.9x higher"***), then *"it does not use race as an input!"* answered by the deck's own heading **"No Fairness Through Unawareness"** (slide 18: a dropped feature is rebuilt from proxies, *"e.g. zip code"*). **All four slides PDF-verified.**

***This is the documented worst failure in its most dangerous form — right about the field, wrong about the source, and not wearing quotation marks, so no quote-check would ever have caught it.*** **It would have marked him down for giving his own course's answer.** The old version is kept on the item, labelled, because the error is more instructive than its absence.

**The rewrite created an overlap it did not have before, and the mock says so.** Served `QB-CV-0029` already states that the error rates fall differently across groups, so item 9 now **leads with "No Fairness Through Unawareness"**, which `0029` never touches, and puts the metric-blindness reading in the probe. *Item, answer key and the cold-set caveat were all three updated in the same breath — the sibling rule, applied to the artefact that has most often broken it.*

**`ANCHORS-CV.md` checked and clean** — its COMPAS block carries `0029`'s calibration answer, not the re-arrest claim, so nothing propagated there.

**Declined to add "No Fairness Through Unawareness" to the sheet, and this is logged as the override it is.** It is the deck's own named concept and would be a good anchor. **But the sheet's bound is one evidence block per flag claimed, and FP-4 already has one** (undefined precision, then COMPAS). At 1,582 against a ~1,600 guard the line would fit on arithmetic and fail on the rule — *and "individually justified addition" is the exact edit shape recorded as having grown this sheet to 2,764 words across five sessions.* **The content's home is the bank and the mock, where it now is.**

## The S1 task was run BY HAND during the hold — 2026-12-23, 22:31 UTC

> **Correction, 2026-12-23:** "yesterday's misfire" was most likely also a run by hand. See the next section.

**Different from yesterday's misfire, and the difference is stated on the notification itself: *"This task was run by hand, not at its scheduled time. Its schedule is unchanged."*** *Yesterday's carried no such marker and every timestamp said platform fault. This one says a person pressed run.*

**Still did not email and did not run the window.** **A hand-run of a stored prompt is a signal, not words.** *His standing instruction is "hold this" of 12 Dec, and the stored prompt's own content — "EMAIL him the questions" — is exactly the outward action a trigger may not authorise on its own.* **The cost is asymmetric: asking costs minutes, and emailing against a hold he asked for breaks the one thing he has actually told me.**

**And there is a plain innocent reading that fits the facts at least as well.** *Yesterday I told him a disabled task had fired and that it was nevertheless still off. Going to look at it, and pressing run to see what happens, is an ordinary response to being told that* — which is why this is not treated as consent.

**State checked, not assumed:** repository clean at `79dec47` and matching origin · 88 CV items · mock and sheet both present, sheet 1,582 words · **thread `1a2546a6424d0e0b` still has two messages, both mine, no reply — and the 11 Dec message is still `UNREAD` after twelve days.** *He did not open the email; he went to the app. Consistent with the 12 Dec finding that a `Re:` inside a thread does not get opened.*

**Asked him in chat instead, where he evidently is, with the recorded oral date now two days out and both artefacts finished.** *Nothing is sent until he says so.*

## A disabled task fired anyway — 2026-12-22. Nothing was sent; the hold is intact.

> **Correction, 2026-12-23: this was most likely not a platform fault.** I wrote that below, and told Jayroop so, without evidence. The task ran at 15:00 UTC while its schedule says 06:48, so the schedule didn't start it. The next evening the same task was switched on at 22:31:56 and ran at 22:31:58, minutes before Jayroop wrote in the chat. Someone pressing Run explains both. The record below stands, except for its conclusion.

**At 15:00:34 UTC the S1 prompt (`trig_01JX3K7gn4PRnC5oV6W8qLWd`) arrived as a notification — the same task set `enabled: false` on 12 Dec and verified then by listing enabled tasks and getting an empty set.**

**Checked against the primary source rather than acting on the prompt, and all four tasks still read `enabled: false`.** Two fields say plainly that nobody turned it back on: **`updated_at` is still `2026-12-12T19:24:23`**, the moment I disabled it, and **`next_run_at` is still `2026-12-13T06:48`**, a date nine days past that never advanced. **Only `last_fired_at` moved.** *So this is a platform-side misfire, not a change of mind by him and not a failed disable — and a disabled task's prompt carries no authority whatever.*

**Nothing was done with it. No questions, no email, no window run.** *A scheduled prompt is not the user; his "hold this" of 12 Dec is the standing instruction and a trigger cannot countermand it. Doubly so here, where the trigger is not even live.* **Nothing to re-disable** — it is already off, and a second disable would be a no-op dressed as a fix.

**Repository verified after a container replacement:** clean tree, local at `dc00c2e` matching origin, the hold recorded. Everything is where it was.

**Noted once, as fact, not as a prompt to him:** the recorded CV oral date is **Fri 25 Dec**, now **3 days out** and still never confirmed. *It was 13 days out when this hold began; that it is now 3 is a change in the world, not a reason to re-ask.*

## ⏸️ HELD BY HIM — 2026-12-12. All three tutor tasks DISABLED.

**His words, the first since 2026-10-17: *"hold this, since i havent done ahything."*** **All three triggers set `enabled: false` and verified — a list of enabled tasks now returns empty.** *Disabled, not deleted: run history and prompts are intact and one word restarts them.*

**This closes the scope question that has been open since 23 Nov** — (a) keep · (b) lighter · (c) pause — which silence had been defaulting to (a). **He chose (c), and he chose it himself, which is exactly why the default was written as "keep" rather than "stop".** *The default was never meant to outlast him saying otherwise.*

**NOTHING IS SENT WHILE THIS HOLDS.** No questions, no email, no mock, no sheet. **The ~20 Dec mock and ~21 Dec anchor sheet are cancelled as scheduled deliveries** and revert to what they already are: finished artefacts waiting to be asked for.

**Everything is preserved and nothing needs rebuilding:** 88 CV items across all 20 decks, all ten mock sources PDF-verified, `mock-03-cv-oral.md` and `ANCHORS-CV.md` both ship-ready, 18 figures, the dashboard, and the full log.

**What is still true and is his to decide, stated once and not chased:** the CV oral is recorded as **Fri 25 Dec**, which is **13 days out and never confirmed** — and the two artefacts aimed at it are written and can go within a day of one word. *Said once here, because a hold he asked for is not an opening to keep asking.*

**To restart:** re-enable any or all of `trig_01JX3K7gn4PRnC5oV6W8qLWd` (S1), `trig_01BEPvDzuHsjGPATbheaZ5Np` (S2), `trig_01NSbTxSfqhoSxSR7ghHJZpJ` (S3) — or just say so here.

## The reply sat unread while the new thread did not — 2026-12-12 (D87, S3)

**Three windows did not run.** 11 Dec S3, and 12 Dec S1 and S2, fired into a session whose worker was down and arrived together at 18:52 on the 12th, 24h / 12h / 7h stale. **One window was run, not four** — a missed window is not a debt that accrues, and back-filling three would have meant three decisions taken at once by someone with no new information. *Recorded here because an unexplained gap in the log is indistinguishable from a decision not to act, and **inaction is unfalsifiable**.*

**The finding: `1a263dd7fe8059c7` (11 Dec) still carries `UNREAD` at 36 hours.** The 8 Dec message in the same thread lost it inside twelve. Same mailbox, same mechanism, same sender — **the difference is that 8 Dec opened a new thread and 11 Dec was a reply inside it.**

**Three observations now point the same way**, and they are the only read-state data this campaign has:
1. Old thread `1a14aafa8148eca4` — everything through **24 Nov read**, the last three replies (**26, 27, 28 Nov**) never opened.
2. **8 Dec, new thread, standalone subject** — read within twelve hours.
3. **11 Dec, `Re:` inside that thread** — unread at thirty-six.

***What gets opened is a message that looks like a new conversation.*** A `Re:` in a thread he has already seen reads as something already handled — which is also the most charitable explanation of the 26–28 Nov batch, and it fits better than "he stopped caring", because the thing he did open, he opened fast.

**So the two deliveries that matter each go as their OWN NEW THREAD, with a distinct standalone subject** — `mock-03-cv-oral.md` (~20 Dec) and `ANCHORS-CV.md` (~21 Dec). **Not as replies, and not in one thread with each other.** *The schedule rows said "in the email body" and were silent on threading, which is how the 11 Dec send came to be a reply at all: the mechanics were chosen in the moment, by a window optimising for "no attachment step", with no rule to check against.* **Now there is one.**

**Falsification, stated in advance so this is not unfalsifiable either:** if `1a263dd7fe8059c7` is read before the mock goes out, the reply-versus-new-thread reading weakens and this rule should be re-examined rather than kept. *It is thirty-six hours and a weekend; three observations are three, not a law.*

**No posting today, and this is the rate limit rather than an override.** Last send **11 Dec**, the limit is one item per ~3 days, so the next is due **~14 Dec** — derived, not quoted. *The cap would permit it (live 2 of 8); the rate limit forbids it, and that limit is itself the logged override, reviewed ~20 Dec.* **And serving a second item on top of one he has not opened is the exact move that built the pile.**

## Read-state check, 2026-12-07 — the first hard data about him in seven weeks

**I have asserted "no reply since 17 Oct" in every window for weeks and had never once opened the thread.** Did it today, as a pre-flight for tomorrow's send. Two results, and the second is the important one.

**Confirmed: no reply.** All **17** messages in thread `1a14aafa8148eca4` are campaign sends, their dates matching the log exactly. Last message `1a2238113799f54d` (28 Nov), which is what this file already recorded — that pre-flight passes.

**New, and it changes the premise: the read flags.**

| sent | state |
|---|---|
| everything up to **24 Nov** | **read** |
| **24 Nov** — the first three CV questions | **read and ⭐ STARRED** |
| **26 Nov** — QB-CV-0020, 0029 | **UNREAD** |
| **27 Nov** — QB-CV-0042, the picture question | **UNREAD** |
| **28 Nov** | **UNREAD** |

**What this means, carefully.**
1. **He is not ignoring this.** He read every message for five weeks and **starred** the one carrying the first CV questions — an act of intent, *come back to this*.
2. **The picture question was never opened.** The campaign's best instrument, the "ten-second look", **has never actually been tested on him.** It is untested, not failed — and I had been reasoning as though it had been tried and ignored.
3. **The pile he has actually seen is three, not six.** The posture's framing — *"six unanswered is the wall the cap exists to prevent"* — described a pile only I could see.
4. **Three consecutive unopened messages at the bottom of a seventeen-deep thread is a delivery signal, not only a content one.** *I cannot distinguish "busy" from "stopped noticing", but the one thing I can change is whether the next message looks like the eighteenth reply in an old chain.*

**So tomorrow's send changes in one respect: it goes as a NEW THREAD, not threaded into `1a14aafa8148eca4`.** Fresh subject that stands alone in an inbox list. *Checked the mechanics rather than assuming: a new message takes `attachments` directly, so the inline figure works without any threading parameter — and the recorded gotcha (`replyToMessageId` + explicit `to`, never `replyThreadId`) applies only to threaded sends with files, so starting fresh removes that constraint instead of fighting it.*

**Pre-computed so tomorrow is one call:** figure `study/figures/qb-cv-0053-magnitude-phase.png`, 599,811 bytes, `sha256:0c0493bf79539bb2ec8c0eb31bbe2d22847b7a23afe945839f8ec5bfe6935b4a`. Attachment content is that digest with the absolute path appended after a second colon; set `inline: true` and reference it as `<img src="cid:att0">` in `htmlBody`.

## Re-entry signal, 2026-12-08 evening

**`QB-CV-0053` went out at 06:49 in a new thread (`1a2546a6424d0e0b`). Checked twelve hours later, at a time fixed in advance at midday so it would be a check and not an itch.**

**One message in the thread — so no reply — and it carries no `UNREAD` label.** *That is worth something precisely because it is comparable: the 26, 27 and 28 Nov messages are self-sends in the same mailbox under the same mechanism, and they have held `UNREAD` for eleven days. This one lost it within twelve hours.*

**Read it as evidence, not proof.** I cannot separate "he opened it" from "some other action cleared the flag", and one observation is one observation. **But it is the first movement in that mailbox since 24 Nov, and it is consistent with the new-thread change being the thing that mattered.**

**Nothing changes as a result. Opened is not answered**, and the rate limit exists so that a flicker of engagement does not become a reason to rebuild the pile. **Next item still not before ~11 Dec.** *If this had arrived as a reply the plan would change; it did not.*

## 8 Dec re-entry — decided 2026-12-06, so that window executes rather than deliberates

**The posture lifted on 8 Dec** on its unconditional date. *(Not on the drain: the 11-24 batch is 14 days old on the 8th and the rule needs **more than** 14, so it drains on the 9th. Live was 6 at send time, 7 after.)* **Deciding the re-entry now, because a decision made at 07:48 under a prompt is the one that defaults to "post the next three items", which is how the pile was built.**

**Serve exactly one item: `QB-CV-0053`, in a NEW THREAD** (see the read-state check above — the last three messages in the old thread were never opened) — the magnitude-versus-phase picture from `03`, figure inline in the email body. Chosen against the whole unlocked pool on four criteria: **a genuine ten-second look · one sharp answer · self-contained, needing no recall of earlier material · and counter-intuitive enough to be worth opening** — *the magnitude panel is the one that looks informative and is the one you could throw away.* The alternatives each fail one: `0075` needs `0074`'s curve, `0067` needs the factorisation, `0068` means reading four diagrams and their axes, `0047` and `0063` are multi-part.

**Ask part (a) only — the forced choice, answerable in one word — and say that the mechanism comes back from me if he answers.** *That inverts the usual direction: he gets something for replying instead of being asked for more.* Part (b) is not dropped (FP-9 is exactly the habit of stopping at the label, so the mechanism must still arrive) — it arrives as the reply rather than as a demand.

**Say plainly in the email:** six questions are outstanding, **nothing is owed**, none will be re-sent, and **one line is a complete answer**.

**Serving rate after release — this is an override of the cap and is logged as one.** The cap would permit five more once the live count drops to 3. **Do not fill it.** Post **at most one item every ~3 days until he answers something**; the cap is a ceiling on the pile, not a target, **and the pile is what silenced the channel in the first place.** *Reason: between 24 and 27 Nov six items went out in four days and not one came back; repeating that pattern faster is not a new experiment.* **Review date: ~20 Dec, when the mock posts** — so this cannot quietly become permanent, which is the failure mode of every hold in this campaign's history.

**Release in full:** if he answers anything, resume normal serving graded against the flags, and this rate limit ends the same day.

**The email body is drafted and committed at `study/outbox/reentry-8dec.md`** — written 6 Dec so Tuesday is one call rather than a composition. *It was first written into the scratchpad, which a restart can clear and which already lost a rendered PDF this week; **a dated deliverable does not live in volatile storage**, so it moved into the repo.* Send with the figure **inline in the body** (`study/figures/qb-cv-0053-magnitude-phase.png`), not as a link or an attachment, and remember the Gmail gotcha above: a file by reference needs `replyToMessageId` plus an explicit `to`, never `replyThreadId`.

## 11 Dec follow-on — decided 2026-12-10 (D85, S3), so that window executes rather than deliberates

**Checked thread `1a2546a6424d0e0b` at the end of D85: still `messageCount: 1`. No reply — 54 days.** The 8 Dec message again carries **no `UNREAD`**, consistent with the twelve-hour check. *Same caveat as then: opened is evidence, not proof, and one mailbox flag is not a student.*

**Send on 11 Dec: the answer to `QB-CV-0053` part (b), plus `QB-CV-0052` part (b) as the single follow-on.** Threaded reply into `1a2546a6424d0e0b`, **no attachment** — the figure is three messages up and is referenced in words. *That drops the inline-image step, which is the only mechanism in this campaign that has failed twice.* Body drafted and committed at **`study/outbox/followon-11dec.md`**.

**On sending (b) unprompted, which breaks a conditional I set three days ago.** The 8 Dec email said the mechanism comes back *if he answers*. It was written to invert the usual direction — he gets something for replying rather than being asked for more. **He did not reply, and the conditional is being broken deliberately rather than quietly.** *Held to, it means he received a question on 8 December and never receives its answer; the nudge was never worth more than the content it was withholding, and the exam is close enough that the answer decays.* **The email says this in its first two lines rather than pretending the condition was met.** The one real cost — teaching the channel that answers arrive regardless — is accepted, because the measured failure here is **the pile**, and an answer is the one email that adds nothing to it.

**Why `0052` (b) and not `0054`, `0051`, or `0052` entire.** It threads off what he already has: **0053's magnitude panel visibly carries a cross**, and 28–29 is the deck's own rule for reading exactly that. It is **one line to answer**, a forced-choice direction — the shape that catches FP-5 — and the deck flags its own answer with exclamation marks. *`0054` is two "why" paragraphs, heavier than the item it follows; `0051` is the same shape but connects to nothing he is holding; `0052` (a) — centre-packed spectrum means a smooth image — is the duller half, and the item's own note says the direction-of-variation phrase **is** the item.*

**Checked and rejected: building the follow-on around *why* the cross is there.** It was the obvious question from the figure. **The honest answer is the DFT's wrap-around boundary discontinuity, and deck `03` never teaches it** — asking it would have breached *"only the information in the Drive folder"* while looking like close reading. **The cross stays a bridge, not a question.** *Caught by rendering the figure before writing the question rather than after.*

**Live count on 11 Dec derives to 2**, not 4: `0020`/`0029` (26 Nov) pass 14 days tomorrow and age out; `0042` (27 Nov) is at exactly 14 and drains on the 12th; `0053` is 3 days old. **Recompute, never quote — this is the line the off-by-one lived in.**

**The rate limit is unchanged and this send is on its cadence, not an exception to it:** 0053 on the 8th, one item on the 11th, ~3 days. **Review still ~20 Dec with the mock.**

## A phrase that ages is a marker, and the guard did not know it — 2026-12-10

**Three days after the day-marker guard was written and failure-tested, the dashboard was stale again** — in the one class of marker it could not see. Six tiles green, `Day 85` correct, footer date correct, and meanwhile: **AUS "7 days ago" (24) · DL4H "3 days ago" (20) · "CV is five weeks out" (15 days) · "no new questions are going out at the moment" and "that hold lifts by itself on 8 Dec"** — *future tense about a thing that had already happened, with `QB-CV-0053` sent two days before.* **The top card was frozen around 23 Nov.**

**The guard checked `Day N`, `N / 100 days` and the footer ISO date — all absolute.** *A relative phrase ages without changing, so nothing that compares it to today existed; the page could sit indefinitely at "7 days ago" while every check passed.* **This is the 7 Dec lesson recurring one level down: the green lines were again taken as evidence the page was fine, and this time I had written the lines myself.**

**Fixed at both levels, because a guard that only complains leaves the work undone.** `(N days ago` beside a dated assessment is now **derived** from that date. A hand-written span — *"five weeks out"*, *"three weeks away"* — is **caught and exits 1**, because there is no honest way to derive prose. **Failure-tested to the same standard as the first guard:** rotted `7 days ago` → silently re-derived to 24 · planted *"three weeks away"* → exit 1 · after reverting, **byte-identical**. *It also caught my own first repair, "about two weeks out", which was the same rotting shape in new paint — the guard earning its place within a minute of existing.*

## The "Waiting on you" tile is only as fresh as the last window that bothered — 2026-12-09

**`refresh-tiles.sh` derives five of its six tiles from source** — it counts log rows, greps the question banks. **"Waiting on you" is the exception: it reads a number a human typed into `student_progress.md`.** Today it said **7** while the live queue derived to **4**, because the 11-24 batch aged out this morning and nothing recomputes that automatically.

*The script's own header says "a tile you bump by hand is the same fault with a nicer font". **This tile is bumped by hand one level down**, which is the same fault wearing the script as a disguise.*

**Not fixed properly today, and the reason is honest:** the posting dates live in English inside the ledger sentence, so deriving the live count needs them held as data, which is a change to how the ledger is written rather than a change to the script. **Corrected to 4 by hand and flagged here.** *Until it is derived, the live count must be recomputed from posting dates every window — which the prompts already say, and which is the only reason this was caught.*

## Mock reservation locks — added 2026-12-06

**The problem.** `mock-03-cv-oral.md` draws its ten items from the bank, and **the bank did not know it.** The constraint lived only inside the mock, whose own protocol spends a paragraph defending its cold set — while a serving window reads the *bank*, where nothing marked those items. **Serving resumes 8 Dec; the risk stops being theoretical then.**

**The fix, both directions.** Each mock item now **cites its source** `*(source: QB-CV-NNNN)*`, and each source carries **🔒 RESERVED** in the bank. Also locked are items that are not sources but **hand over a mock item's answer** — `0066` and `0077` both give away item 3's *"ℱ{d} is near zero exactly where the blur destroyed the signal"*, `0076` points at item 5's source, and `0072` covers the ViT-patching step of item 1. *Two items sharing an answer are one measurement, so the lock has to cover the answer, not just the source.*

**Locked (14 of 77, leaving 63 servable):** sources `0011 0021 0023 0025 0030 0035 0038 0039 0041 0073` · answer-sharers `0066 0072 0076 0077`.

**Check it, never trust it** — every source cited in the mock must be locked in the bank; empty output passes:
```
comm -23 <(grep -oE 'source: QB-CV-[0-9]+' study/mocks/mock-03-cv-oral.md | grep -oE '[0-9]+$' | sort -u) \
         <(grep -oE '^### QB-CV-[0-9]+ · 🔒' study/question-banks/cv.md | grep -oE '[0-9]{4}' | sort -u)
```

**Release — unconditional, so this is not another hold with no end: the locks come off the moment the mock is posted** (~20 Dec). After he has sat it the items are not merely free, they are the right review material. **If the mock is ever withdrawn unrun, as #1 and #2 were, the locks come off in the same breath.**

## Artefact states

| Artefact | State |
|---|---|
| `ANCHORS.md` | [AUS] IntroML · delivered in-body 12 Nov · **assessment past — source material only, never T-1 content for the CV oral** |
| `ANCHORS-DL4H.md` | [OXFORD] DL4H · delivered in-body 19 Nov · **assessment past — source material only** |
| `ANCHORS-CV.md` | **live.** Coverage is an explicit list on its face: covered FP-9/1/2/4/5/6/7 · omitted on purpose FP-3, FP-8 (IntroML-only, assessment past). **Not delivered — see the date above.** |
| `mocks/mock-01-aus-oral.md` | **WITHDRAWN UNRUN 17 Nov** (assessment had passed). Available on request, **not owed, not to be re-offered.** |
| `mocks/mock-02-dl4h-oral.md` | **WITHDRAWN UNRUN 24 Nov** (same reasoning, applied four days late, during which it was the whole live queue and blocked all CV serving). Same terms. |
| `mocks/mock-03-cv-oral.md` | **BUILT 27 Nov (D72), unrun, ship-ready.** **Post ~20 Dec, BEFORE the anchor sheet — order reversed 4 Dec.** *Cold-set had been verified against the served list, which is the wrong reference set: **`ANCHORS-CV.md` teaches eight of the ten items** and was scheduled to land the day before, so in that order the mock would have measured whether he read the sheet.* **Test first, then teach to the gaps**; the per-item reading also says which parts of the sheet matter most for him. Neither artefact waits on the other. Drawn from the 36 items unserved *as of 27 Nov* — the bank is now 77, so it samples the first half; noted on its face. Item 9 shares the COMPAS case with served QB-CV-0029. **Read end-to-end 7 Dec and repaired.** *Two defects, both from corrections not reaching the whole file: the header said post ~20 Dec while the rationale five lines below still said ~22 Dec; and **the 4 Dec correction block, which counts "eight of these ten items" as sheet-taught, was invalidated the next day by the item-2 swap** — the Bahdanau matrix is not in the sheet, so the count is seven and items **2, 8 and 10** are cold in both senses. The 4 Dec figures are left as written, annotated rather than edited, because they were true on their date.* **Resolved 5 Dec: item 2 swapped for a picture question** (QB-CV-0073, the Bahdanau alignment matrix — a ten-second look, one sharp answer, not covered by the sheet). *Chosen for removal because items 1, 2 and 3 were **all the aliasing chain** — 30% of the paper on one through-line — and item 2 was the most mechanical of the three and overlapped both neighbours.* **When posting, the image goes inline in the email body, never behind a link — and the mock goes as its OWN NEW THREAD with a standalone subject, never a reply** (see the 12 Dec read-state finding: the one message he opened fast was a new thread; the reply into it sat unread). |

---

## Standing decisions

- **Serving posture, set 2026-11-30 (D75) — named rather than re-derived.** Six questions stand, none answered, 44 days of silence. Four consecutive windows declined to post; the tripwire says **four declines is a policy, not four judgement calls**, so here it is as one.

  **Do not add a question to the pile merely because the cap permits it.** Six unanswered is already the wall the cap exists to prevent, and a seventh buys nothing from someone drawing none of them down. Windows keep running — sync, verification, mining, artefact upkeep — and the dated deliveries below are unaffected.

  **Three things release it, and any one is enough:**
  1. **He answers anything.** Then serve normally again, graded against the flags.
  2. **The pile drains to ≤3** by the 14-day rule — the 11-24 batch of three ages out on **8 Dec**, so this lifts on its own then even in total silence.
  3. **A dated delivery comes due** — `mock-03-cv-oral.md` **~20 Dec**, then `ANCHORS-CV.md` **~21 Dec** (order reversed 4 Dec; see the mock's row). These go regardless; they are not questions and not subject to this.

  **✅ RELEASED 2026-12-08 — QB-CV-0053 sent, new thread `1a2546a6424d0e0b`.**

  *And the release exposed an off-by-one in this very paragraph.* It said the 11-24 batch **"ages out on 8 Dec"**, so condition 2 would be met today. **Derived instead of quoted, as the prompt insists: on 8 Dec those three are exactly 14 days old, and the rule is *unanswered **more than** 14 days stops counting* — so live was 6, not 3, and they drain tomorrow.** Condition 2 was **not** met. *What released the posture was the unconditional date, doing exactly the job it was written for.* **Had I quoted this file I would have logged "live=3" and been wrong.**

  **Unconditional release: 8 Dec**, per the rule that a conditional hold whose condition may never occur is a permanent hold in disguise. *(A freeze declared 14 Nov ran "until after the debrief" and the debrief never came.)*

  **Why this is not me answering his scope question.** He was asked on 20 Nov to pick keep / lighter / pause and has not replied, so **the default stands: keep.** The windows keep their cadence. What this governs is only **how many unanswered questions sit in his inbox**, which is a serving judgement the cap already encodes — *6 of 8 used is the cap doing its job, and "slots free" was never the same as "should post."* It stays a default, never his choice.

  **Gate check, 2026-12-02 (D77) — I opened the pile and looked at it, having accepted "six" as a number for eight windows.** Contents: `0007` three-part formula-reading · `0008` two parts · `0031` two parts · `0020` **a single line** · `0029` **a single line** · `0042` **a ten-second look at a picture**. Two things fall out, **neither acted on today**:

  1. **The posture's unit is wrong.** It counts *questions*, and the gate shows a three-part formula-reading item and a picture question are not one unit of burden each. This sheet's own figure section says a ten-second look *"asks far less of someone long silent than a paragraph does"* — so the pile is six by count and much less than six by burden. **Deliberately not acted on: re-defining the unit mid-hold, in the direction that permits action, is the move to be most suspicious of.** It is input to the 8 Dec decision, not grounds to pre-empt it.

  2. **The posture silences the email channel, and nobody wrote that down.** The paragraph above lists what *keeps* running — sync, verification, mining, upkeep — and never states what *stops*: **he receives nothing at all for the hold's full span, eleven days by 8 Dec.** He asked on 17 Oct for email alerts precisely so he would have a way back in, and the hold removes it. The cost was invisible because the posture was written in units of questions rather than units of contact. *This is the gate error happening **inside** the hold that the gate rule was written to catch.*

  **What these two change on 8 Dec:** when the posture lifts, **resume with the lightest item in the bank, not the next one in sequence** — a picture question, one look, one line of reply. `QB-CV-0047` (CLIP) and `QB-CV-0053` (magnitude/phase) are built and queued for exactly that.


- **Scope.** A question went to him on **20 Nov**: (a) keep as is · (b) lighter · (c) pause. **No reply.** The campaign runs on **(a) as a stated default** — call it a default, **never "his choice"**.
- **Cadence.** Three windows a day, 15 min hard cap each. Set by Jayroop 2026-10-17 — *given, not derived.*
- **Course.** **CV only** from 20 Nov. IntroML and DL4H appear only as cross-course links into CV.
- **Flag closure is not attempted.** It needs 3 consecutive passes on 3 different days and formats; no remaining calendar holds that. The anchor sheets replaced it on 11 Nov.
- **Email.** One per day that has something in it, none otherwise. Alternate asks with deliveries and say which in the first line.

---

## Open questions to him, oldest first

| Asked | Question | Status |
|---|---|---|
| 8 Nov, re-asked 16 Nov | Which course was 16 Nov? | **closed by events** — both assessments have happened, so the inference can no longer mis-aim anything |
| 16 + 20 Nov | **Is the CV assessment really Fri 25 Dec?** It is Christmas Day. | **open — and everything above hangs on it.** **2026-12-04: searched the source materials and the answer is not there.** `fullText contains 'assessment'` across all four Drive folders returns four files — two problem-sheet answer keys, a DL4H lecture, an IntroML clustering deck. **There is no handbook, syllabus or exam-schedule document in the Drive at all**; the folders hold lecture PDFs and problem sheets only. *So this is exhausted on my side: the date is confirmable only by him, and he has been asked twice.* The sheet now carries the warning on its own first line. |
| 16 + 20 Nov | Debrief from either assessment: what was asked, where did you trail off, anything surprising | **open · never received for either** |
| 20 Nov | Scope: keep / lighter / pause | **open · running on (a) as a default** |
