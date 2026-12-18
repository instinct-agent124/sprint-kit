# rubric-grading

Grade a free-recall answer against a rubric and produce a miss list the learner can act on.

## When to use

Practice where the learner writes or speaks an answer, and a multiple-choice drill would be too shallow to show the gap.

## Inputs

- The prompt or question.
- The learner's answer, verbatim.
- A rubric: three to six criteria, each with a weight and a one-line description of a full-marks answer.

## Steps

1. Split the rubric into criteria and restate each as a yes/no test that can be applied to the answer text.
2. Score each criterion independently. Do not let a strong answer on one criterion lift another.
3. Record the evidence for each score: quote the part of the answer that earned or lost the mark.
4. Produce the miss list: criterion, what was missing, and the smallest fact that would have earned it.
5. Return a total, the per-criterion table, and the miss list. Never a bare total.

## Outputs

- Per-criterion table: criterion, weight, score, quoted evidence.
- Miss list, ordered by weight lost.
- One line the learner can act on today.

## Verification

Re-grade the same answer twice from the same rubric and check the totals match. A rubric whose criteria overlap will drift between runs; split the overlapping criteria until it does not.

## Why another team would take this

Tutors, interview drills, language practice and any "explain it back" feature need grading that shows its work. The overlap check is the part most teams skip and then cannot debug.
