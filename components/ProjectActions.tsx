"use client";

import { useRef, useState } from "react";
import { parseProject, serializeProject } from "@/lib/project";
import { saveClusters } from "@/lib/storage";
import type { KeywordCluster } from "@/lib/types";

type ProjectActionsProps = {
  clusters: KeywordCluster[];
  onImported: (clusters: KeywordCluster[]) => void;
};

export function ProjectActions({ clusters, onImported }: ProjectActionsProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");

  function exportProject() {
    const blob = new Blob([serializeProject(clusters)], {
      type: "application/json;charset=utf-8"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "keyword-cluster-project.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  async function importProject(file: File) {
    setError("");
    try {
      const importedClusters = parseProject(await file.text());
      saveClusters(importedClusters);
      onImported(importedClusters);
    } catch {
      setError("Invalid project file.");
    } finally {
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <div className="flex flex-wrap gap-2">
        <button
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:border-indigo-300 hover:text-indigo-700 disabled:opacity-50"
          disabled={clusters.length === 0}
          type="button"
          onClick={exportProject}
        >
          Export Project JSON
        </button>
        <button
          className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
          type="button"
          onClick={() => inputRef.current?.click()}
        >
          Import Project JSON
        </button>
        <input
          ref={inputRef}
          accept=".json,application/json"
          className="hidden"
          type="file"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) {
              void importProject(file);
            }
          }}
        />
      </div>
      {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
    </div>
  );
}
