# Question Bank — Computer Vision · [OXFORD]
<!-- Appended by tutor sessions. Sprint: overlap decks only (02, 06, 07, 08, 09, 16, 17, 18); full course in phase 2. -->

## Corrections, 2026-12-23

Found while turning this bank into cards. The cards in `study/trainer/cards.json` already have the correct version. The items below keep their old wording and are marked in their heading.

| Item | It says | Correct |
|---|---|---|
| 0003 | A finished pixel grid has no frequency content. | It has: the discrete Fourier transform shows it. What a grid cannot show is what the scene contained above the limit. |
| 0007 | (a) The image width dominates the squared distance. | **Backwards.** A count of blue pixels can reach about a million, a width about a thousand. The count dominates and the width hardly matters. The fix (scaling) is right. |
| 0010, 0021 | Detail smaller than a patch cannot be recovered. | Too strong. The linear layer sees every pixel of a patch, so fine detail can survive inside the token. What gets coarser is the grid of positions. |
| 0011 | `Attn(Q,K,V) = softmax(QKᵀ/√d)` | The last factor is missing: `softmax(QKᵀ/√d) V`. |
| 0014 | (b) Red and blue average to a grey-brown. | To a dull purple. |
| 0017 | The lecture calls the vector a "transcript". | No. "Transcript" on that slide is the output of a speech example. |
| 0025, 0026 | The blur kernel changes from `d` to `h` halfway. | It is `d` throughout: `ℱ{g} = ℱ{f}·ℱ{d} + ℱ{n}`. |
| 0028 | (b) False positives belong to the denominator of precision. | They are also in the false-positive rate, FP/(FP+TN), and that is the number the lecture uses for COMPAS. |
| 0029 | The lecture presents the reply that the scores were calibrated. | The slides only compare error rates. Calibration is outside knowledge, so the card asks about the two error rates on slides 8 to 11 instead. |
| 0031, 0042 | The heatmap is a warm band along the bottom edge. | It is hottest in the bottom-left corner. There is no clear band. |
| 0035 | Diffusion avoids the average because the target is one known noise sample. | Not the reason. Many noises fit one noisy image, so the network returns an average here too. It works because each step is small and its answer has nearly a single peak. |
| 0036 | The latent space is 3 × H × W. | That is the image. The latent is D × H′ × W′, for example D = 4 and a quarter of the height and width. |
| 0052 | The slide says "horizontal (!) lines → vertical (!) lines". | The label is only "horizontal (!) lines", and it points at the vertical streak. |
| 0054 | (a) The join lines give a few isolated peaks. | A whole column of peaks. |
| 0060 | *b* is the predicted box and *b̂* the true one. | The other way round: *b* is the true box, *b̂* the predicted one. |
| 0062 | (b) An error of 10 px is the whole of a 20 px box. | It is half of it. |
| 0063 | The bottom row is recognisable because HOG keeps only orientation. | The HOG dashes are drawn over a dimmed copy of the photo, so that row proves nothing of the kind. |
| 0065, 0072 | A transformer is permutation-invariant. | Shuffling the tokens shuffles the outputs in the same way (equivariant). It does not leave them unchanged. |
| 0067 | (b) The view widens downwards and to the left. | It grows upwards. Everything to the left is covered. To the right it gains only one step for each row up, which draws the staircase. |
| 0068 | (b) With a batch of one there is nothing to average over. | In a CNN there are still all the positions of that image. The statistics are noisy, not missing. |
| 0070 | (c) The last step is about 3 points, and in relative terms progress is not slowing. | The last step is about 0.6 points, from about 3.6% to 3.0%. Progress slowed in relative terms too. |
| 0076 | (b) Nothing in the first noise predicts the outcome. | Too strong. The start has some influence, and in a sampler without fresh noise it decides everything. |
| 0083 | (b) Motion faster than half the frame rate cannot be captured. | The limit is on how often a movement repeats per second, not on how fast something moves. |
| 0085 | The energy contains (∇Iᵀ𝝁 − ∂I/∂t)². | The slide prints the minus, but its own constraint gives (∇Iᵀ𝝁 + ∂I/∂t)². Probably a slip on the slide. |

---

## Mined 2026-11-17 (D62) — overlap decks, batch 1

*The pause on **serving** CV holds until 20 Nov; mining the bank is not serving. Built now so the first CV window has something to draw on rather than arriving empty — the same mistake as the mock that was discussed for nine Saturdays and never written. No arithmetic in any item: both completed orals were structural, and the CV assessment is assumed the same until told otherwise.*

### QB-CV-0001 · [OXFORD] · forced-choice direction · `02_Filtering` — "Nyquist-Shannon sampling theorem" · not yet asked
The theorem says the sampling frequency must be **at least twice** the maximum frequency in the signal to reconstruct it perfectly.
**(a)** You halve the sampling rate on a detailed texture. Does the problem come from frequencies *above* or *below* the new limit?
**(b)** Name what you see when it goes wrong — the deck gives three symptoms.
> Above. Content above half the sampling rate cannot be represented and **masquerades as low-frequency content** — that impersonation is what "aliasing" names. Deck's symptoms: **disintegrating textures, Moiré patterns, false colour.**

### QB-CV-0002 · [OXFORD] · mechanism, "why deliberately destroy information" · `02_Filtering` — "Anti-aliasing" · not yet asked
The deck's fix: *before* sampling, remove all frequencies greater than half the new sampling frequency — and it says plainly this **loses information, but is still better than aliasing.**
**Why is throwing information away the better option?** Answer as a mechanism, not "because aliasing is bad."
> Because the high frequencies are not merely lost when you subsample — they are **re-encoded as false low frequencies** that are indistinguishable from real signal, so they corrupt the data you kept. Blurring first **deletes** them; subsampling without it **disguises** them. A known absence beats an unrecognisable lie.

### QB-CV-0003 · [OXFORD] · forced choice · `02_Filtering` — "Sampling and reconstruction" / "Images as Functions" · not yet asked · **see Corrections at the top**
The deck frames an image two ways: as a grid of pixels, and as a **function**.
Which framing do you need to state the sampling theorem at all, and why can't the other one express it?
> The function view. Sampling theory is about **frequency content**, which only exists for a continuous signal being measured at intervals; a finished pixel grid is already the *result* of sampling and has no notion of what was lost. You cannot talk about exceeding a limit from inside the thing the limit produced.

### QB-CV-0004 · [OXFORD] · mechanism + the limit case · `07_CNNs` — "Parameter sharing" · not yet asked
The deck's justification: *"detecting e.g. an edge is important at any position of the image."*
**(a)** What property of images does that sentence assert?
**(b)** Name a vision task where the assertion is false.
> **(a)** Translation invariance of *what is worth detecting* — feature usefulness does not depend on location, so one filter can serve every position and every position becomes a training example for it. **(b)** It fails where position carries meaning: registered medical images with fixed anatomy, document layout, or anything where "top-left" is semantically different from "bottom-right". *(Same shape as the DL4H weight-sharing anchor — one fact, two courses.)*

### QB-CV-0005 · [OXFORD] · forced-choice direction · `07_CNNs` — "CNN Architecture" (stride) · not yet asked
The deck: **stride > 1 results in spatial sub-sampling of the feature maps.**
**(a)** Raise the stride — does the feature map get bigger or smaller, and what happens to the receptive field of the next layer measured in input pixels?
**(b)** Connect this to `QB-CV-0001`. What have you just done to the sampling rate, and what does the theorem then warn you about?
> **(a)** Smaller map; the next layer's receptive field grows, because each of its units now spans more input. **(b)** You have **subsampled** — so the theorem applies, and striding without blurring first is exactly the aliasing case. **This is the through-line worth having: stride is subsampling, and subsampling without a low-pass is aliasing.**

### QB-CV-0006 · [OXFORD] · structural, "which invariance" · `07_CNNs` — "Pooling Layers" / "Max-Pooling Example" · not yet asked
Max-pooling, 2×2 window, stride 2 — the deck's common case.
**(a)** What does it keep and what does it discard?
**(b)** What invariance does that buy, and state the cost in the same breath.
> **(a)** Keeps the **maximum response** in each window; discards *where in the window* it occurred and the other three values. **(b)** Buys **small-translation invariance** — the answer is unchanged if the feature shifts within the window — at the cost of **spatial precision**, which is why segmentation and localisation architectures either pool less or must recover the lost resolution later.

## Mined 2026-11-17 (D62, S3) — overlap decks, batch 2

*`06_Classification` turned out to carry **nearest-neighbour, embeddings and precision/recall** — which means three of his nine measured flags (FP-1, FP-2, FP-4) can be re-attacked in a third course, using CV's own artefacts instead of IntroML's. That is worth more than generic CV coverage: a flag re-attacked from an unused angle is the one thing the flag protocol actually requires, and these angles have never been used.*

### QB-CV-0007 · [OXFORD] · formula-reading, **FP-1 re-attack from a new course** · `06_Classification` — "Embedding Function Example", slide 12 · **✅ VERIFIED against the PDF 2026-11-27** · served 11-24 · **see Corrections at the top**
The deck's toy embedding, in its own words: *"We count the number of blue and green pixels. **`φ: ℝ^(H×W×3) → ℝ²`** is easy to visualise. We classify boats vs deer."* *(The deck's symbol is **φ**. Nearest-neighbour classification is taught on its slides 8–11, just before this one; **pairing it with this embedding is my construction, not a line in the deck** — though the deck's own axes are "Blue pixels" against "Green pixels", so a distance in that plane is exactly what it invites.)*
Classify boats vs deer by **nearest neighbour** in that 2-D space.
**(a)** Both coordinates are pixel *counts*, so they share a scale. Now replace one axis with **image width in pixels** and keep the other as a blue-pixel count. What happens to the nearest-neighbour decision, and which term in the squared distance tells you?
**(b)** Say the fix and say what it does.
> **(a)** The width axis has a far larger numeric range, so its squared difference **dominates the sum** and the neighbour ranking is decided almost entirely by image size — the blue-pixel evidence is drowned out. **(b)** Scale the features (min–max or standardisation) so each contributes comparably. *This is his own 23 Sep mechanism — "income decides, it's several magnitudes higher" — in CV's clothing. If it comes out complete here, that is FP-1's second clean pass on a new day and a new format.*

### QB-CV-0008 · [OXFORD] · forced-choice direction, **FP-4 re-attack** · `06_Classification` — "Precision and Recall" · **SERVED 11-24** · **✅ VERIFIED 2026-11-27 (slide 14: all four lines verbatim)**
The deck: *"Accuracy can be misleading when the label distribution is skewed. In a dataset where 90% of samples are of class 0, you can obtain 90% accuracy by always predicting 0."* And it gives **Precision = TP/(TP+FP)**, **Recall = TP/(TP+FN)**.
**(a)** For that always-predict-0 classifier, what are precision and recall **on class 1**? One of them is awkward to state — say which and why.
**(b)** Which denominator is "everything I flagged" and which is "everything that was really there"?
> **(a)** Recall on class 1 is **0** (TP = 0, so 0/FN). Precision is **0/0 — undefined**, because the model never flags class 1 at all; the awkwardness is that you cannot be wrong about predictions you never make. **(b)** Precision's denominator TP+FP is everything flagged; recall's TP+FN is everything actually present. *Third course, same denominators — and the undefined-precision case is a sharper version of the IntroML 99% item.*

### QB-CV-0009 · [OXFORD] · structural, where the cost sits · `06_Classification` — "Nearest Neighbour Classification / Algorithm" · not yet asked
The deck splits it explicitly. **Training:** precompute embeddings of all training samples, optionally build a fast lookup structure such as a kd-tree. **Testing:** embed the new image, look up the k nearest, compute the class histogram.
**(a)** Which phase does the real work, and what is the kd-tree *for*?
**(b)** The deck calls the training step "precompute". Is anything actually **learned** there?
> **(a)** Testing. Every query must be compared against the training set, so cost scales with dataset size at *prediction* time — which is what the kd-tree exists to blunt, by making the lookup sub-linear instead of a full scan. **(b)** No parameters are fitted: "training" here is **storage plus indexing**, which is exactly why it is called a lazy learner. *Third angle on the item he did not answer on 23 Sep (LR-0002), and this time the deck hands him the two-phase split rather than asking for it.*

### QB-CV-0010 · [OXFORD] · mechanism, "why patches" · `08_Transformers` — "CNNs to Transformers" (ViT, Dosovitskiy 2021) · not yet asked · **see Corrections at the top**
The paper title the deck leads with: ***"An image is worth 16×16 words."***
**(a)** Why cut the image into patches at all, rather than feeding pixels as tokens?
**(b)** Connect this to `QB-CV-0005`. What have you done to the spatial sampling rate, and what is the standing warning?
> **(a)** Attention cost grows quadratically in the number of tokens, so pixels-as-tokens is intractable; a patch is a token-sized unit that keeps the sequence short enough. **(b)** Patching is **subsampling with a stride equal to the patch size** — so the aliasing warning from the filtering deck applies here too, and fine detail smaller than a patch cannot be recovered downstream. **That makes three decks saying one thing: stride, patching and subsampling are the same operation under different names.**
> ⚠️ **Shares an answer with QB-CV-0012.** *"Attention cost is quadratic in the number of tokens, which is why ViT patches first"* answers **0010(a)** and **0012(b)**. They are different questions, but a pass on both is **one measurement, not two** — do not log them as independent evidence, and serve them well apart.

### QB-CV-0011 · 🔒 **RESERVED — mock #3 item 7; do not serve before the mock is posted** · [OXFORD] · structural, the asymmetry · `08_Transformers` — "Attention", slide 14 · **✅ VERIFIED against the PDF 2026-11-26** · not yet asked · **see Corrections at the top**
**Your deck writes all three the same:** *"A query function `Q: ℝ^d → ℝ^d` · A key function `K: ℝ^d → ℝ^d` · A value function `V: ℝ^d → ℝ^d`"*, and later `Attn(Q,K,V) = softmax(QKᵀ/√d)`. The original Transformer instead gives query and key a shared width `d_k` and the value its own `d_v`.
**(a)** Which of the three comes from the token doing the looking, and which come from the tokens being looked at?
**(b)** One of those two dimension choices is **forced** and the other is **free**. Which is which, and what forces it?
**(c)** So why can your deck collapse all three to `d` without breaking anything?
> **(a)** The **query** comes from `x_i`, the one doing the looking; **keys and values** come from every `z_j` being looked at. **(b)** Query and key **must** match: their dot product is the relevance score, and a dot product needs two vectors of the same length. That one is **forced.** The value is never compared with anything — it is only weighted and summed — so its width is **free**, and all it sets is the output width. **(c)** Because putting `d_v = d_k = d` satisfies the forced constraint and picks an arbitrary-but-legal value for the free one. **The deck is choosing a simple instance, not stating a requirement** — and knowing which of the three widths you could change without touching anything else *is* the mechanism.
> *Naming q, K, V without the comparison/transport distinction is FP-9 in attention's clothing. **And note a trap in your own slides:** one reads *"compute similarities between keys and values using a dot product"* where it means keys and **queries** — the next line, *"large if key is similar to query"*, confirms it. That is in the PDF itself, not an extraction artefact.*

### QB-CV-0012 · [OXFORD] · compare, with the cost named · `08_Transformers` — "CNNs to Transformers" / "Attention" · not yet asked
A convolution looks at a **fixed local window**; attention lets every token look at **every other token**.
**(a)** What does attention buy that stacking more conv layers does not?
**(b)** Name the price, and say which quantity it scales with.
> **(a)** A **constant-length path** between any two positions — a conv net needs depth to connect distant pixels, and each extra hop is another factor in the gradient product, which is the vanishing-gradient story. Attention reaches across the image in one step. **(b)** Cost is **quadratic in the number of tokens** (every token attends to every token), which is precisely why ViT patches first. *Pairs with the DL4H residual/vanishing-gradient anchor: both are about path length between distant things.*
> ⚠️ **Shares an answer with QB-CV-0010** — see the note there. Different question, same sentence for the quadratic-cost half; count the pair as one measurement.

## Mined 2026-11-18 (D63) — overlap decks, batch 3

*`18_Unsupervised` names its own **Failure Cases** and **Inherent Ambiguity**, which is what an examiner probes — a deck that admits where its method breaks is handing you the question. And one of those failures turns out to be the **L1/L2 noise-model anchor (FP-6, FP-5) in disguise**, which makes it a fourth measured flag re-attackable in CV.*

### QB-CV-0013 · [OXFORD] · mechanism, "why is this a design requirement" · `18_Unsupervised` — "What we need to do" · not yet asked
The deck's list of what self-supervision has to do ends on a blunt one: *"Often: **prevent trivial solutions and cheating**."*
**(a)** Why is that a *design requirement* rather than a bug to fix later?
**(b)** Give a concrete trivial solution for a pretext task of your choice.
> **(a)** Because the pretext task is a **proxy** — you only care about the representation it forces the network to build, so any shortcut that solves the pretext *without* building that representation defeats the entire point while still minimising the loss. The loss cannot tell you this happened. **(b)** E.g. inpainting where the mask boundary leaks colour statistics, so the model interpolates edges rather than learning objects; or a rotation-prediction task on images with visible watermarks or sky-at-top priors.

