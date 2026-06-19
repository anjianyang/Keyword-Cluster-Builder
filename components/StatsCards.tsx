import type { ClusterStats } from "@/lib/types";

type StatsCardsProps = {
  stats: ClusterStats;
};

const statLabels = [
  ["Total Keywords", "totalKeywords"],
  ["Total Clusters", "totalClusters"],
  ["Largest Cluster", "largestCluster"],
  ["Average Cluster Size", "averageClusterSize"]
] as const;

export function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {statLabels.map(([label, key]) => (
        <div
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          key={key}
        >
          <p className="text-sm font-medium text-muted">{label}</p>
          <p className="mt-3 text-3xl font-bold text-ink">{stats[key]}</p>
        </div>
      ))}
    </div>
  );
}
