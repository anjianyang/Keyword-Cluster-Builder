"use client";

import { useRef, useState } from "react";
import type { KeywordRecord } from "@/lib/types";

type CSVUploaderProps = {
  onKeywordsReady: (keywords: KeywordRecord[]) => void;
  extractKeywords: (content: string, fileName: string) => KeywordRecord[];
};

export function CSVUploader({
  onKeywordsReady,
  extractKeywords
}: CSVUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [isReading, setIsReading] = useState(false);

  async function handleFile(file: File) {
    setError("");
    setFileName(file.name);
    setIsReading(true);

    try {
      const content = await file.text();
      const keywords = extractKeywords(content, file.name);
      onKeywordsReady(keywords);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Unable to read this file."
      );
    } finally {
      setIsReading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-indigo-100 bg-white/85 p-8 shadow-glow backdrop-blur">
      <div
        className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/60 px-6 py-14 text-center transition hover:border-indigo-400 hover:bg-indigo-50"
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          const file = event.dataTransfer.files[0];

          if (file) {
            void handleFile(file);
          }
        }}
      >
        <div className="mb-5 rounded-full bg-white p-4 text-3xl shadow-sm">📄</div>
        <h2 className="text-2xl font-semibold text-ink">Upload CSV, TSV, or TXT</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
          CSV and TSV files need a supported keyword column. TXT files use one
          keyword per line. Everything is processed locally in your browser.
        </p>
        <button
          className="mt-7 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
          type="button"
        >
          Choose file
        </button>
        <input
          ref={inputRef}
          accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain"
          className="hidden"
          type="file"
          onChange={(event) => {
            const file = event.target.files?.[0];

            if (file) {
              void handleFile(file);
            }
          }}
        />
      </div>

      <div className="mt-5 flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
        <span className="text-muted">
          {fileName ? `Selected: ${fileName}` : "No file selected yet"}
        </span>
        {isReading ? <span className="text-indigo-600">Reading file...</span> : null}
      </div>

      {error ? (
        <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}
    </div>
  );
}