### QB-CV-0014 · [OXFORD] · mechanism, **FP-6/FP-5 re-attack in a third setting** · `18_Unsupervised` — "Inherent Ambiguity" / "Failure Cases" · not yet asked · **see Corrections at the top**
Colorization from greyscale. The deck shows **Prediction** beside **Ground Truth** under the heading *Inherent Ambiguity*, and the predictions come out **washed out**.
**(a)** A grey car could plausibly have been red or blue. What does that make the ground-truth colour, statistically?
**(b)** Train this with a squared-error loss. What colour does the model produce for that car, and **why is that the loss's fault rather than the model's?**
> **(a)** One **sample** from a multimodal distribution over plausible colours — not *the* answer. **(b)** Squared error is minimised by the **conditional mean**, so averaging red and blue gives a desaturated grey-brown: the model outputs the mean of the modes, which is a colour nobody would ever paint a car. **A model that is right about the distribution scores badly under a loss that assumes one answer.** *This is the L2-assumes-a-single-peaked-target point from DL4H, arriving as a picture — and the reason the real fix is to change the loss (classification over colour bins) rather than the network.*

### QB-CV-0015 · [OXFORD] · forced-choice direction · `18_Unsupervised` — "Learning Signal Toolbox" · not yet asked
The deck: *"Learning signals are general ideas to incorporate **priors**"*, and *"priors model general assumptions about the world/task."*
You need features for **segmentation** (dense, per-pixel) and separately for **retrieval** (one vector per image). Which way does the choice of pretext task push, and why?
> Toward pretext tasks whose output shape matches the downstream need: **dense reconstruction-style tasks** (inpainting, colorization) build per-pixel features useful for segmentation; **instance-level tasks** (contrastive, matching whole images) build a single discriminative vector useful for retrieval. The prior you inject is the assumption you are making about the world, so it should be the assumption the downstream task actually relies on.

### QB-CV-0016 · [OXFORD] · mechanism, FP-9 bait · `17_RepresentationLearning` — "Handcrafting Representations" · not yet asked
Handcrafted features *"(almost) worked"* for image retrieval, structure-from-motion and face detection. The deck then lists why alternatives were needed — and the last reason is the interesting one: *"Fusion non-trivial. Rule-based fusion outruled. **Fusion of contributing factors itself a comparably complex representation problem.**"*
**Say what that sentence means.** The lazy answer is "deep learning is better" — that is a label, not a mechanism.
> Finding individual discriminative cues by hand was often possible; **combining** them was not. Any rule you write to weigh cue A against cue B is itself a representation of the problem, of roughly the same difficulty as the one you were trying to avoid — so hand-design just relocates the hard part instead of removing it. **Learning wins because it learns the fusion**, not because any single learned feature beats a hand-designed one.

### QB-CV-0017 · [OXFORD] · structural · `17_RepresentationLearning` — "Representation Mathematical Model" / "Representations" · not yet asked · **see Corrections at the top**
The deck pairs an image with a vector of numbers and calls the vector a *"transcript"*, then feeds it to e.g. a classifier.
**(a)** What is the representation's job, stated so that it does not mention neural networks?
**(b)** Two different images of the same cat should give what, and two images of different animals should give what?
> **(a)** To map the raw signal into a space where the **downstream decision becomes easy** — ideally linearly separable — by discarding what is irrelevant and keeping what distinguishes. **(b)** Same cat → **nearby** vectors (invariance to pose, lighting, scale); different animals → **distant** vectors (discriminativeness). Those two demands pull against each other, and that tension *is* the representation-learning problem.

### QB-CV-0018 · [OXFORD] · compare, "when is the old way still right" · `17_RepresentationLearning` — "Correspondences" (SIFT) · not yet asked
The deck shows point correspondences from **SIFT**, a classic hand-designed algorithm, in a lecture arguing for learned representations.
**Why is it still there?** Name a situation where you would reach for SIFT over a learned descriptor.
> Because hand-designed is not the same as obsolete: SIFT needs **no training data**, is **deterministic and inspectable**, and its invariances (scale, rotation) are *guaranteed by construction* rather than hoped for from data. Reach for it with **no labels and no time to train**, on a geometric task like structure-from-motion where correspondence accuracy matters more than semantics, or where you must be able to explain why two points matched. *Knowing when the classic tool is the right one is a better answer than "learned is better".*

## Mined 2026-11-21 (D66) — first non-overlap decks, batch 4

*Two findings worth more than the items. **(1) The aliasing through-line is the lecturer's own, not mine:** `03_FourierTransforms` opens with *"Observation 1 — From lecture 02: down-sampling leads to aliasing"* and shows 512×512 → 64×64 → 16×16. So QB-CV-0005/0010 are testing a link the course itself draws, which makes it examinable rather than merely true. And `03` supplies the **tool** that the chain was missing. **(2) `11_Segmentation`'s own caveat explains the DL4H tumour problem** — *"IoU is favourable to large objects (harder to intersect small objects)"* — a fifth cross-course link.*

### QB-CV-0019 · [OXFORD] · formula-reading, completes the chain · `03_FourierTransforms` — "Convolution theorem", slide 30 · **✅ VERIFIED against the PDF 2026-11-27** · not yet asked
The deck, verbatim: *"Convolution in the spatial domain translates to multiplication in the frequency domain (and vice versa)"*, with **`ℱ{f ∗ g} = ℱ{f} ℱ{g}`** — and the companion **`ℱ⁻¹{FG} = ℱ⁻¹{F} ∗ ℱ⁻¹{G}`**.
**(a)** Deck 02 said: before subsampling, remove frequencies above half the new sampling rate. Using this theorem, say what "remove" means **mechanically**.
**(b)** So why is a blur the right tool for the job?
> **(a)** You multiply the image's spectrum by a mask that is 1 below the cutoff and 0 above it — the unwanted frequencies are **multiplied by zero**, i.e. genuinely deleted rather than hidden. **(b)** Because by this theorem, multiplying the spectrum by a low-pass mask *is* convolving the image with the mask's inverse transform — and that spatial kernel is a blur. **A blur is a low-pass filter; those are two descriptions of one operation.**

### QB-CV-0020 · [OXFORD] · forced choice, "why bother with the other domain" · `03_FourierTransforms` — "Convolution theorem" / "2D convolution theorem example" · **SERVED 11-26**
You need to convolve a large image with a large kernel.
**Which domain, and what decides it?**
> Frequency. Spatial convolution costs roughly (image pixels × kernel pixels); in frequency it is **two transforms, one elementwise multiply, one inverse transform**. The crossover is kernel size: tiny kernels are cheaper convolved directly, large ones are far cheaper multiplied. **The theorem is not just an identity, it is a performance decision** — and saying which way it goes *and why* is the mechanism.

### QB-CV-0021 · 🔒 **RESERVED — mock #3 item 1; do not serve before the mock is posted** · [OXFORD] · interview-style, the four-deck chain · `03_FourierTransforms` — "Observation 1", **slide 3** · **✅ VERIFIED against the PDF 2026-12-11** · not yet asked · **see Corrections at the top**
The deck opens by pointing back: *"From lecture 02: down-sampling leads to aliasing."*
**Tell the whole story across the course in four steps**, naming where each piece comes from.
> **02** states the constraint (Nyquist: sample at ≥ 2× the max frequency, or high content masquerades as low — aliasing). **03** supplies the tool (convolution theorem: a blur *is* a low-pass, so you can delete the offending frequencies before sampling). **07** performs the operation without naming it (stride > 1 **is** subsampling — so stride without a blur aliases). **08** performs it again at a coarser grain (ViT patching is subsampling with stride = patch size, and detail below patch scale is unrecoverable). **One constraint, one tool, two silent applications.** *This is the single most reusable answer in the CV material, and the lecturer draws the first link himself.*

### QB-CV-0022 · [OXFORD] · structural, the ladder · `11_Segmentation` — "Granularity" · not yet asked
The deck lays out a granularity ladder: **image classification → object detection → pixel-level segmentation**, labelled *image-scale*, *localization / spatial (regions)*, and *labelling*.
**(a)** What is the output of each, concretely?
**(b)** Semantic segmentation *"does not differentiate instances, only cares about pixels."* What question can it therefore not answer?
> **(a)** One label for the whole image → a set of boxes with labels → one label per pixel. The axis is **how finely the answer is localised in space**. **(b)** "How many?" Two touching cats are one undifferentiated cat-coloured region, so counting, tracking individuals, or per-object measurement all need **instance** segmentation.

### QB-CV-0023 · 🔒 **RESERVED — mock #3 item 6; do not serve before the mock is posted** · [OXFORD] · mechanism, **and the DL4H link** · `11_Segmentation` — "Evaluation", **slide 5** · **✅ VERIFIED against the PDF 2026-12-11** · not yet asked
The deck: *"Per-class IoU… compare the binary masks of prediction and GT for each class, average over classes."* And then its own warning: ***"IoU is favourable to large objects (harder to intersect small objects)."***
**(a)** Why is overlap harder to achieve on something small? Answer geometrically.
**(b)** Your DL4H course segments a tumour occupying a tiny fraction of the voxels. What does (a) say about reading its score?
> **(a)** IoU is intersection over union, and a fixed boundary error costs a far larger *fraction* of a small object than a large one — a two-pixel miss around a ten-pixel lesion is catastrophic, around a thousand-pixel organ it is noise. **Perimeter-to-area scales against you as objects shrink.** **(b)** A low Dice/IoU on a small tumour may reflect its **size**, not the model's quality — so compare like with like, and never read a single averaged overlap score as "how good is this model". *The DL4H item says Dice survives imbalance where accuracy does not; this one says Dice is still size-biased. Both are true and the pair is the complete answer.*

### QB-CV-0024 · [OXFORD] · mechanism, "what is wasteful" · `11_Segmentation` — "Sliding Window" · not yet asked
The naive approach: *"Slide a window over the whole image. Classify the centre pixel of the window."*
**(a)** Name what is wasted, precisely.
**(b)** What is the fix, and why does it work?
> **(a)** Neighbouring windows overlap almost entirely, so nearly every convolution is **recomputed** for each pixel — the same features are extracted thousands of times. **(b)** Make the network **fully convolutional**: run it once over the whole image and let the conv layers produce a dense output map. It works because convolution is **already sliding** — the redundancy was in the loop around the network, not in the network. *The window never needed to move; the computation already did.*

## Mined 2026-11-23 (D68) — batch 5

*`04_Restoration` is the **fifth deck in the Fourier chain** and the one that shows why the chain has a limit. `20_EthicsPrivacy` turns out to be **FP-4 with stakes** — it recaps the same confusion matrix he has twice swapped, in a case where a false positive is a longer prison sentence. That is the sixth cross-course link, and the most likely thing an examiner opens an ethics question with.*

### QB-CV-0025 · 🔒 **RESERVED — mock #3 item 3; do not serve before the mock is posted** · [OXFORD] · formula-reading, extends the chain · `04_Restoration` — "Modelling Degradation" / "Degradation Model" · not yet asked · **✅ VERIFIED 2026-11-26 (kernel is `d`; corrected)** · **see Corrections at the top**
The deck models an observed image as `g(x,y) = ∬ d(x−u, y−v) f(u,v) du dv + n(x,y)` — i.e. **`g = f ∗ d + n`**: the true image convolved with the kernel `d`, plus noise. *(The deck names the kernel **`d`**; much of the literature calls it `h`. Convolution commutes, so which factor carries the shift does not matter.)*
**(a)** Name each of the four symbols.
**(b)** By the convolution theorem (`03`), `ℱ{g} = ℱ{f}·ℱ{h} + ℱ{n}`. So restoring `f` looks like simple division. **Why is that a trap?**
> **(a)** `g` observed, `f` true scene, `d` the blur kernel, `n` additive noise. **(b)** Because dividing by `ℱ{d}` also divides the **noise** by it — and `ℱ{d}` is near zero at high frequencies, exactly where a blur has destroyed information. Dividing a noise term by something near zero **amplifies it without bound**, so naive inverse filtering returns a picture of amplified noise. *This is the limit of the chain: `03`'s theorem says restoration is division, and `04` says the noise term is why you cannot just do it.*

### QB-CV-0026 · [OXFORD] · definition + "why it matters" · `04_Restoration` — "Degradation Model" (PSF) · not yet asked · **see Corrections at the top**
The deck: *"`d(x,y)` is called the **impulse response** or **point spread function** of the imaging system."* **✅ VERIFIED against the PDF 2026-11-26** — the extraction rendered this symbol as an unreadable glyph and it was transcribed as `h` from convention.
**(a)** What does the name *point spread function* literally describe?
**(b)** Why does knowing `d` decide whether restoration is possible at all?
> **(a)** Feed the system a single point of light and `h` is the blob that comes out — **how a point gets spread.** Since any image is a sum of points, convolving with `h` is the whole degradation. **(b)** Restoration is undoing a known operation; if `d` is unknown you are solving for `f` **and** `d` from one equation (blind deconvolution), which is underdetermined. **Knowing the PSF converts an ill-posed problem into a merely difficult one.**

### QB-CV-0027 · [OXFORD] · assumptions, same family as Naive Bayes · `04_Restoration` — "Degradation Model" · not yet asked
The deck adds its own hedge: *"This is only one way of modelling degradation. Others are possible too."*
**What is this model assuming?** Name two assumptions and say what each buys.
> **Linearity and shift-invariance** (the same blur everywhere, so degradation is a convolution) and **additive, signal-independent noise.** They buy you the convolution theorem and therefore a frequency-domain solution. They fail for **spatially varying blur** (motion in part of the frame, depth-dependent defocus) and for **multiplicative or Poisson noise**, which is what low-light and medical imaging actually have. *Same shape as the Naive Bayes item in IntroML: an assumption that is obviously false, kept because of what it makes computable — and the answer is always what it buys versus where it breaks.*

### QB-CV-0028 · [OXFORD] · **FP-4 re-attack, with stakes** · `20_EthicsPrivacy` — "Case Study: COMPAS" / "Recap: Error Metrics" · not yet asked · **see Corrections at the top**
COMPAS predicts recidivism, and the deck notes its scores **influenced criminal sentences** in New York, Wisconsin, California and Florida.
**(a)** For this classifier, say in plain words what a **false positive** and a **false negative** each mean *to the person*.
**(b)** Which error does a longer sentence follow from, and which denominator is it in?
> **(a)** False positive: predicted to re-offend, **did not** — a person punished for a crime they were never going to commit. False negative: predicted safe, did re-offend. **(b)** The harm from the sentencing decision follows the **false positive**, which sits in precision's denominator (TP+FP, "everything I flagged"). *Third course, same two denominators he swapped twice on D1 — and here naming the wrong one gets the ethics of the case backwards, which is why this is the version worth remembering.*

### QB-CV-0029 · [OXFORD] · interview-style, the impossibility · `20_EthicsPrivacy` — "Case Study: COMPAS" (ProPublica, >7000 people, Broward County) · **SERVED 11-26** · **see Corrections at the top**
ProPublica analysed COMPAS scores for over 7,000 arrests and found the error rates fell differently across groups; the vendor replied that the scores were **calibrated** — a given score meant the same re-offence probability for everyone.
**Both claims were true. How?**
> Because they are **different fairness criteria, and when base rates differ between groups they cannot both hold.** Calibration fixes *what a score means*; equal false-positive rates fix *who bears the cost of being wrong*. Satisfy one and the other must break. **So "is this model fair?" has no answer until you say which definition you mean** — and the choice is a decision about who absorbs the error, which is a question for the people affected, not a hyperparameter. *If an examiner asks one ethics question, it is likely to be this one, and the answer that scores is naming the trade-off rather than picking a side.*

