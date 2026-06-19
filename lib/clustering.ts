import type { ClusterStats, KeywordCluster } from "./types";

const stopWords = new Set([
  "a",
  "an",
  "and",
  "best",
  "for",
  "in",
  "near",
  "of",
  "the",
  "to",
  "with"
]);

function tokenize(keyword: string): string[] {
  return keyword
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 1 && !stopWords.has(token));
}

function tokenSimilarity(first: string[], second: string[]): number {
  const firstSet = new Set(first);
  const secondSet = new Set(second);
  const intersection = [...firstSet].filter((token) => secondSet.has(token));
  const union = new Set([...firstSet, ...secondSet]);

  if (union.size === 0) {
    return 0;
  }

  return intersection.length / union.size;
}

function chooseClusterName(keywords: string[]): string {
  const scoredKeywords = keywords.map((keyword) => ({
    keyword,
    tokens: tokenize(keyword)
  }));

  scoredKeywords.sort((first, second) => {
    if (second.tokens.length !== first.tokens.length) {
      return second.tokens.length - first.tokens.length;
    }

    return first.keyword.length - second.keyword.length;
  });

  return scoredKeywords[0]?.keyword ?? "Untitled Cluster";
}

export function clusterKeywords(keywords: string[]): KeywordCluster[] {
  const clusters: Array<{ keywords: string[]; tokenGroups: string[][] }> = [];

  keywords.forEach((keyword) => {
    const tokens = tokenize(keyword);
    const matchingCluster = clusters.find((cluster) =>
      cluster.tokenGroups.some((existingTokens) => {
        const similarity = tokenSimilarity(tokens, existingTokens);
        const sharedImportantTokens = tokens.filter((token) =>
          existingTokens.includes(token)
        ).length;

        return similarity >= 0.5 || sharedImportantTokens >= 2;
      })
    );

    if (matchingCluster) {
      matchingCluster.keywords.push(keyword);
      matchingCluster.tokenGroups.push(tokens);
      return;
    }

    clusters.push({ keywords: [keyword], tokenGroups: [tokens] });
  });

  return clusters
    .map((cluster) => ({
      clusterName: chooseClusterName(cluster.keywords),
      keywords: cluster.keywords
    }))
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

  return {
    totalKeywords,
    totalClusters,
    largestCluster,
    averageClusterSize:
      totalClusters === 0 ? 0 : Number((totalKeywords / totalClusters).toFixed(1))
  };
}
