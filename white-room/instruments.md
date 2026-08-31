# INSTRUMENTS

The five logs. These are not admin — they are the primary intervention.

Identity updates through **behavioural evidence**, not visualisation. The log is what converts an event into evidence, because memory won't. Do everything else in the program and skip these, and change is slow and unreliable. Do half of everything else and keep these religiously, and it works.

**Time cost: 15 minutes/day.** Non-negotiable.

---

## 1. THE PREDICTION LOG

The most important artifact in the program. It is the only instrument that can tell training apart from self-flattery — and self-flattery feels identical from the inside.

### Schema

| Field | Type | Notes |
|---|---|---|
| `date` | Date | Date written, not date resolved |
| `subject` | Text | Person or group |
| `prediction` | Text | **Falsifiable.** See rules below |
| `confidence` | Number 50–99 | Below 50 means predict the opposite |
| `type` | Select | `individual` / `group` / `negotiation` / `self` / `structural` |
| `resolves_by` | Date | Set it now; unresolvable predictions are worthless |
| `outcome` | Select | `correct` / `wrong` / `partial` / `unresolved` |
| `what_i_missed` | Text | **Where the learning happens.** Fill even when correct |
| `read_source` | Select | `behavioural` / `structural` / `base_rate` / `gut` — reveals which of your read-modes actually works |

### The five rules

1. **Falsifiable.** "He'll be difficult" is worthless. "He counters below $4,800 and cites headcount budget rather than my experience" is a prediction.
2. **Confidence in %, always.** Untracked confidence is where all self-deception lives.
3. **Written before the outcome.** Retrospective logging teaches nothing but hindsight bias.
4. **`what_i_missed` on every resolved entry, including correct ones.** Being right for the wrong reason is a failure that looks like a success — and it is the single most common way this instrument gets corrupted.
5. **Three per day minimum.** Volume beats profundity. You need the sample size for calibration to mean anything.

### Monthly calibration

Bucket every resolved prediction by stated confidence and compare to hit rate.

| Bucket | Predictions | Correct | Actual % | Stated % | Gap |
|---|---|---|---|---|---|
| 50–59% | 22 | 12 | 55% | 55% | **0** |
| 60–69% | 31 | 17 | 55% | 65% | **−10** |
| 70–79% | 40 | 26 | 65% | 75% | **−10** |
| 80–89% | 18 | 13 | 72% | 85% | **−13** |
| 90–99% | 6 | 4 | 67% | 94% | **−27** |