### QB-CV-0030 · 🔒 **RESERVED — mock #3 item 9; do not serve before the mock is posted** · [OXFORD] · mechanism, FP-9 bait · `20_EthicsPrivacy` — "Case Study: COMPAS", **slides 14, 15, 17–18** · **✅ VERIFIED against the PDF 2026-12-11** · **REWRITTEN 2026-12-11 — the old version answered a question this course does not ask; see the note below**
The deck puts the same confusion matrix on screen three times and changes only what it asks of it. **Black defendants:** 990 TN · 805 FP · 532 FN · 1369 TP. **White defendants:** 1139 TN · 349 FP · 461 FN · 505 TP.
Slide 14 reads off: **Error Rate ≈ 36.2%** and **≈ 33.0%** — *"Similar error rates between white and black defendants."*
Slide 15 reads the same table again: **False Positive Rate ≈ 44.9%** and **≈ 23.5%** — ***"Black defendants have 1.9x higher False Positive Rate!"***
Slide 17: ***"Surprising fact: COMPAS gives very different outcomes for white vs black defendants, but it does not use race as an input to the algorithm!"***
**(a)** The error rates are close. The table is identical both times. **So where did the disparity go when you looked at error rate — what can that metric not see?**
**(b)** A defender says: *"it cannot be racially biased — race is not even an input."* The deck gives this answer its own slide title. **What is it, and why does it hold?**
**(c)** *Harder:* which of the two groups is harmed by the **false positive** here, and what does the asymmetry of FP versus FN mean when the output is a sentence?
> **(a)** Error rate is **FP + FN over the total** — it collapses the two kinds of mistake into one number, so a model can move errors **from the FN column to the FP column** and leave the rate almost unchanged. That is exactly what happens: 36.2% vs 33.0% looks like parity, while the **FP rate is 44.9% vs 23.5%**. **The metric cannot see *which* errors it is making, only how many.** *This is the metric-family through-line in its sharpest form — accuracy → precision/recall exists precisely because of this blindness.*
> **(b)** **"No Fairness Through Unawareness"** (slide 18, the deck's own heading): *"Even if a sensitive feature (e.g. race) is not an input to the algorithm, other features (e.g. zip code) may correlate with the sensitive feature."* **Removing the variable does not remove the information** — the model reconstructs it from proxies. So "we did not use race" is not a defence; it is a statement about the input schema, not about behaviour.
> **(c)** A **false positive** is predicted-high-risk for someone who did not reoffend — the harm is a **longer sentence for the wrong person**, and it falls disproportionately on black defendants. FP and FN are not symmetric when the output is a sentence: one costs liberty, the other costs risk. **Choosing a metric is choosing whose error you are willing to tolerate.**
> *Say the sentence "the overall rate hid it, the per-class rate showed it" and the item is answered.*
> **⚠️ Note on the previous version, kept because the error is instructive.** Until 11 Dec this item asked why *"the model isn't biased, it just learns from the data"* is not a defence, and wanted the **label-validity** answer: that *recidivism* is measured as **re-arrest**, so it records policing as much as offending. **That critique is true, famous, and not in this deck.** `20` frames the outcome as *"commit another crime"* (slide 3) and treats it as ground truth; its entire argument is about **error-metric disparity**, not measurement validity. *So the item would have marked him down for giving his own course's answer* — the failure mode this bank exists to avoid, in the one form that does not need quotation marks to do damage. **The label-validity point is still worth knowing and belongs to the ProPublica article the deck cites on every one of these slides — but it is an extension, and is now labelled as one rather than posing as the expected answer.**

## Mined 2026-11-23 (D68, S3) — batch 6: the two decks that were claimed as mined and were not

*`09_VisualizationUnderstanding` and `16_GenerativeModels` are **overlap** decks — they were named in "all 8 overlap decks mined" on 18 Nov and have produced zero items until now. Both are among the most valuable in the course. 09 is **FP-9 pointed at a model**; 16 contains the item that reads the L1/L2 anchor from the other side, which is the **seventh cross-course link**.*

### QB-CV-0031 · [OXFORD] · mechanism, **FP-9 in a mirror** · `09_VisualizationUnderstanding` — "Clever Hans" / "Does the model know what a horse is?" · **SERVED 11-24** · **see Corrections at the top**
The deck tells the story of **Clever Hans** (a German horse, 1895–1916, that appeared to do arithmetic) and then shows a PASCAL VOC horse classifier with high accuracy whose **average** heatmap, over all horse images, is a warm band along the **bottom edge** with its hottest point in the **bottom-left corner** — exactly where a **copyright watermark** sits — and **no horse-shaped structure at all.** *(Figure inspected 2026-11-26. The single-image heatmap is messier, with some warmth on the horse itself; the **average** one is the clean evidence, and it is what `study/figures/qb-cv-0042-horse-heatmap.png` shows.)*
**(a)** What was actually wrong with the Clever Hans conclusion?
**(b)** What does the heatmap say about the classifier?
**(c)** The deck lists explainability as *"an additional tool beyond test set evaluation."* **Why is test accuracy structurally unable to catch this?**
> **(a)** The horse was not computing — it was reading involuntary cues from its trainer, **who did not know he was giving them.** Performance on the task was real; the mechanism was not the one everyone assumed. **(b)** Many horse images in that dataset carry a watermark, so the model learned **the watermark**, not the horse. **(c)** Because the test set is drawn from the **same distribution** as the training set, so the spurious feature is in the test images too — **the shortcut scores exactly as well as the real mechanism.** A held-out set can only catch failures it happens to contain.
> *Say this one out loud: **a number without a mechanism is Clever Hans.** That is FP-9 — his own dominant flag — stated about a model instead of a candidate, which is why it is the version worth remembering.*

### QB-CV-0032 · [OXFORD] · structural, three-way trade-off · `09_VisualizationUnderstanding` — "Taxonomy – Approaches" · not yet asked
The deck splits explainability into **post-hoc analysis**, **transparent models** and **learned explanations**.
**Which costs nothing at training time, and what do you pay instead?** Then name the cost of each of the other two.
> **Post-hoc** is free at training time — the model is already fixed, so there is **no impact on performance**. You pay in scope: the explanations are **local around individual predictions**, so you learn *"why this one"* and not *"what the model does in general."* **Transparent models** build semantics into the mechanism, but need a **task-specific architecture** and can cost performance. **Learned explanations** come out alongside predictions with no post-hoc step, can cost performance, and **might need meta-explanations** — you now have to explain the explainer.
> *The shape to notice: none of the three is free. Each moves the cost to a different place, and naming which place is the answer.*

### QB-CV-0033 · [OXFORD] · **interview-style with a follow-up chain** · `09_VisualizationUnderstanding` — "Explainability" (GDPR Art. 13/14/22) + "Explanations: Recipient" · links to `20_EthicsPrivacy` · not yet asked
The deck lists among explainability's purposes *"it is in the law: (GDPR Art. 13,14,22) the right for explanation"*, and separately insists explanations must **adapt to the recipient** — developers, domain experts, users — and to the **content**: representations, individual predictions, behaviour, examples.
A model you deployed declines loan applications.
**(a)** Who are the recipients, and what content does each need?
**(b)** *Follow-up:* your post-hoc saliency map says which input features mattered. Why might that satisfy a developer and **fail the applicant**?
**(c)** *Follow-up:* connect this to COMPAS.
> **(a)** The **developer** needs representations and behaviour — is the model using the feature I think it is, across the population. The **domain expert** needs individual predictions they can sanity-check against their own judgement. The **applicant** needs a reason that is **actionable and contestable**: what about my case, and what would change it. **(b)** Because saliency answers *where the model looked*, and the applicant is owed *why the decision went against them.* **Saliency shows where, not why** — a highlighted feature is not a reason, and "your postcode mattered" is an explanation that makes things worse rather than better. **(c)** COMPAS is the same gap with the stakes raised: a risk score influenced sentences, and a defendant cannot contest a number whose basis they cannot see. **`20` gives the harm; `09` gives the response — and the response only works if it is aimed at the right recipient.**

### QB-CV-0034 · [OXFORD] · formula-reading · `16_GenerativeModels` — "Autoregressive Models" · not yet asked · **✅ VERIFIED 2026-11-26 (slide 9, exact)**
The deck decomposes an image's likelihood by the chain rule: **`p(x) = Π_i p(x_i | x_1, …, x_{i−1})`**, calls it an **explicit** model, and notes it is the main generative model in NLP.
**(a)** Why is this an *exact* likelihood rather than an approximation or a bound?
**(b)** What does it cost you at sampling time?
> **(a)** Because the chain rule is an **identity** — every joint distribution factorises this way, with no assumption added. So modelling each conditional gives the exact likelihood, which you can maximise directly and, crucially, **evaluate on a test set**. **(b)** Generation is **sequential**: each pixel is conditioned on all the ones before it, so producing one image costs as many forward passes as there are pixels, and none of them can be done in parallel.
> *Pair this with QB-CV-0036: both autoregressive models and diffusion buy quality by spending many passes per sample. Different reason, same bill.*

### QB-CV-0035 · 🔒 **RESERVED — mock #3 item 5; do not serve before the mock is posted** · [OXFORD] · **the seventh cross-course link — the L2 anchor read from the other side** · `16_GenerativeModels` — "Training a diffusion model" · re-attacks FP-6 · not yet asked · **✅ VERIFIED 2026-11-26 (slide 31; network is `f`, corrected)** · **see Corrections at the top**
Diffusion trains with what the deck calls a **"simple L2 loss"**: the slide reads `Loss ‖f(x_t, t) − ε_t‖²₂` over training examples `(x_t, ε_t)`. **✅ VERIFIED against the PDF 2026-11-26** — *the deck names the network **`f`**; the DDPM paper writes `ε_θ`, and this item previously used that symbol as though it were the deck's.*
But the colorization anchor (QB-CV-0014, and FP-6 on the flag sheet) says squared error **fails exactly when the target is ambiguous**, returning the mean of the modes and painting a colour nobody would choose.
**Both statements are true. So why doesn't diffusion suffer the colorization problem?**
> Because the regression target is **not an ambiguous image** — it is **the specific noise sample that was actually added** to make `x_t`. That is one known value, not one draw from a distribution over plausible answers, so **the conditional mean is the right thing to return.** The multimodality has not gone away; it lives in the **iteration**. Each reverse step is a small, nearly single-peaked correction, and the many plausible final images come from the chain of fresh samples (`z ~ N(0,I)` injected at each step), not from any one regression target.
> **So the rule was never "L2 is bad."** It is: **L2 returns the conditional mean, which is correct precisely when the target is single-peaked.** Diffusion *engineered its target to be single-peaked*; colorization did not. **Same principle, opposite verdict** — and being able to say that is the difference between having memorised the anchor and understanding it.

### QB-CV-0036 · [OXFORD] · structural, "name the axis" · `16_GenerativeModels` — "Sampling from a diffusion model", slide 32 / "Latent diffusion" · **✅ VERIFIED against the PDF 2026-11-27** · not yet asked · **see Corrections at the top**
The sampling loop runs `for t = T, …, 1`, and the deck states plainly: *"Evaluate diffusion model T times to generate one sample."* It then offers **latent diffusion** — compress the image first with a VQ-VAE and diffuse in a `3 × H × W` latent space — as the way to make it **cheaper**.
**Which cost does latent diffusion reduce, and which does it leave untouched?**
> It reduces the **cost per evaluation**: each of the T passes now runs on a small latent grid instead of full-resolution pixels. It does **not reduce T**, so the number of **sequential, un-parallelisable steps is unchanged** — the latency floor is still T model calls deep.
> *"It's faster" is the FP-9 answer here. **Name which axis the trick moves**, and say which one it does not.*

### QB-CV-0037 · [OXFORD] · mechanism + the deck's own picture · `16_GenerativeModels` — "Evaluation" / "Fréchet Distance" / "FID" · not yet asked · **✅ VERIFIED 2026-11-27 (slides 43–45; every quoted line exact)**
The deck: *"Evaluation of explicit generative models is easy — measure `log p(x)` on a test set; whichever model has higher probability wins. Evaluation of implicit models is very difficult: we can only sample from the model, and we do not know how to measure the quality/probability of a sample."*
**(a)** Say why likelihood is simply unavailable for a GAN.
**(b)** The deck's picture for Fréchet distance: *a dog and its owner walk separate paths, can only go forward, and the distance is the **shortest leash** that lets both finish.* In **FID**, what two things are on the two paths?
**(c)** Why is asking people which images they prefer not the fallback?
> **(a)** A GAN gives you a **sampler, not a density**. There is no tractable `p(x)` to evaluate, so there is nothing to measure on a test set — the thing the explicit models are scored on does not exist. **(b)** Two **distributions**, not two images: real images and generated images, each summarised by Inception features. The leash measures how far apart the two *paths* stay, so FID scores **the population you generate**, not any individual sample. **(c)** Because preference is **vague and confounded** — it mixes realism with faithfulness to the prompt — and it does not scale or give you a signal you can optimise against.
> *This is the metric-choice family one more time: accuracy, then precision/recall, then Dice, then IoU, now FID. **Every one of them exists because the previous one could not see something.** Being able to say what a metric cannot see is the answer that scores.*

## Mined 2026-11-24 (D69, S3) — batch 7: the deck that gives FP-2 a handle

*Mined because verifying `ANCHORS-CV.md` against the flag table showed its headline claim — "seven of the nine flags have a CV handle" — was **false when written**: FP-2 (cosine vs Euclidean) appeared nowhere in it, and had fallen through silently rather than being named as an omission. `05_MatchingIndexingSearch` turns out to hold the best possible handle for it, because **the lecturer makes the text-retrieval link himself.** Doing the work made the claim true rather than editing the number down.*

### QB-CV-0038 · 🔒 **RESERVED — mock #3 item 4; do not serve before the mock is posted** · [OXFORD] · **FP-2 re-attack — and the lecturer's own framing** · `05_MatchingIndexingSearch` — "Bag of Visual Words", **slide 50** · **✅ VERIFIED against the PDF 2026-12-11** · not yet asked
The deck builds a global image descriptor: run SIFT over a large dataset, **K-means the descriptors into K "classes"**, then describe an image by a **histogram of which feature classes it contains**. Then, in its own words:
> *"When computing the histogram, it does not matter where each feature comes from in the image. **This is similar to classic text-based retrieval systems: count how often each word appears in a document.** Documents on similar topics have similar statistics."* And: *"With large K **(and a large dataset)** the image descriptor is usually **sparse** (i.e. most entries are 0)."* Then, immediately after: *"Sparse vectors can be stored and compared efficiently: only store/compare non-zero elements."*
**(a)** A richly-textured photo yields far more keypoints than a plain one, so its histogram counts are larger across the board. Under **Euclidean** distance, what ends up deciding retrieval?
**(b)** What does **cosine** similarity change, and which quantity does it remove from the decision?
**(c)** What does the sparsity remark add to the argument?
> **(a)** The **total number of detected features** — i.e. how textured the image is. A dense image sits far from everything in Euclidean terms regardless of *what* it contains, exactly as a long document does. **(b)** Cosine compares **direction only**: the *mix* of visual words, normalised by magnitude. It removes **count** — the one quantity you do not want deciding whether two images show the same thing. **(c)** **The deck's own answer is efficiency** — its very next bullet says sparse vectors are cheap to store and compare, because you only touch non-zero entries. **Say that first; it is what the slide argues.** *Then the point worth adding:* most entries are zero, and **two images sharing a zero is not evidence they are alike** — the dot product only sums over visual words that actually co-occur, so cosine scores agreement on what is *present* rather than on a vast shared absence. **Both answers are correct and the deck only makes the first.**
> *This is FP-2 exactly — his IntroML flag was cosine-vs-Euclidean on **text documents**, and the deck says BoW **is** classic text retrieval. So the transfer is the lecturer's, not an analogy, which makes it examinable rather than merely true. **Eighth cross-course link, and the cleanest: same model, new domain.***

### QB-CV-0039 · 🔒 **RESERVED — mock #3 item 8; do not serve before the mock is posted** · [OXFORD] · mechanism, cross-course · `05_MatchingIndexingSearch` — "SIFT Descriptor", **slides 42–43** (**the same slide also appears in `17_RepresentationLearning`, so it is repeated material and likelier to be examined**) · **✅ VERIFIED against the PDF 2026-12-11** · not yet asked
The deck: edge directions are *"invariant to brightness changes, **equivariant to rotation**"* — and then the very next step is *"**rotate all edges so that the global orientation is 'up'**."*
**(a)** What does *equivariant to rotation* mean for this descriptor, as distinct from *invariant*?
**(b)** What does the rotate-to-'up' step accomplish, and what is that manoeuvre called in general?
**(c)** Name the DL4H operation that achieves the same end by the opposite route.
> **(a)** Rotate the image and the descriptor's contents **rotate correspondingly** — the response is predictable, not unchanged. Invariant would mean *identical*. **(b)** By always measuring from the patch's own dominant orientation, two rotated copies of the same patch produce the **same** descriptor: it **converts equivariance into invariance**, by **canonicalisation** — align to a reference frame, then describe. **(c)** **Global average pooling.** A conv feature map is equivariant to translation; averaging it to one number per channel makes it invariant.
> *Two courses, one goal, two routes: **average the equivariant thing away, or align to a canonical frame first.** Being able to name both is a much better answer than defining equivariance.*

### QB-CV-0040 · [OXFORD] · structural, "why this shape" · `05_MatchingIndexingSearch` — "SIFT Descriptor" (the 128) · not yet asked · **✅ VERIFIED 2026-11-26 (4x4=16, 8 directions, 128-d: all verbatim)**
SIFT splits the neighbourhood into **4×4 = 16 regions**, computes an **8-direction** edge histogram in each, and concatenates: a **128-dimensional** vector.
**Why a grid of local histograms rather than one histogram over the whole patch?**
> Because a single histogram over the patch throws away **where inside the patch** each edge direction sits — two quite different structures with the same edge statistics would be indistinguishable. The 4×4 grid **keeps coarse spatial layout**; the histogram inside each cell **tolerates small shifts** of an edge within that cell. **So the grid buys discriminative power and the per-cell histogram buys tolerance, and 128 is where that trade was struck.** *Say the trade, not the number.*

### QB-CV-0041 · 🔒 **RESERVED — mock #3 item 10; do not serve before the mock is posted** · [OXFORD] · **interview-style with a follow-up chain** · `05_MatchingIndexingSearch` — "Feature Matching", **slide 44** · **✅ VERIFIED against the PDF 2026-12-11** · not yet asked
Brute-force matching: *"for each descriptor in the first image, return the one with the lowest distance (e.g. Euclidean distance); sort all matches by their distance and take the top N."* Then: *"check if matches are consistent with a transformation, e.g. homography. **This is geometric verification.**"*
**(a)** The top-N matches are the closest in appearance. Why is that not enough?
**(b)** *Follow-up:* could a better descriptor fix it?
**(c)** *Follow-up:* so what is geometric verification actually supplying?
> **(a)** Because a descriptor sees only a **local patch**, and real scenes are full of **repeated structure** — windows on a facade, bricks, leaves. The nearest descriptor can be the **wrong instance of a correct-looking pattern**, and its distance will be genuinely small. **(b)** **No.** The ambiguity is in the image, not in the descriptor: the patches really do look the same, so no amount of descriptor quality distinguishes them. *That is the point worth making out loud.* **(c)** A **global constraint**. Correct matches must all agree on **one** transformation; wrong ones have no reason to agree with each other. So it is **evidence of a different kind, not more of the same kind.**
> *Same family as Clever Hans: every individual score was fine and the mechanism was still wrong, and the fix was an independent check rather than a better number.*

## Mined 2026-11-26 (D71, S3) — batch 8: the first picture question of the CV campaign

*`study/figures/` now exists. Picture questions are a listed §3 format that had never once been used in the CV era, and they are plausibly the format most likely to get a reply from someone long silent: a ten-second look rather than a paragraph. The figure below was pulled from the real PDF, **rendered, looked at, and cropped so the slide's own answer line is not visible.***

### QB-CV-0042 · [OXFORD] · **picture question — FP-9, the dominant flag** · `09_VisualizationUnderstanding` — "Does the model know what a horse is?", slide 9 · **✅ VERIFIED against the PDF 2026-11-26, figure rendered and inspected** · **SERVED 11-27** · **see Corrections at the top**
**Figure:** `study/figures/qb-cv-0042-horse-heatmap.png` — the slide's three panels (input · heatmap for "horse" · average heatmap over all horse images), **cropped above the deck's own answer line.** Send with `SendUserFile`.
The classifier scores **high accuracy** on this dataset. The deck asks: *"Evaluation accuracy is high — does that mean yes?"*
**(a)** Look at the **third** panel — the average heatmap across *all* horse images. Describe where the model is looking. What is **not** there?
**(b)** Now look at the bottom-left of the input image. What is sitting there?
**(c)** So what has the model actually learned, and **why did the test set fail to catch it?**
> **(a)** The attention is a warm band along the **bottom edge**, with its hottest point in the **bottom-left corner**. Averaged over the whole class there is **no horse-shaped structure at all** — whatever the model keys on is not the animal. **(b)** A **copyright watermark** (*"© Lothar Lenz / www.pferdefoto-archiv.de"*), in small grey text. Many images in this dataset carry one. **(c)** It learned **the watermark**. And the test set cannot catch it because the test images are drawn from **the same distribution** — they carry the watermark too — so **the shortcut scores exactly as well as the real mechanism would.** A held-out set only catches failures that the held-out set happens to contain.
> *This is **FP-9 pointed at a model**, and the picture is doing the work: the accuracy number cannot show you this, and the average heatmap can. **A number without a mechanism is Clever Hans** — the deck opens with that horse too, the one that appeared to do arithmetic while reading its trainer's unconscious cues.*

## Mined 2026-11-28 (D73) — batch 9: `10_ObjectDetection` closes the metric-choice family

*The metric through-line has run the whole course — accuracy, precision/recall, Dice, IoU, FID. `10` supplies its keystone, and the deck states it in its own words: **"AP is an average, average, average precision."** Each of those averages removes one arbitrary choice, which is the general shape of why any metric exists. Every formula below is **✅ verified against the PDF 2026-11-28**; the cache had mangled the IoU ratio into `Area( Area( GT GT ∩ ∪ Pred Pred ) )`.*

### QB-CV-0043 · [OXFORD] · **FP-4 re-attack, third setting** · `10_ObjectDetection` — "Intersection over Union", slide 16 · **✅ VERIFIED 2026-11-28** · not yet asked
The deck: **`IoU = Area(GT ∩ Pred) / Area(GT ∪ Pred)`**, which *"is 1 for perfect overlap and 0 for no overlap"*, and then — *"often: threshold (e.g. 50% IoU)"*.
**(a)** In classification you were handed TP, FP and FN. In detection, where do they come from?
**(b)** So what job is the IoU threshold doing that IoU-as-a-score is not?
**(c)** Precision and recall are unchanged here: `TP/(TP+FP)` and `TP/(TP+FN)`. What has changed underneath them?
> **(a)** You have to **manufacture** them. A detector outputs boxes with confidences, not labels, so something must decide whether a predicted box *is* the ground-truth box — and that something is **IoU against a threshold.** **(b)** IoU as a score measures how good a box is; **the threshold converts a continuous overlap into a binary verdict**, and only then does a "true positive" exist at all. **(c)** **The denominators are the same; what counts as a TP has become a choice.** At 50% IoU a loose box is a hit, at 90% it is a miss *and* a false alarm — the same detector, the same image, different numbers.
> *Third course, same two denominators — and the sharpest version yet, because here you can change the score without touching the model. **Say the denominator, then say what defines a TP.***

### QB-CV-0044 · [OXFORD] · structural, **the keystone of the whole metric through-line** · `10_ObjectDetection` — "Average Precision" / "Overall Precision", slides 23–25 · **✅ VERIFIED 2026-11-28** · not yet asked
The deck builds up and then says it outright: ***"AP is an average, average, average precision."***
Its three steps: **AP** is the *area under the precision–recall curve*; then `AP(class) = (1/#thresholds) · Σ_{iou} AP(class, iou)`; then `AP = (1/#classes) · Σ_{class} AP(class)`.
**Each average removes one arbitrary choice. Name all three.**
> **1.** Area under the PR curve removes the **confidence threshold** — you no longer report a number that depends on where you set the detector's knob. **2.** Averaging over IoU thresholds removes the **IoU threshold** — no longer a number that depends on how tight you demanded the boxes be. **3.** Averaging over classes removes **which class you happened to look at** — no longer a number dominated by the easy category.
> *This is the whole metric through-line in one slide. **A metric is a number you are willing to be judged by, so every step here deletes a knob the reporter could otherwise have turned.** Accuracy was blind to imbalance; precision and recall split the errors but depend on a threshold; AP integrates the thresholds away. **Being able to say what each averaging buys is a far better answer than reciting "mean average precision."*** (The deck calls the final quantity **AP**; most of the literature calls it **mAP**.)

### QB-CV-0045 · [OXFORD] · mechanism, "why the extra step" · `10_ObjectDetection` — "Multiple Objects", slide 20 · **✅ VERIFIED 2026-11-28** · not yet asked
The deck's evaluation procedure, per class: *"For each GT box, find the best match in the predictions (IoU) and score it. **Remove this box from predictions.** Continue with next GT box."*
**Why the removal step?** What goes wrong without it?
> Without removal, **one excellent prediction could be matched to several ground-truth boxes**, each time counting as a true positive — so a detector that found one object well would score as though it had found three. Removing the matched prediction enforces **one prediction per ground-truth box**, which is what makes TP, FP and FN add up to something meaningful. *Note also that the procedure is **greedy and order-dependent**: it takes the best match for each GT box in turn, not the globally optimal assignment.*
> *The shape worth keeping: **an evaluation protocol is not neutral bookkeeping — it encodes a decision about what counts as success**, and the one-line step that looks like housekeeping is usually the one carrying the decision.*

### QB-CV-0046 · [OXFORD] · forced-choice direction · `10_ObjectDetection` — "Precision Recall Curves", slide 22 · **✅ VERIFIED 2026-11-28** · not yet asked
A detector gives every box a **confidence**. You sweep the confidence threshold.
**Lower the threshold. Which of precision and recall goes up, which goes down — and why?** Then say it for raising the threshold.
> **Lower threshold → more boxes reported → recall UP, precision DOWN.** You catch more of what is really there (recall's denominator TP+FN is fixed, and TP rises), but you also emit many wrong boxes (precision's denominator TP+FP grows faster than TP). **Raise it → fewer boxes, more likely correct → precision UP, recall DOWN.**
> *The deck's own wording: *"lower confidence threshold gives us more objects but many will be wrong (high recall, low precision)."* **The knob does not improve the detector — it only slides you along a curve the detector already fixed.** That is why the honest summary is the area under it, not a point on it.*

## Mined 2026-11-30 (D75) — batch 10: `19_VisionLanguage`, and a slide that cannot be mined from text at all

*Slide 40 is **the word "CLIP", a citation, and a figure** — nothing else. The cache therefore contains none of it, which is the clearest case yet for the rule that the cache is not the source: **the only way to mine this deck was to render the page and look at it.** Doing so produced the ninth cross-course link, four items, and a second picture question.*

### QB-CV-0047 · [OXFORD] · **picture question — FP-2 re-attack** · `19_VisionLanguage` — "CLIP", slide 40 (Radford et al. 2021) · **✅ VERIFIED — figure rendered and inspected 2026-11-30** · not yet asked
**Figure:** `study/figures/qb-cv-0047-clip.png` — the slide's three panels, sent whole (it states no answer, so no crop is needed). Send with the image **inline in the email body**.
Panel (1) *Contrastive pre-training*: a **Text Encoder** turns captions into `T₁…T_N`, an **Image Encoder** turns images into `I₁…I_N`, and the grid holds every pairing `Iᵢ·Tⱼ`. **The diagonal is shaded and the rest is not.**
**(a)** What makes the diagonal special — what do those `N` cells have in common?
**(b)** So what are the other `N² − N` cells being used as, and why is that a good deal?
**(c)** The cells are **dot products**. Which earlier idea in this course does that make CLIP's similarity?
> **(a)** They are the **true pairs** — image `i` with *its own* caption. **(b)** Every off-diagonal cell is a **negative**: image `i` against someone else's caption. So one batch of `N` pairs yields `N` positives and **`N² − N` negatives at no extra labelling cost** — the supervision is the pairing itself, which is why it can train on captions scraped from the web rather than a labelled dataset. **(c)** It is a **similarity in an embedding space** — the same object as the Bag-of-Visual-Words retrieval in `05`, where *direction, not magnitude* is what should decide. (CLIP normalises the embeddings, so the dot product **is** cosine.)
> *Ninth cross-course link: `05` recast retrieval as nearest-in-embedding, and CLIP recasts **classification** as the same thing.*

### QB-CV-0048 · [OXFORD] · mechanism, "what does this buy" · `19_VisionLanguage` — "CLIP", slide 40 panels (2) and (3) · **✅ VERIFIED 2026-11-30** · not yet asked
Panel (2) takes the label list — *plane, car, dog, bird* — through **"A photo of a {object}."** into the Text Encoder, giving `T₁…T_N`. Panel (3) embeds one image as `I₁`, scores `I₁·Tⱼ` against each, and returns the best.
**(a)** A normal classifier ends in a layer with one output per class. What has replaced that here?
**(b)** So what can you do at test time that you could not do with the normal classifier?
> **(a)** The classifier head is gone. The class is represented by **the embedding of a sentence describing it**, and prediction is **nearest-neighbour against those sentence embeddings.** **(b)** **Change the classes without retraining anything** — write a new list of names, embed them, and the model classifies into categories it was never trained on. *That is what "zero-shot" means here, and the structural reason is that the class now lives in the **input** space rather than in the weights.*
> *Say the relocation, not the label: **the class moved out of the network and into a sentence.***

### QB-CV-0049 · [OXFORD] · "why this detail" · `19_VisionLanguage` — "CLIP", slide 40 panel (2) · **✅ VERIFIED 2026-11-30** · not yet asked
Panel (2) does not embed the bare word `dog`. It embeds **"A photo of a `dog`."**
**Why the sentence template rather than the word?**
> Because the Text Encoder was trained on **captions**, not on isolated nouns, so a bare word sits outside the distribution it learned. Wrapping it in a caption-shaped sentence puts the class **back into the distribution the encoder understands**, and the embedding lands where comparable image embeddings actually are.
> *The general shape, worth saying out loud: **a model's input distribution is part of its interface.** Feeding it something structurally unlike its training data degrades it even when the content is right — and the fix costs nothing.*

### QB-CV-0050 · [OXFORD] · links the metric family to Clever Hans · `19_VisionLanguage` — "Visual Grounding", slide 41 · **✅ VERIFIED 2026-11-30** · not yet asked
The deck lists two ways to ground language in an image — *"Region as Text"* (write coordinates into the sentence: `"A cat [10, 25, 204, 400] on a chair [120, 359, 200, 300]"`) and *"Region as Embedding"* (learn special embeddings for regions) — then gives the reason: ***"Increases trust, allows verification beyond metrics."***
**What does "verification beyond metrics" mean here, and why would you want it?**
> A metric gives you **one number over a test set**, and this course has shown repeatedly that a number cannot tell you *why* it is high — the horse classifier in `09` scored well off a **copyright watermark**. **Grounding makes the model say *where* it is looking as part of its answer**, so a wrong reason becomes visible on a single example rather than invisible behind a good average.
> *This closes a loop the course opened twice. The metric family says **pick the metric by what it cannot see**; Clever Hans says **a number without a mechanism is worthless**; grounding is the constructive answer to both — **stop asking the metric to carry the explanation, and make the model emit one.***

## Mined 2026-11-30 (D75, S2) — batch 11: `03_FourierTransforms` again, because "mined" had meant "mined the prose"

*Deck `03` was mined on 21 Nov and marked done. Applying the new under-20-words rule retroactively found **six titled concept-figures in it that no text pass could see** — including magnitude-versus-phase, one of the most examinable facts in Fourier analysis. **The deck states its own answers on three of them**, so these are forced-choice direction items, his strongest format, written from the lecturer's own words.*

### QB-CV-0051 · [OXFORD] · **forced-choice direction ×2 — the deck's own answers** · `03_FourierTransforms` — "Examples – Image Transformations", slides 23–24 · **✅ VERIFIED 2026-11-30** · not yet asked
Two slides, each posing its own question over an image/magnitude pair.
**(a)** *"What happens when we **scale** the image?"* — what happens to the magnitude spectrum, and which direction?
**(b)** *"What happens when we **rotate** the image?"*
> **(a)** The deck's answer: **"inverse effect for the magnitude."** Make the image **bigger** and its spectrum gets **smaller/more compact** — stretching in space compresses in frequency, and vice versa. *Intuition: a feature spread over more pixels varies more slowly, which is a lower frequency.* **(b)** The deck's answer: **"rotates the same way."** Rotation is the one that does **not** invert.
> *Both are one-word answers and both are directions, which is exactly the shape that catches FP-5. **Scale inverts, rotation does not** — and knowing which of two similar-looking transforms flips is worth more than being able to define either.*

### QB-CV-0052 · [OXFORD] · forced-choice direction, reading a spectrum · `03_FourierTransforms` — "Interpreting DFTs", slides 28–29 · **✅ VERIFIED 2026-11-30** · **SERVED 12-11 — part (b) only** *(the horizontal-stripes direction; (a) held back as the duller half)* · **see Corrections at the top**
The deck gives two reading rules. Slide 29: *"Away from the centre: high-frequency details. Close to the centre: low frequencies."* Slide 28 pairs an image of **horizontal lines** with its magnitude, annotated *"horizontal (!) lines → vertical (!) lines"*.
**(a)** A spectrum with almost all its energy packed near the centre — what does the image look like?
**(b)** An image of horizontal stripes produces what in the magnitude image, and why the exclamation marks?
> **(a)** **Smooth / blurry.** Little energy away from the centre means little high-frequency content, so no sharp edges or fine texture. **(b)** A **vertical** streak. The exclamation marks flag the thing people get backwards: **the spectrum is rotated 90° relative to the structure**, because horizontal stripes vary *vertically* — you walk down the image to cross them — and frequency measures the direction of **variation**, not the direction the lines point.
> *Say "the direction of variation", not "the direction of the lines". That one phrase is the whole item.*

### QB-CV-0053 · [OXFORD] · **picture question** · `03_FourierTransforms` — "Real Images", slide 26 · **✅ VERIFIED — figure rendered and inspected 2026-11-30** · **SERVED 12-08 — part (a); answer to (b) sent 12-11, unprompted** *(header still carried the unserved sentinel three days after it went out — the ledger knew, the bank did not)*
**Figure:** `study/figures/qb-cv-0053-magnitude-phase.png` — the slide shows one photo and its two spectral components side by side, labelled **image · magnitude · phase**. Send inline. *(The slide gives no answer, so no crop is needed — and note it states nothing in text at all, which is why this was missed for nine days.)*
**(a)** The magnitude panel is mostly dark with a bright centre and a faint cross. The phase panel looks like structured noise. **Which of the two would you rather keep, if you had to reconstruct the photo from one of them?**
**(b)** Say why, in terms of what each one encodes.
> **(a)** **The phase.** Reconstructing from magnitude alone gives an unrecognisable mess; reconstructing from phase alone (with flat magnitude) still shows the scene's edges and layout. **(b)** Magnitude says **how much** of each frequency is present — the overall energy distribution, which is broadly similar across natural photographs. Phase says **where** those frequencies sit relative to one another, and **alignment is what makes an edge**: structure lives in the phase.
> *Worth having because it is counter-intuitive — the magnitude panel is the one that **looks** informative, and it is the one you could throw away.*

### QB-CV-0054 · [OXFORD] · applied, "why does this work" · `03_FourierTransforms` — "Removing periodic patterns", slide 36 · **✅ VERIFIED 2026-11-30** · not yet asked · **see Corrections at the top**
The deck takes a **lunar orbital image from 1966** marred by scanning **join lines**, shows its magnitude image, **removes isolated peaks** from the spectrum, and transforms back: *"join lines removed."*
**(a)** Why do the join lines show up as a few **isolated peaks** rather than being spread through the spectrum?
**(b)** So why can a blur not do this job?
> **(a)** Because they are **periodic** — a repeating pattern at one spatial frequency, and the Fourier transform puts all the energy of a single frequency into a single location. **Regular structure is compact in frequency precisely because it is spread out in space.** **(b)** A blur is a **low-pass**: it removes everything above a cutoff, so it would take the join lines out only by also taking out every genuine fine detail of the lunar surface. **Peak removal is surgical because the artefact is isolated in frequency** — you delete the few bins that are the artefact and keep everything else.
> *This is the chain's best advertisement: the frequency domain is not just a different view, it is the domain where **this particular problem is easy** — and the reason is that the artefact is periodic.*

## Mined 2026-11-30 (D75, S3) — batch 12: `09`'s saliency methods, which the prose pass left behind

*I mined `09` on 23 Nov and took **Clever Hans** and the taxonomy. I left the techniques — and the deck's sustained, cited critique of them, which is better than anything I would have written from assumption. All four below are **✅ VERIFIED against the PDF 2026-11-30**, and the random-init figure was rendered and inspected.*

### QB-CV-0055 · [OXFORD] · mechanism + what a control proves · `09_VisualizationUnderstanding` — "Black-Box Visualisations" / "Occlusion Method", slides 28–31 · **✅ VERIFIED 2026-11-30** · not yet asked
The deck: *"No access to the model itself, observe only input/output… **Occlude a part of the image and measure the change in response. The bigger the change, the more important the occluded region was.** Measure the change in target/predicted class probability."* (Zeiler & Fergus)
It then runs the same method on a trained **ResNet50** and **ResNet18** (both say *"Dingo"*), and on a **randomly initialised ResNet18**, which says *"spiny lobster"*.
**(a)** Why is occlusion called **black-box** — what does it never touch?
**(b)** The random-init run is a **control**. What would it have meant if that map had looked clean and object-shaped?
> **(a)** The weights. It only perturbs **inputs** and watches **outputs**, so it works on anything you can query — including a model you did not train and cannot see inside. The price is cost: one forward pass per occluded position. **(b)** It would have meant **the map is a property of the method, not of the model** — that the procedure manufactures plausible-looking structure regardless of whether anything was learned, so a convincing heatmap would be no evidence at all. *(Here the control passes: the random-init map is near-uniformly dark with one isolated hot cell, and the label is nonsense.)*
> **The transferable move: before believing an explanation method, run it on a model that knows nothing and check that it says nothing.**

### QB-CV-0056 · [OXFORD] · compare, "what does each one need" · `09_VisualizationUnderstanding` — "White-Box Visualisations", slide 33 · **✅ VERIFIED 2026-11-30** · not yet asked
The gradient method: *"we **do** have access to the weights and computations inside the model… use the gradient magnitude `∇ₓ f(x)`"*, glossed by the deck as **"in which direction does the input need to change to affect the output the most."**
**(a)** What does the gradient method need that occlusion does not, and what does it get in return?
**(b)** Both produce a heatmap over pixels. Are they measuring the same thing?
> **(a)** It needs **the inside of the model** — weights and a backward pass — and in return it is **one pass instead of hundreds**, at full pixel resolution rather than the coarse grid occlusion gives you. **(b)** **No.** The gradient is a **local, infinitesimal** sensitivity: how the score moves for a *tiny* change at this exact input. Occlusion is a **large, finite** intervention: what happens when a whole region is actually removed. *A pixel can have a near-zero gradient and still be indispensable — if the score has saturated, nudging it changes nothing while deleting it changes everything.*
> *Say which question each one answers. "They both show importance" is the FP-9 answer.*

### QB-CV-0057 · [OXFORD] · mechanism, "why the extra step" · `09_VisualizationUnderstanding` — "ROAR: Remove and Retrain", slide 39 · **✅ VERIFIED 2026-11-30** · not yet asked
**ROAR** benchmarks an attribution method: *"run your attribution method on the train & test set. For each image, sort all pixels by attribution. Delete X% of most important pixels. **Retrain your network on this new data.** Measure performance change."* The deck gives its reason in one line: *"need for re-training: **images look very different after deletion**."*
**Why is retraining essential? What would you be measuring without it?**
> **Distribution shift, not attribution quality.** Delete 50% of pixels and the images no longer resemble anything the network was trained on, so accuracy collapses **whichever** pixels you removed — the drop would measure how alien the images became, not how important those pixels were. Retraining lets the model adapt to the new look, so what remains is **whether the information it needed is still there.**
> *This is the metric family arriving one level up: **ROAR is a metric for explanations**, and it earns its keep by removing a confound the obvious version cannot see. Same question as always — what can this measurement not distinguish?*

### QB-CV-0058 · [OXFORD] · **interview-style with a follow-up chain — the deck's own verdict** · `09_VisualizationUnderstanding` — "ROAR", slide 41 (Hooker et al., 2019) · **✅ VERIFIED 2026-11-30** · not yet asked
The deck states the benchmark's result plainly: ***"Gradient Image works even slightly worse than randomly deleting pixels."*** And the fix: *"ensemble approaches are much better: **average the gradients over many small perturbations** (add noise to the image)."*
**(a)** Say what "worse than random" means for the gradient saliency map, as bluntly as you can.
**(b)** *Follow-up:* the maps still **look** like the object. How do you square that with the result?
**(c)** *Follow-up:* why would averaging over noisy copies help?
> **(a)** The pixels it ranks most important are **no more load-bearing than pixels picked at random** — so as a guide to what the model actually uses, the plain gradient map carries essentially no information. **(b)** **Looking right is not the test.** A map that traces the object agrees with *your* prior about what matters; ROAR asks the model, and the model disagrees. *The map was being validated by whether a human found it plausible — which is exactly how a method survives being useless.* **(c)** Because a single gradient is a **knife-edge local** quantity, sensitive to the exact point and to noise in the loss surface. Averaging over many small perturbations asks *"what matters in this **neighbourhood**"* instead of *"at this one point"*, which is a more stable and more honest question.
> *This is the course's deepest version of its own recurring theme. Clever Hans says **a number without a mechanism is worthless**; ROAR says **an explanation without a benchmark is worthless too** — and your own slides show the most popular one failing.*

### QB-CV-0059 · [OXFORD] · **cross-deck link — the same construction twice** (within CV: `05` ↔ `10`, so *not* one of the nine cross-course links) · `10_ObjectDetection` — "Pedestrian Detection" (Dalal & Triggs, CVPR 2005), slides 9–10 · **✅ VERIFIED 2026-12-01** · not yet asked
The deck's pre-deep-learning detector: *"Objective: detect standing people • Sliding window classifier • Train a **binary SVM** classifier: person or not • **Histogram of Oriented Gradients (HOG)** feature"* — and the feature itself: *"split into **8x8 px patches**, per patch: **histogram of gradient directions**."*
**(a)** State HOG's construction in one sentence.
**(b)** You have already met this construction in this course under a different name. Where — and what is *different* about it?
> **(a)** Cut the window into a grid of 8×8-pixel patches, build a **histogram of gradient directions** inside each patch, and concatenate them.
> **(b)** **SIFT** (QB-CV-0040): a 4×4 grid of regions, an 8-direction edge histogram in each, concatenated to 128-d. The *construction is the same idea* — local orientation histograms on a spatial grid, which buys discriminative power from the grid and shift-tolerance from the histograms. What differs is **what is being described, and therefore which invariances you want**:
> · SIFT describes a **small neighbourhood around a detected keypoint**, in order to **match it** to the same physical point in another image — so it is deliberately made **scale- and rotation-invariant**.
> · HOG describes a **whole sliding window in a fixed upright orientation**, in order to have an SVM answer **person / not-person** — so it must *not* be rotation-invariant. An upright person is the thing you are detecting; the same gradients rotated 90° are a different answer.
> **The transferable point: invariance is not a virtue in itself. It is chosen per task — you build in invariance to exactly the transformations that should not change your answer, and no others.**

### QB-CV-0060 · [OXFORD] · **formula-reading, "what is each symbol for"** · `10_ObjectDetection` — "Multi-task loss", slide 45 · **✅ VERIFIED 2026-12-01** · not yet asked · **see Corrections at the top**
The deck gives the detector's training objective as
> **L(y, P, b, b̂) = −log P(y) + λ · 𝕀[y ≥ 1] · L_reg(b, b̂)**

labelling the first term **"softmax loss"** and the second **"regression loss"**. Here *y* is the true class, *P(y)* the predicted probability of it, *b* the predicted box and *b̂* the ground-truth box.
**(a)** What is each of the two terms doing?
**(b)** What does **𝕀[y ≥ 1]** do, and why can it not be left out?
**(c)** What does **λ** control?
> **(a)** First term: ordinary **cross-entropy on the class** — *what is it?* Second term: a **box-regression penalty** between the predicted and the true box — *where is it?* One network, two jobs, one scalar objective; hence "multi-task".
> **(b)** The classes are indexed with **y = 0 meaning background**, so **𝕀[y ≥ 1] is 1 only when the proposal actually contains an object** and 0 otherwise. It switches the regression term **off for background proposals**. It cannot be left out because a background proposal **has no ground-truth box b̂** — the regression target is simply undefined, so without the indicator you would be training the box head against meaningless targets. And the damage would not be marginal: of the ~2000 proposals per image, the overwhelming majority are background, so the undefined cases would *dominate* the term.
> **(c)** The **exchange rate between the two jobs** — how much a localisation error is worth relative to a classification error. One number buys you "is it more important to know what, or where".
> *Two things to say out loud in an oral: the indicator is a **mask, not a weight** (it removes, it does not discount), and the reason it is needed is about **the target being undefined**, not about tuning.*

### QB-CV-0061 · [OXFORD] · mechanism, "why the extra step" · `10_ObjectDetection` — "R-CNN" slide 37, "RoIPool Operation" slide 43 · **✅ VERIFIED 2026-12-01** · not yet asked
R-CNN, as the deck describes it: *"Regions: ~**2000** Selective Search proposals… **Warped image regions**… **Forward each region** through ConvNet… Classify regions with SVMs"*, on *"AlexNet pretrained on ImageNet (1000 classes), fine-tuned on PASCAL (21 classes)."*
Then the next design writes **f_I = FCN(I)**, and introduces **RoIPool**: *"Transform arbitrary size proposal into a warped region… **fixed-dimensional representation (e.g., 2x2)**… **Snapped** RoI."*
**(a)** What has changed between those two slides, and what must RoI pooling accomplish for the change to work?
**(b)** Why does the representation have to be **fixed-dimensional** at all — what downstream component is demanding that?
> **(a)** R-CNN runs the **ConvNet once per proposal** — ~2000 forward passes per image. `f_I = FCN(I)` runs it **once on the whole image**, and proposals are then cut out of the resulting **feature map** instead of out of the pixels. ~2000 passes become 1, and all that is left per proposal is a pool plus a small head. For that to work, RoI pooling must accept a proposal of **arbitrary size and aspect ratio**, locate it on the feature grid, and reduce it to a **fixed-size grid** (the deck's toy example: 2×2).
> **(b)** The **fully-connected classification and regression head**: it has a fixed number of input weights, so it requires a fixed-length input vector. Convolution will happily consume any input size; an FC layer will not. *This is the same constraint that fixes the input size of a classification CNN — it was always the FC layer, never the convolutions.*
> *Worth noticing the price, which the deck names in a single word: **"Snapped"**. The region's boundary is **quantised to the feature grid**, so the patch you pool is not exactly the box you asked for — a misalignment that gets worse the more the network has downsampled.*

### QB-CV-0062 · [OXFORD] · **interview-style with a follow-up chain — two design decisions, each with its reason on the slide** · `10_ObjectDetection` — "Two-Stage Detectors" slide 51, "Single Stage Detector: YOLO" slide 52, "YOLO – Training Loss" slide 54 · **✅ VERIFIED 2026-12-01** · not yet asked · **see Corrections at the top**
The deck sets up the move: *"So far: two-stage detectors. 1. Create proposals 2. Classify & update/move proposals. **Can we do it in one step?**"* — and answers with YOLO: *"**Divide the image into a coarse grid** and directly predict class label and a few candidate boxes **for each grid cell**."* Its loss slide then annotates two choices:
> *"**Small deviations matter less for larger boxes than for smaller boxes**"* · *"**Down-weight loss from boxes that don't contain objects (λ_noobj = 0.5)**"*

**(a)** What problem is **λ_noobj = 0.5** solving — and where have you already met the same move in this same deck?
**(b)** The box-size remark is a reason, not a mechanism. What does it imply you should do?
> **(a)** **Class imbalance, living inside the loss function.** A coarse grid laid over a typical image is mostly empty — the great majority of (cell, predictor) slots contain no object at all. If the no-object confidence term carried full weight, the sum would be dominated by "there is nothing here", and the cheapest way for the network to lower its loss would be to **switch its confidence off everywhere** and be right almost all the time. Halving that term lets the rare positives be heard.
> **The same move appears at slide 45 as `𝕀[y ≥ 1]`** (QB-CV-0060) — there the empty candidates are **excluded outright** from the regression term; here they are **down-weighted** rather than removed, because unlike a box target, "no object here" *is* a meaningful thing to predict and you do still want to learn it. **Both exist for one reason: nearly every candidate location is background, and a loss that does not know this will optimise the wrong thing.**
> **(b)** That a **fixed absolute error must be charged more heavily on a small box than a large one** — 10 px of slop on a 500 px box is nothing, on a 20 px box it is the whole object — whereas a plain squared error on width and height charges both identically. So the size term must be **compressed**: penalise the error in a **sublinear function** of the size rather than in the size itself, which makes the same absolute deviation cost more when the box is small.
> *Oral caveat, and say it: the slide gives you the **principle**. The standard implementation of it is to regress **√w and √h** instead of w and h — if you name that, name it as the usual mechanism for the reason the slide states, not as something the slide says.*

### QB-CV-0063 · [OXFORD] · **picture question** — `study/figures/qb-cv-0063-hog-examples.png` · `10_ObjectDetection` — "Examples", slide 11 (image from A. Zisserman) · **✅ VERIFIED 2026-12-01 (rendered and read)** · not yet asked · **see Corrections at the top**
Six pedestrian crops in three rows, labelled by the deck: **Image** · **Dominant gradient** (one green line segment per cell) · **HOG**.
**(a)** Row 2 keeps one orientation per cell; row 3 keeps the HOG. What did row 2 throw away, and why is it worth the extra dimensions to keep it?
**(b)** Look at where the green segments actually are in row 2 — they cover the pavement, the building edges and the grass about as densely as they cover the person. What does that tell you about what HOG is?
> **(a)** Row 2 is a **hard argmax**: one winning direction per cell. Row 3 keeps **the whole distribution** over directions, so a cell containing two strong edges — a shoulder against a doorframe, a leg against its own shadow — is recorded as **both** instead of being silently resolved to one. Two gains: **near-ties stop being decided arbitrarily**, and a small shift of an edge within a cell now **moves weight between bins** rather than flipping the cell's answer outright. *Exactly the SIFT trade (QB-CV-0040): the grid buys spatial discrimination, the histogram inside each cell buys tolerance.*
> **(b)** That **HOG is a description, not a detector.** It fires on every strong gradient in the window and nothing inside it knows what a person is. What makes this a pedestrian detector is the **linear SVM trained on top** (slide 9), which learns *which spatial arrangement* of oriented gradients means "person". **The feature is deliberately dumb and general; the discrimination lives in the classifier.** *Worth saying out loud in an oral: that is the division of labour a CNN later abolishes by learning both ends at once.*
> *One more thing the row-3 panels show: the figure is recognisable across all six crops despite different clothing colours, different backgrounds and both front and back views — because HOG keeps **only gradient orientation** and discards colour and absolute brightness. That is the invariance it **wants**. Rotation is the one it refuses (QB-CV-0059).*

### QB-CV-0064 · [OXFORD] · **picture question** — `study/figures/qb-cv-0064-rpn-anchors.png` · `10_ObjectDetection` — "Region proposal network (RPN)", slide 49 (figure: J. Johnson) · **✅ VERIFIED 2026-12-01 (rendered and read)** · not yet asked
A feature-map volume with **one cell shaded red**; **four boxes** — orange, red, blue, green — drawn over it; an arrow through a **Conv** block to four colour-matched outputs, each reading ***"Anchor is object?"***. The deck's caption: *"Introduce anchor boxes at multiple scales and aspect ratios to handle a wider range of object sizes and shapes."*
**(a)** What do the four boxes have in common, and what varies between them?
**(b)** The output is **four separate questions**, not one. Why — and what does that make the shape of the RPN's output across the whole feature map?
**(c)** Two of the boxes clearly run off the edge of the image. Drawing error?
> **(a)** They share a **centre** — the single red cell. What varies is **scale and aspect ratio**. The anchors are a **fixed, pre-chosen geometric prior**: not learned, not data-dependent, the same *k* shapes stamped at every position.
> **(b)** Because objectness is asked **per anchor**, not per location — a tall narrow box and a wide short box at the same point are *different hypotheses* and must get different answers. Over an H×W feature map with *k* anchors that is **H×W×k objectness scores** (plus a box refinement each), a dense field of hypotheses produced by **one convolutional pass**, which is the entire economy of the design. **And note precisely what is being asked: *"anchor is object?"* — binary objectness, not class.** Deciding *which* class comes later, which is exactly what still makes this a **two-stage** detector.
> **(c)** **No — it is the honest picture.** An anchor is a fixed-size box centred on a feature position, so positions near the border genuinely generate anchors hanging off the image. *(What implementations do about them — clip or discard — is standard practice, not something this slide says.)*

### QB-CV-0065 · [OXFORD] · **picture question, interview-style with a follow-up chain — the capstone of the deck** — `study/figures/qb-cv-0065-detr.png` · `10_ObjectDetection` — "Detection Transformer (DETR)", slide 56 (N. Carion et al., ECCV 2020) · **✅ VERIFIED 2026-12-01 (rendered and read)** · not yet asked · **see Corrections at the top**
The slide is **a title, a citation and a figure** — there is no prose on it. The figure: `image → CNN → set of image features → transformer encoder-decoder → set of box predictions → bipartite matching loss`, with the detail panel underneath showing **backbone** (CNN features **+ positional encoding**) → **encoder** → **decoder**, fed by four coloured ***object queries*** → **prediction heads**, one **FFN per query**, emitting `class, box` / `no object` / `class, box` / `no object`. In the matching panel: three predicted boxes against two ground-truth gulls, with **two lines terminating at "no object (∅)"**.
**(a)** Where did the anchors go?
**(b)** What is the matching panel computing, and why must it be **one-to-one**?
**(c)** The deck raised *"multiple responses"* as a problem back at slide 8 and answered it with NMS. What is DETR's answer instead?
> **(a)** Replaced by **object queries** — a small **fixed** set of **learned** slots fed into the decoder, one FFN head per slot emitting either a class-and-box or ∅. **An anchor is a geometric prior *you* chose; a query is an embedding the *model* learned.** The number of outputs is now fixed by the architecture rather than by how many positions × shapes you tiled.
> **(b)** **Bipartite matching.** At training time every prediction is matched **one-to-one** with a ground-truth object, and each prediction left over is given the **∅ target** and trained to say *"no object"* — the two ∅ lines in the panel. It must be one-to-one because the entire purpose is that **no two predictions may be rewarded for the same object**; under many-to-one matching, emitting duplicates would be the optimal strategy.
> **(c)** **Put duplicate suppression inside the loss instead of bolting it on afterwards.** NMS (QB-CV-0045) is a post-hoc cleanup applied to a model that was *trained to fire repeatedly* on one object. Bipartite matching makes firing twice **cost something during training**, so the behaviour never gets learned. ***Same problem, moved from inference time to the objective*** — and that sentence is the one to have ready, because it generalises far past detection.
> *One structural detail worth naming unprompted: the backbone features are **summed with a positional encoding** before the encoder, because a transformer over a set of tokens is **permutation-invariant** and would otherwise not know where anything is. Same reason ViT needs it (`08`) — and `08` is already in the aliasing chain, so this is the second time that deck pays off.*

### QB-CV-0066 · 🔒 **RESERVED — hands over the answer to mock #3 item 3; do not serve before the mock is posted** · [OXFORD] · **formula-reading, "which term decides" — the lecturer has labelled every part himself** · figure `study/figures/qb-cv-0066-wiener-interpretation.png` · `04_Restoration` — "Interpretation", slide 18 (with slides 11–15) · **✅ VERIFIED 2026-12-01 (rendered and read; the text layer mangles this slide completely)** · not yet asked · **re-attacks FP-9**
The deck builds to this over seven slides. Slide 11 does the obvious thing — divide in the frequency domain, `FT(blurred) / FT(filter)`. Slide 12 is titled ***"What went wrong?"***: *"The deblurred image is almost purely noise… this is because we are **dividing by small numbers**… the filter is almost 0 in [the high frequencies]."* Slide 15 gives the Wiener filter as `W = D*/(|D|²S + K)`, where *"S(u,v) = 𝔼(|F(u,v)|²) is the mean power spectral density of the **original signal**"* and *"K(u,v) = 𝔼(|N(u,v)|²) is… of the **noise**."* Then slide 18 rewrites it:

> **W(u,v) = `1/D(u,v)` · [ 1 / ( 1 + `1 / (|D(u,v)|² · SNR(f))` ) ]**

with the lecturer's own three arrows: `1/D(u,v)` → **"Filter inversion"** · the bracket → **"Scaling factor"** · `SNR(f)` → **"Signal-to-noise ratio"**. And his own one-line gloss: ***"we invert the filter, but scale inversely with the expected noise, so that we do not end up amplifying it."***
**(a)** The bracket is a number between 0 and 1. Take its two extremes — what does **W** become when the SNR is large, and what does it become as **|D(u,v)| → 0**? Say what each means physically.
**(b)** Which quantity is doing the deciding, and **at what granularity**?
**(c)** Slide 11 divides by `D` and fails. Name precisely what the bracket does that plain division cannot.
> **(a)** **Large SNR** → `1/(|D|²·SNR)` → 0 → bracket → **1** → **W → 1/D, which is exactly the naive inversion.** Where there is plenty of signal and little noise, go ahead and undo the blur completely. **|D(u,v)| → 0** → `1/(|D|²·SNR)` → ∞ → bracket → **0** → **W → 0.** That frequency is **discarded rather than amplified**. *That is the entire fix in one line: the naive `1/D` **blows up** exactly where the blur destroyed the most, and the bracket **vanishes** exactly there.*
> **(b)** The **signal-to-noise ratio — and per frequency (u,v), not one global number.** The same image is inverted exactly at low frequencies and almost entirely suppressed at the high ones the blur has killed. *This is why the deck spends slides 16–17 on the **energy spectral density** before it can state the filter: you cannot gate by SNR until you know how the signal's power is distributed across frequency.*
> **(c)** **It does not refuse the division — it bounds it.** `1/D` is still sitting there in the open; the bracket is a **gate in [0,1]** multiplying it. The filter never does anything other than inversion; it just **declines to invert where the evidence is gone.** *Answer in his words if you can: "we invert the filter, but scale inversely with the expected noise."*
> *Not a question, and you will not be asked to derive it: the slide-15 and slide-18 forms are the same filter, via `1/D = D*/|D|²` and `SNR = S/K`, in the **S = 1** case that slide 15's own last line calls the usual one. **Carry the sentence, not the algebra:** the Wiener filter is the naive inversion with a per-frequency volume knob.*
> *Why this item exists: FP-9 fires when an answer restates the situation instead of naming a mechanism. Here the mechanism is a single bracket and the lecturer has already labelled it — "it handles noise better" scores nothing; **"as |D| → 0 the scaling factor goes to zero, so the frequency is dropped instead of amplified" is the answer.***

### QB-CV-0067 · [OXFORD] · **picture question — the architecture quietly failing to deliver what the factorisation promised** — `study/figures/qb-cv-0067-blind-spot.png` · `16_GenerativeModels` — "Learning – CNN Receptive Field", slide 18 · **✅ VERIFIED 2026-12-01 (rendered and read)** · not yet asked · **see Corrections at the top**
A pixelated face. The pixel being predicted is marked **x**. A large **green** region covers everything above x and the pixels to its left on its own row. A small **blue staircase** sits immediately to the upper-right of x, labelled by the deck with one arrow and two words: ***"blind spot"***.
Four slides earlier the deck wrote the model's whole premise as `p(x₁) · p(x₂|x₁) · p(x₃|x₁,x₂) … p(x_N|x₁,…,x_{N−1})`.
**(a)** What is green, what is blue, and why is blue a problem rather than a design choice?
**(b)** Why is it a **staircase**, and why to the *upper-right* specifically?
**(c)** State the gap between the factorisation and the architecture in one sentence.
> **(a)** **Green is what the stacked masked convolutions actually see** when predicting x; **blue is pixels that come *before* x in the raster ordering — so the factorisation says they must be conditioned on — but that the receptive field never reaches.** It is a problem precisely because those pixels are **not** in the future: nothing about causality excuses leaving them out. The model is conditioning on **less than its own factorisation claims**.
> **(b)** Because the mask that makes a *single* layer causal cuts off the current row to the right of centre, and **stacking** such layers grows the field as a cone that widens downward-left but stays clipped on the upper-right. Each additional layer adds another step, which is what draws the staircase. *The mask is correct at every layer and the composition is still wrong — that is the part worth saying.*
> **(c)** ***The factorisation promises conditioning on every previous pixel; the masked-convolution stack delivers conditioning on most of them, and the shortfall is a shape nobody chose.***
> *This is the course's recurring theme in a new costume. Clever Hans: a number without a mechanism is worthless. ROAR: an explanation without a benchmark is worthless. Here: **a probabilistic model is only as honest as the architecture that implements it** — the equation was right and the network silently did something else. Note too that the fix is not more layers; more layers make the staircase longer, not shorter.*

### QB-CV-0068 · [OXFORD] · **picture question, odd-one-out** — `study/figures/qb-cv-0068-normalisation.png` · `08_Transformers` — "Other Normalisation Layers", slide 32 (Wu and He, "Group Normalization", ECCV 2018) · **✅ VERIFIED 2026-12-02 (rendered and read)** · not yet asked · **see Corrections at the top**
Four cubes side by side — **Batch Norm · Layer Norm · Instance Norm · Group Norm**. Each has axes **H,W** (vertical), **C** (left) and **N** (depth), and a **blue region** marking the values averaged over to produce one mean and variance. *The slide is a title, a citation and this figure; it contains no other text.*
**(a)** Three of the four share something the fourth does not. Which is the odd one out, and state the difference **as geometry**.
**(b)** Give two practical consequences of that geometry.
**(c)** This is a transformers deck, and slide 44 puts **Layer** normalisation in the encoder block. Why that one?
> **(a)** **Batch Norm.** Its blue slab is the only one that **extends along N** — it averages across *the other samples in the batch*. The other three all live **inside a single slice of N**: their statistics come from the one sample in front of them. What distinguishes *those* three is merely how much of **C** they span — **Layer** takes every channel, **Instance** exactly one, **Group** a block of them. *So the four-panel is really one binary split (does the blue touch N?) and then a sliding scale along C.*
> **(b)** Both follow from "BN's statistics depend on other samples": **(1) it degrades as the batch shrinks** — few samples make the mean and variance noisy, and at batch size 1 there is nothing to average over. *That gap is the entire reason the cited paper proposes Group Norm.* **(2) It behaves differently at training and test time** — at test there is no batch, so BN must fall back on **running statistics** accumulated during training. The other three have no such split, because they never needed anyone else's data.
> **(c)** Because a transformer has to cope with **variable-length sequences and any batch size**, and Layer Norm's statistics come from **a single token's own feature vector** — no batch dependence, no running statistics, identical behaviour at train and test. **You can read the reason straight off the picture: the Layer Norm blue never touches N.**
> *The move to practise here: when a figure encodes a design space, find the axis that splits it rather than memorising four names. One question — "do the statistics depend on other samples?" — explains the small-batch failure, the train/test asymmetry and the transformer's choice all at once.*

### QB-CV-0069 · [OXFORD] · **forced-choice direction + picture — his strongest format, and the figure carries it** — `study/figures/qb-cv-0069-temperature.png` · `06_Classification` — "Temperature", slides 32–33 · **✅ VERIFIED 2026-12-02 (formula from slide 32 text, figure rendered and read)** · not yet asked
Slide 32 gives the formula: **softmax_k(Ŷ, τ) = exp(Ŷ_k/τ) / Σ_j exp(Ŷ_j/τ)** — *"Regulates the sharpness of the output."* Slide 33 shows it: one **Input** panel of five logits (roughly `+5, −2, −3, +3, +7`) and five softmax panels at **τ = 0.1, 0.5, 1, 2, 10**, captioned ***"The temperature controls the entropy of the resulting probability distribution."***
**(a)** Which direction is which — as **τ → 0**, and as **τ → ∞**? Name the limiting distribution in each case.
**(b)** Why, from the formula? Point at what τ actually does to the numbers.
**(c)** Look across all five panels. **Something does not change.** What, and why does it matter?
> **(a)** **τ → 0 → one-hot**: all the mass collapses onto the largest logit (the τ=0.1 panel is a single bar at 1.0). **Minimum entropy.** **τ → ∞ → uniform**: at τ=10 the five bars have flattened to roughly `0.25, 0.13, 0.12, 0.21, 0.31`. **Maximum entropy.** *Mnemonic worth having: **cold is confident**.*
> **(b)** τ divides **the logits**, so it rescales **the gaps between them**. Small τ magnifies every gap, the exponential blows up the largest one, and it takes all the mass. Large τ shrinks every gap toward zero; when the exponents are all nearly equal the softmax of them is nearly uniform. *So temperature is not adding or removing information — it is restating the same gaps on a different scale.*
> **(c)** ***The ranking.*** Class 4 is the tallest bar in all five panels, and class 0 is second in all five. **τ cannot change the prediction, only how confident it looks.** It matters because it separates two things that get conflated: **what the model picks** is temperature-independent, while **how sure it appears** is a dial someone chose. *Tie this to COMPAS (QB-CV-0029): a calibration claim is a claim about the probabilities, and the probabilities have a free parameter in them. "The model was 95% confident" is not fully a fact about the model.*

### QB-CV-0070 · [OXFORD] · **picture question, read the scatter** — `study/figures/qb-cv-0070-imagenet.png` · `06_Classification` — "ImageNet Classification Challenge", slide 39 (A. Krizhevsky et al., 2012) · **✅ VERIFIED 2026-12-02 (rendered and read)** · not yet asked · **see Corrections at the top**
A scatter of ImageNet competition error rates, 2011 → 2016, one circle per entry. Two arrows: **"SIFT-based"** points at the *lowest* 2011 point (error roughly 0.26), and **"First *deep* method on this benchmark"** points at an isolated 2012 point at roughly 0.155 while **five other 2012 entries sit between about 0.26 and 0.34**.
**(a)** State what the 2012 column shows, being careful about *which* 2011 point the first arrow picks out.
**(b)** There is a second story in this chart that has nothing to do with any single point. What happens to the **spread** across the six years, and what does that mean?
**(c)** Error falls from roughly 0.26 to roughly 0.03. Is progress speeding up or slowing down?
> **(a)** In 2012 the deep entry is about **0.155** while the rest of its own field is still at **0.26–0.34** — so the gap to its nearest 2012 competitor is **larger than the whole improvement the non-deep methods managed from 2011 to 2012.** And the comparison is honest in the hard direction: the "SIFT-based" arrow marks the **best** 2011 entry, not a typical one. *The deep method did not beat the average of the old approach; it beat the best of it, by a distance.*
> **(b)** **The spread collapses.** 2011 and 2012 are widely scattered — roughly 0.26 to 0.50, and 0.155 to 0.34 — while 2015 and 2016 are tight little clusters near 0.03–0.07. **That is methodological diversity disappearing: the field converged onto one approach.** Note also the **one-year lag** — in 2012 the deep entry is a lone outlier, and by 2013 everybody has moved. *You are looking at a picture of a method diffusing through a research community.*
> **(c)** **Both, depending on which number you read, and that is the point.** In **absolute** terms it is slowing sharply: roughly 10 points gained in 2012, roughly 3 in the last step. In **relative** terms it is not slowing at all — the error roughly halves, and halves again. **Neither framing is wrong, and they tell opposite stories.** *The metric family one more time: say what the number cannot see before you say what it shows.*

### QB-CV-0071 · [OXFORD] · **picture question — separability is a property of the embedding, not of the data** — `study/figures/qb-cv-0071-separability.png` · `06_Classification` — "Linear Separability", slide 18 (with slide 17) · **✅ VERIFIED 2026-12-02 (rendered and read)** · not yet asked
Two panels of blue circles and orange triangles. **Left, "Linearly separable":** blues on one side, oranges on the other, one dashed line between them. **Right, "Not linearly separable":** the blues sit in the **middle** and the oranges occupy **both flanks**, with two dashed lines drawn, neither of which works.
**(a)** Say precisely *why* the right panel fails. It is not because the classes overlap.
**(b)** Slide 17 names *"two directions for improvements: find a better **embedding** function · find a better **classifier**."* Which of the two does this picture argue for, and what does that imply about the phrase "not linearly separable"?
> **(a)** Because **one class is not contiguous**: orange occupies two separate regions with blue between them. No single hyperplane can carve out a middle band — any line that puts the left oranges on one side puts the right oranges on the same side as the blues. *The classes are perfectly distinguishable here; the **shape of the boundary** you are allowed to draw is what fails.*
> **(b)** **Either, which is the point** — a nonlinear classifier can draw the band, or a different embedding can move the two orange clusters together and make the left panel out of the right one. So **"not linearly separable" is never a statement about the data alone; it is a statement about the data *in the space you chose to put it in*.** *Change the axes and the problem changes difficulty — which is exactly what QB-CV-0007 asks when it swaps a pixel count for an image width, and exactly what a learned embedding is for.*

### QB-CV-0072 · 🔒 **RESERVED — hands over the answer to mock #3 item 1 (partial — the ViT-patching step); do not serve before the mock is posted** · [OXFORD] · **picture question with a follow-up chain — the fourth link in the aliasing chain, and a token that is not a patch** — `study/figures/qb-cv-0072-vit.png` · `08_Transformers` — "Vision Transformer", slide 35 (with slide 34: *"Split image into 16x16 patches. A linear layer that maps each patch to…"*) · **✅ VERIFIED 2026-12-02 (rendered and read)** · not yet asked · **see Corrections at the top**
The ViT figure: an image tiled into patches → **"Linear Projection of Flattened Patches"** → tokens **0–9** under the label **"Patch + Position Embedding"**, where token **0** carries an asterisk and the footnote ***"Extra learnable [class] embedding"*** → **Transformer Encoder** → **MLP Head** → Class. The encoder panel on the right repeats **L ×**: Norm → Multi-Head Attention → ⊕ → Norm → MLP → ⊕.
**(a)** Token 0 is not a patch and carries no image content. Why does it exist?
**(b)** The image became tokens through **one linear projection of flattened patches**. What was decided irreversibly at that step, and which earlier lecture does it echo?
**(c)** The position embedding is **added**. Why is it needed at all?
> **(a)** Because self-attention returns **one output per input token** and is **symmetric under permutation** — there is no built-in "whole image" output to hang a classifier on. You could average the patch outputs; ViT instead **adds an empty slot**, lets it attend over every patch through all L layers, and reads the class off **that slot alone**. ***A read-out register, added because the architecture does not come with one.***
> **(b)** **The patch became the new pixel.** A whole 16×16 block is collapsed into a single vector by one linear map **before any layer has looked at the image**, and whatever that map does not preserve is gone for good. **Patch size is a sampling rate** — so this is the aliasing constraint for the fourth time: `02` states it, `03` supplies the tool (a blur *is* a low-pass), `07` performs it as stride, and **here as patching**. *The sharpening detail, visible in the figure: the patches **tile** the image — they do not overlap. So a feature lying across a patch boundary is split between two tokens and has to be reassembled by attention later. (That the patch embedding is exactly a convolution with kernel size = stride = 16 is standard knowledge, not something this slide says.)*
> **(c)** Because the encoder is **permutation-invariant**: shuffle the tokens and self-attention returns the same set of outputs, so a scrambled image would be literally the same input. *Third time this fact has paid out — DETR needs positional encoding for exactly this reason (QB-CV-0065).*

### QB-CV-0073 · 🔒 **RESERVED — mock #3 item 2; do not serve before the mock is posted** · [OXFORD] · **picture question — find the place the diagonal breaks** — `study/figures/qb-cv-0073-attention-align.png` · `08_Transformers` — "Attention Weights", slide 18 (Bahdanau et al., ICLR 2015) · **✅ VERIFIED 2026-12-02 (rendered and read)** · not yet asked
An alignment matrix. English source across the top (*"The agreement on the European Economic Area was signed in August 1992 . `<end>`"*), French target down the side (*"L' accord sur la zone économique européenne a été signé en août 1992 . `<end>`"*). Bright = high attention weight. The bright cells mostly run down the diagonal.
**(a)** Find the one place where they clearly do **not**, and say what is happening there.
**(b)** What would a model *without* this mechanism do at that point?
**(c)** The very first row, **`L'`**, is spread across more than one source word rather than concentrated. Offer a reason.
> **(a)** **"European Economic Area" → "zone économique européenne".** Across those three rows the bright cells run **against** the diagonal: `zone`←`Area`, `économique`←`Economic`, `européenne`←`European`. The model has learned a **local reversal**, because English puts its adjectives before the noun and French puts them after.
> **(b)** Anything that assumes target word *i* comes from near source word *i* — a monotonic aligner, a fixed window — gets *"européenne économique zone"*, or else has to carry the whole phrase inside one fixed-size state and hope it survives. ***This single picture is the argument for attention: the alignment is learned, non-monotonic, and nobody specified it.*** *Note what the figure is really showing — not that the model is accurate, but **that it reorders**, which a BLEU score could never tell you. (Same shape as the metric family: the number cannot show the mechanism.)*
> **(c)** Plausibly because French makes the article agree with the noun it introduces, and `L'` is the elided form used before a vowel — so choosing it depends on **`accord`**, not just on `The`. The row is the model looking ahead to the noun before committing to the determiner. *Flagged as my reading of the picture, not a claim the slide makes.*

### QB-CV-0074 · [OXFORD] · **formula-reading, "why that exponent" — the two square roots the text layer throws away** · figure `study/figures/qb-cv-0074-noise-schedule.png` · `16_GenerativeModels` — "Noise Schedule", slide 29 · **✅ VERIFIED 2026-12-03 (rendered and read; `pdftotext` drops both radicals)** · not yet asked
The deck's closed form for the forward process, with two plots beneath it over `t = 0…1000`:

> **x_t = √(ᾱ_t) · x₀ + √(1 − ᾱ_t) · ε**

The left plot is **√ᾱ_t**, falling from 1 to 0 in an S-curve; the right is **√(1 − ᾱ_t)**, rising from 0 to 1. The deck's whole commentary is four words: ***"Not exactly linear interpolation."***
**(a)** Linear interpolation would be `(1−λ)x₀ + λε`. Say exactly what is different here.
**(b)** What does that difference buy? Name the quantity it protects.
**(c)** There is a check you can run on the two plots to confirm it. What is it?
> **(a)** The coefficients are **square roots**, so they satisfy **a² + b² = 1** rather than **a + b = 1.** *Linear interpolation walks along a straight line between x₀ and ε; this walks around a **circle**. That is the whole content of "not exactly".*
> **(b)** **The variance.** x₀ and ε are independent, so variances add with the **squares** of the coefficients: Var(x_t) = ᾱ·Var(x₀) + (1−ᾱ)·1, which is **1 at every t** when x₀ is unit-variance. So the network sees inputs of **the same scale at every timestep**. With linear coefficients the midpoint would have variance ½ — *the halfway image would be quieter than both ends, and the model would have to cope with a magnitude that changes with t for no reason.* *(The name for this, "a variance-preserving schedule", is standard terminology rather than something the slide says.)*
> **(c)** **Read both curves at the same t and check a² + b² ≈ 1.** At roughly t = 400 the left curve is about 0.45 and the right about 0.89 — and 0.45² + 0.89² ≈ 1. *Do it at one more t and you have confirmed the circle from the pictures alone.*

### QB-CV-0075 · [OXFORD] · **picture question — the lecturer contradicts your eye on purpose, and he is right** — `study/figures/qb-cv-0075-steps-500.png` · `16_GenerativeModels` — "Noise Schedule", slide 30 · **✅ VERIFIED 2026-12-03 (rendered and read)** · not yet asked
The same formula over a strip of eleven images, **Step 0** (a car) through **Step 1000** (colour noise). The car is still visible at 100 and 200, arguably at 300. From 500 onward the panels look like uniform static. Underneath, the deck says:
> ***"It* looks *like steps > 500 are pure noise, but they are not. These are very important for the model to learn."***

**(a)** Settle it with the formula rather than the eye. At t = 500, what does slide 29's left-hand curve give for **√ᾱ_t**, and what does that mean?
**(b)** Why would the high-t steps be *"very important"* — more so, arguably, than the ones where you can still see the car?
**(c)** Name the habit this slide is training.
> **(a)** Reading the curve, **√ᾱ₅₀₀ is roughly 0.3 — small, but nowhere near zero.** So about 30% of the original image survives *by amplitude* (around 9% by variance). **The signal is invisible, not absent.** *Your eye has a noise floor; the loss function does not.*
> **(b)** Because generation runs the chain **backwards from t = 1000**. The high-t steps are where the model commits to **global structure** — whether this is going to be a car at all — long before any detail exists. Get those wrong and nothing downstream recovers: **the model will denoise beautifully toward the wrong image.** *The steps where you can still see the car are the easy ones; they refine something already decided.*
> **(c)** **Not trusting perception as a measurement.** *"It looks like noise" is a fact about human vision, not about information content* — and the course keeps making this move: **ROAR** says a saliency map that *looks* right is not thereby right; **Clever Hans** says a number that *looks* good need not mean what you think; and here, an image that *looks* empty is not. **Three different subjects, one habit: name the instrument before you trust the reading.**

### QB-CV-0076 · 🔒 **RESERVED — hands over the answer to mock #3 item 5; do not serve before the mock is posted** · [OXFORD] · **picture question — where the choice actually gets made** — `study/figures/qb-cv-0076-flow.png` · `16_GenerativeModels` — "Flow between distributions", slide 25 (adapted from the CVPR 2022 diffusion tutorial) · **✅ VERIFIED 2026-12-03 (rendered and read)** · not yet asked · **deliberately does not re-ask QB-CV-0035 — see (c)** · **see Corrections at the top**
A density heat-map with time running left to right, **x_T on the left and x_0 on the right**. On the left edge, a noise image feeds a **single broad Gaussian**. On the right edge, **three different cat photographs**, each with its own arrow into **one of three distinct peaks**. Across the middle run five or six wiggly stochastic trajectories: **bunched together on the left, fanned out into separate modes on the right.** A strip underneath shows one sample going `x_T → x_t → x_0`.
**(a)** Name the two densities, and say why the whole scheme is built around the difference between them.
**(b)** The trajectories begin bunched and end in three separate modes. **Where is it decided which mode a given sample ends up in?**
> **(a)** Left: **one broad Gaussian** — the noise distribution. Right: **a multi-peaked data distribution**, and the three arrows make the peaks concrete — each peak is a different cat. **Drawing a sample from the right-hand distribution is the entire problem; drawing one from the left is free.** So a diffusion model is not learning the data density in the usual sense — **it is learning a transport from an easy distribution to a hard one**, and the price of the free sampling is that the transport takes many small steps.
> **(b)** **Along the way — not at the start.** The initial Gaussian is *identical for every sample* and carries no information about which cat; you can see this in the figure, where every trajectory begins inside the same narrow band. The fanning-out is produced by **the fresh noise drawn at each reverse step**. *So "which mode" is the accumulated result of a thousand small random choices, which is why one model gives diverse samples — and why **nothing you could inspect in the initial draw would predict the outcome**.*
> **(c)** *Not a question — a pointer, so this item is not mistaken for a second measurement of the same thing.* **QB-CV-0035** asks why diffusion escapes the colorization problem and answers that the multimodality *"lives in the iteration"*. **This slide is that sentence as a picture**: the right-hand density is drawn with three peaks, so a single L2 regression straight from left to right would return **the average of three cats, which is no cat**. Grade them as one concept with two handles — *if he has 0035, this should be a ten-second confirmation, not a fresh struggle.*

### QB-CV-0077 · 🔒 **RESERVED — hands over the answer to mock #3 item 3; do not serve before the mock is posted** · [OXFORD] · **picture question — read the spectrum, not the photograph** — `study/figures/qb-cv-0077-filter-inversion.png` · `04_Restoration` — "Filter Inversion", slide 11 (repeated verbatim as slide 19) · **✅ VERIFIED 2026-12-03 (rendered and read)** · not yet asked · **pairs with QB-CV-0066, which reads the Wiener formula; this one reads the pictures that make it necessary**
Six panels. Top row, spatial: **Blurred Image** (potted cacti, visibly soft) · **Filter** (black, with a tiny white dot at the centre) · **"deblurred" image** — *the deck's own scare quotes* — which is **flat, featureless grey**. Bottom row, frequency: **FT(Blurred Image)** · **FT(Filter)** · **FT(deblurred image)**, composed as `FT(Blurred) / FT(Filter) = FT(deblurred)`.
**(a)** Look only at **FT(Filter)**. Describe it, and say what it implies about the division.
**(b)** The output is **uniform grey**, not a recognisable image with noise on it. Why is that a worse outcome than "noisy"?
**(c)** **FT(deblurred image)** and **FT(Blurred Image)** sit side by side. Compare their shapes — what has the division done?
> **(a)** It is **black almost everywhere**: a small bright blob at the centre, essentially zero across the rest of the plane. A blur **is a low-pass filter**, so its spectrum holds energy only at low frequencies. Dividing by it is therefore **dividing by numbers near zero over most of the frequency plane** — slide 12's *"we are dividing by small numbers"* is exactly this panel.
> **(b)** Because "noisy" would mean the signal is still present with noise on top. Here the **amplified noise is orders of magnitude larger than the recovered signal**, so on any fixed display scale the real content is squashed into nothing and you are left with flat grey. **The image is not degraded, it is destroyed** — which is what the quotation marks around *"deblurred"* are doing.
> **(c)** **The division has turned the spectrum inside out.** `FT(Blurred Image)` is the ordinary natural-image shape — bright at the centre, falling away outward. `FT(deblurred image)` is a **bright regular waffle filling the entire frame**: large amplitude at high frequencies in both directions. ***The energy that should be smallest is now the largest***, because those are precisely the frequencies where the denominator was closest to zero.
> *Say the two-panel comparison out loud in an oral. "It amplifies noise" is the FP-9 answer; **"the output spectrum is inverted relative to a natural image, because the denominator is near zero exactly where natural images have least energy"** is the one that shows you read the picture.*

### QB-CV-0078 · [OXFORD] · **formula-reading, "which term decides"** · `14_CameraModels` — "Perspective Projection", slide 13 · **✅ VERIFIED 2026-12-08 (`pdftotext`; the cache renders this formula as `ð ð¦ð¦′ \= ð ð¦ð§`)** · not yet asked · **first item ever from this deck**
The deck's projection, with **𝑓** labelled *focal length*:
> **𝑦′ = 𝑓 · 𝑦/𝑧**, and in full: **(𝑥, 𝑦, 𝑧) → ( 𝑓·𝑥/𝑧 , 𝑓·𝑦/𝑧 )**, labelled *3D point → 2D point*.

**(a)** Which symbol is doing the work that makes this a **perspective** projection rather than a scaling?
**(b)** A fixed object recedes: 𝑧 doubles. What happens to its image, and why is that relationship not a straight line?
**(c)** The map takes three numbers to two. What is lost — and can it be got back?
> **(a)** **𝑧, and specifically that it is in the denominator.** 𝑓 and the numerator only scale; **dividing by depth is the whole content of perspective.** Remove the division and you have orthographic projection, where distant things do not shrink.
> **(b)** The image **halves** — it falls off as **1/𝑧**, a hyperbola, not a line. *And that non-linearity is exactly why homogeneous coordinates arrive a few slides later: **division is not a linear operation**, so perspective cannot be written as a matrix multiply on Euclidean coordinates — but it can on homogeneous ones, where the division is deferred to the final de-homogenisation.*
> **(c)** **Depth.** And **no — not from one image**, which is the next item.

### QB-CV-0079 · [OXFORD] · **picture question — why the course has a multi-view lecture at all** — `study/figures/qb-cv-0079-single-view-ambiguity.png` · `14_CameraModels` — "Single-view ambiguity" slide 6, with slide 15 · **✅ VERIFIED 2026-12-08 (rendered and read)** · not yet asked
An eye at the optical centre, a ray through the image-plane point **𝒙**, and three red candidates **𝑿?** spaced along that ray — **with the arrow continuing past the third.** Slide 15 states it: *"From a single image, there is an inherent ambiguity about the **scale** of the observed object."*
**(a)** Say precisely what is ambiguous. *(Not "the 3D position" — be exact.)*
**(b)** Point at where this is visible in the projection formula.
**(c)** What does it tell you about why a whole later lecture exists?
> **(a)** **The position along the ray, and the ray is unbounded** — the figure's arrow keeps going. Every 3D point on the line through the optical centre and **𝒙** lands on the same pixel, so **the image fixes a direction and says nothing whatever about distance along it.** Hence scale and depth are entangled: **a small object nearby and a large one far away are not merely hard to tell apart, they are identical in the image.**
> **(b)** In **𝑦′ = 𝑓·𝑦/𝑧** only the **ratio 𝑦/𝑧** appears. Multiply 𝑦 and 𝑧 by the same factor and 𝑦′ does not move. ***The ambiguity is not a quirk of pinhole cameras — it is sitting in the formula.***
> **(c)** Because **a single view is a measurement that cannot see scale**, and no better camera, lens or descriptor fixes a thing the measurement does not encode. The remedy is **a second view from somewhere else — evidence of a different kind.** *Same shape as the metric family (choose by what it cannot see) and as geometric verification in `05` (a global constraint, not a better descriptor). Three different lectures, one move.*

### QB-CV-0080 · [OXFORD] · **the deck asks its own exam question** · `14_CameraModels` — "Intrinsic parameters: Principal point" slide 34, "Scaling factors" slide 35 · **✅ VERIFIED 2026-12-08** · not yet asked
Slide 34 poses it outright: ***"What are the units of the focal length 𝑓 and principal point coordinates (𝑝𝑥, 𝑝𝑦)?"*** — and answers *"Same as world units – likely metric units"*, then asks what units we want for image coordinates (*"Pixel units"*) and concludes *"thus, we need to introduce scaling factors."* Slide 35 supplies them: **𝑚𝑥 pixels/m horizontally, 𝑚𝑦 pixels/m vertically.**
**(a)** Answer the deck's question, and say why those units are the natural ones.
**(b)** What exactly do 𝑚𝑥 and 𝑚𝑦 convert, and what do the entries of **𝑲** become?
**(c)** **Why two scaling factors and not one?** This is the part worth having ready.
> **(a)** **Metres** — world units. 𝑓 is a physical distance from the optical centre to the image plane, and the principal point is a physical offset across the sensor. *They are lengths on a piece of hardware, so of course they are in metres.*
> **(b)** **Metres → pixels**, at 𝑚 pixels per metre. The calibration matrix in metric units becomes one in pixel units: **𝛼 = 𝑚·𝑓** and **𝛽 = 𝑚·𝑝**, separately in each direction. *Hence the familiar "focal length in pixels" is not a focal length at all — it is 𝑓 times a sensor property.*
> **(c)** **Because pixels need not be square.** If the sensor's horizontal and vertical element spacing differ then 𝑚𝑥 ≠ 𝑚𝑦, and you get **two different focal lengths in pixels** from one physical lens. ***Quoting a single "focal length in pixels" quietly assumes square pixels*** — and naming that assumption unprompted is exactly the move that separates knowing the pinhole model from understanding what 𝑲 contains.

### QB-CV-0081 · [OXFORD] · **interview-style with a follow-up chain — necessary is not sufficient, and the deck says so itself** · `15_MVG` — "Epipolar constraint", slides 23, 26, 27 · **✅ VERIFIED 2026-12-08** · not yet asked · **first items from this deck**
The deck states the payoff: *"Potential matches for **𝒙** have to lie on the matching epipolar line **𝒍′**."* Then it interrupts itself: ***"Remember: in general, two rays do not meet in space!"*** And then, with two distinct 3D points **𝑿** and **𝑿′** drawn: ***"Caveat: if 𝒙 and 𝒙′ satisfy the epipolar constraint, this doesn't mean they have to be projections of the same 3D point."***
**(a)** What does the constraint buy you, stated as a search problem?
**(b)** Why is *"two rays do not meet in space"* worth a slide of its own?
**(c)** The constraint is satisfied. What have you **not** established?
> **(a)** **A two-dimensional search becomes a one-dimensional one.** Without it the match for **𝒙** could be anywhere in the second image; with it, candidates lie on a **single line**. *That is the whole operational payoff of epipolar geometry and the reason stereo matching is tractable at all.*
> **(b)** Because two arbitrary rays in 3-space are **skew** — generically they miss. So corresponding rays **intersecting** is a genuine restriction rather than a triviality: it is **one equation**, and it is exactly what `𝒙′ᵀ𝑬𝒙 = 0` encodes. *The remark exists to stop you assuming the intersection comes for free.*
> **(c)** **That the two points are images of the same thing.** Satisfying it means the rays meet somewhere — and they will for **any** 𝒙′ on 𝒍′, which is why the deck draws **two** 3D points both consistent. ***The constraint is necessary and not sufficient: it removes candidates, it never confirms one.***
> *Say the necessary/sufficient distinction out loud — "it satisfies the epipolar constraint" is a label, and **"any point on that line satisfies it, so the constraint eliminates rather than confirms"** is the mechanism. Same shape as geometric verification in `05` and as Clever Hans: **a test that cannot fail for the wrong answer is not evidence.***

### QB-CV-0082 · [OXFORD] · **forced-choice + formula-reading** · `15_MVG` — "The essential matrix" slide 32, "Uncalibrated case" slide 36, "The fundamental matrix: Properties" slide 38 · **✅ VERIFIED 2026-12-08** · not yet asked
Calibrated: **𝒙′ᵀ𝑬𝒙 = 0**, where **𝒙norm = 𝑲⁻¹𝒙** and **𝒙′norm = 𝑲′⁻¹𝒙′**. Uncalibrated: **𝒙′ᵀ𝑭𝒙 = 0, where 𝑭 = 𝑲′⁻ᵀ 𝑬 𝑲⁻¹.** The deck lists F's properties: *"𝑭𝒙 is the epipolar line associated with 𝒙"* · *"𝑭𝒆 = 𝟎 and 𝑭ᵀ𝒆′ = 𝟎"* · ***"𝑭 is singular (rank two) and has seven degrees of freedom."***
**(a)** Two images, cameras whose calibration you do not know. **E or F** — which, and why?
**(b)** Read `𝑭 = 𝑲′⁻ᵀ 𝑬 𝑲⁻¹`. What has the calibration done?
**(c)** A 3×3 matrix has nine entries. The deck says **seven** degrees of freedom. **Where did the other two go?**
> **(a)** **F.** Using E requires forming `𝒙norm = 𝑲⁻¹𝒙`, which you cannot do without **𝑲**. **F acts directly on pixel coordinates** and can be estimated from correspondences alone — *which is the entire reason it exists.*
> **(b)** **Absorbed it.** F is E with the two calibration matrices folded in on either side, so **E and F are the same geometry in different coordinates** — E the constraint in normalised metric coordinates, F the same constraint in pixels. Learn **𝑲** and you can convert between them.
> **(c)** **One to scale, one to rank.** `𝒙′ᵀ𝑭𝒙 = 0` is unchanged if you multiply **𝑭** by any non-zero constant, so **overall scale is meaningless** — that is one. And **𝑭 is singular**, det 𝑭 = 0 — that is the second. **9 − 1 − 1 = 7.**
> ***And the rank-2 condition is not bookkeeping: it is why every epipolar line passes through the epipole.*** `𝑭𝒆 = 𝟎` says **𝒆** lies in F's null space, and *a full-rank 3×3 matrix has no null space to put it in.* **Singularity and the existence of epipoles are the same fact.**

### QB-CV-0083 · [OXFORD] · **the aliasing chain's fifth appearance, and the lecturer flags it himself** · `12_Videos` — "Windowed Video Processing", slide 7 (with slides 3, 5) · **✅ VERIFIED 2026-12-09** · not yet asked · **first items from this deck** · **see Corrections at the top**
Slide 3 sets it up: *"Sequence of frames: **T × 3 × H × W** · Frame rate: ~30 FPS"*; slide 5 gives the reason there is a problem at all — *"videos are big"*, HD running to gigabytes per minute. Then slide 7, in the deck's own words:
> ***"Familiar ideas:*** *• **Subsampling** (now in time and space) · • **Sliding window** (now mostly in time) · • Share as much computation as possible to increase the efficiency."*

**(a)** The deck calls these *familiar*. Familiar from where — name the lecture for each.
**(b)** Subsampling *in time*: state the constraint it is under, and what its violation looks like.
> **(a)** **Subsampling** is the aliasing chain, which `03` opens by attributing to `02`: *"down-sampling leads to aliasing."* You have already met it as **stride** in `07` and as **ViT patching** in `08`. **Sliding window** is `10`'s detector — the pre-deep-learning pedestrian detector ran one over space; video runs one over **time**. *So this slide is the fifth appearance of one constraint and the second of the other, and **the lecturer is the one calling them familiar**, which is what makes the link examinable rather than your own construction.*
> **(b)** **Exactly the sampling theorem, with time as the axis.** Sampling at ~30 FPS means motion faster than half that rate cannot be represented, and **temporal frequencies above the limit fold down into lower ones** — the same folding as in space, which is what aliasing *is*. *(The classic illustration is the wagon-wheel effect, a spinning wheel appearing to turn slowly backwards — **standard knowledge, not something this slide says**.)* **And the fix is the same one: band-limit before you subsample.** *Say the chain out loud — one constraint, four lectures, now five.*

### QB-CV-0084 · [OXFORD] · **formula-reading, "which term decides"** · `12_Videos` — "Factorised Attention", slides 34 and 38 · **✅ VERIFIED 2026-12-09** · not yet asked
Slide 34 gives the trick: *"Attention: input/output **B × N × D** · **Samples in the batch dimension are processed separately** · Our input: B × T × D × H × W · **Idea: use the batch dimension to process dimensions we do not want to include in the attention.**"* Slide 38 gives the cost, verbatim:
> **Full attention: 𝒪((𝑇𝐻𝑊)²)** · **Factorised attention: 𝒪(𝑇²𝐻𝑊 + 𝑇(𝐻𝑊)²)**

**(a)** Why can video not simply use full attention? Point at the expression.
**(b)** In the factorised cost, **which of the two terms decides**, and what is the saving worth?
**(c)** Slide 38 says the layers **alternate**. What is lost by factorising that the alternation is there to recover?
> **(a)** Because attention is **quadratic in the number of tokens**, and a video has **T·H·W** of them — so the cost goes as `(THW)²`, i.e. `T²H²W²`. *Spatial attention on one image is already the expensive part; multiplying the token count by the number of frames squares into it.*
> **(b)** **The spatial term, `T(HW)²`, whenever there are more spatial tokens than frames** — which is the normal case (a 14×14 grid is 196 tokens against perhaps 32 frames). Compare it with full attention: `T²H²W² ÷ TH²W² = T`. ***So factorising buys you roughly a factor of T*** — one order of the video's length, which is precisely the dimension that made the problem worse than an image's.
> **(c)** **Direct interaction between arbitrary space–time pairs.** A spatial layer relates positions **within one frame**; a temporal layer relates **one position across frames**; neither relates *(t, h, w)* to *(t′, h′, w′)* in a single step. **Alternating them lets the information get there over depth instead of in one layer** — *you have not removed the interaction, you have made it take two hops and paid T-times less for it.*
> *And note the implementation trick on slide 34, which is the kind of detail that shows you read the slide: **you factorise by reshaping.** Attention treats the batch dimension as independent, so you push whichever axis you are not attending over into the batch — the "factorisation" is a view of the tensor, not a new operator.*

### QB-CV-0085 · [OXFORD] · **formula-reading — the aperture problem falls straight out of the equation, and the deck says so** · `13_Tracking` — "Optical Flow – The Beginnings", slides 18–19, 21 (Horn & Schunck, 1981) · **✅ VERIFIED 2026-12-09** · not yet asked · **first items from this deck** · **see Corrections at the top**
Slide 18 derives it: assume **brightness constancy**, `I(x,y,t) = I(x+Δx, y+Δy, t+Δt)`, Taylor-expand for small motion, and you get the **motion constraint equation**
> **∇Iᵀ 𝝁 = −∂I/∂t**, with **𝝁 = (Δx/Δt, Δy/Δt)ᵀ**.

Slide 19 then states the consequence in the lecturer's own words: ***"means we are only estimating the flow in the direction of the image gradient"*** — and adds a second term, *"smoothness constraint helps to regularise (weight α)"*: `min_𝝁 ∬_R (∇Iᵀ𝝁 − ∂I/∂t)² + α(‖∇μₓ‖² + ‖∇μ_y‖²) dx dy`, glossed as *"makes flow of close pixels similar."*
**(a)** Count. How many equations, how many unknowns — and what follows?
**(b)** Why **the gradient direction** specifically? Point at the operation.
**(c)** The second term fixes it. What does it supply, what does it assume, and **where does it fail**?
> **(a)** **𝝁 has two components and the constraint is one scalar equation.** One equation, two unknowns: **underdetermined at every single pixel.** *The trouble is not noise or a weak estimator — **the information is not in the measurement**.*
> **(b)** Because `∇Iᵀ𝝁` is a **dot product**, and a dot product only sees the component of 𝝁 **along ∇I**. Motion **perpendicular to the gradient** slides the pixel along a line of constant intensity, so **nothing observable changes** and the equation is blind to it. ***That is the aperture problem: through a small window you see motion across an edge and never along it.***
> **(c)** It supplies the missing equation by **assuming neighbouring pixels move alike** — a **prior**, not more data. **And it fails exactly where that assumption does: at motion boundaries**, where adjacent pixels genuinely move differently and the smoothness term smears one object's motion onto another.
> *Worth having the full gradation, since slide 21 adds the third case — **textured region: both components recoverable · edge: one component only · uniform region: ∇I = 0, so the equation reads 0 = −∂I/∂t and constrains nothing at all.** Say which of the three you are in before saying what you can estimate.*

### QB-CV-0086 · [OXFORD] · **synthesis — the lecturer names his own course's unifying idea** · `13_Tracking` — "A note on correspondences", slides 42–43 · **✅ VERIFIED 2026-12-09** · not yet asked · **the best closing answer in the bank**
The deck ends with a claim about the whole subject: *"Many computer vision problems are correspondence problems **'at heart'**"* — listing **optical flow, stereo/disparity estimation, tracking, retrieval, multi-view reconstruction**. And then a stronger one: *"Many of the algorithms developed for one problem **can be used for the others** as well. Lucas–Kanade was originally used for optical flow, then templates, then extended to more complex warps. LK can be combined with **learning/features instead of intensities**… **'Old' ideas are complementary to learned models.**"*
**(a)** For each of the five, say **what is being put in correspondence with what**.
**(b)** The second claim is the stronger one. State it, with the deck's own example.
**(c)** Square *"old ideas are complementary to learned models"* with `17`'s argument that learned representations beat hand-designed ones.
> **(a)** Optical flow — **pixels across time**. Stereo — **pixels across two viewpoints**. Tracking — **one point across a long sequence**. Retrieval — **a query against a database**. Multi-view reconstruction — **features across many views**. ***Every one of them is: find the same thing, seen twice.***
> **(b)** That **the algorithm transfers, not just the idea** — and the deck's example is **Lucas–Kanade**: built for optical flow, reused for template tracking, extended to richer warps, then run on **learned features instead of raw intensities**. ***So LK is not an optical-flow method; it is an alignment method that optical flow happened to need first.***
> **(c)** They are not in tension, because **they are claims about different layers.** `17` says *fusing hand-designed factors is itself a comparably hard representation problem*, so learning wins **the representation**. This deck says the **optimisation scheme sitting on top of a representation** is reusable whatever that representation is. **Put learned features inside LK and you have taken both.** *The sentence to have ready: **learning replaced the features, not the geometry.***
> *This is the item to reach for if an oral ends with "anything else?" or "how do these lectures fit together?" — **it is the lecturer's own synthesis, which makes it examinable rather than merely clever**, and it links `05` matching, `12` flow, `13` tracking, `15` stereo and `17` representations in one sentence.*

### QB-CV-0087 · [OXFORD] · **formula-reading — the forward model that all of vision is trying to invert** · `01_Introduction` — "1986: The Rendering Equation", slides 70–71 (Kajiya 1986) · **✅ VERIFIED 2026-12-09** · not yet asked · **first items from this deck — and the only physics-of-light content anywhere in the bank**
The deck asks it in words first — *"How much light (of wavelength λ) is leaving a point 𝑥 in the direction of 𝜔ₒ at time 𝑡?"* — then splits it:
> **Lₒ(x, 𝜔ₒ, λ, t) = Lₑ(x, 𝜔ₒ, λ, t) + L_r(x, 𝜔ₒ, λ, t)** — labelled **emitted radiance *(glowing things)*** and **reflected radiance**
> **L_r(x, 𝜔ₒ, λ, t) = ∫_Ω f(x, 𝜔ᵢ, 𝜔ₒ, λ, t) · Lᵢ(x, 𝜔ᵢ, λ, t) · (𝜔ᵢ · 𝒏) d𝜔ᵢ**, with **f** the **BRDF**, **Lᵢ** the *incoming radiance at x from direction 𝜔ᵢ*, and **𝒏** the surface normal.

**(a)** Two terms in the first line. Which is trivial and which is the entire problem?
**(b)** The integral runs over the hemisphere Ω. Say what it sums — and **what makes it recursive**.
**(c)** What is **(𝜔ᵢ · 𝒏)** doing, and why is it *not* part of the material?
> **(a)** **Lₑ is trivial** — whether the thing glows is a property of the object and nothing else. **L_r is everything**, because what a surface reflects depends on what light reaches it, which depends on every other surface in the scene.
> **(b)** Over **every incoming direction on the hemisphere**, it sums *(how much arrives from that direction)* × *(what fraction this surface sends toward the viewer)*. **It is recursive because Lᵢ — the light arriving at x — is some other point's Lₒ.** *The equation defines light transport **implicitly**, which is why rendering is expensive and why inverting it is worse.*
> **(c)** It is **cos θ, the foreshortening factor**: light arriving at a grazing angle spreads its energy across more surface, so it contributes less. **It is pure geometry — the material's behaviour is entirely in the BRDF**, and keeping the two separate is the point of writing it this way.
> ***The framing worth carrying into an oral: graphics solves the forward problem, scene → image; vision solves the inverse.*** This equation **is** the forward model, and `01`'s own shape-from-shading, intrinsic images and photometric stereo (slides 55–58) are attempts to invert pieces of it, while NeRF learns it. *And notice the shape: `04`'s **g = f ∗ d + n** is the same move in another lecture — **a clean forward model whose inversion is the hard, ill-posed part.** Two forward models, two courses, one lesson.*

### QB-CV-0088 · [OXFORD] · **interview-style — the course states its thesis twice, in two different lectures** · `01_Introduction` — slides 15, 17, 18 and the Summary, slide 77 · **✅ VERIFIED 2026-12-09** · not yet asked
Slide 15 shows a **1953 USAF prediction of rocket speed** — *"time vs fraction of light speed… **vastly overestimates progress**… nuclear rockets, interstellar travel."* Slide 17 draws a progress curve with ***"Are we here?"*** written at **two different points on it**. Slide 18: *"It is very difficult to predict where we are… **So far, we thought we are at the end many times and were wrong (AI, self-driving, CNNs, etc.). It might not be a sigmoid after all!**"* And the deck's closing summary, slide 77: *"**'just throw a big network at a lot of data' usually does not work** – we need to be smart about it. **Current trend: old ideas can improve things quite a bit.**"*
**(a)** Why is a 1953 rocket chart in a computer vision course?
**(b)** The curve is annotated at two places. What is the trap, and what does *"it might not be a sigmoid after all"* add to it?
**(c)** Show how slide 77's conclusion follows — and name where else in the course the same claim appears.
> **(a)** Because **extrapolating from the steep part of a curve is unreliable**, and the USAF did exactly that: read an exponential, predicted interstellar travel. *The point is not about rockets — it is that **we are inside our own curve and cannot see its shape from where we stand.***
> **(b)** **You cannot tell the steep part from the approach to a plateau while you are on it** — locally the two annotated points look identical, which is why the deck lists the times the field thought it had arrived and was wrong. ***And the second remark removes even the curve:*** assuming a sigmoid already assumes there is a ceiling and that we are heading for it. **The shape is a hypothesis, not an observation.**
> **(c)** If you cannot locate yourself on the curve, *"throw a bigger network at more data"* is **a bet that you are on the steep part** — and the deck says plainly it *"usually does not work"*. The hedge it offers is **"old ideas can improve things quite a bit."** *And that is **the same sentence `13` ends on** — "'old' ideas are complementary to learned models", with Lucas–Kanade on learned features as the worked example.* ***The first lecture and the thirteenth close on the same claim, which is as near to a thesis as this course states — and saying so is a far better answer to "any final thoughts?" than anything you could invent on the spot.***
