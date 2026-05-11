export function normalizeText(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function lowerText(value: string): string {
  return normalizeText(value).toLowerCase();
}

export function countMatches(
  text: string,
  patterns: Array<string | RegExp>
): number {
  let count = 0;
  for (const pattern of patterns) {
    if (!pattern) {
      continue;
    }
    if (typeof pattern === "string") {
      count += text.split(pattern).length - 1;
      continue;
    }
    const matches = text.match(pattern);
    if (matches) {
      count += matches.length;
    }
  }
  return count;
}

export function extractSentences(text: string): string[] {
  const cleaned = normalizeText(text);
  if (!cleaned) {
    return [];
  }
  return cleaned
    .split(/[.!?]\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

export function toSample(text: string, maxLength: number): string {
  const cleaned = normalizeText(text);
  if (cleaned.length <= maxLength) {
    return cleaned;
  }
  return `${cleaned.slice(0, Math.max(0, maxLength - 3))}...`;
}
