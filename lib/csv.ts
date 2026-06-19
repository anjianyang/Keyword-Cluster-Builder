import { analyzeKeyword } from "./analysis";
import type { KeywordCluster, KeywordRecord } from "./types";

export const supportedKeywordColumns = [
  "keyword",
  "keywords",
  "query",
  "queries",
  "search term",
  "search terms",
  "search_term",
  "search_terms",
  "term",
  "terms",
  "phrase",
  "phrases",
  "kw",
  "keyword text",
  "keyword_text",
  "search query",
  "search_query",
  "top query",
  "top queries",
  "top_query",
  "top_queries"
];

export const supportedMetricColumns = [
  "volume",
  "search volume",
  "keyword volume",
  "difficulty",
  "kd",
  "keyword difficulty",
  "cpc",
  "clicks",
  "impressions",
  "ctr",
  "position",
  "traffic"
];

function normalizeHeader(header: string) {
  return header.trim().toLowerCase();
}

function parseDelimited(content: string, delimiter: string): string[][] {
  const rows: string[][] = [];
  let currentCell = "";
  let currentRow: string[] = [];
  let inQuotes = false;
  const normalizedContent = content.replace(/^\uFEFF/, "");

  for (let index = 0; index < normalizedContent.length; index += 1) {
    const character = normalizedContent[index];
    const nextCharacter = normalizedContent[index + 1];

    if (character === '"' && nextCharacter === '"' && inQuotes) {
      currentCell += '"';
      index += 1;
      continue;
    }

    if (character === '"') {
      inQuotes = !inQuotes;
      continue;
    }

    if (character === delimiter && !inQuotes) {
      currentRow.push(currentCell.trim());
      currentCell = "";
      continue;
    }

    if ((character === "\n" || character === "\r") && !inQuotes) {
      if (character === "\r" && nextCharacter === "\n") {
        index += 1;
      }

      currentRow.push(currentCell.trim());
      if (currentRow.some(Boolean)) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentCell = "";
      continue;
    }

    currentCell += character;
  }

  currentRow.push(currentCell.trim());
  if (currentRow.some(Boolean)) {
    rows.push(currentRow);
  }

  return rows;
}

export function parseCsv(content: string): string[][] {
  return parseDelimited(content, ",");
}

export function parseTsv(content: string): string[][] {
  return parseDelimited(content, "\t");
}

export function detectKeywordColumn(headers: string[]): number {
  return headers
    .map(normalizeHeader)
    .findIndex((header) => supportedKeywordColumns.includes(header));
}

function extractRecordsFromRows(
  rows: string[][],
  format: "CSV" | "TSV"
): KeywordRecord[] {
  if (rows.length < 2) {
    throw new Error(`${format} must include a header row and at least one keyword row.`);
  }

  const normalizedHeaders = rows[0].map(normalizeHeader);
  const keywordColumnIndex = detectKeywordColumn(rows[0]);

  if (keywordColumnIndex < 0) {
    throw new Error(
      `No keyword column found. Supported columns are: ${supportedKeywordColumns.join(
        ", "
      )}.`
    );
  }

  const metricColumns = normalizedHeaders
    .map((header, index) => ({ header, index }))
    .filter(({ header }) => supportedMetricColumns.includes(header));
  const records = new Map<string, KeywordRecord>();

  rows.slice(1).forEach((row) => {
    const keyword = row[keywordColumnIndex]?.trim();
    if (!keyword) {
      return;
    }

    const metrics = Object.fromEntries(
      metricColumns
        .map(({ header, index }) => [header, row[index]?.trim() ?? ""])
        .filter(([, value]) => Boolean(value))
    );
    const key = keyword.toLowerCase();
    const existing = records.get(key);

    if (existing) {
      existing.metrics = { ...metrics, ...existing.metrics };
      return;
    }

    records.set(key, analyzeKeyword(keyword, metrics));
  });

  const keywordRecords = Array.from(records.values());
  if (keywordRecords.length === 0) {
    throw new Error(`No valid keywords found in ${format} file.`);
  }

  return keywordRecords;
}

export function extractKeywordRecordsFromCsv(content: string): KeywordRecord[] {
  return extractRecordsFromRows(parseCsv(content), "CSV");
}

