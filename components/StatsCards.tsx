import type { ClusterStats } from "@/lib/types";

type StatsCardsProps = {
  stats: ClusterStats;
};

export function StatsCards({ stats }: StatsCardsProps) {
  const statItems = [
    ["Total Keywords", stats.totalKeywords],
    ["Total Clusters", stats.totalClusters],
    ["Largest Cluster", stats.largestCluster],
    ["Average Cluster Size", stats.averageClusterSize],
    ...(stats.totalVolume !== undefined
      ? [["Total Volume", stats.totalVolume.toLocaleString()]]
      : [])
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {statItems.map(([label, value]) => (
        <div
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          key={label}
        >
          <p className="text-sm font-medium text-muted">{label}</p>
          <p className="mt-3 text-3xl font-bold text-ink">{value}</p>
        </div>
      ))}
    </div>
  );
}
