import { AnalysisResult } from "./types";

const HISTORY_KEY = "truthscore_history";
const LAST_KEY = "truthscore_last";

function safeParse(value: string | null): AnalysisResult[] {
  if (!value) {
    return [];
  }
  try {
    const parsed = JSON.parse(value) as AnalysisResult[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function loadHistory(): AnalysisResult[] {
  if (typeof window === "undefined") {
    return [];
  }
  return safeParse(window.localStorage.getItem(HISTORY_KEY));
}

export function saveResult(result: AnalysisResult): AnalysisResult[] {
  if (typeof window === "undefined") {
    return [];
  }
  const history = loadHistory();
  const next = [result, ...history.filter((item) => item.id !== result.id)];
  const trimmed = next.slice(0, 20);

  window.localStorage.setItem(HISTORY_KEY, JSON.stringify(trimmed));
  window.localStorage.setItem(LAST_KEY, JSON.stringify(result));

  return trimmed;
}

export function loadLastResult(): AnalysisResult | null {
  if (typeof window === "undefined") {
    return null;
  }
  const raw = window.localStorage.getItem(LAST_KEY);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as AnalysisResult;
  } catch {
    return null;
  }
}

export function setLastResult(result: AnalysisResult): void {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(LAST_KEY, JSON.stringify(result));
}
