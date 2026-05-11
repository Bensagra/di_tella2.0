import { AnalysisInput, AnalyzerResult } from "../types";
import { clampScore } from "../utils/score";
import { lowerText } from "../utils/text";

const TRUSTED_DOMAINS = [
  "bbc.com",
  "reuters.com",
  "apnews.com",
  "nytimes.com",
  "theguardian.com",
  "elpais.com",
  "lanacion.com.ar",
  "clarin.com",
  "infobae.com",
  "dw.com",
  "bloomberg.com",
  "cnbc.com",
  "washingtonpost.com",
  "ft.com",
  "lemonde.fr",
  "cnn.com",
  "agenciasinc.es",
  "who.int",
  "worldbank.org",
  "oecd.org",
  "un.org"
];

const BRAND_TOKENS = [
  "bbc",
  "reuters",
  "apnews",
  "nytimes",
  "guardian",
  "elpais",
  "lanacion",
  "clarin",
  "infobae",
  "bloomberg",
  "cnbc",
  "cnn",
  "ft",
  "lemonde"
];

const SUSPICIOUS_TLDS = [
  "xyz",
  "top",
  "click",
  "buzz",
  "today",
  "live",
  "info",
  "site",
  "icu",
  "gq"
];

export function analyzeSource(input: AnalysisInput): AnalyzerResult {
  const positiveSignals: string[] = [];
  const negativeSignals: string[] = [];
  let score = 50;

  const text = lowerText(`${input.title ?? ""} ${input.text ?? ""}`);

  let hasAuthor = false;
  let hasDate = false;
  let domainTrusted = false;
  let domainSuspicious = false;
  let domainImitation = false;

  if (/\bpor\s+[a-z]{3,}/i.test(text) || /\bautor\b/.test(text)) {
    hasAuthor = true;
    score += 12;
    positiveSignals.push("Autor identificado");
  }

  if (
    /\b(20\d{2}|19\d{2})\b/.test(text) ||
    /\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/.test(text)
  ) {
    hasDate = true;
    score += 10;
    positiveSignals.push("Incluye fecha de publicacion");
  }

  if (input.url) {
    try {
      const normalizedUrl = input.url.startsWith("http")
        ? input.url
        : `https://${input.url}`;
      const hostname = new URL(normalizedUrl).hostname
        .toLowerCase()
        .replace(/^www\./, "");

      if (TRUSTED_DOMAINS.includes(hostname)) {
        domainTrusted = true;
        score += 20;
        positiveSignals.push("Fuente reconocida");
      } else {
        score -= 6;
        negativeSignals.push("Fuente poco conocida");
      }

      if ((hostname.match(/-/g) ?? []).length >= 2) {
        domainSuspicious = true;
        score -= 6;
        negativeSignals.push("Dominio con demasiados guiones");
      }

      if (/[0-9]/.test(hostname.split(".")[0])) {
        domainSuspicious = true;
        score -= 6;
        negativeSignals.push("Dominio con patrones inusuales");
      }

      const tld = hostname.split(".").pop() ?? "";
      if (SUSPICIOUS_TLDS.includes(tld)) {
        domainSuspicious = true;
        score -= 10;
        negativeSignals.push("TLD poco confiable");
      }

      const brandLike = BRAND_TOKENS.find(
        (brand) => hostname.includes(brand) && !TRUSTED_DOMAINS.includes(hostname)
      );
      if (brandLike) {
        domainImitation = true;
        score -= 14;
        negativeSignals.push("Dominio parece imitar a un medio");
      }
    } catch {
      score -= 8;
      negativeSignals.push("URL con formato invalido");
    }
  }

  score = clampScore(score);

  return {
    score,
    positiveSignals,
    negativeSignals,
    details: {
      hasAuthor,
      hasDate,
      domainTrusted,
      domainSuspicious,
      domainImitation
    }
  };
}
