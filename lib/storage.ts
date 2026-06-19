import { analyzeKeyword } from "./analysis";
import type { KeywordCluster, KeywordRecord } from "./types";

export const clusterStorageKey = "keyword-cluster-builder:clusters";

export function saveClusters(clusters: KeywordCluster[]) {
  window.localStorage.setItem(clusterStorageKey, JSON.stringify(clusters));
}

export function loadClusters(): KeywordCluster[] {
  const storedClusters = window.localStorage.getItem(clusterStorageKey);

  if (!storedClusters) {
    return [];
  }

  try {
    const parsed = JSON.parse(storedClusters) as Array<
      Omit<KeywordCluster, "keywords"> & { keywords: Array<string | KeywordRecord> }
    >;

    return parsed.map((cluster) => {
      const records = cluster.keywords.map((keyword) =>
        typeof keyword === "string" ? analyzeKeyword(keyword) : keyword
      );

      return {
        ...cluster,
        keywords: records,
        dominantIntent: cluster.dominantIntent ?? "Unknown"
      };
    });
  } catch {
    return [];
  }
}
