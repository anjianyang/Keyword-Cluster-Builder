import assert from "node:assert/strict";
import { detectIntent } from "../lib/analysis";
import { clusterKeywords } from "../lib/clustering";

const ruleCases = [
  ["best dog dryer", "Commercial"],
  ["top dog dryer", "Commercial"],
  ["dog dryer reviews", "Commercial"],
  ["dog dryer comparison", "Commercial"],
  ["compare dog dryers", "Commercial"],
  ["dog dryer vs blower", "Commercial"],
  ["buy dog dryer", "Transactional"],
  ["dog dryer price", "Transactional"],
  ["dog dryer cost", "Transactional"],
  ["dog dryer coupon", "Transactional"],
  ["dog dryer discount", "Transactional"],
  ["dog dryer near me", "Transactional"],
  ["dog dryer shop", "Transactional"],
  ["how dog dryers work", "Informational"],
  ["what is a dog dryer", "Informational"],
  ["why use a dog dryer", "Informational"],
  ["dog dryer guide", "Informational"],
  ["dog dryer tutorial", "Informational"],
  ["dog dryer tips", "Informational"]
] as const;

ruleCases.forEach(([keyword, expectedIntent]) => {
  assert.equal(detectIntent(keyword), expectedIntent, keyword);
});

const clusters = clusterKeywords([
  "dog grooming dryer",
  "best dog grooming dryer",
  "quiet dog grooming dryer",
  "dog nail grinder",
  "quiet dog nail grinder",
  "best dog nail grinder",
  "cat grooming brush",
  "best cat grooming brush",
  "quiet cat grooming brush"
]);

[
  "dog grooming dryer",
  "dog nail grinder",
  "cat grooming brush"
].forEach((clusterName) => {
  const cluster = clusters.find((item) => item.clusterName === clusterName);
  assert.ok(cluster, `${clusterName} cluster exists`);
  assert.equal(cluster.dominantIntent, "Commercial", clusterName);
});

console.log("Intent rules and dominant cluster intent: PASS");
