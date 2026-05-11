import { AnalyzerResult } from "../types";
import { clampScore } from "../utils/score";
import { countMatches, lowerText } from "../utils/text";

const ALARMIST_PHRASES = [
  "urgente",
  "escandalo",
  "impactante",
  "alerta maxima",
  "no quieren que sepas",
  "comparti antes de que lo borren",
  "comparti antes que lo borren",
  "ultima hora",
  "conspiracion",
  "te estan mintiendo",
  "bomba",
  "imperdible",
  "encubrimiento",
  "verdad oculta"
];

export function analyzeEmotionalTone(textInput: string): AnalyzerResult {
  const positiveSignals: string[] = [];
  const negativeSignals: string[] = [];
  let score = 60;

  const text = lowerText(textInput);
  const alarmistHits = countMatches(text, ALARMIST_PHRASES);
  const exclamations = (textInput.match(/!/g) ?? []).length;
  const capsHits = (textInput.match(/\b[A-Z]{4,}\b/g) ?? []).length;

  if (alarmistHits > 0) {
    score -= Math.min(30, alarmistHits * 8);
    negativeSignals.push("Lenguaje alarmista o conspirativo");
  } else {
    positiveSignals.push("Tono moderado");
  }

  if (exclamations > 1) {
    score -= 6;
    negativeSignals.push("Uso excesivo de exclamaciones");
  }

  if (capsHits > 0) {
    score -= 6;
    negativeSignals.push("Uso de mayusculas para impactar");
  }

  score = clampScore(score);

  return {
    score,
    positiveSignals,
    negativeSignals,
    details: {
      alarmistHits,
      exclamations,
      capsHits
    }
  };
}