export function extractKeywordRecordsFromTsv(content: string): KeywordRecord[] {
  return extractRecordsFromRows(parseTsv(content), "TSV");
}

export function extractKeywordRecordsFromTxt(content: string): KeywordRecord[] {
  const keywords = Array.from(
    new Set(
      content
        .replace(/^\uFEFF/, "")
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
    )
  );

  if (keywords.length === 0) {
    throw new Error("No valid keywords found in TXT file.");
  }

  return keywords.map((keyword) => analyzeKeyword(keyword));
}

export function extractKeywordRecordsFromFile(
  content: string,
  fileName: string
): KeywordRecord[] {
  const extension = fileName.split(".").pop()?.toLowerCase();

  if (extension === "csv") {
    return extractKeywordRecordsFromCsv(content);
  }
  if (extension === "tsv") {
    return extractKeywordRecordsFromTsv(content);
  }
  if (extension === "txt") {
    return extractKeywordRecordsFromTxt(content);
  }

  throw new Error("Unsupported file type. Please upload a CSV, TSV, or TXT file.");
}

export function extractKeywordsFromCsv(content: string): string[] {
  return extractKeywordRecordsFromCsv(content).map(({ keyword }) => keyword);
}

export function extractKeywordsFromTsv(content: string): string[] {
  return extractKeywordRecordsFromTsv(content).map(({ keyword }) => keyword);
}

export function extractKeywordsFromTxt(content: string): string[] {
  return extractKeywordRecordsFromTxt(content).map(({ keyword }) => keyword);
}

export function extractKeywordsFromFile(content: string, fileName: string): string[] {
  return extractKeywordRecordsFromFile(content, fileName).map(({ keyword }) => keyword);
}

function escapeCell(value: string | number): string {
  return `"${String(value).replaceAll('"', '""')}"`;
}

export function toClusteredCsv(clusters: KeywordCluster[]): string {
  const rows: Array<Array<string | number>> = [["cluster_name", "keyword"]];

  clusters.forEach((cluster) => {
    cluster.keywords.forEach(({ keyword }) => {
      rows.push([cluster.clusterName, keyword]);
    });
  });

  return rows.map((row) => row.map(escapeCell).join(",")).join("\n");
}

export function toDetailedClusteredCsv(clusters: KeywordCluster[]): string {
  const metricColumns = supportedMetricColumns.filter((metric) =>
    clusters.some((cluster) =>
      cluster.keywords.some((record) =>
        Object.prototype.hasOwnProperty.call(record.metrics, metric)
      )
    )
  );
  const headers = [
    "cluster_name",
    "keyword",
    "intent",
    "modifiers",
    "cluster_size",
    "dominant_intent",
    ...metricColumns
  ];
  const rows: Array<Array<string | number>> = [headers];

  clusters.forEach((cluster) => {
    cluster.keywords.forEach((record) => {
      rows.push([
        cluster.clusterName,
        record.keyword,
        record.intent,
        record.modifiers.join("; "),
        cluster.keywords.length,
        cluster.dominantIntent,
        ...metricColumns.map((metric) => record.metrics[metric] ?? "")
      ]);
    });
  });

  return rows.map((row) => row.map(escapeCell).join(",")).join("\n");
}

export function toContentPlanCsv(clusters: KeywordCluster[]): string {
  const headers = [
    "cluster_name",
    "priority",
    "intent",
    "page_type",
    "primary_keyword",
    "secondary_keywords",
    "suggested_title",
    "url_slug",
    "content_angle",
    "recommended_sections"
  ];
  const rows: Array<Array<string | number>> = [headers];

  clusters.forEach((cluster) => {
    const plan = cluster.contentPlan;
    rows.push([
      cluster.clusterName,
      plan.priority,
      cluster.dominantIntent,
      plan.pageType,
      plan.primaryKeyword,
      plan.secondaryKeywords.join("; "),
      plan.suggestedTitle,
      plan.urlSlug,
      plan.contentAngle,
      plan.recommendedSections.join("; ")
    ]);
  });

  return rows.map((row) => row.map(escapeCell).join(",")).join("\n");
}
