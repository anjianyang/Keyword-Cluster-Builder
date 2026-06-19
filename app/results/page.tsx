"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ClusterTable } from "@/components/ClusterTable";
import { ExportButton } from "@/components/ExportButton";
import { ProjectActions } from "@/components/ProjectActions";
import { StatsCards } from "@/components/StatsCards";
import { getClusterStats } from "@/lib/clustering";
import { loadClusters, loadLargeUploadNotice } from "@/lib/storage";
import type { KeywordCluster, KeywordIntent } from "@/lib/types";

type SortOption = "size" | "name" | "volume" | "priority";

const priorityOrder = { High: 3, Medium: 2, Low: 1 };

export default function ResultsPage() {
  const [clusters, setClusters] = useState<KeywordCluster[]>([]);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [showLargeUploadNotice, setShowLargeUploadNotice] = useState(false);
  const [search, setSearch] = useState("");
  const [intentFilter, setIntentFilter] = useState<KeywordIntent | "All">("All");
  const [sortBy, setSortBy] = useState<SortOption>("size");
  const stats = getClusterStats(clusters);

  useEffect(() => {
    setClusters(loadClusters());
    setShowLargeUploadNotice(loadLargeUploadNotice());
    setHasLoaded(true);
  }, []);

  const visibleClusters = useMemo(() => {
    const query = search.trim().toLowerCase();
    return [...clusters]
      .filter((cluster) => {
        const matchesIntent =
          intentFilter === "All" || cluster.dominantIntent === intentFilter;
        const matchesSearch =
          !query ||
          cluster.clusterName.toLowerCase().includes(query) ||
          cluster.keywords.some(({ keyword }) =>
            keyword.toLowerCase().includes(query)
          );
        return matchesIntent && matchesSearch;
      })
      .sort((first, second) => {
        if (sortBy === "name") {
          return first.clusterName.localeCompare(second.clusterName);
        }
        if (sortBy === "volume") {
          return (second.totalVolume ?? 0) - (first.totalVolume ?? 0);
        }
        if (sortBy === "priority") {
          return (
            priorityOrder[second.contentPlan.priority] -
            priorityOrder[first.contentPlan.priority]
          );
        }
        return second.keywords.length - first.keywords.length;
      });
  }, [clusters, intentFilter, search, sortBy]);

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <header className="rounded-[2rem] border border-white/80 bg-white/75 p-8 shadow-sm backdrop-blur">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                Cluster & Content Plan Dashboard
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink">Results</h1>
              <p className="mt-3 max-w-2xl text-muted">
                Review clusters, prioritize content, and export deliverables for
                individual or client workflows.
              </p>
            </div>
            <div className="flex flex-col items-end gap-3">
              <Link
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-slate-50"
                href="/"
              >
                Upload another file
              </Link>
              <ProjectActions clusters={clusters} onImported={setClusters} />
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200 pt-6">
            <ExportButton clusters={clusters} />
            <ExportButton clusters={clusters} mode="detailed" />
            <ExportButton clusters={clusters} mode="content-plan" />
            <ExportButton clusters={clusters} mode="markdown" />
          </div>
        </header>

        {showLargeUploadNotice ? (
          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900">
            You uploaded more than 500 keywords. This free MVP will still process
            the file locally, but larger team workflows may become Pro features later.
          </div>
        ) : null}

        {hasLoaded && clusters.length === 0 ? (
          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-8 text-amber-900">
            <h2 className="text-xl font-semibold">No clusters found</h2>
            <p className="mt-2 text-sm leading-6">
              Upload a CSV, TSV, or TXT file, or import a project JSON file.
            </p>
          </div>
        ) : (
          <>
            <StatsCards stats={stats} />
            <section className="grid gap-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-3">
              <label className="text-sm font-medium text-ink">
                Search
                <input
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 font-normal outline-none focus:border-indigo-400"
                  placeholder="Search clusters or keywords"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </label>
              <label className="text-sm font-medium text-ink">
                Filter by intent
                <select
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 font-normal outline-none focus:border-indigo-400"
                  value={intentFilter}
                  onChange={(event) =>
                    setIntentFilter(event.target.value as KeywordIntent | "All")
                  }
                >
                  {["All", "Informational", "Commercial", "Transactional", "Navigational", "Unknown"].map((intent) => (
                    <option key={intent}>{intent}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium text-ink">
                Sort
                <select
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 font-normal outline-none focus:border-indigo-400"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as SortOption)}
                >
                  <option value="size">Keyword count</option>
                  <option value="priority">Priority</option>
                  <option value="volume">Total volume</option>
                  <option value="name">Cluster name</option>
                </select>
              </label>
            </section>
            <ClusterTable clusters={visibleClusters} />
          </>
        )}
      </div>
    </main>
  );
}
