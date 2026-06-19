import type { KeywordIntent, KeywordRecord } from "./types";

export const weakModifierTokens = new Set([
  "best",
  "top",
  "cheap",
  "affordable",
  "quiet",
  "silent",
  "powerful",
  "professional",
  "cordless",
  "electric",
  "review",
  "reviews",
  "comparison",
  "compare",
  "price",
  "cost",
  "buy",
  "near",
  "me",
  "for",
  "with",
  "and",
  "or",
  "the",
  "a",
  "an"
]);

const modifierPhrases = ["near me", "how to"];
const modifierTokens = new Set([
  ...weakModifierTokens,
  "coupon",
  "discount",
  "guide",
  "shop",
  "tutorial",
  "tips",
  "vs"
]);

function normalizedKeyword(keyword: string) {
  return keyword.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
}

export function tokenizeKeyword(keyword: string): string[] {
  return normalizedKeyword(keyword)
    .split(" ")
    .map((token) => token.trim())
    .filter(Boolean);
}

export function getCoreTokens(keyword: string): string[] {
  return tokenizeKeyword(keyword).filter(
    (token) => token.length > 1 && !weakModifierTokens.has(token)
  );
}

export function detectIntent(keyword: string): KeywordIntent {
  const normalized = ` ${normalizedKeyword(keyword)} `;

  if (/\b(login|homepage|contact|official|website)\b/.test(normalized)) {
    return "Navigational";
  }

  if (
    /\b(buy|price|cost|coupon|discount|shop)\b/.test(normalized) ||
    normalized.includes(" near me ")
  ) {
    return "Transactional";
  }

  if (/\b(best|top|review|reviews|vs|comparison|compare)\b/.test(normalized)) {
    return "Commercial";
  }

  if (
    /\b(how|what|why|guide|tutorial|tips)\b/.test(normalized) ||
    normalized.includes(" how to ")
  ) {
    return "Informational";
  }

  return "Unknown";
}

export function detectModifiers(keyword: string): string[] {
  const normalized = normalizedKeyword(keyword);
  const found = new Set<string>();

  modifierPhrases.forEach((phrase) => {
    if (` ${normalized} `.includes(` ${phrase} `)) {
      found.add(phrase);
    }
  });

  tokenizeKeyword(keyword).forEach((token) => {
    if (modifierTokens.has(token)) {
      if ((token === "near" || token === "me") && found.has("near me")) {
        return;
      }
      if (token === "how" && found.has("how to")) {
        return;
      }
      found.add(token);
    }
  });

  return Array.from(found);
}

export function analyzeKeyword(
  keyword: string,
  metrics: Record<string, string> = {}
): KeywordRecord {
  return {
    keyword: keyword.trim(),
    intent: detectIntent(keyword),
    modifiers: detectModifiers(keyword),
    metrics
  };
}
