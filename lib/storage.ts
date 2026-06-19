import { analyzeKeyword, getDominantIntent } from "./analysis";
import { createContentPlan } from "./content-plan";
import type { KeywordCluster, KeywordRecord } from "./types";

export const clusterStorageKey = "keyword-cluster-builder:clusters";
export const largeUploadNoticeKey = "keyword-cluster-builder:large-upload";

export function saveClusters(clusters: KeywordCluster[]) {
  window.localStorage.setItem(clusterStorageKey, JSON.stringify(clusters));
}

export function saveLargeUploadNotice(showNotice: boolean) {
  if (showNotice) {
    window.sessionStorage.setItem(largeUploadNoticeKey, "true");
  } else {
    window.sessionStorage.removeItem(largeUploadNoticeKey);
  }
}

export function loadLargeUploadNotice() {
  return window.sessionStorage.getItem(largeUploadNoticeKey) === "true";
}

function normalizeCluster(
  cluster: Omit<KeywordCluster, "keywords" | "contentPlan"> & {
    keywords: Array<string | KeywordRecord>;
    contentPlan?: KeywordCluster["contentPlan"];
  }
): KeywordCluster {
  const records = cluster.keywords.map((keyword) =>
    typeof keyword === "string" ? analyzeKeyword(keyword) : keyword
  );
  const dominantIntent = cluster.dominantIntent ?? getDominantIntent(records);

  return {
    ...cluster,
    keywords: records,
    dominantIntent,
    contentPlan:
      cluster.contentPlan ??
      createContentPlan(
        cluster.clusterName,
        records,
        dominantIntent,
        cluster.totalVolume
      )
  };
}

export function normalizeClusters(value: unknown): KeywordCluster[] {
  if (!Array.isArray(value)) {
    throw new Error("Invalid project file.");
  }

  return value.map((cluster) => {
    if (
      typeof cluster !== "object" ||
      cluster === null ||
      !("clusterName" in cluster) ||
      typeof cluster.clusterName !== "string" ||
      !("keywords" in cluster) ||
      !Array.isArray(cluster.keywords)
    ) {
      throw new Error("Invalid project file.");
    }

    return normalizeCluster(
      cluster as Omit<KeywordCluster, "keywords" | "contentPlan"> & {
        keywords: Array<string | KeywordRecord>;
        contentPlan?: KeywordCluster["contentPlan"];
      }
    );
  });
}

export function loadClusters(): KeywordCluster[] {
  const storedClusters = window.localStorage.getItem(clusterStorageKey);

  if (!storedClusters) {
    return [];
  }

  try {
    return normalizeClusters(JSON.parse(storedClusters));
  } catch {
    return [];
  }
}
