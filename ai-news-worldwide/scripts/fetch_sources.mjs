#!/usr/bin/env node
/**
 * fetch_sources.mjs — configurable worldwide news collector.
 *
 * Reads a profile (config.json by default) that defines the industry, keywords,
 * categories, and API sources, then pulls candidate items from free, no-key
 * public APIs, filters them against the profile's keywords, dedupes, infers a
 * category, and prints a JSON array to stdout. Live web search (run by the
 * skill using the profile's web_queries) supplements coverage the APIs miss.
 *
 * Usage:
 *   node fetch_sources.mjs                      # uses config.json
 *   node fetch_sources.mjs --profile marketing  # uses profiles/marketing.json
 *   node fetch_sources.mjs --limit 40
 *
 * Output: JSON array of { id, source, title, url, score, publishedAt, summary, category }
 * Never throws for a single failed source — degrades gracefully to [].
 */

import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
function argVal(flag, dflt) {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : dflt;
}

// ── Load profile/config ──
const here = new URL('.', import.meta.url);
const profileName = argVal('--profile', '');
const configPath = profileName
  ? new URL(`../profiles/${profileName}.json`, here)
  : new URL('../config.json', here);

const FALLBACK = {
  industry: 'AI',
  keywords: ['ai', 'artificial intelligence', 'llm', 'machine learning', 'agent'],
  categories: {},
  sources: { hackernews: true, devto_tags: ['ai'], reddit: ['artificial'], hfpapers: true, web_queries: [] },
};

let cfg;
try {
  cfg = JSON.parse(readFileSync(configPath, 'utf8'));
} catch {
  console.error(`[config] could not read ${configPath}, using fallback AI defaults`);
  cfg = FALLBACK;
}

const KEYWORDS = (cfg.keywords || FALLBACK.keywords).map(k => String(k).toLowerCase());
const CATEGORIES = cfg.categories || {};
const SRC = cfg.sources || FALLBACK.sources;
const TOTAL_LIMIT = parseInt(argVal('--limit', '45'), 10);

const nowIso = () => new Date().toISOString();

function cleanText(v) {
  return String(v || '')
    .replace(/&#x2F;/g, '/').replace(/&amp;/g, '&').replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, ' ').replace(/https?:\/\/\S+/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
function normalizeText(it) {
  return [it.title, it.summary, it.url].filter(Boolean).join(' ').toLowerCase();
}
function inferCategory(it) {
  const text = normalizeText(it);
  for (const [cat, kws] of Object.entries(CATEGORIES)) {
    if (kws.some(k => text.includes(String(k).toLowerCase()))) return cat;
  }
  return cfg.industry ? `${cfg.industry} Industry` : 'Industry';
}
function filterItems(items) {
  const seen = new Set();
  const out = [];
  for (const it of items) {
    const text = normalizeText(it);
    if (!KEYWORDS.some(k => text.includes(k))) continue;
    const key = String(it.url || it.title || it.id).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ ...it, summary: cleanText(it.summary), category: it.category ?? inferCategory(it) });
  }
  return out;
}
async function fetchJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'news-worldwide-skill/2.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res.json();
}

async function collectHackerNews(limit = 40) {
  try {
    const ids = (await fetchJson('https://hacker-news.firebaseio.com/v0/topstories.json')).slice(0, limit);
    const items = await Promise.all(ids.map(async id => {
      try {
        const it = await fetchJson(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
        if (it.type !== 'story') return null;
        const time = typeof it.time === 'number' ? new Date(it.time * 1000).toISOString() : nowIso();
        return {
          id: `hn_${id}`, source: 'Hacker News', title: String(it.title || 'Untitled'),
          url: String(it.url || `https://news.ycombinator.com/item?id=${id}`),
          score: typeof it.score === 'number' ? it.score : 0, publishedAt: time,
          summary: typeof it.text === 'string' ? it.text : '',
        };
      } catch { return null; }
    }));
    return items.filter(Boolean);
  } catch { return []; }
}

async function collectDevto(tags = [], limit = 25) {
  const out = [];
  for (const tag of tags) {
    try {
      const data = await fetchJson(`https://dev.to/api/articles?tag=${encodeURIComponent(tag)}&per_page=${limit}`);
      for (const a of data.slice(0, limit)) {
        out.push({
          id: `devto_${String(a.id || a.path || a.url)}`, source: 'Dev.to',
          title: String(a.title || 'Untitled'), url: String(a.url || 'https://dev.to'),
          score: typeof a.public_reactions_count === 'number' ? a.public_reactions_count : 0,
          publishedAt: typeof a.published_at === 'string' ? a.published_at : nowIso(),
          summary: typeof a.description === 'string' ? a.description : '',
        });
      }
    } catch { /* skip tag */ }
  }
  return out;
}

async function collectReddit(subs = [], limit = 25) {
  const out = [];
  for (const sub of subs) {
    try {
      const data = await fetchJson(`https://www.reddit.com/r/${sub}/top.json?t=day&limit=15`);
      for (const c of (data?.data?.children || [])) {
        const d = c.data || {};
        if (d.stickied) continue;
        out.push({
          id: `reddit_${d.id}`, source: `Reddit r/${sub}`, title: String(d.title || 'Untitled'),
          url: d.url && !String(d.url).includes('reddit.com') ? String(d.url) : `https://www.reddit.com${d.permalink}`,
          score: typeof d.score === 'number' ? d.score : 0,
          publishedAt: d.created_utc ? new Date(d.created_utc * 1000).toISOString() : nowIso(),
          summary: typeof d.selftext === 'string' ? d.selftext.slice(0, 300) : '',
        });
      }
    } catch { /* skip sub */ }
  }
  return out.slice(0, limit);
}

async function collectHfPapers(limit = 15) {
  try {
    const data = await fetchJson('https://huggingface.co/api/daily_papers');
    return (Array.isArray(data) ? data : []).slice(0, limit).map(p => {
      const paper = p.paper || p;
      return {
        id: `hf_${paper.id || Math.random().toString(36).slice(2)}`,
        source: 'HF Daily Papers', title: String(paper.title || 'Untitled'),
        url: paper.id ? `https://huggingface.co/papers/${paper.id}` : 'https://huggingface.co/papers',
        score: typeof paper.upvotes === 'number' ? paper.upvotes : 0,
        publishedAt: paper.publishedAt || p.publishedAt || nowIso(),
        summary: typeof paper.summary === 'string' ? paper.summary : '',
      };
    });
  } catch { return []; }
}

async function main() {
  const batches = await Promise.all([
    SRC.hackernews ? collectHackerNews(40) : [],
    (SRC.devto_tags && SRC.devto_tags.length) ? collectDevto(SRC.devto_tags, 25) : [],
    (SRC.reddit && SRC.reddit.length) ? collectReddit(SRC.reddit, 30) : [],
    SRC.hfpapers ? collectHfPapers(15) : [],
  ]);

  const filtered = batches.map(filterItems);
  console.error(`[${cfg.industry}] after filter — HN:${filtered[0].length} DevTo:${filtered[1].length} Reddit:${filtered[2].length} HFPapers:${filtered[3].length}`);

  const merged = [];
  const seen = new Set();
  for (const it of filtered.flat()) {
    const key = String(it.url || it.title).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(it);
  }
  merged.sort((a, b) => (b.score || 0) - (a.score || 0));
  process.stdout.write(JSON.stringify(merged.slice(0, TOTAL_LIMIT), null, 2));
}

main().catch(() => process.stdout.write('[]'));
