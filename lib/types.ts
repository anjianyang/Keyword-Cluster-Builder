export type KeywordIntent =
  | "Informational"
  | "Commercial"
  | "Transactional"
  | "Navigational"
  | "Unknown";

export type KeywordRecord = {
  keyword: string;
  intent: KeywordIntent;
  modifiers: string[];
  metrics: Record<string, string>;
};

export type ContentPriority = "High" | "Medium" | "Low";

export type ContentPlan = {
  priority: ContentPriority;
  pageType: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  suggestedTitle: string;
  urlSlug: string;
  contentAngle: string;
  recommendedSections: string[];
};

export type KeywordCluster = {
  clusterName: string;
  keywords: KeywordRecord[];
  dominantIntent: KeywordIntent;
  totalVolume?: number;
  contentPlan: ContentPlan;
};

export type ClusterStats = {
  totalKeywords: number;
  totalClusters: number;
  largestCluster: number;
  averageClusterSize: number;
  totalVolume?: number;
};
