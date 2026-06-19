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

export type KeywordCluster = {
  clusterName: string;
  keywords: KeywordRecord[];
  dominantIntent: KeywordIntent;
  totalVolume?: number;
};

export type ClusterStats = {
  totalKeywords: number;
  totalClusters: number;
  largestCluster: number;
  averageClusterSize: number;
  totalVolume?: number;
};
