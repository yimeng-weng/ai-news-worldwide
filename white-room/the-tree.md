# THE TREE — branch pre-computation

*Start month 4. Written before every consequential interaction until it runs natively.*

---

## 1. THE CORRECTION THIS RESOLVES

Your intuition: *"forecasting different scenarios in your head, and when the scenario actually happens you've already thought it through and the situation is still under control."*

**That is correct, it is a real professional method, and it is trainable to remarkable depth.** The earlier framing — "flexibility over deep planning" — was too dismissive. The real distinction is not depth vs. flexibility. It is **shape**.

```
WRONG — the linear script          RIGHT — the branch tree
                                   
1 → 2 → 3 → 4 → 5                  OBJECTIVE
                                   ├─ if A (p=.5) → response A′
Fails at step 2, because a         ├─ if B (p=.3) → response B′
human did something you            ├─ if C (p=.15) → response C′
did not specify. Everything        └─ if unlisted (p=.05) → VOID:
downstream is now garbage.            re-plan, and the re-planning
                                      loop is itself pre-trained
```

The linear script is what fails on contact. The branch tree is what you described, and it is what prepared operators actually run.

**On chess:** grandmasters do not calculate ten moves ahead across all branches — the tree is too wide. They (a) recognise the position from a large stored pattern library, which narrows the candidates to two or three, then (b) calculate *very* deep, sometimes fifteen-plus ply, down narrow forcing lines. **The depth is real. It is concentrated where the branching is low.** That is exactly the discipline below.

