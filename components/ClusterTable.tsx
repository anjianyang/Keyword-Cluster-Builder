import type { KeywordCluster } from "@/lib/types";

type ClusterTableProps = {
  clusters: KeywordCluster[];
};

export function ClusterTable({ clusters }: ClusterTableProps) {
  const hasVolume = clusters.some((cluster) => cluster.totalVolume !== undefined);

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-6 py-5">
        <h2 className="text-xl font-semibold text-ink">Keyword clusters</h2>
        <p className="mt-1 text-sm text-muted">
          Core intent tokens drive clustering; weak modifiers are analyzed without
          controlling the group.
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
                Dominant Intent
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Content Plan
              </th>
              {hasVolume ? (
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                  Total Volume
                </th>
              ) : null}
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
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    {cluster.dominantIntent}
                  </span>
                </td>
                <td className="min-w-72 px-6 py-5 text-sm text-muted">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                      {cluster.contentPlan.priority} priority
                    </span>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      {cluster.contentPlan.pageType}
                    </span>
                  </div>
                  <p className="mt-3 font-medium text-ink">
                    {cluster.contentPlan.suggestedTitle}
                  </p>
                  <p className="mt-1 text-xs">/{cluster.contentPlan.urlSlug}</p>
                </td>
                {hasVolume ? (
                  <td className="whitespace-nowrap px-6 py-5 font-medium text-ink">
                    {cluster.totalVolume?.toLocaleString() ?? "—"}
                  </td>
                ) : null}
                <td className="px-6 py-5">
                  <div className="flex max-w-4xl flex-wrap gap-2">
                    {cluster.keywords.map((record) => (
                      <span
                        className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
                        key={record.keyword}
                        title={`${record.intent}${
                          record.modifiers.length > 0
                            ? ` · ${record.modifiers.join(", ")}`
                            : ""
                        }`}
                      >
                        {record.keyword}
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
