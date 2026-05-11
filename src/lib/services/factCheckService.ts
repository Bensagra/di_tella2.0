import { AnalyzerResult, Claim } from "../types";
import { clampScore } from "../utils/score";

export type FactCheckContext = {
  domainTrusted: boolean;
  evidenceHits: number;
  disinfoSignals: number;
};

export type FactCheckResult = AnalyzerResult & {
  claims: Claim[];
};

export function runFactCheck(
  claims: string[],
  context: FactCheckContext
): FactCheckResult {
  const positiveSignals: string[] = [];
  const negativeSignals: string[] = [];
  let score = 50;

  if (context.domainTrusted) {
    score += 18;
    positiveSignals.push("Claims con fuente reconocida (simulado)");
  }

  if (context.evidenceHits > 0) {
    score += 12;
    positiveSignals.push("Se detectan referencias verificables");
  } else {
    score -= 10;
    negativeSignals.push("No se encontraron verificaciones externas");
  }

  if (context.disinfoSignals > 0) {
    score -= 20;
    negativeSignals.push("Patrones compatibles con desinformacion");
  }

  if (!context.domainTrusted) {
    score -= 6;
    negativeSignals.push("No hay respaldo en medios reconocidos");
  }

  score = clampScore(score);

  const claimResults = claims.map((text) => {
    let verificationStatus = "Sin evidencia suficiente";
    if (context.domainTrusted && context.evidenceHits > 0) {
      verificationStatus = "Coincide con fuentes confiables (simulado)";
    } else if (context.disinfoSignals > 0) {
      verificationStatus = "Posible desmentido por verificadores (simulado)";
    }

    return { text, verificationStatus };
  });

  return {
    score,
    positiveSignals,
    negativeSignals,
    claims: claimResults,
    details: {
      domainTrusted: context.domainTrusted,
      evidenceHits: context.evidenceHits,
      disinfoSignals: context.disinfoSignals
    }
  };
}
