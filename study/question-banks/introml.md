# Question Bank — IntroML (CMP 466) · [AUS]
<!-- Appended by tutor sessions. Format: see README.md. -->

## Corrections, 2026-12-23

Found while turning this bank into cards. The cards in `study/trainer/cards.json` already have the correct version. The items below keep their old wording and are marked in their heading.

| Item | It says | Correct |
|---|---|---|
| 0017, 0021 | Slide 24. | Slide 23. |
| 0018 | The slide plots farthest ÷ nearest, falling to 1. | It plots nearest ÷ farthest, rising to 1. The meaning of 1 is the same. |
| 0020 | Slide 19. | Slide 20. |
| 0032 | (1,0) is the ideal point. | Only because this slide writes (TPR, FPR). With FPR on the horizontal axis, as usual, the ideal is (0,1), the top-left corner. |
| 0034 | AUC survives class imbalance because it has no threshold. | It does because TPR and FPR are each computed within one class, so the class ratio drops out. |
| 0037 | Dividing by P(S) = 1/20 makes the result smaller still. | It makes it 20 times larger. The result is tiny because of the prior alone. |
| 0040 | Squaring breaks the tie because it is convex. | Absolute error is convex too. Squared error is strictly convex, and that is why only one line is best. |
| 0047 | Both steps decrease the error. | Neither step can raise it. It may stay the same. |
| 0050 | Standardising leaves the ordinary values their spread. | An extreme outlier inflates the standard deviation as well. Standardising is disturbed less, not untouched. |
| 0051 | The deck lists four problems. | Five: noise and outliers, wrong data, fake data, missing values, duplicate data. |

---

