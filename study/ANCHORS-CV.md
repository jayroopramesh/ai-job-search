# Anchors — CV

**For the [OXFORD] Computer Vision oral — recorded as Fri 25 Dec, but that date is *unconfirmed*: it is Christmas Day, you were asked twice, and the course materials contain no administrative document that states it. Please check it.**

**What this is.** Nine failure patterns measured from your own IntroML and DL4H answers, each paired with a handle from your CV decks. **Covered, and each one is a tagged section below so you can check this rather than trust it:** FP-9/1/2/4/5/6/7. **Not covered:** FP-3, FP-8 — IntroML-only, that assessment is past.

---

## The seven lines

**Read only these in the ten minutes before you walk in.** Everything below is the same seven things with their evidence attached — go in order, as deep as you have time for, and stop wherever you stop.

1. **After you name it, say one more sentence starting with "because."** That habit is the biggest gap between what you know and what you score.
2. **A number without a mechanism is Clever Hans.** The held-out set contains the shortcut too.
3. **Say the denominator, not the name.** Precision = what I flagged. Recall = what was really there. *In detection, also say what defines a TP.*
4. **L2 returns the conditional mean** — right when the target is single-peaked, wrong when it is not. Change the loss, not the network.
5. **Stride is subsampling, and subsampling without a low-pass is aliasing.** One constraint, one tool, two silent applications.
6. **Euclidean lets size decide; cosine asks only about the mix.** Bag of Visual Words *is* text retrieval — the deck says so itself.
7. **A good metric deletes the knobs you could otherwise have turned.** *"AP is an average, average, average precision."*

**In the room:** take a breath first — a pause reads as thinking, not blanking. Say what you would **do** rather than guessing a name. Give the half you know and **name which half**; examiners listen for whether you know where your own edges are.

---

## 1–2 · Mechanism, not label — **FP-9**, your dominant failure

`09` opens with **Clever Hans**, the horse that read involuntary cues from a trainer *who did not know he was giving them*. The next slide: a horse classifier scoring high on PASCAL VOC whose heatmap lights up a **copyright watermark**.

> *"The held-out set is drawn from the same distribution as training, so the watermark is in the test images too — the shortcut scores exactly as well as the real mechanism. A number without a mechanism is Clever Hans."*

**If they ask how you would show it**, your own deck argues against the easy answer:

> *"Occlusion is black-box; the gradient method is white-box and cheaper but measures a **local, infinitesimal** sensitivity — a pixel can have near-zero gradient and still be indispensable if the score saturated. **ROAR** deletes the top-attributed pixels and **retrains** — the retraining is the point, or you are measuring distribution shift rather than attribution — and under it the plain gradient map does **slightly worse than random deletion**. The maps still look like the object, but looking right is not the test: a map that traces the object agrees with **my** prior, and ROAR asks the **model**, which disagrees."*

**If you remember one thing from this page:** *you are the horse's trainer.* **The accuracy was real and the explanation was wrong.**

---

## 3 · Denominators, and where they have stakes — **FP-4**

> **Precision = TP/(TP+FP)** — *everything I flagged.* **Recall = TP/(TP+FN)** — *everything that was really there.*

On always-predict-0 with 90% class 0: recall on class 1 is **0**, precision **0/0, undefined**. *You cannot be wrong about predictions you never make.*

`20` runs **COMPAS** — recidivism scores that influenced sentences — then recaps the confusion matrix. **These denominators decide bail.** The lecture's own argument: the error rates are similar for black and white defendants (36.2% and 33.0%), but the **false-positive rate** is 1.9 times higher for black defendants and the **false-negative rate** 1.7 times higher for white defendants. Defendants care about the first, judges about the second. And leaving race out doesn't help, because zip code can stand in for it: *"No Fairness Through Unawareness"*.

Background from outside the course: the vendor replied that the scores were *calibrated*, **and both were true.**

> *"Different fairness criteria, and when base rates differ they cannot both hold. Calibration fixes what a score means; equal false-positive rates fix who bears the cost of being wrong. 'Is this fair' has no answer until you say which — and that is about who absorbs the error, not a hyperparameter."*

---

## 4 · L2, from both sides — **FP-6**

`18`, under its own heading *"Inherent Ambiguity"*: colorization comes out washed-out. A grey car could have been red *or* blue, so the truth is one sample from a **multimodal** distribution and squared error returns the **conditional mean** — red and blue average to a dull purple.

But `16` trains diffusion with what it calls a **"simple L2 loss."** Resolving that apparent contradiction is the item that separates memorising from understanding:

> *"Squared error always returns the average of the plausible answers. In colorization there are several peaks, so the average is a colour nobody would choose. In diffusion each step is a small correction whose answer has nearly a single peak, so the average **is** right. The many different images come from repeating the step with fresh noise. The rule was never 'L2 is bad': it is right when the target has one peak."*

