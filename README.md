# Keyword Cluster Builder

A private, client-side SEO workflow for clustering and enriching keyword files without APIs.

## Value Upgrade v1

- Clusters by core token overlap while preventing weak modifiers from controlling groups
- Selects short, representative cluster names
- Detects keyword intent and modifiers with local rules
- Preserves common SEO metrics from CSV and TSV uploads
- Shows dominant intent and optional total volume by cluster
- Provides Simple Export and Detailed Export workflows
- Processes every file in the browser with no database, login, API key, AI API, or server route

## Supported Upload Formats

- `.csv`: comma-separated with a header and supported keyword column
- `.tsv`: tab-separated with a header and supported keyword column
- `.txt`: one keyword per line, with no header required

CSV and TSV keyword columns are matched case-insensitively after trimming:

`keyword`, `keywords`, `query`, `queries`, `search term`, `search terms`, `search_term`, `search_terms`, `term`, `terms`, `phrase`, `phrases`, `kw`, `keyword text`, `keyword_text`, `search query`, `search_query`, `top query`, `top queries`, `top_query`, `top_queries`

## Intent and Modifiers

Each keyword receives a local rule-based intent:

- Informational
- Commercial
- Transactional
- Navigational
- Unknown

Detected modifiers include terms and phrases such as `best`, `top`, `quiet`, `cheap`, `review`, `price`, `near me`, `how to`, and `vs`.

## Metric Preservation

When present, CSV and TSV uploads preserve these fields on each keyword:

`volume`, `search volume`, `keyword volume`, `difficulty`, `kd`, `keyword difficulty`, `cpc`, `clicks`, `impressions`, `ctr`, `position`, `traffic`

Volume metrics also power optional Total Volume cards and cluster totals.

## Exports

**Simple Export** remains compatible with the original two-column format:

- `cluster_name`
- `keyword`

**Detailed Export** includes:

- `cluster_name`
- `keyword`
- `intent`
- `modifiers`
- `cluster_size`
- `dominant_intent`
- Any supported metric columns found in the uploaded file

## Sample Files

- Downloadable browser samples: `public/sample-files`
- Validation fixtures, including an invalid-column file: `tests/sample-files`

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

## Deployment

The app is deployment-ready for Vercel, Netlify, or another Node-compatible host supporting Next.js 15.
