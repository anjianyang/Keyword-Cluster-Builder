# Keyword Cluster Builder

Free privacy-first SEO Keyword Cluster & Content Plan Builder for individuals, small teams, and agencies.

## Free MVP

- Free during MVP validation
- No account or credit card required
- Browser-only file processing
- No database, API keys, AI API, or server-side keyword processing
- Your keyword data stays in your browser

Future Pro / Agency features may include larger files, white-label reports, saved cloud projects, and team workflows.

## Who It Is For

**Individuals:** indie site owners, affiliate marketers, bloggers, solo SEO operators, and ecommerce operators.

**Teams and agencies:** SEO freelancers, small agencies, content teams, marketing teams, and client-facing consultants.

## Features

- Upload CSV, TSV, or TXT files
- Automatically detect common keyword columns
- Preserve common SEO metrics from CSV and TSV files
- Cluster keywords locally by core topic tokens
- Detect keyword intent and modifiers
- Generate Content Plans with Priority, Page Type, Primary Keyword, Secondary Keywords, Suggested Title, URL Slug, Content Angle, and Recommended Sections
- Search, filter, and sort cluster results
- Download public sample files
- Export and import complete projects as JSON without a database

## Upload Formats

- `.csv`: comma-separated with a header and supported keyword column
- `.tsv`: tab-separated with a header and supported keyword column
- `.txt`: one keyword per line, without a header

Supported keyword columns include `keyword`, `keywords`, `query`, `queries`, `search term`, `search terms`, `search_term`, `search_terms`, `term`, `terms`, `phrase`, `phrases`, `kw`, `keyword text`, `keyword_text`, `search query`, `search_query`, `top query`, `top queries`, `top_query`, and `top_queries`.

Supported metrics include `volume`, `search volume`, `keyword volume`, `difficulty`, `kd`, `keyword difficulty`, `cpc`, `clicks`, `impressions`, `ctr`, `position`, and `traffic`.

## Exports

- **Simple Export:** `cluster_name`, `keyword`
- **Detailed Export:** cluster, keyword, intent, modifiers, cluster size, dominant intent, and available metrics
- **Content Plan Export:** content-plan fields as CSV
- **Markdown Brief Export:** `keyword-content-briefs.md` with one structured brief per cluster
- **Project JSON Export / Import:** complete cluster and content-plan state for local handoff or backup

## Sample Files

Downloadable samples are in `public/sample-files`:

- `sample-keyword.csv`
- `sample-keywords.tsv`
- `sample-keywords.txt`
- `sample-with-metrics.csv`

Validation fixtures, including `sample-invalid.csv`, are in `tests/sample-files`.

## Privacy

Uploads, clustering, content-plan generation, project import/export, and file exports run in the browser. No keyword data is sent to an application server.

## Local Setup

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000`.

## Build

```bash
npm run build
```

## GitHub Deployment

```bash
git remote add origin https://github.com/YOUR_USERNAME/Keyword-Cluster-Builder.git
git branch -M main
git push -u origin main
```

## Vercel Deployment

1. Sign in to [Vercel](https://vercel.com/) with GitHub.
2. Choose **Add New Project**.
3. Import `Keyword-Cluster-Builder`.
4. Keep Framework Preset as **Next.js**.
5. Use `npm run build`; keep the default output directory.
6. No environment variables are required.
7. Deploy.

## Before Launch

Replace the placeholder feedback address [anjianyang53@gmail.com](mailto:anjianyang53@gmail.com) in `app/page.tsx` with the real support email.
