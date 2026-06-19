export type KeywordCluster = {
  clusterName: string;
  keywords: string[];
};

export type ClusterStats = {
  totalKeywords: number;
  totalClusters: number;
  largestCluster: number;
  averageClusterSize: number;
};
