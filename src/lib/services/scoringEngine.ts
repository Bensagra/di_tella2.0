import {
  AnalysisFlags,
  AnalysisScores,
  Classification,
  RiskLevel
} from "../types";
import { clampScore } from "../utils/score";

export const SCORING_WEIGHTS = {
  source: 0.2,
  content: 0.25,
  tone: 0.15,
  verification: 0.3,
  multimedia: 0.1
};

export function computeFinalScore(scores: AnalysisScores): number {
  const weighted =
    scores.source * SCORING_WEIGHTS.source +
    scores.content * SCORING_WEIGHTS.content +
    scores.tone * SCORING_WEIGHTS.tone +
    scores.verification * SCORING_WEIGHTS.verification +
    scores.multimedia * SCORING_WEIGHTS.multimedia;

  return clampScore(weighted);
}

export function mapRiskLevel(score: number): RiskLevel {
  if (score <= 30) {
    return "Critico";
  }
  if (score <= 50) {
    return "Alto";
  }
  if (score <= 70) {
    return "Medio";
  }
  return "Bajo";
}

export function mapClassification(
  score: number,
  flags: AnalysisFlags
): Classification {
  if (score >= 86) {
    return "Confiable";
  }
  if (score >= 71) {
    return "Bastante confiable";
  }
  if (score >= 51) {
    return flags.hasOpinion
      ? "Opinion presentada como hecho"
      : "Dudoso / necesita verificacion";
  }
  if (score >= 31) {
    if (flags.hasManipulativeTone && flags.hasSuspiciousSource) {
      return "Contenido manipulado o fuera de contexto";
    }
    if (flags.hasManipulativeTone) {
      return "Enganoso";
    }
    return "Sin evidencia suficiente";
  }
  return "Falso";
}