**Professional names for this:** course-of-action development (military planning) · scenario planning (Shell's method, now standard in strategy) · contingency / if-then planning · and in chess, **prophylaxis** — playing to constrain what the opponent *can* do rather than to advance a plan of your own. Prophylaxis is the most Ayanokoji concept in the game.

---

## 2. THE TEMPLATE

```
════════════════════════════════════════════════════
SITUATION:
DATE:
ACTORS INVOLVED:            n = ___   → max depth = ___ (see §3)

OBJECTIVE:                  what "won" looks like, concretely
MINIMUM ACCEPTABLE:         the floor I will not go below
MY BATNA:                   what I do if this yields nothing
THEIR BATNA (estimated):    confidence ___%

────────────────────────────────────────────────────
NODE 1 — my opening move: ________________________

  BRANCH A  (p = ___)  they: ______________________
     → my response: _______________________________
     └─ NODE 2A  (p = ___) they: ____________________
           → my response: __________________________

  BRANCH B  (p = ___)  they: ______________________
     → my response: _______________________________
     └─ NODE 2B  (p = ___) they: ____________________
           → my response: __________________________

  BRANCH C  (p = ___)  they: ______________________
     → my response: _______________________________

  ── probabilities must sum to ≤ 1.0; the remainder is P(unlisted) ──

────────────────────────────────────────────────────
VOID TRIGGERS — the tree is dead, stop executing, re-plan:
  □ ________________________________________________
  □ ________________________________________________
  □ P(unlisted) fired
  ^ NOBODY WRITES THIS SECTION. It is the one that saves you.

════════════════ AFTER ═════════════════════════════
BRANCH TAKEN:
UNLISTED?          Y / N — if Y, what happened:
WHAT I MISSED:
PROBABILITY ERROR: which branch did I most badly mis-weight?
════════════════════════════════════════════════════
```

---

## 3. DEPTH CALIBRATION — the rule that stops you looking ridiculous

**Depth is a function of actor count.** The tree's width explodes as people are added; past a threshold, additional depth is not planning, it is fiction.

| Actors | Realistic depth | Notes |
|---|---|---|
| 2 (a negotiation) | **6–7 moves** | Genuinely pre-computable. This is where deep trees pay. |
| 3–4 | **4 moves** | Still tractable with real preparation. |
| 5–8 (a team) | **3 moves** | Coalitions start forming that you cannot see. |
| 9+ (an org fight) | **2 moves, then re-plan** | Beyond this, shape the *conditions*, do not script the *sequence*. |

**Running a seven-move plan through a twelve-person system is the specific failure that makes amateur schemers look ridiculous.** In large systems the correct move is preloading (README move #3) and proxy execution (move #2) — arrange the ground, then let the system run.

---

## 4. BRANCH PRUNING — the actual skill

Anyone can list twenty things that might happen. **The expert lists the four that are actually likely.** Generation is trivial; pruning is the skill, and pruning runs on inputs that must be built first — which is why The Tree starts at month 4, not month 1.

Prune in this order:

1. **Base rates first.** What do people in this role, with this incentive, under this boss, usually do? This beats any read you will make off someone's face, and it is pure study rather than intuition.
2. **Structural constraint second.** What can they not do without explaining themselves to someone? A branch that costs them their standing with their own boss is usually dead, however much they might want it.
3. **Self-image third.** What move is unavailable to them because it contradicts what they need to remain true about themselves? (Actor file, "self-image being protected".) This is the highest-value pruning input and the one nobody else uses.
4. **Only then, behavioural read.** Last, and weighted least. It is the least reliable input and the one amateurs weight first.

---

## 5. WORKED EXAMPLE — salary negotiation

```
SITUATION: Offer received. S$4,200 quoted. Second-round market rate ~S$4,800.
ACTORS: 2 (HR manager, hiring manager behind her) → depth 6 permitted

OBJECTIVE:           S$4,800 base, or S$4,500 + a written 6-month review
MINIMUM ACCEPTABLE:  S$4,500, or S$4,200 with a dated review commitment
MY BATNA:            two live processes, both earlier stage — weak, ~3 weeks out
THEIR BATNA:         restart a 5-week search. Role has been open 11 weeks
                     and the team is short-handed. [confidence 70%,
                     from the job posting date + what the engineer told me]
     ^ their BATNA is worse than mine. That is the whole negotiation.

NODE 1 — my move: do not counter with a number. Ask what band the role
         was approved at, and what would justify the top of it.
         [structural probe: the band is a fact about their constraint,
          not about me. Whoever names a number first anchors and loses
          information.]

  BRANCH A (p=.45) "The band tops out at 4,400."
     → their constraint is real and it is a budget line, not a judgement
       of me. Do not push base. Pivot to the dimensions that do not
       touch the approved band: signing bonus, review date, title,
       leave, remote days.
     └─ NODE 2A (p=.6) she has discretion on one of those
           → take the written 6-month review at 4,400. Above my floor.
        NODE 2A' (p=.4) she has discretion on none
           → accept at 4,400 with the review verbally dated, and open
             the topic in writing in week one with the hiring manager,
             who has the discretion she lacks.

  BRANCH B (p=.30) "What are you looking for?" (deflects to me)
     → do not answer with a point. "Based on the second-round comparables
       I'm seeing, 4,800 — but I care more about the review cycle than
       the starting figure." [range + a stated priority gives her a
       cheap way to say yes, and tells me which lever she reaches for]
     └─ NODE 2B (p=.7) she counters 4,500 → accept. Objective met.
        NODE 2B' (p=.3) she holds 4,200 → the review-date route.

  BRANCH C (p=.20) "This is a strong offer, it's what we can do."
     → soft close, testing whether I fold. Silence. Three full seconds.
       Then: "I understand. Can you help me understand how the band
       was set for this role?" [returns the question to structure and
       makes the constraint explicit rather than personal]

  P(unlisted) = .05

VOID TRIGGERS:
  □ she mentions another candidate at offer stage → my leverage read was
    wrong, re-plan immediately, protect the offer
  □ the hiring manager joins the call → different actor, different
    incentives, tree is void
  □ any hint of offer withdrawal → tree void, secure the offer

──────────── AFTER ────────────
BRANCH TAKEN:      B, then 2B
UNLISTED?          N
WHAT I MISSED:     she reached for the review date before I did — she
                   had it pre-authorised. I could have opened there and
                   held the base number harder.
PROBABILITY ERROR: over-weighted C (.20). She had no incentive to hard-
                   close at 11 weeks open. I priced her as tougher than
                   her position allowed — the same error as the
                   overconfidence gap in my calibration table.
```

Note what did the work: **not a read of her personality.** The eleven-week posting date, the short-handed team, and the approved band — three structural facts, all researchable, all knowable before the call.

---

## 6. THE PRACTICE

**Month 4 onward:** written tree before every consequential interaction. Interviews, negotiations, difficult conversations, any meeting where an outcome is contested.

**Month 7+ (Phase 2):** add the weekly **counterfactual autopsy** — take a real event from your week and write three ways a single *earlier* intervention would have changed the outcome. This trains the complementary skill: seeing the moment a situation was still cheap to move, which is move #3 (preloading).

**Metrics:**
- **Branch hit rate** — how often the actual outcome was on your tree. Target 80%+ by month 12. Below 60% means your pruning inputs are weak; go back to base rates and structural inference.
- **Probability error** — which branch you most consistently mis-weight. This reveals your systematic bias. Most people over-weight dramatic branches and under-weight "nothing much happens," which is almost always the modal outcome.

**Within about six months you will notice you have stopped writing them down**, because the tree assembles itself during the conversation. That is the capability you described, and it arrives on schedule.