*Not the reason, though I first wrote it here: "it predicts the noise that was added, which is one known value". Many noises fit one noisy image, so the network averages there too.*

---

## 5 · The aliasing chain — the lecturer builds it, not you *(reusable answer, not a flag)*

`03` opens *"From lecture 02: down-sampling leads to aliasing."* So the link is his:

> **02** states the constraint · **03** supplies the tool (convolution theorem — *a blur **is** a low-pass*) · **07** performs it as **stride** · **08** again as **ViT patching**.
> *"One constraint, one tool, two silent applications. Stride > 1 is subsampling, and subsampling without a low-pass first is aliasing."*

`04` is its limit: the degradation model is **g = f ∗ d + n** (the deck names the kernel `d`), so restoration looks like dividing spectra — **except dividing by ℱ{d} divides the noise by something near zero exactly where the blur destroyed the signal.** *03 says a blur is a low-pass; 04 says that is why you cannot invert one.*

---

## 6 · Direction or magnitude — **FP-2**

`05` builds **Bag of Visual Words** — SIFT features, K-means into `K` classes, then a histogram of which classes an image contains — and says it itself: *"This is similar to classic text-based retrieval systems: count how often each word appears in a document."* **His analogy, not yours, which makes it examinable.**

> *"A heavily-textured photo yields more keypoints, so its counts are larger across the board. Under Euclidean that lets **how textured the image is** decide retrieval — exactly as document **length** would. Cosine compares direction only: the mix, magnitude normalised away."*

Pick by whether magnitude is information or nuisance.

---

## 7 · The metric family *(reusable answer, not a flag)*

Accuracy → precision/recall → Dice → IoU → FID. **Each exists because the previous one could not see something.**

> *"Pick the metric by what it is blind to."* Accuracy is blind to imbalance · precision/recall split the two ways of being wrong **but need a threshold** · Dice survives imbalance, yet **IoU is size-biased** (`11`: *"favourable to large objects"*) · FID exists because **a GAN gives you a sampler, not a density**.

`10` gives the keystone in the lecturer's words — ***"AP is an average, average, average precision"*** — each average deleting one arbitrary choice: the PR-curve area removes the **confidence threshold**, averaging over **IoU thresholds** removes how tight you demanded the boxes, over **classes** which class you looked at.

> *"A good metric deletes the knobs the reporter could otherwise have turned."* And **IoU is not only a score — it is the threshold deciding whether a true positive exists at all**, so the same detector scores differently at 50% and 90%.

**Saying what a metric cannot see is the answer that scores.**

---

## The half the seven lines do not touch — geometry, motion, 3D *(reusable answer, not a flag)*

**If the oral opens on cameras, stereo, flow or tracking, three sentences cover it — all three the lecturer's own.**

> **It is all correspondence.** `13` closes by saying most of the subject is correspondence *"at heart"* — flow, stereo, tracking, retrieval, multi-view. ***Find the same thing, seen twice.*** And the algorithms transfer: Lucas–Kanade went flow → templates → richer warps → learned features, so **LK is an alignment method that optical flow happened to need first.**
> **One view cannot see scale.** In `14`'s projection **y′ = f·y/z only the ratio y/z appears**, so scaling object and distance together changes nothing in the image. The fix is not a better camera — **it is a second view.**
> **Forward models are clean; inverting them is the subject.** `01`'s rendering equation is exact going forwards and ill-posed going back — **the same shape as the blur in 5 above.** *Graphics does scene → image; vision does the other direction.*

---

## Three more, briefly — **FP-1, FP-5, FP-7**

**Unscaled features — FP-1.** `06`'s toy embedding counts blue and green pixels — shared scale — *until one axis becomes image width.* A pixel count can reach about a million and a width about a thousand, so the **count's** squared difference dominates `(x₁−y₁)² + (x₂−y₂)²` and the width hardly matters. *(Corrected 23 Dec: I had this backwards.)* **You already said this unprompted in IntroML** — *"income decides, it's several magnitudes higher, age gets drowned out"* — reuse it, do not re-derive it.

**Arrows — FP-5.** Subsample without a low-pass → **aliasing** · heavy-tailed noise → **L1** · impurity goes **down** in children · small object → Dice/IoU **down** for a fixed boundary error.

**Naming vs mechanism — FP-7.** On q/K/V: *"query and key **must** share a width — their dot product is the relevance score. The value is never compared, only weighted and summed, so its width is free."* **Say which one you could change alone.** And `17` on "learned beats hand-designed": *fusing hand-designed factors is itself comparably hard* — **hand-design relocated the problem; learning wins because it learns the fusion.**

---

**Go back to the seven lines, not to this section.**
