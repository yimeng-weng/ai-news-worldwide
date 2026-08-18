# Contributing

Thanks for your interest in improving this skill. The most useful contribution is
a new **industry profile** so more fields are covered out of the box.

## Add an industry profile

1. Copy an existing profile as a starting point:
   ```bash
   cp profiles/marketing.json profiles/your-industry.json
   ```
2. Edit these fields:
   - `industry` — a readable name.
   - `keywords` — 15 to 25 terms that define relevance for your field.
   - `categories` — 4 to 6 buckets, each with a few keyword hints.
   - `sources.reddit` — 2 to 4 active subreddits for your field.
   - `sources.web_queries` — 5 to 6 searches (include one non-US angle).
   - `sources.hackernews` / `devto_tags` / `hfpapers` — leave on for tech-heavy
     fields, off otherwise.
   - `focus_boosts` — 1 to 2 themes to weight up.
3. Test it:
   ```bash
   node scripts/fetch_sources.mjs --profile your-industry --limit 20
   ```
4. Open a pull request describing the field and why the sources fit.

## Local development

- Requires Node.js >= 18 (built-in `fetch`).
- No dependencies to install.
- Keep the collector dependency-free and gracefully degrading (a dead source
  should return `[]`, never crash).

## Reporting bugs or ideas

Open an issue using the templates in `.github/ISSUE_TEMPLATE`. Please include your
profile, Node version, and what you expected versus what happened.
