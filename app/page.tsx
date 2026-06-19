"use client";

import { useRouter } from "next/navigation";
import { CSVUploader } from "@/components/CSVUploader";
import { clusterKeywords } from "@/lib/clustering";
import {
  extractKeywordRecordsFromFile,
  supportedKeywordColumns
} from "@/lib/csv";
import { saveClusters } from "@/lib/storage";
import type { KeywordRecord } from "@/lib/types";

export default function UploadPage() {
  const router = useRouter();

  function handleKeywordsReady(keywords: KeywordRecord[]) {
    const clusters = clusterKeywords(keywords);
    saveClusters(clusters);
    router.push("/results");
  }

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <header className="flex flex-col gap-6 rounded-[2rem] border border-white/80 bg-white/70 p-8 shadow-sm backdrop-blur lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-5 inline-flex rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-medium text-indigo-700">
              Client-side SEO clustering MVP
            </div>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-6xl">
              Keyword Cluster Builder
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              Upload CSV, TSV, or TXT files, cluster similar search terms, and
              export the results without databases, logins, API keys, or server
              processing.
            </p>
          </div>
          <div className="rounded-3xl bg-ink p-6 text-white shadow-glow lg:w-80">
            <p className="text-sm text-slate-300">Supported formats</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["CSV", "TSV", "TXT"].map((format) => (
                <span
                  className="rounded-full bg-white/10 px-3 py-1 text-sm"
                  key={format}
                >
                  {format}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-400">
              CSV/TSV: {supportedKeywordColumns.length} recognized column names.
              TXT: one keyword per line.
            </p>
          </div>
        </header>

        <CSVUploader
          extractKeywords={extractKeywordRecordsFromFile}
          onKeywordsReady={handleKeywordsReady}
        />

        <section className="rounded-3xl border border-slate-200 bg-white/75 p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-ink">Try a sample file</h2>
              <p className="mt-1 text-sm text-muted">
                Download a ready-to-upload example in your preferred format.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                ["Sample CSV", "/sample-files/sample-keyword.csv"],
                ["Sample TSV", "/sample-files/sample-keywords.tsv"],
                ["Sample TXT", "/sample-files/sample-keywords.txt"]
              ].map(([label, href]) => (
                <a
                  className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
                  download
                  href={href}
                  key={href}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {[
            ["Private by design", "All file processing happens in the browser."],
            ["Intent-aware", "Detects intent and modifiers with local rules."],
            ["Export-ready", "Choose simple or detailed workflow exports."]
          ].map(([title, description]) => (
            <div
              className="rounded-3xl border border-slate-200 bg-white/75 p-6 shadow-sm"
              key={title}
            >
              <h2 className="font-semibold text-ink">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
