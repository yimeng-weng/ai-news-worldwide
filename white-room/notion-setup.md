# NOTION SETUP — 90 minutes, Monday

Build this first. **Do not build a custom app yet** — see `README.md` §VII. The system's entire value depends on entry friction being near zero (you must be able to log a prediction on your phone, on the MRT, in eight seconds) and on review discipline. A half-built app you are debugging is a reason not to log, and **the log is the primary intervention.**

Four databases. ~90 minutes. Start logging the same day.

---

## DB 1 — PREDICTIONS

| Property | Type | Config |
|---|---|---|
| `Prediction` | Title | The falsifiable statement |
| `Date` | Date | Default: today |
| `Subject` | Text | Person or group |
| `Actor` | Relation → **Actors** | Optional; links the two instruments |
| `Confidence` | Number | 50–99, percent format |
| `Type` | Select | `individual` · `group` · `negotiation` · `self` · `structural` |
| `Read source` | Select | `behavioural` · `structural` · `base_rate` · `gut` |
| `Resolves by` | Date | Set at creation |
| `Outcome` | Select | `correct` · `wrong` · `partial` · `unresolved` |
| `What I missed` | Text | **Fill even when correct** |
| `Brier` | Formula | see below |

**Brier formula** — paste into the formula field:
```
if(
  or(prop("Outcome") == "unresolved", empty(prop("Outcome"))),
  toNumber(""),
  pow(
    prop("Confidence") / 100
      - (if(prop("Outcome") == "correct", 1, if(prop("Outcome") == "partial", 0.5, 0))),
    2
  )
)
```
Lower is better. 0.25 is chance. **Track the trend, not the absolute.**

**Views to create:**
- `Log today` — filter `Date is today`. Your default mobile view.
- `⚠️ Due to resolve` — filter `Resolves by is on or before today` **and** `Outcome is unresolved`. **Check this daily; it is how the instrument stays honest.**
- `Calibration` — filter `Outcome is not unresolved`, group by `Confidence` (bucket manually 50s/60s/70s/80s/90s), show count + the Brier average.
- `By read source` — group by `Read source`, showing accuracy. **This view tells you which of your read-modes actually works**, and by month 4 it should show `structural` and `base_rate` beating `gut`. If it doesn't, that is the finding.

---

## DB 2 — ACTORS

| Property | Type |
|---|---|
| `Name` | Title |
| `Context` | Select — `work` · `search` · `personal` · `network` |
| `Actual goals` | Text |
| `Goals confidence` | Number (%) |
| `Fears` | Text |
| `Self-image protected` | Text ← **the single most predictive field** |
| `Compensated on` | Text |
| `Who can block them` | Text |
| `Who they defer to` | Text |
| `Would trade` | Text |
| `Would never trade` | Text |
| `Their model of me` | Text ← almost nobody builds this; it is where competency #6 lives |
| `Open questions` | Text |
| `Predictions` | Relation → **Predictions** |
| `Last updated` | Last edited time |

**View:** `Stale` — filter `Last updated is before 30 days ago`. A file that never changes is a file you have stopped thinking about.

---

## DB 3 — REACTIVITY

| Property | Type |
|---|---|
| `Trigger` | Title |
| `Date` | Date |
| `Sensation` | Text |
| `What I did` | Text |
| `What it cost me` | Text |
| `Layer` | Select — `1 perceived` · `2 pressure` · `3 leaked` |
| `Caught it` | Checkbox |

**View:** `Weekly count` — a board or calendar by week. **The metric is frequency, and the target is −50% by month 6 — not zero.** Zero would mean Layer 1 has gone dark, which is a failure, not a success.

---

## DB 4 — AFFECT CONTROL

| Property | Type |
|---|---|
| `Situation` | Title |
| `Date` | Date |
| `What I presented` | Select — `warmth` · `concern` · `amusement` · `neutrality` · `interest` |
| `What I actually felt` | Text ← **the whole point of this database** |
| `Technique` | Select — `reappraisal` · `suppression` · `genuine` |
| `Cognitive cost` | Select — `none` · `some` · `heavy` ← heavy is the tell for suppression |
| `Did it land` | Checkbox |

**Views:**
- `Ratio` — group by `Technique`. **Target: reappraisal 80%+ by month 18.**
- `Layer-1 check` — monthly, read the `What I actually felt` column end to end. **Rising vagueness — "nothing", "neutral" becoming the default — is the early warning that you are training damage rather than control.** See `emotion-protocol.md` §4.

---

## MOBILE

Add the four databases to Notion's mobile favourites, and add a home-screen widget pointing at **Predictions → Log today**.

**Capture speed is the whole design constraint.** If logging a prediction takes longer than a text message, you will stop doing it inside three weeks, and the program fails quietly.

---

## THE DAILY LOOP — 15 minutes

1. Open `⚠️ Due to resolve` → resolve everything due, filling `What I missed` on **every** entry including correct ones
2. Write 3 new predictions
3. Reactivity entries as they occurred
4. Reappraisal rep (written — can live in a daily note, it does not need a database)
5. Affect-control entry if you ran an interface rep

---

## LATER — the custom app, month 7+

Build it in Phase 2 as your Arena deliverable, **not now.** By then you will have seven months of real usage data, so you will build the right thing instead of guessing at requirements — which is itself the lesson most people never learn about software.

**Stack:** Next.js + Supabase (Postgres, auth, row-level security) + Vercel. Free tier throughout, deploys in a day, current standard so the skills transfer. **Mobile-first — capture speed is the design constraint.**

**The analytics are the actual reason to build it:** calibration curves over time, accuracy segmented by `Read source` and `Type`, reactivity frequency trends, and the sleep-vs-prediction-accuracy correlation. **Charts you cannot get out of Notion, on exactly the metrics that diagnose the program.**

And a business graduate in Singapore with a shipped, live, full-stack application is a materially differentiated candidate. Most of your competition has a GPA and a case competition.
