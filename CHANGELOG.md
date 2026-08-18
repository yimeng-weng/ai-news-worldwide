# Changelog

All notable changes to this project are documented here.
This project follows [Semantic Versioning](https://semver.org/).

## [2.0.0] - 2026-08
### Added
- Config-driven design: the industry is set in `config.json` (keywords,
  categories, sources, focus, platforms).
- Ready-made profiles in `profiles/` for AI, marketing, finance/fintech,
  HR/recruiting, sales/bizdev, consulting/strategy, real estate, and
  healthcare/biotech.
- `--profile <name>` flag on the collector for quick switching.
- Two-layer content engine (fact x interpretation) and per-platform content plan.

### Changed
- Report filename is now `News-Report-{industry}-YYYY-MM-DD.md`.

## [1.0.0] - 2026-08
### Added
- Initial AI-focused version: hybrid gather (public APIs + web search),
  keyword filtering, scoring, Markdown trend report, and LinkedIn content plan.
