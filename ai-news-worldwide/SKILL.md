---
name: ai-news-worldwide
description: >-
  Scan worldwide news for ANY industry, filter and score it, write a dated
  English Markdown trend report, AND turn it into a per-platform content plan for
  LinkedIn, X, Threads, and Substack using a two-layer content engine (fact ×
  interpretation). The industry is set by a config file, so the same skill works
  for AI, marketing, finance, HR, sales, consulting, real estate, healthcare, or
  a custom field. Use WHENEVER the user wants a news scan, trend report, "what's
  happening in my industry," "what should I post about," or a daily/weekly
  digest. Runs a hybrid gather (public APIs + live web search) and hands drafting
  to yimeng-brand-voice (LinkedIn/X) and reflection-to-content (Threads/Substack).
---

# Industry News Worldwide → Trend Report + Content Engine

A configurable news-radar skill. It reads a profile from `config.json` (industry,
keywords, sources, focus, platforms) and runs the same pipeline for any field.
One invocation always does two things:

1. **Trend report** — a dated English Markdown file of curated, scored, categorized news.
2. **Content plan** — a ranked top 5 for each platform, where every pick anchors a hard fact to a real-world implication.

## First: load the active profile

Read `config.json` at the skill root. It defines: `industry`, `keywords`,
`categories`, `sources` (apis + `web_queries`), `focus_boosts`, and `platforms`.
Everything below is driven by that profile. The default profile is **AI**;
ready-made profiles for other fields live in `profiles/` (see "Customize it").

## When to run

Trigger on: "run the news scan," "what's new in {industry}," "trend report,"
"what should I post about," "give me this week's digest," or a scheduled call.

## 1. Gather (hybrid: APIs + web search)

**a. Public APIs** — run the collector (auto-reads the active profile):

```bash
node scripts/fetch_sources.mjs --limit 45
# or test another field: node scripts/fetch_sources.mjs --profile marketing
```

Returns JSON `{ id, source, title, url, score, publishedAt, summary, category }`,
already keyword-filtered per the profile, deduped, and engagement-sorted.
Degrades gracefully (a dead or non-applicable source returns `[]`). Note: for
non-tech fields the API sources contribute little, so web search does most of the
work — that is expected.

**b. Live web search** — run `WebSearch` for each string in the profile's
`sources.web_queries` (last ~48h), plus at least one non-US angle. Capture title,
source, URL, date. Merge into the API items and dedupe by URL/title.

## 2. Two-layer content engine (sourcing logic)

Every content pick must combine two layers. Never post from one layer alone.

**Layer A — Raw Data (what happened):** the factual event — a launch, funding,
ruling, release, result, number.

**Layer B — Deep Interpretation (what it means):** the implication — ROI, workflow
impact, risk, second-order effect, human angle.

**Anchor rule:** every output ties a Layer A event to a Layer B implication. That
A×B pairing is the whole point.

## 3. Curate, summarize, score

Drop off-topic noise, stale items, duplicates. Confirm each item's category
(from the profile's `categories`). Write a 1–2 sentence English summary (plain,
specific, no hype). Score each item 0–100 (40% substance, 30% engagement, 30%
relevance), then apply the profile's `focus_boosts` (+points when an item matches
a boost's keywords, capped at 100).

## 4. Write the report (file)

Create `News-Report-{industry}-YYYY-MM-DD.md`:

```markdown
# {Industry} News — {Weekday, Month D, YYYY}
_Sources: {list} · Web search_

## Key insight
{2–3 sentences: the day's single most important through-line.}

## Top stories
### {Title} · {score}/100 · {Category}
{1–2 sentence summary.} — {Source} · [link]({url})

## By category
{Remaining items grouped under category headings, one line each with link.}
```

## 5. Content plan — top 5 per platform (always, same run)

Platforms come from the profile's `platforms` and differ by tone, not topic.
LinkedIn and Substack anchor the two poles; X and Threads each carry both.

- **LinkedIn** (professional lean): ROI, tools, workflow, credibility. Authoritative, useful.
- **X** (both · sharp, data-backed, slightly provocative): fuse a Layer A fact with a Layer B tension into one punchy, thread-able take.
- **Threads** (both · open, human): same material, posed as a genuine question that invites replies.
- **Substack** (introspective lean): the deeper thesis, at essay length.

For each platform give a ranked top 5. Every pick:

1. **Source synthesis** — the Layer A fact and the Layer B lens paired.
2. **Why** — derived from THAT channel's purpose + tone; never generic, never reused; name the concrete audience payoff.
3. **Angle** — the hook (or opening question for Threads).

## 6. Hand off to drafting (offer)

Don't auto-write full drafts. Offer: "Want me to draft any of these?" On a pick:
LinkedIn/X → `yimeng-brand-voice`; Threads/Substack → `reflection-to-content`.
Pass the topic, its A×B synthesis, source links, and the angle. Run `anti-slop` if available.

## Restrictions

- Ban buzzwords: "revolutionizing," "game-changer," "delve," "testament," "unlock," "harness," "landscape."
- Short, punchy, scannable sentences.
- Preserve the contrast between speed/productivity and human value/judgment.
- Language: from the profile (`language`, default English). Keep coverage worldwide.

## Customize it (any industry)

Three ways to point this at a different field:

1. **Swap a ready-made profile.** Copy one from `profiles/` over `config.json`:
   ```bash
   cp profiles/marketing.json config.json
   ```
   Included: `ai`, `marketing`, `finance-fintech`, `hr-recruiting`, `sales-bizdev`,
   `consulting-strategy`, `real-estate`, `healthcare-biotech`.

2. **Edit `config.json` directly.** Change `industry`, add your `keywords`, set your
   `categories`, list your `sources.reddit` subs and `sources.web_queries`, and
   tune `focus_boosts`. No code changes needed.

3. **Ask the agent.** Say "set this up for {my field}" and generate a new profile:
   pick 15–25 keywords, 4–6 categories, 2–4 relevant subreddits, 5–6 web-search
   queries, and 1–2 focus boosts. Save it as `profiles/{field}.json` and copy to
   `config.json`.

Note: `hackernews`, `devto_tags`, and `hfpapers` are tech-oriented sources — leave
them on for tech/AI/fintech, and off (as the non-tech profiles do) for other
fields, which rely on subreddits + web search.

## Scheduling

To run automatically, pair with the `schedule` skill, e.g. "run this every weekday at 8am."
