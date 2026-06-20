"use client";

import { useRouter } from "next/navigation";
import { CSVUploader } from "@/components/CSVUploader";
import { clusterKeywords } from "@/lib/clustering";
import {
  extractKeywordRecordsFromFile,
  supportedKeywordColumns
} from "@/lib/csv";
import { saveClusters, saveLargeUploadNotice } from "@/lib/storage";
import type { KeywordRecord } from "@/lib/types";

export default function UploadPage() {
  const router = useRouter();

  function handleKeywordsReady(keywords: KeywordRecord[]) {
    const clusters = clusterKeywords(keywords);
    saveClusters(clusters);
    saveLargeUploadNotice(keywords.length > 500);
    router.push("/results");
  }

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <header className="flex flex-col gap-6 rounded-[2rem] border border-white/80 bg-white/70 p-8 shadow-sm backdrop-blur lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-5 inline-flex rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-medium text-indigo-700">
              Free during MVP validation · No account required
            </div>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-6xl">
              Privacy-first SEO Keyword Cluster & Content Plan Builder
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              Free for individuals and teams. Upload CSV, TSV, or TXT files,
              cluster keywords by topic and search intent, generate SEO content
              plans, and export CSVs or Markdown briefs. Your keyword data stays
              in your browser.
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
                ["Sample TXT", "/sample-files/sample-keywords.txt"],
                ["Sample with metrics", "/sample-files/sample-with-metrics.csv"]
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
            ["Private by design", "Your keyword data stays in your browser."],
            ["From keywords to plans", "Cluster by topic and intent, then generate content plans."],
            ["Flexible exports", "Export CSVs, Markdown briefs, or a reusable project JSON."]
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

        <section className="grid gap-5 lg:grid-cols-2">
          {[
            {
              title: "For individuals",
              description: "Turn a keyword list into a practical publishing roadmap.",
              items: ["Indie site owners", "Affiliate marketers", "Bloggers", "Solo SEO operators", "Ecommerce operators"]
            },
            {
              title: "For teams and agencies",
              description: "Create consistent, export-ready plans for collaborative and client work.",
              items: ["SEO freelancers", "Small agencies", "Content teams", "Marketing teams", "Client-facing consultants"]
            }
          ].map(({ title, description, items }) => (
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm" key={title}>
              <h2 className="text-xl font-semibold text-ink">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {items.map((item) => (
                  <li className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700" key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="rounded-[2rem] bg-ink p-8 text-white shadow-glow">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">Free MVP & demand validation</p>
              <h2 className="mt-3 text-3xl font-bold">Useful now. Honest about what comes next.</h2>
              <ul className="mt-5 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
                <li>Free during MVP validation</li>
                <li>No account required</li>
                <li>No credit card required</li>
                <li>Browser-only processing</li>
                <li>No database or API keys</li>
                <li>No server-side keyword processing</li>
              </ul>
              <p className="mt-5 max-w-3xl text-sm leading-6 text-slate-400">
                Future Pro / Agency features may include larger files, white-label reports, saved cloud projects, and team workflows.
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 text-center lg:items-end lg:text-right">
              <a
                className="inline-flex justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-indigo-50"
                href="mailto:anjianyang53@gmail.com?subject=Keyword%20Cluster%20Builder%20Feedback"
              >
                Send feedback
              </a>
              <a className="text-sm font-semibold text-indigo-200 hover:text-white" href="mailto:anjianyang53@gmail.com">
                anjianyang53@gmail.com
              </a>
              <p className="max-w-60 text-xs leading-5 text-slate-400">
                If the button does not open your email app, email us directly.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
