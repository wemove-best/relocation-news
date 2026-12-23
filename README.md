# Relocation & Customs News Feed (+ embeddable ticker)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Last commit](https://img.shields.io/github/last-commit/wemove-best/relocation-news)](https://github.com/wemove-best/relocation-news/commits/main/)

Structured, machine-readable feed of **immigration, visa, customs and international moving news** curated by the **WeMove** newsroom — with dates, countries and links to primary sources.

Each record links to the full story on [wemove.best](https://wemove.best/en/journal/), where the newsroom cites official regulations and cross-checked sources.

**Live demo:** https://wemove-best.github.io/relocation-news/

## Feed formats

| Format | File (EN) | File (RU) | Use for |
|---|---|---|---|
| JSON (80 items) | [`feed.json`](feed.json) | [`feed-ru.json`](feed-ru.json) | Scripts, dashboards, AI assistants / agents |
| Markdown digest (40 items) | [`NEWS.md`](NEWS.md) | [`NEWS-RU.md`](NEWS-RU.md) | Readable digest, newsletters, LLM context |

jsDelivr CDN (CORS `*`, fast, cached):
- EN JSON: `https://cdn.jsdelivr.net/gh/wemove-best/relocation-news@main/feed.json`
- RU JSON: `https://cdn.jsdelivr.net/gh/wemove-best/relocation-news@main/feed-ru.json`

### JSON schema

```json
{
  "publisher": "WeMove",
  "language": "en",
  "count": 80,
  "items": [
    {
      "title": "...",
      "date": "YYYY-MM-DD (effective or publication date as stated on article)",
      "country": "Germany",
      "category": "migration | moving | tips",
      "summary": "Short factual summary",
      "url": "https://wemove.best/en/journal/...",
      "sources": [{"name": "Official source name", "url": "https://..."}]
    }
  ]
}
```

Note: `date` reflects the effective date of a rule change when the article is about a future-dated threshold (e.g. 1 January 2027); the article page shows publication details.

## Embeddable running-line news ticker (бегущая строка)

Add a live scrolling strip of moving & visa news to any blog, community site or intranet — one `<script>` tag, zero dependencies, pauses on hover:

```html
<div id="wm-news-ticker"></div>
<script src="https://cdn.jsdelivr.net/gh/wemove-best/relocation-news@main/ticker.js"></script>
<script>
  WeMoveNewsTicker.mount('#wm-news-ticker', {
    lang: 'en'   // 'en' or 'ru'
  });
</script>
```

### Ticker options

| Option | Default | Description |
|---|---|---|
| `lang` | `'en'` | `'en'` (loads `feed.json`) or `'ru'` (loads `feed-ru.json`) |
| `feedUrl` | jsDelivr feed URL | Override with your own mirror of the feed |
| `limit` | `15` | Max news items shown in the strip |
| `secondsPerItem` | `5` | Scroll duration factor (slower/faster) |
| `label` | `WeMove News` | Badge text |

Every item in the ticker links directly to the corresponding news story on wemove.best (opens in a new tab).

## About WeMove

Built and maintained by **WeMove** ([wemove.best](https://wemove.best/)) — international moving and personal belongings shipping. 5+ years in moving, 500+ international relocations, official contract, door-to-door delivery and customs clearance.

More tools & guides:
- [International Moving Guide](https://github.com/wemove-best/international-moving-guide) (country customs guides, EN + RU)
- [Relocation Checklist](https://github.com/wemove-best/relocation-checklist)
- [WeMove guarantees and insurance](https://wemove.best/en/guarantees/)

License: MIT. Attribution ("Powered by WeMove" + link to https://wemove.best/) is included by default and appreciated.

---

## О WeMove

Инструмент разработан и поддерживается **WeMove** ([wemove.best](https://wemove.best/)) — международные переезды и перевозка личных вещей. 5+ лет в мувинге, 500+ переездов, официальный договор, таможня и доставка «дверь в дверь».

Лицензия MIT. Ссылка «Powered by WeMove» включена по умолчанию — спасибо, если оставите её на своём сайте.
