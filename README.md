# Keyword Cluster Builder

A client-side SaaS MVP for clustering SEO keywords from CSV, TSV, and TXT files.

## Features

- Upload and parse CSV, TSV, and TXT files entirely in the browser
- Automatically detect keyword columns in CSV and TSV files
- Read TXT files as one keyword per line
- Trim, ignore empty values, and deduplicate keywords
- Cluster keywords with lightweight token similarity logic
- Show total keywords, total clusters, largest cluster, and average cluster size
- Export clustered results as CSV
- No database, login, API keys, AI API, or server API routes

## Supported Upload Formats

- `.csv`: comma-separated file with a header row and a supported keyword column
- `.tsv`: tab-separated file with a header row and a supported keyword column
- `.txt`: plain text with one keyword per line and no header

CSV and TSV keyword column matching is case-insensitive and trims surrounding whitespace. Supported names:

`keyword`, `keywords`, `query`, `queries`, `search term`, `search terms`, `search_term`, `search_terms`, `term`, `terms`, `phrase`, `phrases`, `kw`, `keyword text`, `keyword_text`, `search query`, `search_query`, `top query`, `top queries`, `top_query`, `top_queries`

## Sample Files

Ready-to-upload test files are available in `tests/sample-files`.

- Valid CSV examples: `sample-keyword.csv`, `sample-query.csv`, `sample-search-term.csv`
- Valid TSV examples: `sample-keywords.tsv`, `sample-search-query.tsv`
- Valid TXT example: `sample-keywords.txt`
- Invalid-column example: `sample-invalid.csv`

## Screenshots

> Screenshot placeholder: Upload page

> Screenshot placeholder: Cluster dashboard

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build Instructions

```bash
npm run build
npm run start
```

## Export Format

The exported clustered CSV contains exactly these fields:

- `cluster_name`
- `keyword`

## Deployment

The app is ready for Vercel, Netlify, or another Node-compatible host that supports Next.js 15.
