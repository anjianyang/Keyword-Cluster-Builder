import type {
  ContentPlan,
  ContentPriority,
  KeywordIntent,
  KeywordRecord
} from "./types";

const pageTypes: Record<KeywordIntent, string> = {
  Informational: "Guide",
  Commercial: "Comparison / roundup",
  Transactional: "Landing page",
  Navigational: "Resource page",
  Unknown: "Topic hub"
};

const angleTemplates: Record<KeywordIntent, string> = {
  Informational: "Answer the core question clearly and support it with practical steps.",
  Commercial: "Help readers compare options and choose the best fit for their needs.",
  Transactional: "Match purchase intent with benefits, proof, and a clear next action.",
  Navigational: "Help visitors reach the right resource with minimal friction.",
  Unknown: "Build a focused topic page that satisfies the shared search intent."
};

const sectionTemplates: Record<KeywordIntent, string[]> = {
  Informational: ["Quick answer", "Key concepts", "Step-by-step guidance", "Common mistakes", "FAQ"],
  Commercial: ["Quick recommendations", "Comparison criteria", "Top options", "How to choose", "FAQ"],
  Transactional: ["Key benefits", "Features and specifications", "Pricing and offers", "Trust signals", "FAQ"],
  Navigational: ["Primary destination", "Available resources", "How to get support", "Related links"],
  Unknown: ["Overview", "Key considerations", "Recommended approach", "Related questions", "FAQ"]
};

function titleCase(value: string) {
  return value.replace(/\b\w/g, (character) => character.toUpperCase());
}

export function createUrlSlug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function getContentPriority(
  intent: KeywordIntent,
  keywordCount: number,
  totalVolume?: number
): ContentPriority {
  if (
    (totalVolume !== undefined && totalVolume >= 1000) ||
    intent === "Transactional"
  ) {
    return "High";
  }

  if (
    (totalVolume !== undefined && totalVolume >= 250) ||
    intent === "Commercial" ||
    keywordCount >= 3
  ) {
    return "Medium";
  }

  return "Low";
}

export function createContentPlan(
  clusterName: string,
  records: KeywordRecord[],
  dominantIntent: KeywordIntent,
  totalVolume?: number
): ContentPlan {
  return {
    priority: getContentPriority(dominantIntent, records.length, totalVolume),
    pageType: pageTypes[dominantIntent],
    primaryKeyword: clusterName,
    secondaryKeywords: records
      .map(({ keyword }) => keyword)
      .filter((keyword) => keyword !== clusterName),
    suggestedTitle: titleCase(clusterName),
    urlSlug: createUrlSlug(clusterName),
    contentAngle: angleTemplates[dominantIntent],
    recommendedSections: sectionTemplates[dominantIntent]
  };
}
