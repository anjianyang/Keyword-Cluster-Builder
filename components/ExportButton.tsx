"use client";

import { toClusteredCsv } from "@/lib/csv";
import type { KeywordCluster } from "@/lib/types";

type ExportButtonProps = {
  clusters: KeywordCluster[];
};

export function ExportButton({ clusters }: ExportButtonProps) {
  function handleExport() {
    const csv = toClusteredCsv(clusters);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "keyword-clusters.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-200 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
      disabled={clusters.length === 0}
      type="button"
      onClick={handleExport}
    >
      Export clustered CSV
    </button>
  );
}
