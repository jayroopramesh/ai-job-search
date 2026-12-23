# Mock #3 — [OXFORD] Computer Vision oral dress rehearsal

**Built 2026-11-27 (D72), unattended — 16 days before its own build-by date of 13 Dec, and 25 before the assessment.**
Target: post self-timed **~20 Dec, before `ANCHORS-CV.md`** (see the correction under Protocol) · Assessment: Fri 25 Dec (**unconfirmed — it is Christmas Day; asked 16 and 20 Nov, no reply, and the course materials contain no document that states it. Please check the date.**) · **Ship-ready: this can go earlier within one window on any new information about the date.**

**Why it exists this early.** Mock #1 was discussed across nine Saturdays and never written; Mocks #1 and #2 were both withdrawn unrun once their assessments passed. The lesson taken was *build early*, and the lesson taken after that was that **building early and delivering early are different decisions** — so this is written now and **held** — for ~22 Dec when that was written, **now ~20 Dec**, since the order was reversed on 4 Dec. *(Two target dates sat five lines apart in this file from 4 to 7 Dec: the reorder reached the header and not the paragraph explaining it.)*

## Protocol
**10 items · ~8 minutes · cold · timed · scored /100**, each item plus one follow-up probe. Read the clock aloud at item 5. **No arithmetic anywhere** — the oral will not ask for calculation, so neither does this.

**Honour system, stated plainly when posted:** set a timer, look nothing up, short answers, *write "pass" and move on if you blank — that is real information and costs you nothing*, stop at 8 minutes even if unfinished. **Nobody times it but you, so the score is softer evidence than a supervised sitting.** What it keeps: the items are genuinely cold, and it yields a score plus a per-item reading.

**Cold-set discipline.** Avoids every CV item already served: **QB-CV-0007, 0008, 0020, 0029, 0031, 0042** (the unscaled-axis embedding, undefined precision, which-domain-to-convolve, the COMPAS impossibility, Clever Hans, and the horse-heatmap picture). Drawn from the **36 items unserved as of 27 Nov** (except item 2, swapped in on 5 Dec from QB-CV-0073, written 2 Dec) — *the bank has since grown to 77, so this samples the first half of the material; that is a limit on how representative it is, not on whether it is cold.*

