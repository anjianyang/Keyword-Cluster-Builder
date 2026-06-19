import type { KeywordCluster } from "./types";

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
    return JSON.parse(storedClusters) as KeywordCluster[];
  } catch {
    return [];
  }
}
