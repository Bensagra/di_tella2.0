import { AnalyzerResult } from "../types";
import { clampScore } from "../utils/score";
import { countMatches, lowerText } from "../utils/text";

const MEDIA_TERMS = ["video", "imagen", "foto", "audio", "grabacion", "captura"];

export function analyzeMultimedia(textInput: string): AnalyzerResult {
  const positiveSignals: string[] = [];
  const negativeSignals: string[] = [];
  let score = 65;

  const text = lowerText(textInput);
  const mediaHits = countMatches(text, MEDIA_TERMS);
  const hasMediaUrl = /\.(png|jpg|jpeg|gif|webp|mp4|mov)\b/i.test(textInput);

  if (mediaHits > 0 || hasMediaUrl) {
    score = 55;
    positiveSignals.push("Menciona material multimedia");
    negativeSignals.push("Analisis multimedia pendiente");
  } else {
    positiveSignals.push("No se detectaron multimedia en el texto");
  }

  score = clampScore(score);

  return {
    score,
    positiveSignals,
    negativeSignals,
    details: {
      mediaHits,
      hasMediaUrl
    }
  };
}
