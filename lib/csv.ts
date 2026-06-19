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
  const normalizedHeaders = headers.map((header) => header.trim().toLowerCase());
  return normalizedHeaders.findIndex((header) =>
    supportedKeywordColumns.includes(header)
  );
}

function extractKeywordsFromRows(rows: string[][], format: "CSV" | "TSV") {
  if (rows.length < 2) {
    throw new Error(`${format} must include a header row and at least one keyword row.`);
  }

  const columnIndex = detectKeywordColumn(rows[0]);

  if (columnIndex < 0) {
    throw new Error(
      `No keyword column found. Supported column names: ${supportedKeywordColumns.join(
        ", "
      )}.`
    );
  }

  const keywords = Array.from(
    new Set(
      rows
        .slice(1)
        .map((row) => row[columnIndex]?.trim())
        .filter((keyword): keyword is string => Boolean(keyword))
    )
  );

  if (keywords.length === 0) {
    throw new Error(`${format} does not contain any valid keywords.`);
  }

  return keywords;
}

export function extractKeywordsFromCsv(content: string): string[] {
  return extractKeywordsFromRows(parseCsv(content), "CSV");
}

export function extractKeywordsFromTsv(content: string): string[] {
  return extractKeywordsFromRows(parseTsv(content), "TSV");
}

export function extractKeywordsFromTxt(content: string): string[] {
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
    throw new Error("TXT does not contain any valid keywords.");
  }

  return keywords;
}

export function extractKeywordsFromFile(
  content: string,
  fileName: string
): string[] {
  const extension = fileName.split(".").pop()?.toLowerCase();

  if (extension === "csv") {
    return extractKeywordsFromCsv(content);
  }

  if (extension === "tsv") {
    return extractKeywordsFromTsv(content);
  }

  if (extension === "txt") {
    return extractKeywordsFromTxt(content);
  }

  throw new Error("Unsupported file type. Please upload a CSV, TSV, or TXT file.");
}

export function toClusteredCsv(
  clusters: Array<{ clusterName: string; keywords: string[] }>
): string {
  const escapeCell = (value: string) => `"${value.replaceAll('"', '""')}"`;
  const rows = [["cluster_name", "keyword"]];

  clusters.forEach((cluster) => {
    cluster.keywords.forEach((keyword) => {
      rows.push([cluster.clusterName, keyword]);
    });
  });

  return rows.map((row) => row.map(escapeCell).join(",")).join("\n");
}
