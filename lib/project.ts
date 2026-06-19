import { normalizeClusters } from "./storage";
import type { KeywordCluster } from "./types";

export function toMarkdownBriefs(clusters: KeywordCluster[]) {
  return clusters
    .map((cluster) => {
      const plan = cluster.contentPlan;
      return [
        `# ${cluster.clusterName}`,
        "",
        `**Priority:** ${plan.priority}`,
        `**Intent:** ${cluster.dominantIntent}`,
        `**Page Type:** ${plan.pageType}`,
        `**Primary Keyword:** ${plan.primaryKeyword}`,
        `**Secondary Keywords:** ${plan.secondaryKeywords.join(", ") || "None"}`,
        `**Suggested Title:** ${plan.suggestedTitle}`,
        `**URL Slug:** /${plan.urlSlug}`,
        `**Content Angle:** ${plan.contentAngle}`,
        "",
        "## Recommended Sections",
        "",
        ...plan.recommendedSections.map((section) => `- ${section}`)
      ].join("\n");
    })
    .join("\n\n---\n\n");
}

export function serializeProject(clusters: KeywordCluster[]) {
  return JSON.stringify(
    {
      format: "keyword-cluster-builder",
      version: 1,
      exportedAt: new Date().toISOString(),
      clusters
    },
    null,
    2
  );
}

export function parseProject(content: string): KeywordCluster[] {
  try {
    const parsed = JSON.parse(content) as {
      format?: unknown;
      version?: unknown;
      clusters?: unknown;
    };

    if (
      parsed.format !== "keyword-cluster-builder" ||
      parsed.version !== 1 ||
      !Array.isArray(parsed.clusters)
    ) {
      throw new Error("Invalid project file.");
    }

    return normalizeClusters(parsed.clusters);
  } catch {
    throw new Error("Invalid project file.");
  }
}
