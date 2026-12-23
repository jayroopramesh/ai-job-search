# The study trainer

The page is "Study HQ", https://claude.ai/artifact/1AVC1zvbbrLdKpV1CQU5TW (slug `0153110d-0a02-4ef2-a5cb-025e42bc9819`). It asks one question at a time, Claude marks the answer and explains the mistake, and every card is scheduled the way Anki does it.

| What | Where |
|---|---|
| The page | `study/trainer/`: `index.html`, `app.js`, `fsrs.js` (the scheduler), `cards.json`, `img/` |
| The cards | `study/trainer/cards.json`, one card per line. This file is the only source. The question banks in `study/question-banks/` are the raw material it was made from. |
| Answers, due dates, settings | the page's own database, readable only by its owner. The comment at the top of `app.js` lists what each document holds. |
| Marking | `prompt()` in `app.js` |

**Test:** `bash study/trainer-tools/test.sh` checks the cards, compares the scheduler with the reference implementation, and plays through the page, including every angle of every real card on a small phone. It takes about 15 seconds. `python3 show.py ../trainer/cards.json [from] [to]` prints cards for reading.

**Fix a card**
1. Check the claim against the lecture text in `study/cache/<course>/`. That text garbles formulas and stops early in some decks, so check a formula, figure or quote in the original PDF in Drive.
2. Edit the card's line in `cards.json`. Never change an `id`, and never reorder or remove angles: saved progress refers to both. A new angle goes at the end, a new card gets the next free number in its course.
3. Run the test. Then put only the changed files on the page (`list_files`, then `publish_files`), commit and push.

**Before changing the page itself**, read the claude-artifacts `guide` (`pages`, `design`). Keep the declared capabilities as they are: `sample`, `dictation`, and `db` with read and write for the owner only.

# The rules for cards

## Who they are for
One person preparing for spoken (oral) exams and interviews. They use a web page: some questions are answered by tapping an option, others by typing or speaking one to three sentences. After each answer they read what was wrong and why. They have been away for months, so every question must make sense on its own.

A card is ONE idea. It holds two or three **angles**: different questions that attack the same idea from different directions. The page shows one angle at a time, on different days, and switches angle after a mistake.

## The fields

```json
{
 "id": "cv-0001",
 "from": ["QB-CV-0001"],
 "course": "cv",
 "deck": "02 Filtering",
 "at": "Nyquist-Shannon sampling theorem",
 "topic": "Sampling too slowly",
 "angles": [
  {"kind": "tap",
   "q": "You halve the sampling rate on a finely detailed texture and strange patterns appear. Which frequencies in the texture cause them?",
   "opts": ["Those below half the new sampling rate", "Those above half the new sampling rate", "All of them equally"],
   "right": 1,
   "why": ["Those are the safe ones. Frequencies below half the sampling rate are captured correctly. The ones above it get misread as lower frequencies.",
           "Anything above half the sampling rate can't be represented, so it shows up as a false low frequency.",
           "The limit splits them. Below half the sampling rate, frequencies survive. Only those above it are misread."],
   "a": "The ones above half the new sampling rate. They can't be represented, so they masquerade as low frequencies. That impersonation is aliasing."},
  {"kind": "say",
   "q": "What is aliasing, and what would you see in an image that suffers from it?",
   "a": "High frequencies that the sampling is too coarse to capture come back as false low frequencies. In an image you see disintegrating textures, moiré patterns and false colour.",
   "pts": ["high frequencies pose as low ones", "one visible symptom: broken-up texture, moiré or false colour"]}
 ],
 "trap": "Saying the detail is simply lost. It is worse than that: it comes back disguised as real low-frequency signal."
}
```

Fields
- `id`: lowercase course prefix (`cv`, `dl4h`, `ml`) + the 4-digit number of the lead source item. IntroML uses `ml`.
- `from`: every source item id the card covers.
- `course`: `cv`, `dl4h` or `ml`.
- `deck`: number and readable name, e.g. "02 Filtering", "05 Matching, indexing and search", "L2 Loss and metrics", "Deck 3 KNN", "Problem Sheet 2".
- `at`: the slide heading and/or slide or question number the source gives. Nothing the source does not give.
- `topic`: 2 to 6 words, sentence case. Must not give the answer away (it is shown above the question).
- `f` (optional): one display formula as TeX, no `$` around it. Shown WITH the question, so it must not give the answer away. Include it whenever the item is about reading a formula.
- `fx` (required when `f` is present): the formula in plain words, naming every symbol. Shown after answering.
- `img`, `w`, `h` (optional): a picture in `study/trainer/img/`, e.g. "qb-cv-0063-hog-examples.webp", with its size in pixels. It is shown with every angle of the card. `crop.py` records how each one was cut from its slide.
- `angles`: 2 or 3.
- `trap` (optional): the mistake people make here and why it is wrong.

Angle kinds
- `tap`: `q`, `opts` (2 to 4), `right` (index of the correct one), `why` (one entry per option, same order), `a`.
- `say`: `q`, `a`, `pts` (1 to 3 things a complete answer must contain, used to mark it). List only what the question asks for. If two reasons are needed, the question says "two".

Word limits (the checker enforces them): q 48, option 14, why 40, a 70, pts entry 16, fx 50, trap 38, topic 6.

## Rules
1. **Only facts in the source item.** You may look at the lecture text in `study/cache/<course>/` to understand something, but add no outside facts. Never attribute something to the lecture when the source says it is the note-writer's own construction or addition.
2. **No calculations.** Nobody will be asked to compute anything. Turn numeric questions into direction, intuition, or "which term decides". A number may appear as an illustration, never as something to work out.
3. **One question per angle, answerable cold.** A source item with parts (a), (b), (c) becomes separate angles. The angles appear on different days, so none may refer to another ("as above", "the same example").
4. **Different directions.** Good sets mix: which way does it move; why does it happen; what breaks if you remove it; name it; spot what is wrong in this claim; where does it fail; apply it to a case. Rewordings of one question do not count as two angles.
5. Give each card at least one `tap` and at least one `say`. Put the angle that best tests the core idea first. Roughly half of all cards should lead with `tap`.
6. **`why` for a wrong option speaks to the person who just chose it**: say what they mixed up, then what is true. "That describes recall. Precision divides by everything you flagged, so false alarms are what hurt it." Never just "Incorrect" or a restatement of the answer. `why` for the right option gives the reason it is right.
7. Wrong options must be tempting (a real confusion, not a joke) and clearly wrong according to the source. Keep options similar in length, do not make the right one the longest, and spread the correct position evenly.
8. **Merge** source items that test the same fact into one card, using their questions as its angles. Do not merge different ideas to save space.
9. Leave out everything about the study campaign: flag codes (FP-4), item ids (QB-...), dates, "verified", "served", "mock", file paths, remarks on earlier answers. Write to "you"; never "he", "his", "she".
10. Plain, short sentences. Name things precisely and define a term the first time you use it in an angle. No slogans, no rhetorical flourishes, no em dashes. British spelling.
11. Maths inside text goes in `$...$` as TeX. Remember to double the backslashes in JSON. Do not use `**bold**` more than once per field; no other Markdown.
12. If you quote a slide, keep the source's words exactly; otherwise paraphrase.
13. If a source item looks factually wrong, do not copy the error. Correct it in the bank too, and say so.
