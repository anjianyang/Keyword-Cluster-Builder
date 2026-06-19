import { analyzeKeyword, getCoreTokens } from "./analysis";
import type {
  ClusterStats,
  KeywordCluster,
  KeywordIntent,
  KeywordRecord
} from "./types";

const categoryTokens = new Set(["cat", "dog"]);
const volumeColumns = ["volume", "search volume", "keyword volume"];
const intentPriority: KeywordIntent[] = [
  "Transactional",
  "Commercial",
  "Informational",
  "Navigational",
  "Unknown"
];

function uniqueTokens(tokens: string[]) {
  return Array.from(new Set(tokens));
}

function hasCategoryConflict(first: string[], second: string[]) {
  const firstCategories = first.filter((token) => categoryTokens.has(token));
  const secondCategories = second.filter((token) => categoryTokens.has(token));

  return (
    firstCategories.length > 0 &&
    secondCategories.length > 0 &&
    !firstCategories.some((token) => secondCategories.includes(token))
  );
}

function coreTokenMatch(first: string[], second: string[]): boolean {
  const firstTokens = uniqueTokens(first);
  const secondTokens = uniqueTokens(second);

  if (
    firstTokens.length === 0 ||
    secondTokens.length === 0 ||
    hasCategoryConflict(firstTokens, secondTokens)
  ) {
    return false;
  }

  const shared = firstTokens.filter((token) => secondTokens.includes(token));
  const shortestCoreLength = Math.min(firstTokens.length, secondTokens.length);
  const coverage = shared.length / shortestCoreLength;

  return shared.length >= 2 && coverage >= 0.66;
}

function chooseClusterName(records: KeywordRecord[]): string {
  const coreFrequency = new Map<string, number>();

  records.forEach(({ keyword }) => {
    uniqueTokens(getCoreTokens(keyword)).forEach((token) => {
      coreFrequency.set(token, (coreFrequency.get(token) ?? 0) + 1);
    });
  });

  return [...records]
    .sort((first, second) => {
      if (first.modifiers.length !== second.modifiers.length) {
        return first.modifiers.length - second.modifiers.length;
      }

      const firstCoverage = getCoreTokens(first.keyword).reduce(
        (score, token) => score + (coreFrequency.get(token) ?? 0),
        0
      );
      const secondCoverage = getCoreTokens(second.keyword).reduce(
        (score, token) => score + (coreFrequency.get(token) ?? 0),
        0
      );

      if (secondCoverage !== firstCoverage) {
        return secondCoverage - firstCoverage;
      }

      const tokenDifference =
        getCoreTokens(first.keyword).length - getCoreTokens(second.keyword).length;
      return tokenDifference || first.keyword.length - second.keyword.length;
    })[0]?.keyword ?? "Untitled Cluster";
}

function getDominantIntent(records: KeywordRecord[]): KeywordIntent {
  const counts = new Map<KeywordIntent, number>();
  records.forEach(({ intent }) => counts.set(intent, (counts.get(intent) ?? 0) + 1));

  return [...intentPriority].sort(
    (first, second) => (counts.get(second) ?? 0) - (counts.get(first) ?? 0)
  )[0];
}

function parseMetricNumber(value?: string): number | undefined {
  if (!value) {
    return undefined;
  }

  const parsed = Number(value.replace(/[,\s]/g, ""));
  return Number.isFinite(parsed) ? parsed : undefined;
}

function getRecordVolume(record: KeywordRecord): number | undefined {
  for (const column of volumeColumns) {
    const value = parseMetricNumber(record.metrics[column]);
    if (value !== undefined) {
      return value;
    }
  }

  return undefined;
}

export function clusterKeywords(
  keywords: string[] | KeywordRecord[]
): KeywordCluster[] {
  const records = keywords.map((keyword) =>
    typeof keyword === "string" ? analyzeKeyword(keyword) : keyword
  );
  const clusters: Array<{ records: KeywordRecord[]; coreTokenGroups: string[][] }> = [];

  records.forEach((record) => {
    const coreTokens = getCoreTokens(record.keyword);
    const matchingCluster = clusters.find((cluster) =>
      cluster.coreTokenGroups.some((existingTokens) =>
        coreTokenMatch(coreTokens, existingTokens)
      )
    );

    if (matchingCluster) {
      matchingCluster.records.push(record);
      matchingCluster.coreTokenGroups.push(coreTokens);
      return;
    }

    clusters.push({ records: [record], coreTokenGroups: [coreTokens] });
  });

  return clusters
    .map(({ records: clusterRecords }) => {
      const volumes = clusterRecords
        .map(getRecordVolume)
        .filter((volume): volume is number => volume !== undefined);

      return {
        clusterName: chooseClusterName(clusterRecords),
        keywords: clusterRecords,
        dominantIntent: getDominantIntent(clusterRecords),
        ...(volumes.length > 0
          ? { totalVolume: volumes.reduce((total, volume) => total + volume, 0) }
          : {})
      };
    })
    .sort((first, second) => second.keywords.length - first.keywords.length);
}

export function getClusterStats(clusters: KeywordCluster[]): ClusterStats {
  const totalKeywords = clusters.reduce(
    (total, cluster) => total + cluster.keywords.length,
    0
  );
  const totalClusters = clusters.length;
  const largestCluster = clusters.reduce(
    (largest, cluster) => Math.max(largest, cluster.keywords.length),
    0
  );
  const clustersWithVolume = clusters.filter(
    (cluster) => cluster.totalVolume !== undefined
  );

  return {
    totalKeywords,
    totalClusters,
    largestCluster,
    averageClusterSize:
      totalClusters === 0 ? 0 : Number((totalKeywords / totalClusters).toFixed(1)),
    ...(clustersWithVolume.length > 0
      ? {
          totalVolume: clustersWithVolume.reduce(
            (total, cluster) => total + (cluster.totalVolume ?? 0),
            0
          )
        }
      : {})
  };
}
