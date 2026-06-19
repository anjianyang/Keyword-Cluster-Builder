"use client";

import {
  toClusteredCsv,
  toContentPlanCsv,
  toDetailedClusteredCsv
} from "@/lib/csv";
import { toMarkdownBriefs } from "@/lib/project";
import type { KeywordCluster } from "@/lib/types";

type ExportMode = "simple" | "detailed" | "content-plan" | "markdown";

type ExportButtonProps = {
  clusters: KeywordCluster[];
  mode?: ExportMode;
};

const exportOptions: Record<
  ExportMode,
  { label: string; fileName: string; mimeType: string }
> = {
  simple: {
    label: "Simple Export",
    fileName: "keyword-clusters.csv",
    mimeType: "text/csv;charset=utf-8"
  },
  detailed: {
    label: "Detailed Export",
    fileName: "keyword-clusters-detailed.csv",
    mimeType: "text/csv;charset=utf-8"
  },
  "content-plan": {
    label: "Content Plan Export",
    fileName: "keyword-content-plan.csv",
    mimeType: "text/csv;charset=utf-8"
  },
  markdown: {
    label: "Markdown Brief Export",
    fileName: "keyword-content-briefs.md",
    mimeType: "text/markdown;charset=utf-8"
  }
};

export function ExportButton({ clusters, mode = "simple" }: ExportButtonProps) {
  const option = exportOptions[mode];

  function handleExport() {
    const content =
      mode === "detailed"
        ? toDetailedClusteredCsv(clusters)
        : mode === "content-plan"
          ? toContentPlanCsv(clusters)
          : mode === "markdown"
            ? toMarkdownBriefs(clusters)
            : toClusteredCsv(clusters);
    const blob = new Blob([content], { type: option.mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = option.fileName;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:border-indigo-300 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
      disabled={clusters.length === 0}
      type="button"
      onClick={handleExport}
    >
      {option.label}
    </button>
  );
}
