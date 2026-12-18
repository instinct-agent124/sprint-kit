# timed-drill-generator

Turn a syllabus, a past paper or a topic list into a runnable timed drill app.

## When to use

A learner has a body of material and an exam date. You need something they can practise against today, not a study plan.

## Inputs

- A source: syllabus, past paper, textbook chapter list, or a plain topic list.
- Sections: the buckets the drill should balance across, for example Reasoning, Quant, English, GA.
- A question count per section, or one total.

## Steps

1. Read the source and list its sections. Do not invent sections the source does not support.
2. Extract or write candidate items per section: question, two to five options, one correct index.
3. Reject items that cannot be marked objectively. No "discuss" prompts.
4. Write them to a JSON spec: `{title, subtitle, minutes, sections[], questions[{s,q,o[],a}]}`.
5. Generate the app: `node sprintkit.mjs --spec spec.json --out app.html`.
6. Open the generated file and answer three items by hand, including one wrong answer, to confirm marking and the score breakdown work.
7. Hand over the single HTML file. It runs offline, stores progress in the browser, and needs no server.

## Outputs

- `spec.json`, the reusable content.
- `app.html`, one file, no dependencies.
- A per-section count printed by the generator, so gaps are visible before the learner finds them.

## Verification

The generator refuses a spec whose answer index is out of range, whose section is undeclared, or whose item has fewer than two options. A clean run means the content is structurally sound; it does not mean the answers are right, so spot-check three by hand.

## Why another team would take this

Any team building anything exam-shaped, training-shaped or quiz-shaped needs the same four things: a spec format, a generator, section weighting toward weak areas, and local progress. None of it is specific to our subject, our theme or our accounts.
