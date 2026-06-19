import type { KeywordCluster } from "@/lib/types";

type ClusterTableProps = {
  clusters: KeywordCluster[];
};

export function ClusterTable({ clusters }: ClusterTableProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-6 py-5">
        <h2 className="text-xl font-semibold text-ink">Keyword clusters</h2>
        <p className="mt-1 text-sm text-muted">
          Clusters are grouped with lightweight token overlap logic in your
          browser.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Cluster Name
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Keyword Count
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Keywords
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {clusters.map((cluster) => (
              <tr className="align-top" key={cluster.clusterName}>
                <td className="whitespace-nowrap px-6 py-5 font-semibold text-ink">
                  {cluster.clusterName}
                </td>
                <td className="px-6 py-5 text-muted">{cluster.keywords.length}</td>
                <td className="px-6 py-5">
                  <div className="flex max-w-4xl flex-wrap gap-2">
                    {cluster.keywords.map((keyword) => (
                      <span
                        className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
                        key={keyword}
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