> **⚠️ Corrected 2026-12-04 — "cold" was checked against the wrong reference set.** The contaminant that matters is not the served list. **It is `ANCHORS-CV.md`**, which teaches **eight of these ten items** (1–3 the aliasing chain and `g = f ∗ d + n`, 4 cosine vs Euclidean, 5 L2 from both sides, 6 IoU's size bias, 7 q/K/V, 9 mechanism-not-label) and which the schedule had delivering **the day before this mock**. Sat in that order, **this measures whether he read the sheet yesterday, not what he knows.**
>
> **Fix: the order is reversed — mock first, sheet after.** Test, then teach to the gaps. The per-item reading then also says which parts of the sheet matter most for *him*, before he reads it. **Neither waits on the other:** the sheet goes on its own date whether or not the mock comes back.
>
> *Items 8 (equivariance → invariance) and 10 (geometric verification) are the two the sheet no longer covers at all, having been cut from it on 4 Dec — so they are cold in both senses. Keep them.*
>
> **[Updated 7 Dec — the correction below it made the count above it wrong.]** The next day's change replaced item 2 with the Bahdanau alignment matrix, which **the sheet does not teach**. So the sheet-taught count is **seven, not eight** — items **1, 3, 4, 5, 6, 7, 9** — and **items 2, 8 and 10** are now the three that are cold in both senses. *The figures above are left as written rather than edited, because they were true on 4 Dec; but note what happened: **a correction block containing a count is not a historical record, it is a live claim**, and this one rotted within twenty-four hours of being written.*

> **Second correction, 2026-12-05 — item 2 replaced by a picture question.** The mock had **no picture item at all**, which is his strongest-evidence format and the one where the artefact carries the question. Lining the ten up also showed **items 1, 2 and 3 were all the aliasing chain** — 30% of the paper on a single through-line. Item 2 was the most mechanical of the three and overlapped both its neighbours, so it was the one to go. **It is now the Bahdanau alignment matrix (QB-CV-0073): a ten-second look with one sharp answer.** *When posting, the image goes **inline in the email body**, never behind a link.*

**One honest caveat about "cold".** Item 9 uses **the same COMPAS case** as the served QB-CV-0029, so he arrives with the setup already in mind — and after the 11 Dec rewrite the overlap is **larger**, not smaller, because 0029 already states that the error rates fall differently across groups. *That is why item 9 now leads with **"No Fairness Through Unawareness"**, which 0029 never touches, and puts the metric-blindness reading in the probe: 0029 asks why calibration and equal error rates cannot both hold, this asks what the aggregate hides and why dropping the variable does not help.* That is not a flaw — it is closer to how an oral actually runs, where one case carries several questions — but **a pass on item 9 is weaker evidence than a pass on the other nine**, for the same reason two items sharing an answer are one measurement rather than two. Score it, note it, do not count it as an independent reading of FP-9 alongside a Clever Hans pass.

**Every formula below is ✅ verified against the real PDFs** (26–27 Nov; item 2 carries no formula and its figure was rendered and read 2 Dec), after four of nine attributions turned out to carry a wrong symbol. Nothing here is quoted from the lossy cache.

## Scoring — 10 points per item
| Score | Meaning |
|---|---|
| **10** | Main answer correct **and** probe answered with the mechanism, unprompted. |
| **6** | Main correct, probe gave a label or a restatement. **FP-9. Expect it; count them.** |
| **3** | Partial, or correct only once the probe had done the work. |
| **0** | Wrong, inverted, or unanswered. |

Log the total **and the 6-count** separately. *The 6-count is the direct reading on FP-9, which has fired on 5 of 5 clinic items and is the dominant flag.*

---

## The items

**1. One operation, four names.** *(source: QB-CV-0021)* `03` opens by pointing back: *"From lecture 02: down-sampling leads to aliasing."* Tell the chain across the course in four steps, naming which deck supplies each.
*Probe:* Which single step is the one people skip, and what goes wrong when they do?

**2. Find the break.** *(source: QB-CV-0073)* *(figure sent inline with this mock — `study/figures/qb-cv-0073-attention-align.png`)* An attention alignment matrix from `08`: English source across the top, French target down the side, bright cells = high attention weight. Almost all the bright cells run down the diagonal. **Point at the one place they clearly do not, and say what the model has learned there.**
*Probe:* What would a model without this mechanism produce at that point?

**3. Where the chain hits its limit.** *(source: QB-CV-0025)* The degradation model is `g = f ∗ d + n`, with `d` the point spread function. By the theorem, restoration looks like dividing spectra.
*Probe:* That is a trap. Say precisely why.

**4. Size or mix.** *(source: QB-CV-0038)* Bag of Visual Words describes an image by a histogram of visual-word counts, and `05` says outright that this is *"similar to classic text-based retrieval systems."* A heavily-textured photo yields far more keypoints. Under Euclidean distance, what ends up deciding retrieval?
*Probe:* What does cosine remove from the decision, and why does the vectors' **sparsity** strengthen the argument?

**5. Both verdicts are right.** *(source: QB-CV-0035)* Colorisation under squared error comes out washed-out, and the deck calls that *inherent ambiguity*. Diffusion trains with what its deck calls a *"simple L2 loss"*. Both are true.
*Probe:* Resolve it in one sentence that works for both.

— *clock check: you should be around 4 minutes* —

**6. What a metric cannot see.** *(source: QB-CV-0023)* `11` warns that IoU is *"favourable to large objects."* A model segments a small tumour and scores badly.
*Probe:* Before concluding the model is bad, what else could that score mean — and what does that imply about choosing a metric at all?

**7. Forced or free.** *(source: QB-CV-0011)* Attention uses a query, a key and a value function. Your slide writes all three as `ℝ^d → ℝ^d`; the original Transformer gives the value its own width.
*Probe:* One of those dimension choices is forced and one is free. Which, and what forces it?

**8. Two routes to the same place.** *(source: QB-CV-0039)* SIFT edge directions are *equivariant* to rotation, and the next step rotates every patch so its dominant orientation points up.
*Probe:* Name the DL4H operation that reaches invariance by the opposite route, and say how the two differ.

**9. Not an alibi.** *(source: QB-CV-0030)* A model is accused of racial bias. The defence: *"it cannot be — race is not even an input to the algorithm."* **The deck gives this reply its own slide title.** Name it, and say why it holds.
*Probe:* On COMPAS the error rates across the two groups are **≈ 36.2%** and **≈ 33.0%**; the false-positive rates, read off **the same table**, are **≈ 44.9%** and **≈ 23.5%**. What can the first pair of numbers not see?

**10. Evidence of a different kind.** *(source: QB-CV-0041)* Matching takes the lowest descriptor distance and the top N, then runs **geometric verification** against a homography.
*Probe:* Could a better descriptor remove the need for it? Answer yes or no and say why.

---

## Model answers — for instant grading; do not read before scoring

1. **02** states the constraint (sampling theorem) · **03** supplies the tool (convolution theorem — a blur *is* a low-pass) · **07** performs it as **stride** · **08** again as **ViT patching**. *Probe:* the low-pass **before** subsampling. Skip it and high frequencies fold down into low ones — aliasing — and the detail is not recoverable afterwards.
2. **"European Economic Area" → "zone économique européenne."** Across those three rows the bright cells run **against** the diagonal — `zone`←`Area`, `économique`←`Economic`, `européenne`←`European` — because English puts its adjectives before the noun and French after. The model has learned a **local reordering**, and nobody specified it. *Probe:* anything **monotonic** — a fixed window, or an aligner assuming target word *i* comes from near source word *i* — produces *"européenne économique zone"*, or else must carry the whole phrase inside one fixed-size state and hope. **Note what the figure shows: reordering, not accuracy — which no BLEU score could display.**
3. *Probe:* dividing by `ℱ{d}` divides the **noise** by it too — and `ℱ{d}` is near zero at high frequencies, precisely where the blur destroyed the signal. Naive inverse filtering returns amplified noise.
4. **How textured the image is** — the total count — exactly as document *length* would in text retrieval. *Probe:* cosine compares **direction only**, the mix of words, normalising magnitude away. Sparsity: most entries are zero, and **two images sharing a zero is not evidence they are alike**; the dot product only sums over words that co-occur.
5. *Probe:* **"L2 returns the conditional mean, which is correct exactly when the target is single-peaked."** Colorisation's target is multimodal (the grey car could have been red or blue), so the mean is a colour nobody would choose. In diffusion each step is a small correction whose answer has nearly a single peak, so the mean is right, and the variety comes from repeating the step with fresh noise. *(Corrected 23 Dec. "It predicts one known noise value" is not the reason: many noises fit one noisy image.)*
6. The score may reflect the **object's size** rather than the model: a fixed boundary error costs a far larger fraction of a small lesion, perimeter-to-area scaling against you. *Probe:* every metric is blind to something — accuracy to imbalance, Dice less so, IoU to scale, FID needs Inception features because a GAN has no density. **Pick the metric by what it cannot see.**
7. *Probe:* **query and key are forced** to share a width — their dot product is the relevance score and a dot product needs equal lengths. **The value is free**: it is never compared, only weighted and summed, so its width just sets the output width. Collapsing all three to `d` satisfies the constraint and picks a legal value for the free one.
8. Rotating each patch to a canonical orientation converts **equivariance into invariance** by **canonicalisation**. *Probe:* **global average pooling** — it averages the equivariant thing away instead of aligning it first. Same destination, opposite route.
9. **"No Fairness Through Unawareness"** (the deck's own heading). Leaving a sensitive feature out of the inputs does not remove the information, because other features correlate with it — the deck's example is **zip code**. So "we did not use race" describes the input schema, not the behaviour. *Probe:* **error rate collapses FP and FN into a single number**, so errors can shift from one column to the other and leave the rate almost unchanged — 36.2 vs 33.0 reads as parity while the FP rate runs **1.9× higher**. **The metric cannot see *which* errors it is making, only how many.** *(Rewritten 11 Dec: the previous answer wanted the re-arrest-versus-re-offence point, which is true, famous, and **not in this deck** — `20` treats the outcome as ground truth and argues entirely from error-metric disparity. It would have marked him down for giving his own course's answer.)*
10. *Probe:* **No.** The ambiguity is in the **image**, not the descriptor — repeated structure (windows, bricks, leaves) really does look the same, so the nearest descriptor can be the wrong instance with a genuinely small distance. Geometric verification adds a **global constraint**: correct matches agree on one transformation, wrong ones have no reason to. **Evidence of a different kind, not more of the same.**

---

## Result
Run on: — · Score: — /100 · 6-count (FP-9): — · Items passed: —

**Grading note.** Items 4, 5, 7 and 9 re-attack measured flags (FP-2, FP-6, FP-7-adjacent, FP-9). **Grade those against the flag, not as generic CV.** A 6 on any of them is the flag firing again in a fourth course.