*(Illustrative month-2 numbers — this is roughly what a real beginner's table looks like.)*

Read it like this:
- **Negative gaps = overconfidence.** Universal at the start. The gap widening at higher confidence — as above — is the classic beginner signature: you are worst exactly where you feel most certain.
- **Positive gaps = underconfidence.** Rarer, and cheaper to fix.
- **Brier score**, if you want one number: `mean((confidence/100 − outcome)²)` where outcome is 1 or 0. Lower is better. 0.25 is chance. Track the trend, not the absolute.

### Trajectory

| Month | Raw accuracy | Calibration gap |
|---|---|---|
| 1 | 50–60% | −15 to −25 (badly overconfident) |
| 6 | 65–70% | −8 to −12 |
| 18 | 75%+ on hard questions | under −10, ideally under −5 |

**This number is the honest measure of whether you are becoming what you want to become.** Nothing else in the program is as diagnostic.

---

## 2. THE ACTOR FILE

One page per person who matters. Start with 10–15.

### Schema

```
NAME:
RELATIONSHIP / CONTEXT:
LAST UPDATED:

STATED GOALS:
ACTUAL GOALS:              [inference — confidence: __%]
FEARS:                     [inference — confidence: __%]
SELF-IMAGE BEING PROTECTED: [inference — confidence: __%]
    ^ the single most predictive field. What must remain true
      about themselves for them to feel okay?

STRUCTURAL:
  Compensated on:
  Who can fire / block them:
  Who they defer to:
  What they'd have to explain if this fails:
    ^ these four beat every behavioural read you will ever make.
      Incentives predict behaviour far better than personality does,
      and unlike personality, incentives can be researched.

WOULD TRADE:
WOULD NEVER TRADE:
THEIR MODEL OF ME:         [almost nobody builds this field. It is
                            where competency #6 lives.]

OPEN QUESTIONS:            [what I'd need to learn to model them better]
PREDICTION HISTORY:        [link to their entries in the prediction log]
```

### The discipline

**Mark every read as inference with a confidence level. Never as fact.** The moment you write a read as fact you stop testing it, and the file becomes a record of your assumptions rather than an instrument.

Revise on contact with evidence. A file that never changes is a file you have stopped thinking about.

---

## 3. THE REACTIVITY LOG

Layer-2 diagnostics. Every time you are moved off your line.

### Triggers to catch

Irritation · defensiveness · the urge to prove yourself · status anxiety · the flush of being underestimated · the itch to correct someone · needing the last word · checking whether they liked you · rehearsing a comeback afterwards.

### Schema

```
DATE / TIME:
TRIGGER:            what happened, factually
SENSATION:          where in the body, what it felt like
WHAT I DID:         the actual behaviour, honestly
WHAT IT COST ME:    information not gathered, position given away,
                    credibility spent, or "nothing — caught it in time"
LAYER:              1 (perceived) / 2 (generated pressure) / 3 (leaked out)
```

**Week 1: record everything, unfiltered, and do not try to fix any of it.** The volume is the baseline and it will be higher than you expect.

**Metric: frequency per week.** Target −50% by month 6. Note that the goal is not zero — zero would mean Layer 1 has gone dark, which is a failure, not a success (see `emotion-protocol.md`).

---

## 4. THE AFFECT-CONTROL LOG

**This log exists to protect Layer 1.** As Layer 2 goes quiet, you can lose contact with your own emotional signal — which was your best sensing instrument. This is the countermeasure.

### Schema

```
DATE:
SITUATION:
WHAT I PRESENTED:      warmth / concern / amusement / neutrality / interest
WHAT I ACTUALLY FELT:  ← the whole point of this log. Be exact.
                         "nothing" is a valid entry only if true, and
                         a run of "nothing" entries is a warning sign
TECHNIQUE:             reappraisal / suppression / neither-it-was-genuine
COGNITIVE COST:        none / some / heavy
                       ^ heavy cost is the tell for suppression
DID IT LAND:           did they respond as intended?
```

### Metrics

- **Reappraisal ratio** = reappraisal / (reappraisal + suppression). **Target 80%+ by month 18.**
- **Layer-1 integrity check, monthly:** across the month's entries, can you still name what you felt with precision, or has "nothing / neutral" become the default answer? Rising vagueness in this field is the early warning that you are training damage rather than control. If it appears: cut the interface reps, increase open-monitoring meditation, and re-read `emotion-protocol.md` §4.

---

## 5. BASELINES

Recorded once in Phase 0, re-measured quarterly.

**Physical:** bodyweight · bodyfat estimate · 5RM squat, bench, deadlift, OHP · 2km run · resting HR · HRV · 14 days of untouched sleep data.

**Cognitive:** digit span forward and backward · timed mental arithmetic · reading speed with comprehension check · current language levels, honestly assessed.

**The dated strategic analysis.** 500 words, on a real situation, written in week one and **saved untouched.** You reread it at month 18. It will be the most vivid single piece of evidence of change that you own, and it costs you forty minutes now. Do not skip it and do not edit it later.

---

## THE REVIEW CADENCE

**Daily (15 min).** 3 predictions · resolve anything due · reactivity entries as they occur · one reappraisal rep written out · affect-control entry if you ran an interface rep.

**Weekly (45 min).** Score every resolved prediction · running accuracy · reactivity count vs. last week · update actor files touched this week · one counterfactual autopsy (from month 7) · **the honest question: what did I avoid doing this week because it was uncomfortable?**

**Monthly (2 hrs).** Full calibration table · Brier score · reappraisal ratio · reactivity trend · Layer-1 integrity check · read the month's `what_i_missed` column end to end and name the *pattern* — this is where you find your systematic blind spot · progress against phase exit criteria.

**Quarterly (half a day).** Re-measure all baselines · reread `README.md` against your logs · **if the phase's exit criteria are not met, do not advance.** Phase 2's influence work is actively counterproductive without Phase 1's sensing apparatus: acting on bad reads with confidence is worse than not acting at all, because it is legible to observers and it burns the network.