### QB-INTROML-0001 · [AUS] · intuition · deck 3 KNN p.13–17 · first asked 2026-09-17
Q: KNN on raw `age` (20–60) and `loan amount` ($18k–$220k), no preprocessing. Which feature decides every neighbour, and why does the other barely matter?
A: Loan amount. Euclidean distance squares raw differences, so a loan gap of tens of thousands utterly swamps an age gap of tens — age contributes ~nothing to the ranking. Fix: scale features (deck uses min-max; time series standardised to mean 0, sd 1). Nothing to do with correlation between the features.
Asked: 2026-09-17 🟡 (right answer "loan amount", wrong mechanism: said the features aren't correlated)
Linked flag: FP-1

### QB-INTROML-0002 · [AUS] · complete the sentence · deck 3 KNN p.9 · first asked 2026-09-17
Q: "In KNN, if k is too small the classifier becomes ______; if k is too large, ______."
A: Sensitive to noise points (overfits); the neighbourhood starts including points from other classes (over-smooths/underfits). Deck also notes k should not exceed double the smaller class's size, or the majority vote is decided before you look at the features.
Asked: 2026-09-17 ✅ ("overfit, underfit" — correct mapping)

### QB-INTROML-0003 · [AUS] · compare · deck 3 KNN p.18 · first asked 2026-09-17
Q: Two pairs of 12-word document vectors — Pair 1 shares 10 of 12 words, Pair 2 shares none — yet Euclidean distance returns the same value for both. Why, and what does cosine measure instead?
A: Both pairs differ in exactly two positions, and Euclidean only counts *how many* coordinates mismatch (√2 either way); it is blind to how much the documents overlap. Cosine measures the angle between the vectors, i.e. shared components relative to length: ≈0.91 for Pair 1, 0 for Pair 2. With non-negative counts the angle range is 0°–90°, so "no shared words" = orthogonal = cos 0, never 180°.
Asked: 2026-09-17 ❌ (no account of the Euclidean tie; said cosine "takes 180 degree")
Linked flag: FP-2

### QB-INTROML-0004 · [AUS] · open · deck 5 Overfitting p.15 · first asked 2026-09-17
Q: Validation set vs test set — what is each for, and what goes wrong if you tune on the test set?
A: Validation is carved out of the *training* data to estimate generalization error while building the model (choosing hyperparameters, early-stopping thresholds); its drawback is less data left to train on. The test set is touched once, for the final estimate. Tune on test and that estimate is optimistically biased — it no longer measures unseen performance.
Asked: 2026-09-17 ✅ (correct, framed as data leakage)

### QB-INTROML-0005 · [AUS] · open · deck 4 Decision Trees p.35–36 · first asked 2026-09-17
Q: What does the GINI index measure at a node, and at what class distribution does it hit its maximum?
A: Node impurity. **Maximum** when records are equally distributed across classes (least beneficial for classification); **minimum of 0** when all records belong to one class (most beneficial — a pure node). Used by CART, SLIQ, SPRINT. Distinct from entropy, though both measure impurity.
Asked: 2026-09-17 ❌ (said "entropy?" and placed the maximum at a 0/100 split — that is the minimum)
Linked flag: FP-3, FP-5

### QB-INTROML-0006 · [AUS] · intuition · deck 6 Class Imbalance & Evaluation p.10 · first asked 2026-09-17
Q: Pond of fish, model catches red fish. Describe high-precision/low-recall and high-recall/low-precision in terms of what is in the net.
A: High precision, low recall = everything you caught IS red, but you missed many red fish (small, clean catch). High recall, low precision = you caught most of the red fish, but hauled in a lot of blue ones too (big, dirty catch). Precision is exactness/quality of the catch; recall is quantity/completeness of red fish found.
Asked: 2026-09-17 ❌ (answers swapped — described low precision as high precision)
Linked flag: FP-4, FP-5

### QB-INTROML-0007 · [AUS] · interview-style · deck 5 Overfitting p.16 · first asked 2026-09-17
Q: Two models generalize about equally well but one is far more complex. Which do you ship, and what principle backs it?
A: The simpler one — **Occam's Razor** (law of parsimony): "given two models of similar generalization errors, prefer the simpler model." Reason: a complex model has a greater chance of having been fitted accidentally, so its apparent performance is likelier to be an artefact of this particular data. Hence complexity belongs in the evaluation: Gen.Error(Model) = Train.Error + α × Complexity(Model).
Asked: 2026-09-17 🟡 (answered "bias-variance trade-off" — adjacent family, not the named principle, and no reason given)

### QB-INTROML-0008 · [AUS]+[OXFORD] · Feynman clinical case · deck 6 p.10 + DL4H L2 · first asked 2026-09-17
Q: A rare-disease screening model flags 500 patients; 40 of them actually have the disease, and it misses 5 cases. Precision problem or recall problem — and how would you put it to a clinician?
A: **Precision problem.** TP=40, FP=460, FN=5 → recall ≈ 40/45 ≈ 89% (it finds nearly every case), precision = 40/500 = 8% (nearly everything it flags is a false alarm). To a clinician: "it almost never misses the disease, but for every real case it sends about eleven healthy people for follow-up." The asymmetry between 460 and 5 *is* the answer — summing them discards it. Worth adding: for rare-disease screening this trade is often deliberate (miss nothing, confirm downstream), which is why the metric you optimise follows the clinical cost.
Asked: 2026-09-17 🟡 (classified 460 FP / 5 FN correctly — first time — then called the two "about the same")
Linked flag: FP-4, FP-5

### QB-INTROML-0009 · [AUS] · forced-choice direction (FP-5 drill) · deck 6 p.10 · asked 2026-09-18
Q: A model is retuned to flag twice as many cases — a few more true positives, many more false alarms. Which of precision/recall rises and which falls?
A: Recall rises (TP up, FN down — the extra real cases found were previously misses). Precision falls (FP grows far faster than TP). Denominators tell you directly: recall = TP/(TP+FN), precision = TP/(TP+FP).
Asked: 2026-09-18 ✅ (reasoned from the denominators unprompted; minor slip — said FN "stays the same" when it falls slightly)
Linked flag: FP-4 (1/3), FP-5 (1/3)

### QB-INTROML-0010 · [AUS] · forced-choice direction (FP-5 drill) · deck 4 p.35–36 · asked 2026-09-18
Q: Node A = 50 records all one class; Node B = 50 records split 25/25. Which has the higher GINI, and which is the tree moving towards?
A: Node B (25/25) has the higher GINI — maximum impurity, least useful for classification. The tree splits *towards* Node A, the pure node, where GINI = 0.
Asked: 2026-09-18 ✅ (both halves correct)
Linked flag: FP-3 (1/3), FP-5 (1/3)

### QB-INTROML-0011 · [AUS] · interview-style + mechanism · deck 3 p.13–17 · asked 2026-09-18
Q: "KNN performs poorly on patient age, weight and annual income. What do you check first?" — then: "Why does that happen? Be precise."
A: Feature scaling — AND the mechanism: Euclidean distance squares raw differences, so income (spread over tens of thousands) contributes a squared term that dwarfs age or weight (spread over tens). The neighbour ranking is then decided by income alone; the other features are arithmetically invisible. Fix: min-max scaling, or standardise to mean 0 / sd 1.
Asked: 2026-09-18 🟡 (said "scaling", stopped there — the requested mechanism was not produced)
Linked flag: FP-1, FP-9

### QB-INTROML-0012 · [AUS] · reverse flashcard (FP-7 drill) · deck 5 p.16 · asked 2026-09-18
Q: Name the principle: "it is futile to do with more what can be done with fewer — prefer the simpler of two models with similar generalization error." Then one line on why.
A: **Occam's Razor** (law of parsimony). Why: a complex model has more ways to fit this particular dataset by accident, so its apparent performance is likelier to be an artefact of the sample than a property of the problem. Hence complexity enters the evaluation: Gen.Error = Train.Error + α × Complexity.
Asked: 2026-09-18 🟡 (named it correctly — the D1 substitution behaviour is fixed — but gave no justification)
Linked flag: FP-7, FP-9

### QB-INTROML-0013 · [AUS] · pre-test → taught · deck 2 p.9–11 · asked 2026-09-18
Q: Classify by attribute type: zip code · 1–5 star rating · temperature in °C · weight in kg.
A: Nominal · ordinal · interval · ratio. The deck's test is four properties — distinctness (=), order (<>), meaningful differences (+−), meaningful ratios (×÷). Interval has meaningful differences but no true zero (10°C is not twice 5°C); ratio has a true zero so multiples are meaningful. Kelvin is ratio, Celsius/Fahrenheit are interval.
Asked: 2026-09-18 ❌ (1/4 — zip correct; star→ratio, °C→ordinal, kg→ordinal)
Linked flag: FP-8

### QB-INTROML-0014 · [AUS] · pre-test → taught · deck 2 p.28 · asked 2026-09-18
Q: Name the data quality problems the deck lists, and say which you'd fix by dropping the feature rather than repairing it.
A: Noise and outliers · wrong data · fake data · missing values · duplicate data. Drop the *feature* when missing values dominate it (his own margin note: "so many missing values → drop one of them"); drop the *record* for duplicates, keeping the most recent. Cleaning = detecting and correcting or removing corrupt/inaccurate records.
Asked: 2026-09-18 ❌ (offered "missing at random" only — a statistical missingness mechanism, not the deck's taxonomy)

### QB-INTROML-0015 · [AUS] · applied intuition (FP-2 new angle) · deck 3 p.18 · asked 2026-09-18
Q: Two clinical reports on the same patient — a 2-page summary and a 20-page workup using the same vocabulary. Which measure calls them similar, which calls them far apart, and what property of each decides it?
A: Cosine calls them similar; Euclidean calls them far apart. Property: **Euclidean measures magnitude, cosine measures direction.** d(a,b)=√Σ(aᵢ−bᵢ)² grows with every count difference, and the long report's counts are several times larger in every coordinate. cos(θ)=(a·b)/(‖a‖‖b‖) divides out both magnitudes, so multiplying a vector by any positive constant leaves it unchanged — only the *proportions* of the vocabulary survive. That invariance is why the deck says cosine is better with text.
Asked: 2026-09-18 🟡 (direction correct unprompted; property "I don't know", asked to be shown the formula)
Linked flag: FP-2, FP-9

### QB-INTROML-0016 · [AUS] · applied means (FP-8 + FP-5 drill) · deck 2 p.9–11 · asked 2026-09-18
Q: A colleague takes the mean of (a) ZIP codes, (b) pain scores 1–10, (c) weights in kg. Which mean is meaningless, which dubious, which fine — and what property decides each?
A: (a) meaningless — ZIP is **nominal**, only distinctness holds, so mode is the summary statistic, not mean. (b) dubious — pain is **ordinal**: order holds but differences are not meaningful, so "average pain 4.7" assumes 4→5 is the same step as 8→9. (c) fine — kg is **ratio**: true zero, so sums, means and multiples are all meaningful.
Asked: 2026-09-18 🟡 (all three sorted correctly and volunteered mode for ZIP; but labelled weight "interval (no absolute zero)" — kg has a true zero and is ratio)
Linked flag: FP-8, FP-5

### QB-INTROML-0017 · [AUS] · pre-test (lazy learning) · deck 3 KNN p.24 · asked 2026-09-22 · **see Corrections at the top**
Q: KNN is called a **lazy learner**. Where does the computational work happen, and name one practical cost that follows from that.
A: There is **no explicit learning step** — building the model is fast because nothing is built; all the work is deferred to **prediction time**, where distances to every training record must be computed. Costs the deck lists: computationally expensive at prediction, scaling with dataset size *and* feature count; sensitive to the proximity measure and to unscaled data; redundant/irrelevant attributes cause problems; missing attributes are hard to handle. Contrast: eager learners do the work once during training. (His own margin note here: *"Prediction you do work → lazy learner → Don't prepare ahead of time. Other Alg, Prepare model during training"*.)
Asked: 2026-09-22 → answered 2026-09-23 ❌ (described what KNN computes and drifted to dimensionality; never reached "prediction time / no training step". **His own margin note on this slide has the answer** — annotation paradox, 4th instance)

### QB-INTROML-0018 · [AUS] · structural reading (curse of dimensionality) · deck 3 KNN p.22 · asked 2026-09-22 · **see Corrections at the top**
Q: The deck plots the ratio **(distance to the farthest point) / (distance to the nearest point)** as the number of features grows. Low dimensions: the ratio is large. High dimensions: it approaches **1**. Say what a ratio of 1 means for KNN's ability to do its job — no arithmetic, just read the quantity.
A: A ratio of 1 means the nearest and farthest points are **the same distance away** — every point is roughly equidistant, so "nearest" stops picking anything out. KNN's entire mechanism is ranking neighbours by distance, and at ratio 1 there is no ranking left to read: the distances no longer distinguish, so the k it selects are arbitrary rather than similar. Cause per the deck: volume grows exponentially with dimension, data becomes sparse, and "closeness" degrades. Deck's remedy: feature selection / dimensionality reduction (his margin note: *"with kNN feature Selection"*, *"samples become equidistant"*).
Asked: 2026-09-22 → answered 2026-09-23 🟡 (*"no difference between the neighbors close or far"* — the reading is right; the consequence for KNN's job, that the ranking then carries no information and the k chosen are arbitrary, was not stated)
Linked: pairs with FP-1 — both are the distance metric failing, once through **scale** and once through **dimension**.

### QB-INTROML-0019 · [AUS] · **formula-reading (the format that worked)** · deck 3 p.13–17 · asked 2026-09-23
Q: Given $d^2=(\text{age}_a-\text{age}_b)^2+(\text{income}_a-\text{income}_b)^2$ — point at the term that decides the neighbour ranking, and say why the other cannot compete.
A: The **income** term. Income differences run to tens of thousands while age differences run to tens, so the income term is orders of magnitude larger and dominates the sum; age contributes a rounding error to the ranking and is effectively invisible. Squaring widens the gap further but is not the cause — even Manhattan distance would be dominated. Fix: min-max scaling, or standardise to mean 0 / sd 1.
Asked: 2026-09-23 ✅ (*"Income decides, it's several magnitudes higher. Age is too small and will get drowned out without scaling."* — **first complete mechanism after four attempts**)
Linked flag: FP-1 (1/3) · note: this is the format to reuse for every mechanism from now on

### QB-INTROML-0020 · [AUS] · pre-test · deck 3 KNN p.19 · asked 2026-09-23 · **see Corrections at the top**
Q: KNN for **regression**: which steps are identical to classification, and which one changes?
A: **Identical:** compute the distance to every training record, then identify the k nearest neighbours. **Changed:** the aggregation step — instead of a majority vote over neighbour *labels*, take the **mean (or median)** of the neighbours' *target values*, and that average is the prediction. Everything upstream of the aggregation is the same algorithm; only how the neighbours are combined differs.
Asked: 2026-09-23 — standing (third of the three pre-tests withdrawn 09-21; the other two returned 09-22)

### QB-INTROML-0021 · [AUS] · contrast (lazy-learner re-frame) · deck 3 KNN p.24 · asked 2026-09-24 · **see Corrections at the top**
Q: A decision tree and a KNN classifier are both given the same 100,000-row training set. One takes a long time to *train* and is then fast at *prediction*; the other is the reverse. Which is which, and what is each one actually doing during its slow phase?
A: **Decision tree = eager.** Slow to train: it searches splits over the whole dataset up front and compiles a model. Prediction is then a handful of comparisons down the tree — near-instant. **KNN = lazy.** Training is instant because **there is no training step at all** — it just stores the data. The cost lands entirely at prediction, where it must compute the distance from the query point to every stored record and then rank them, which scales with both n and d. Deck's framing: "no explicit learning step; the work is done during the prediction phase."
Asked: 2026-09-24 — standing (re-frame after 09-23 ❌, where "where does the work happen" drew a description of what KNN computes)
Linked flag: FP-9


### QB-INTROML-0022 · [AUS] · **formula-reading** · deck 4 Decision Trees — "Measure of Impurity: GINI" · asked 2026-10-17
Q: $\text{Gini}(t) = 1 - \sum_j [p(j\mid t)]^2$, two-class form $2p(1-p)$. Without computing: which $p$ maximises it, which drives it to zero? Then — when the tree searches for a split, is it pushing this number up or down in the children, and why is that a good split?
A: **Max at $p=0.5$** (classes equally distributed — the deck's "least beneficial situation for classification"); **zero at $p=0$ or $p=1$** (all records one class — "most beneficial"). The tree pushes it **down**: it scores candidate splits by the weighted Gini of the children and picks the lowest. Low child impurity means each child is closer to a single class, so the path to a leaf resolves the label in fewer questions — the split has bought information.
Asked: 2026-10-17 — standing
Linked flag: FP-3 (1/3) · deliberately a different angle from the D2 pass: that one asked where the max sits, this one asks what the tree *does* with it

### QB-INTROML-0023 · [AUS] · **formula-reading + forced choice** · deck 6 Class Imbalance — "Alternative Measures" · asked 2026-10-17
Q: $P = \frac{TP}{TP+FP}$, $R = \frac{TP}{TP+FN}$. Same numerator. (a) Which denominator is "everything I flagged" and which is "everything that was actually there"? (b) Sepsis screen: a miss is catastrophic, a false alarm costs ten minutes. Which do you protect?
A: **(a)** $TP+FP$ = everything the model **flagged** (precision — of what I caught, how much was right). $TP+FN$ = everything that **was** positive (recall — of what was there, how much did I catch). The deck's pond: precision is how many of the fish caught are red; recall is how many of the red fish you caught. **(b) Protect recall.** $FN$ is the dead patient; $FP$ is ten minutes. You accept precision falling — more blue fish in the net — because the loss function is wildly asymmetric.
Asked: 2026-10-17 — standing
Linked flag: FP-4 (1/3)

### QB-INTROML-0024 · [AUS] · complete the sentence + mechanism · deck 5 Model Overfitting — "Reasons for Model Overfitting" · asked 2026-10-17
Q: "A model is overfitting when its training error is ______ and its test error is ______." Then: the deck gives **two** reasons. One is about the model. What is the other?
A: Training error **small**, test error **large** (model too complex). Underfitting is the mirror: too simple, **both** errors large. The two reasons: **high model complexity** and **not enough training data**. The second is the one that gets forgotten — if the training set is under-representative, test error rises while training error falls as you add nodes; doubling the data narrows the train/test gap at the same node count. So "overfitting" is not purely a property of the model, it is a relation between model capacity and how much data you have.
Asked: 2026-10-17 — standing

### QB-INTROML-0025 · [AUS] · contrast · deck 4 Decision Trees — "ID3 / CART" · first asked 2026-10-18 (banked, unasked)
Q: ID3 and CART both build trees but score candidate splits differently, and one of them can only build a particular shape of tree. Which is which?
A: **ID3** uses **information gain** (entropy-based) and allows **multi-way** splits. **CART** uses the **GINI index** and constructs **binary trees only** — every split is two-way. Both sit on Hunt's algorithm; what differs is the impurity measure and the branching factor.

### QB-INTROML-0026 · [AUS] · complete the sentence · deck 4 Decision Trees — "Stopping Criteria of Hunt's Algorithm" · first asked 2026-10-18 (banked, unasked)
Q: Hunt's algorithm stops splitting a node in two situations. One is obvious. The other is the awkward one — records that are **identical in every attribute** but **differ in class label**. What does the algorithm do there, and why can it not just keep splitting?
A: It **declares the node a leaf** and labels it with the **majority class** of the records at that node. It cannot split further because splitting requires an attribute test that separates the records, and by assumption no attribute distinguishes them — there is no question left to ask. This is irreducible error: the data itself cannot resolve the label, so the tree stops and accepts the majority.

### QB-INTROML-0027 · [AUS] · forced choice (direction) · deck 4 Decision Trees — "How should training records be split?" · first asked 2026-10-18 (banked, unasked)
Q: A continuous attribute can be split **binary** ($A < v$ vs $A \ge v$) or **multi-way** by discretising into ranges. Which is the more compute-intensive at training time, and what is the compensating advantage?
A: **Binary is the more compute-intensive** — the deck's point: it considers **all possible cut points** $v$ and finds the best one, so cost scales with the number of distinct values. The compensation is that the cut is chosen by the data rather than fixed in advance. Multi-way needs ranges decided up front (equal-interval bucketing, equal-frequency/percentiles, or clustering), which is cheap but bakes in a choice the data never got to make.

### QB-INTROML-0028 · [AUS] · **mechanism, interview-style** · deck 5 Model Overfitting — "Notes on Overfitting" · first asked 2026-10-18 (banked, unasked)
Q: The deck states flatly that "training error does not provide a good estimate of how well the tree will perform on previously unseen records." An interviewer asks: *why not — what exactly is training error measuring instead?*
A: Training error measures how well the tree has **memorised the records it was fitted on**, and the tree was built by searching splits **chosen to minimise exactly that number**. So it is scored on its own answer key: drive complexity up and training error can be pushed arbitrarily toward zero while the tree fits noise specific to that sample. What you actually need is **generalization error**, estimated either with a **validation set** held out of fitting, or by **incorporating model complexity** into the score so that extra nodes have to pay for themselves.

### QB-INTROML-0029 · [AUS] · forced choice (direction) · deck 5 Model Overfitting · first asked 2026-10-18 (banked, unasked)
Q: Two failing models. Model A: training error 2%, test error 30%. Model B: training error 28%, test error 31%. Which is overfitting, which is underfitting, and which one would **more training data** help most?
A: **A overfits** (small training error, large test error — too complex). **B underfits** (both errors large — too simple). **More data helps A**: the deck's experiment shows that doubling the instances narrows the train/test gap at a given number of nodes. More data does **little for B** — its problem is capacity, not sample size; a model too simple to capture the structure stays too simple with twice as much of it.

### QB-INTROML-0030 · [AUS] · **formula-reading** · deck 6 Class Imbalance — "F-measure" · first asked 2026-10-18 (banked, unasked)
Q: $F = \frac{2rp}{r+p}$, the harmonic mean of recall and precision. Why the **harmonic** mean rather than the ordinary average $\frac{r+p}{2}$? Read it off the expression.
A: The numerator carries the **product** $rp$, so if either term goes to zero the whole F goes to zero — the arithmetic mean would still read 0.5. That is the point: a model that flags **every** patient has recall 1 and precision near 0, and the ordinary average would reward it handsomely. The harmonic mean refuses to average away a disaster in one component; it sits close to the **smaller** of the two, so a good F requires both to be decent at once.

### QB-INTROML-0031 · [AUS] · **the trap** · deck 6 Class Imbalance — the 990/1000 worked example · first asked 2026-10-18 (banked, unasked)
Q: 1000 patients, 10 have the disease. A model predicts "healthy" for every single one. Its accuracy is **99%**. Without computing anything further: what are its recall and precision **on the disease class**, and what does this say about accuracy as a metric?
A: **Recall on the disease class = 0** (it caught none of the 10). **Precision is undefined** — it never made a positive prediction, so the denominator $TP+FP$ is zero. Accuracy is 99% because it is dominated by the 990 negatives it got right for free. Under class imbalance, **accuracy measures the majority class and little else** — which is precisely why the deck introduces precision, recall, F-measure and ROC as "alternative measures".

### QB-INTROML-0032 · [AUS] · identify-the-point · deck 6 Class Imbalance — "ROC Curve" · first asked 2026-10-18 (banked, unasked) · **see Corrections at the top**
Q: The ROC plane plots **TPR against FPR**. Name what sits at each of these: **(0,0)**, **(1,1)**, **(1,0)**, and the **diagonal**.
A: **(0,0)** — declare everything **negative** (catch nothing, raise no alarms). **(1,1)** — declare everything **positive** (catch everything, alarm on everyone). **(1,0)** — the **ideal**: every positive caught, no false alarms. **The diagonal** — **random guessing**; a model on that line carries no information, and anything below it is worse than a coin.

### QB-INTROML-0033 · [AUS] · mechanism · deck 6 Class Imbalance — "ROC Curve" · first asked 2026-10-18 (banked, unasked)
Q: The deck says a classifier that returns **only the predicted class** gives a **single point** in ROC space, and that to draw a *curve* the classifier must produce **continuous-valued output**. Why — where does the curve actually come from?
A: The curve is swept out by **varying the decision threshold**. A continuous score (a probability, a distance) can be cut at any threshold, and each threshold yields a different (FPR, TPR) pair — lower the bar and both rise together. A hard class label has already had the threshold applied and thrown the score away, so there is nothing left to vary: one model, one operating point. **The ROC curve is a picture of one model at every threshold**, not of many models.

### QB-INTROML-0034 · [AUS] · say-it-precisely · deck 6 Class Imbalance — "AUC" · first asked 2026-10-18 (banked, unasked) · **see Corrections at the top**
Q: AUC = 0.7. Complete the deck's own sentence: "there is a 70% chance that the model will ______". The precise wording matters here — it is a very easy one to say loosely in an oral.
A: "...a 70% chance that the model will be able to **distinguish between the positive class and the negative class**." Said properly: given one random positive and one random negative, there is a 70% chance the model **scores the positive higher**. It is **not** "70% accurate" and **not** "70% of predictions are right" — AUC is about **ranking**, and it is threshold-free, which is exactly why it survives class imbalance where accuracy does not.

### QB-INTROML-0035 · [AUS] · odd-one-out · decks 4–6 · first asked 2026-10-18 (banked, unasked)
Q: Four things a tree-builder might do: **(1)** pick the split with the lowest weighted child Gini · **(2)** stop splitting when a node is pure · **(3)** keep splitting until every leaf holds one record · **(4)** hold out a validation set to estimate generalization error. Which is the odd one out, and why?
A: **(3).** The other three are the algorithm working as intended; (3) is the definition of **overfitting** — a tree grown until it has memorised each record individually has driven training error to zero and learned the noise. It is also what **early stopping criteria** and **model selection** exist to prevent.

### QB-INTROML-0036 · [AUS] · **interview-style, follow-up chain** · decks 5–6 · first asked 2026-10-18 (banked, unasked)
Q: *"You've built a classifier for a rare condition and it reports 97% accuracy. Walk me through what you'd check before believing it."* Then the follow-up you should expect: *"Suppose precision is high and recall is poor — what do you change?"*
A: **First:** the base rate. If the condition occurs in 3% of cases, 97% accuracy is exactly what predicting "no" every time achieves — so look at the **confusion matrix**, not the headline, and read **precision and recall on the minority class**. Then **F-measure** for a single number that cannot be gamed by one component, and **ROC/AUC** for threshold-free ranking quality. **Follow-up:** high precision, poor recall means the model is **too conservative** — when it flags, it is right, but it is flagging too little. **Lower the decision threshold** (move up the ROC curve, accepting more FP), and address the imbalance itself in training. Say the direction out loud: you are trading precision away to buy recall, and that trade is only correct because a miss costs more than a false alarm.

### QB-INTROML-0037 · [AUS] · **formula-reading (base rates)** · deck 7 Naive Bayes — "Example of Bayes Theorem" · first asked 2026-10-18 (banked, unasked) · **see Corrections at the top**
Q: $P(M\mid S) = \frac{P(S\mid M)\,P(M)}{P(S)}$. Meningitis causes a stiff neck **50%** of the time, yet the deck's answer for $P(M\mid S)$ comes out around **0.0002**. Don't compute — point at the term responsible, and say what the clinical lesson is.
A: **$P(M) = 1/50{,}000$** — the **prior**, the base rate. A likelihood of 0.5 sounds damning but it only ever *multiplies* a prior that is already minuscule, and the denominator $P(S)=1/20$ (stiff necks are common) divides it further. The lesson is **base-rate neglect**: "this symptom appears in half of all cases" says almost nothing about whether *this patient* has the disease when the disease is rare. Same structure as a screening test with a great sensitivity and a terrible positive predictive value — and the same reason accuracy misleads under class imbalance (deck 6).

### QB-INTROML-0038 · [AUS] · **mechanism — why the assumption exists at all** · deck 7 Naive Bayes — "Using Bayes Theorem for Classification" · first asked 2026-10-18 (banked, unasked)
Q: The deck asks: *"Can we estimate $P(Y \mid X_1, X_2, \dots, X_d)$ directly from data?"* The answer is effectively no. **Why not** — and what does the conditional-independence assumption buy you?
A: Estimating the **joint** conditional directly means you need training examples for **every combination** of the $d$ feature values. The number of combinations grows multiplicatively with $d$, so beyond a handful of features almost every cell is empty and the estimate is garbage. **Conditional independence** — assuming $P(X_1,\dots,X_d \mid Y) = \prod_i P(X_i \mid Y)$ — replaces one impossible $d$-dimensional estimate with $d$ easy **one-dimensional** ones, each of which has plenty of data. That is the whole trade: a known-false assumption bought in exchange for estimates you can actually compute.

### QB-INTROML-0039 · [AUS] · forced choice (direction) · deck 7 Naive Bayes — "Conditional Independence" · first asked 2026-10-18 (banked, unasked)
Q: Two spam features: **(A)** "contains the word *deal*" and "contains the word *offer*" — heavily correlated. **(B)** "contains the word *deal*" and "arrived at 3am" — roughly unrelated. Naive Bayes multiplies the per-feature probabilities in both cases. In which case does it go wrong, and **in which direction** does the error push?
A: **(A).** When features are correlated, multiplying treats one piece of evidence as **two independent pieces**, so the model **double-counts** it and the posterior becomes **over-confident** — pushed too hard toward whichever class that evidence favours. The direction matters: Naive Bayes' probability *estimates* become badly calibrated, but the **ranking** often survives, which is why it still classifies well while its confidence numbers should not be trusted. **(B)** is the case the assumption was written for.
Linked flag: FP-5 (directional inversion — this is a deliberate "which way does it break" item)

### QB-INTROML-0040 · [AUS] · **formula-reading (the deck's own worked comparison)** · deck 8 Regression I — "Why Sum of Squared Error (SSE)?" · first asked 2026-10-18 (banked, unasked) · **see Corrections at the top**
Q: The deck compares two candidate regression lines. Under **$\sum|\text{error}|$** both score **4** — a tie. Under **$\sum(\text{error})^2$** the blue line scores **10** and the orange **8**. Why does squaring break the tie, and what property does that give least squares that absolute error lacks?
A: Squaring is **convex and grows faster than linearly**, so it **penalises one large error far more than several small ones**. Absolute error is indifferent between $|1|+|3|$ and $|2|+|2|$ — both are 4 — while squaring prefers the balanced split ($4+4=8$ beats $1+9=10$). The property gained: **a unique solution.** Many lines can minimise $\sum|\text{error}|$; only one minimises $\sum(\text{error})^2$. The deck's phrasing: *"there can be multiple lines that minimise $\sum|\text{error}|$, but only one will minimise $\sum(\text{error})^2$."* The cost is sensitivity to outliers — the same squaring that buys uniqueness lets one bad point drag the line.

### QB-INTROML-0041 · [AUS] · **mechanism** · deck 8 Regression I — "Sum of Squared Error (SSE)" · first asked 2026-10-18 (banked, unasked)
Q: The deck calls SSE "not perfect" and gives a specific defect: the **same line** on **more data** scores worse. What is going wrong, and what is the one-line fix?
A: SSE is a **sum**, so it accumulates one term per sample — add more points and the total rises even if the fit is identical. It therefore measures **dataset size as much as fit quality**, and you cannot compare SSE across datasets of different sizes. The fix: **divide by the number of samples** to get the **Mean Squared Error**, $\text{MSE} = \frac{1}{n}\sum(\text{error})^2$. Note which problem this does *not* solve — MSE is still in squared units and still outlier-sensitive; normalising fixes comparability, nothing else.

### QB-INTROML-0042 · [AUS] · say-it-precisely · deck 8 Regression I — "Gradient Descent" · first asked 2026-10-18 (banked, unasked)
Q: In the deck's own terms, what is gradient descent **searching over**, and what is it **minimising**? An oral examiner will not accept "it finds the best line" — be precise about which objects move.
A: It searches over the **parameters** — the coefficients $w_0, w_1$ of the line — and minimises the **cost function** $J(w_0, w_1)$, which here is the **MSE** of the predictions against the actual values. So: the *data* is fixed, the *weights* move, and the quantity being driven down is the averaged squared residual. Saying "it finds the best line" describes the outcome and skips every mechanism the examiner is listening for.
Linked flag: FP-9 (stops at the label — this item is designed so that the label *is* the wrong answer)

### QB-INTROML-0043 · [AUS] · cross-deck link · deck 9 Regression II — "Multivariate Polynomial Regression" · first asked 2026-10-18 (banked, unasked)
Q: Polynomial regression has a `degree` you set yourself. Connect it to deck 5: what happens to **training error** and to **test error** as you raise the degree, and which of the two reasons for overfitting does this correspond to?
A: **Training error falls monotonically** — a higher-degree polynomial can bend through more points, and at a high enough degree it passes through all of them exactly. **Test error falls then rises**, the classic U. This is deck 5's **"high model complexity"** reason, with the degree acting as the complexity dial, exactly as node count does for a tree. The other reason — not enough training data — is the same curve seen from the other side: whether a given degree overfits depends on how many points you have.

### QB-INTROML-0044 · [AUS] · name-the-term · deck 7 Naive Bayes — "Bayes Theorem" · first asked 2026-10-18 (banked, unasked)
Q: Name each piece of $P(Y\mid X) = \frac{P(X\mid Y)P(Y)}{P(X)}$ with its proper term — all four — and say which one the *training data* gives you most directly.
A: $P(Y\mid X)$ **posterior** · $P(X\mid Y)$ **likelihood** · $P(Y)$ **prior** · $P(X)$ **evidence** (or marginal). The **prior** comes most directly from the training data — it is just the class frequency. The likelihood is estimated per feature under the naive assumption. The evidence is usually not computed at all: it does not depend on $Y$, so for *classification* you can compare $P(X\mid Y)P(Y)$ across classes and **normalise at the end** — which is exactly what the deck's spam example does when it divides by $(0.04+0.03)$.
Linked flag: FP-7 (adjacent-concept substitution — the four names are precisely the place a neighbouring term gets reached for)

### QB-INTROML-0045 · [AUS] · **interview-style, follow-up chain** · decks 7–9 · first asked 2026-10-18 (banked, unasked)
Q: *"Naive Bayes is called naive because of an assumption that is almost never true. So why is it still a reasonable first thing to try?"* Then the follow-up: *"When would you not reach for it?"*
A: **Why it works anyway:** the assumption damages the **calibration** of the probabilities more than the **ordering** of the classes — and classification only needs the argmax. It also has very few parameters, so it trains on tiny datasets, runs in time linear in the features, and has no hyperparameters worth tuning. As a baseline it costs minutes and tells you whether the problem is easy. **When not to:** when the features are strongly dependent in ways that matter (the double-counting of QB-0039), when you need **trustworthy probabilities** rather than a label — a clinical risk score you will threshold, say — or when feature interactions carry the signal, since Naive Bayes cannot represent an interaction at all; it looks at each feature in isolation by construction.

### QB-INTROML-0046 · [AUS] · forced choice (direction) · deck 13 Cluster Analysis I — "Partitional / Hierarchical" · first asked 2026-10-19 (banked, unasked)
Q: Two clusterings of the same patients. **(A)** every patient lands in exactly one of 4 groups. **(B)** a nested tree you can cut at any level to get 2, 5 or 20 groups. Name each type, and say which one forces you to commit to the number of clusters **before** you look at the result.
A: **(A) partitional** — a division of the objects into non-overlapping subsets, one cluster each. **(B) hierarchical** — a set of **nested** clusters organised as a tree, read off a dendrogram. **(A) forces the commitment**: K-means needs K specified up front. The deck is candid that this "can be a drawback, but you get to try more K and choose the best performance." Hierarchical defers the choice to *after* the computation — you build the tree once and cut it wherever you like.

### QB-INTROML-0047 · [AUS] · **mechanism** · deck 13 Cluster Analysis I — "K-means Clustering" · first asked 2026-10-19 (banked, unasked) · **see Corrections at the top**
Q: K-means in the deck's own two steps: each point goes to the cluster with the **closest centroid**, then centroids are **recomputed**. Why does repeating those two steps make things better rather than wandering — what is each step doing to the same quantity?
A: Both steps **decrease the within-cluster SSE**, and neither can increase it. **Assignment:** moving a point to a nearer centroid can only shorten its squared distance. **Update:** the mean is the point that minimises summed squared distance to a set, so recomputing the centroid can only shorten the total for that cluster. A quantity that never rises and is bounded below must settle, which is why K-means **converges**. What it does *not* guarantee is converging to the best answer — it finds a local minimum, and which one depends on the **initial centroids**, which the deck notes are chosen randomly.

### QB-INTROML-0048 · [AUS] · say-it-precisely · deck 15 Cluster Analysis III — "DBSCAN: Core, Border and Noise Points" · first asked 2026-10-19 (banked, unasked)
Q: DBSCAN labels every point as one of three kinds using two parameters, **Eps (ε)** and **MinPts**. Define all three labels precisely — the definitions are nested, and the nesting is the thing to get right.
A: **Core point:** has at least **MinPts** points within distance **Eps** — it sits inside a dense region. **Border point:** **not** a core point, but lies within the Eps-neighbourhood **of** a core point — on the edge of a dense region. **Noise / outlier:** **neither** core nor border. Note the order the definitions depend on each other: border is defined by reference to core, and noise purely by exclusion of the other two. The algorithm then forms clusters from the core points and attaches each border point to a neighbouring cluster.

### QB-INTROML-0049 · [AUS] · **contrast, interview-style** · decks 13 & 15 · first asked 2026-10-19 (banked, unasked)
Q: *"You have patient data with two long curved cohorts and a handful of recording errors scattered far from everything. Would you reach for K-means or DBSCAN, and why?"*
A: **DBSCAN**, on two counts the deck makes explicitly. **Shape:** density-based clustering discovers clusters of **arbitrary shape**, because a cluster is a maximal set of density-connected points rather than a ball around a centroid — K-means, assigning by distance to a centre, carves space into convex regions and will cut a long curve in half. **Outliers:** DBSCAN **labels noise points as noise**, whereas K-means must assign *every* point to some cluster, so the scattered errors get forced into a cohort and drag its centroid with them. The costs to say out loud: DBSCAN needs Eps and MinPts rather than K, and it struggles when real clusters have very different densities.

### QB-INTROML-0050 · [AUS] · forced choice (direction) · deck 2 Data — "Attribute Transformation" · first asked 2026-10-19 (banked, unasked) · **see Corrections at the top**
Q: Min-max scaling maps a feature to $[0,1]$; standardisation maps it to mean 0, sd 1. One of the two is badly disturbed by a single extreme outlier. **Which, and in which direction does the damage go?**
A: **Min-max.** Its denominator is $\max - \min$, so one extreme value **sets the range**: every other point gets **compressed into a narrow band near zero**, and the feature loses its ability to discriminate between the ordinary cases — which is the opposite of what scaling was for. Standardisation uses the mean and standard deviation, which an outlier shifts but does not hand control of, so the bulk of the data keeps its spread. The direction is the memorable part: the outlier does not get flattened, **everything else does**.
Linked flag: FP-1 / FP-5 (scaling again, as a direction question)

### QB-INTROML-0051 · [AUS] · the four problems · deck 2 Data — "What kinds of data quality problems?" · first asked 2026-10-19 (banked, unasked) · **see Corrections at the top**
Q: The deck lists four categories of data quality problem. Name all four, and for **missing values** give the two responses it mentions.
A: **Noise and outliers · missing values · duplicate data ·** and **inconsistent/wrong values** (the deck's data-entry and sensor-failure examples). For missing values the two responses are **impute** — fill the missing entries so the rest of the record stays usable — or **drop**, either the record or, when a column has so many missing values that imputing would invent most of it, the whole attribute. Worth adding in an oral: imputation is not free, it injects your assumption about the missing mechanism into the data.

### QB-INTROML-0052 · [AUS] · why-it-exists · deck 2 Data — "Dimensionality Reduction / feature selection" · first asked 2026-10-19 (banked, unasked)
Q: The deck's preprocessing recipe ends with "apply feature selection and dimensionality reduction methods." An examiner asks what those are **for** — give two distinct reasons, one statistical and one practical.
A: **Statistical:** as dimensions grow, points spread out and distances between them become more alike, so distance-based methods lose discriminating power and models need exponentially more data to fill the space — and **redundant or irrelevant features add variance without adding signal**. **Practical:** fewer dimensions means less computation and memory, and a model you can actually visualise and explain. The deck's own note about one-hot encoding is the link worth making: encoding a many-category attribute **creates** the high dimensionality that feature selection then has to remove.

### QB-INTROML-0053 · [AUS] · odd-one-out · deck 2 Data — "Data Preprocessing" · first asked 2026-10-19 (banked, unasked)
Q: Four preprocessing operations: **(1)** aggregation · **(2)** sampling · **(3)** discretisation · **(4)** training a classifier to impute a column. Three are in the deck's preprocessing list. Which is the odd one out, and what distinguishes it?
A: **(4).** The first three are the deck's own preprocessing operations — combining records, taking a subset, turning a continuous attribute into bins. (4) is **modelling dressed as preprocessing**: it fits a predictor on the data it is about to alter, which risks **leaking** information between the imputed column and whatever you later train, and makes the pipeline's behaviour depend on a model nobody is evaluating. It can be legitimate, but it belongs inside the cross-validation fold, not in a preprocessing step applied once to everything.
