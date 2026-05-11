import { AnalyzerResult } from "../types";
import { clampScore } from "../utils/score";
import { countMatches, lowerText, normalizeText } from "../utils/text";

const EVIDENCE_TERMS = [
  "segun",
  "informe",
  "estudio",
  "documento",
  "datos",
  "estadistica",
  "ministerio",
  "universidad",
  "instituto",
  "organismo",
  "auditoria",
  "boletin",
  "oms",
  "onu",
  "indec",
  "ine",
  "corte",
  "fiscalia",
  "tribunal",
  "especialista",
  "investigador"
];

const OPINION_TERMS = [
  "opinion",
  "creo",
  "pienso",
  "me parece",
  "a mi juicio",
  "en mi opinion"
];

const ABSOLUTE_TERMS = [
  "siempre",
  "nunca",
  "todos",
  "nadie",
  "garantizado",
  "100%",
  "sin dudas",
  "sin duda",
  "es imposible",
  "totalmente"
];

export function analyzeContent(textInput: string): AnalyzerResult {
  const positiveSignals: string[] = [];
  const negativeSignals: string[] = [];
  let score = 55;

  const text = lowerText(textInput);
  const cleaned = normalizeText(textInput);
  const length = cleaned.length;

  const evidenceHits = countMatches(text, EVIDENCE_TERMS);
  const opinionHits = countMatches(text, OPINION_TERMS);
  const absoluteHits = countMatches(text, ABSOLUTE_TERMS);
  const numberHits = (text.match(/\d+/g) ?? []).length;

  if (length > 1000) {
    score += 6;
    positiveSignals.push("Texto con desarrollo amplio");
  } else if (length < 200) {
    score -= 12;
    negativeSignals.push("Texto demasiado corto para verificar");
  }

  if (evidenceHits > 0) {
    score += 12;
    positiveSignals.push("Menciona fuentes o instituciones");
  } else {
    score -= 8;
    negativeSignals.push("No se detectaron fuentes claras");
  }

  if (numberHits > 0) {
    score += 8;
    positiveSignals.push("Incluye datos verificables");
  }

  if (cleaned.includes("\"") || cleaned.includes(":")) {
    score += 4;
    positiveSignals.push("Incluye citas o declaraciones");
  }

  if (opinionHits > 0) {
    score -= 10;
    negativeSignals.push("Mezcla opinion con hechos");
  }

  if (absoluteHits > 0) {
    score -= 8;
    negativeSignals.push("Usa afirmaciones absolutas");
  }

  score = clampScore(score);

  return {
    score,
    positiveSignals,
    negativeSignals,
    details: {
      length,
      evidenceHits,
      opinionHits,
      absoluteHits,
      numberHits
    }
  };
}
