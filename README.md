# ai-news-worldwide

![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)
![Claude Code skill](https://img.shields.io/badge/Claude%20Code-skill-8A63D2.svg)

A configurable Claude Code / VS Code **skill** that scans worldwide news for **any
industry**, filters and scores it into a dated Markdown trend report, and turns it
into a per-platform content plan for LinkedIn, X, Threads, and Substack.

It runs on a **two-layer content engine**: every content idea anchors a hard fact
(what happened) to a real-world implication (what it means), so the output stays
high-utility and low-hype. The industry is set by a config file, so the same skill
works for AI, marketing, finance, HR, sales, consulting, real estate, healthcare,
or a field you define yourself.

## What it does

Each run produces two things:

1. **Trend report** — curated, scored, categorized news, saved as
   `News-Report-{industry}-YYYY-MM-DD.md`.
2. **Content plan** — a ranked top 5 for each platform, differentiated by tone:
   LinkedIn (ROI/tools), X (sharp, provocative), Threads (open, human),
   Substack (long-form, reflective) — then it offers to draft any pick.

## How it works

| Piece | Role |
|-------|------|
| `SKILL.md` | The instructions — gather, filter, score, report, plan content. |
| `config.json` | The active industry profile (keywords, categories, sources, focus, platforms). Defaults to AI. |
| `profiles/` | Ready-made profiles for other industries. Copy one over `config.json` to switch. |
| `scripts/fetch_sources.mjs` | The fetch tool — reads the active profile and pulls from public APIs (Hacker News, Dev.to, Reddit, HF papers), filters by the profile's keywords, dedupes, sorts by engagement. |
| Web search (built into the skill) | Supplements worldwide + newsletter/blog coverage the APIs don't reach. |

## Customize it for your industry

Three ways, no coding required:

1. **Swap a ready-made profile:**
   ```bash
   cp profiles/marketing.json config.json
   ```
   Included profiles: `ai`, `marketing`, `finance-fintech`, `hr-recruiting`,
   `sales-bizdev`, `consulting-strategy`, `real-estate`, `healthcare-biotech`.

2. **Edit `config.json`** — change the industry, keywords, categories, subreddits,
   and web-search queries. See any file in `profiles/` for the shape.

3. **Ask the agent** — "set this up for commercial real estate" and it generates a
   new profile for you.

## Install (VS Code with Claude Code)

Copy the `ai-news-worldwide/` folder into:

- This project only: `.claude/skills/ai-news-worldwide/`
- All projects: `~/.claude/skills/ai-news-worldwide/`

Requires **Node.js ≥ 18**. Reload your editor / session, then ask "run the news scan."

## Schedule it

Ask: *"Run this every weekday at 8am."* — it wires up a recurring job.

## Repository structure

```
ai-news-worldwide/
├── README.md              # this file
├── LICENSE                # MIT
├── CONTRIBUTING.md        # how to add an industry profile
├── CODE_OF_CONDUCT.md
├── CHANGELOG.md
├── .github/               # issue + PR templates
├── examples/
│   └── sample-report.md   # what a run produces
└── ai-news-worldwide/     # the installable skill
    ├── SKILL.md
    ├── config.json        # the active industry profile
    ├── package.json
    ├── profiles/          # ready-made industry profiles
    └── scripts/
        └── fetch_sources.mjs
```

See [`examples/sample-report.md`](examples/sample-report.md) for sample output.

## Contributing

The most useful contribution is a profile for a new field. See
[CONTRIBUTING.md](CONTRIBUTING.md) for the steps, and please follow the
[Code of Conduct](CODE_OF_CONDUCT.md).

## License

MIT — see [LICENSE](LICENSE).
