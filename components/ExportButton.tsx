"use client";

import { toClusteredCsv, toDetailedClusteredCsv } from "@/lib/csv";
import type { KeywordCluster } from "@/lib/types";

type ExportButtonProps = {
  clusters: KeywordCluster[];
  detailed?: boolean;
};

export function ExportButton({ clusters, detailed = false }: ExportButtonProps) {
  function handleExport() {
    const csv = detailed
      ? toDetailedClusteredCsv(clusters)
      : toClusteredCsv(clusters);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = detailed
      ? "keyword-clusters-detailed.csv"
      : "keyword-clusters.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      className={
        detailed
          ? "rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          : "rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-200 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
      }
      disabled={clusters.length === 0}
      type="button"
      onClick={handleExport}
    >
      {detailed ? "Detailed Export" : "Simple Export"}
    </button>
  );
}
