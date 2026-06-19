"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ClusterTable } from "@/components/ClusterTable";
import { ExportButton } from "@/components/ExportButton";
import { StatsCards } from "@/components/StatsCards";
import { getClusterStats } from "@/lib/clustering";
import { loadClusters } from "@/lib/storage";
import type { KeywordCluster } from "@/lib/types";

export default function ResultsPage() {
  const [clusters, setClusters] = useState<KeywordCluster[]>([]);
  const [hasLoaded, setHasLoaded] = useState(false);
  const stats = getClusterStats(clusters);

  useEffect(() => {
    setClusters(loadClusters());
    setHasLoaded(true);
  }, []);

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <header className="flex flex-col gap-5 rounded-[2rem] border border-white/80 bg-white/75 p-8 shadow-sm backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Cluster Dashboard
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink">
              Results
            </h1>
            <p className="mt-3 max-w-2xl text-muted">
              Review your grouped keywords, check cluster health, and export a
              clean CSV for your content or SEO workflow.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-slate-50"
              href="/"
            >
              Upload another file
            </Link>
            <ExportButton clusters={clusters} />
            <ExportButton clusters={clusters} detailed />
          </div>
        </header>

        {hasLoaded && clusters.length === 0 ? (
          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-8 text-amber-900">
            <h2 className="text-xl font-semibold">No clusters found</h2>
            <p className="mt-2 text-sm leading-6">
              Upload a CSV, TSV, or TXT file so the browser can generate clusters.
            </p>
            <Link
              className="mt-5 inline-flex rounded-full bg-amber-900 px-5 py-3 text-sm font-semibold text-white"
              href="/"
            >
              Go to upload
            </Link>
          </div>
        ) : (
          <>
            <StatsCards stats={stats} />
            <ClusterTable clusters={clusters} />
          </>
        )}
      </div>
    </main>
  );
}
