import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { clusterKeywords } from "../lib/clustering";
import {
  extractKeywordRecordsFromFile,
  parseCsv,
  toClusteredCsv,
  toContentPlanCsv,
  toDetailedClusteredCsv
} from "../lib/csv";
import { parseProject, serializeProject, toMarkdownBriefs } from "../lib/project";

const sampleContent = readFileSync(
  "tests/sample-files/sample-with-metrics.csv",
  "utf8"
);
const records = extractKeywordRecordsFromFile(
  sampleContent,
  "sample-with-metrics.csv"
);
const clusters = clusterKeywords(records);

assert.equal(records.length, 9);
assert.equal(clusters.length, 3);
assert.ok(clusters.every((cluster) => cluster.contentPlan.urlSlug));
assert.ok(clusters.every((cluster) => cluster.contentPlan.recommendedSections.length > 0));

assert.deepEqual(parseCsv(toClusteredCsv(clusters))[0], ["cluster_name", "keyword"]);
assert.ok(parseCsv(toDetailedClusteredCsv(clusters))[0].includes("search volume"));
assert.ok(parseCsv(toContentPlanCsv(clusters))[0].includes("url_slug"));

const markdown = toMarkdownBriefs(clusters);
for (const field of [
  "Priority",
  "Intent",
  "Page Type",
  "Primary Keyword",
  "Secondary Keywords",
  "Suggested Title",
  "URL Slug",
  "Content Angle",
  "Recommended Sections"
]) {
  assert.ok(markdown.includes(field), field);
}

const project = serializeProject(clusters);
assert.deepEqual(parseProject(project), clusters);
assert.throws(() => parseProject("not json"), /Invalid project file\./);

console.log("Launch exports, content plans, metrics, and project JSON: PASS");
