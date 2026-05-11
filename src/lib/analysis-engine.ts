import { randomUUID } from "crypto";
import {
  AnalysisFlags,
  AnalysisInput,
  AnalysisResult
} from "./types";
import { analyzeContent } from "./analyzers/contentAnalyzer";
import { analyzeEmotionalTone } from "./analyzers/emotionalToneAnalyzer";
import { extractClaims } from "./analyzers/claimExtractor";
import { analyzeSource } from "./analyzers/sourceAnalyzer";
import { analyzeMultimedia } from "./analyzers/multimediaAnalyzer";
import { generateRecommendation, generateSummary } from "./services/explanationGenerator";
import { runFactCheck } from "./services/factCheckService";
import {
  computeFinalScore,
  mapClassification,
  mapRiskLevel
} from "./services/scoringEngine";
import { normalizeText, toSample } from "./utils/text";

function mergeSignals(groups: string[][]): string[] {
  const set = new Set<string>();
  groups.forEach((group) => {
    group.forEach((signal) => set.add(signal));
  });
  return Array.from(set);
}

export function analyzeContentInput(input: AnalysisInput): AnalysisResult {
  const combinedText = normalizeText(`${input.title ?? ""} ${input.text ?? ""}`);
  const textForAnalysis = combinedText || input.url || "";

  const sourceResult = analyzeSource({
    text: input.text,
    title: input.title,
    url: input.url
  });
  const contentResult = analyzeContent(textForAnalysis);
  const toneResult = analyzeEmotionalTone(textForAnalysis);
  const claims = extractClaims(textForAnalysis);
  const factCheckResult = runFactCheck(claims, {
    domainTrusted: Boolean(sourceResult.details?.domainTrusted),
    evidenceHits: Number(contentResult.details?.evidenceHits ?? 0),
    disinfoSignals: Number(toneResult.details?.alarmistHits ?? 0)
  });
  const multimediaResult = analyzeMultimedia(textForAnalysis);

  const scores = {
    source: sourceResult.score,
    content: contentResult.score,
    tone: toneResult.score,
    verification: factCheckResult.score,
    multimedia: multimediaResult.score
  };

  const finalScore = computeFinalScore(scores);

  const flags: AnalysisFlags = {
    hasOpinion: Number(contentResult.details?.opinionHits ?? 0) > 0,
    hasManipulativeTone:
      Number(toneResult.details?.alarmistHits ?? 0) > 0 ||
      Number(toneResult.details?.capsHits ?? 0) > 0,
    hasLowEvidence:
      Number(contentResult.details?.evidenceHits ?? 0) === 0 ||
      factCheckResult.score < 45,
    hasSuspiciousSource:
      Boolean(sourceResult.details?.domainSuspicious) ||
      Boolean(sourceResult.details?.domainImitation)
  };

  const riskLevel = mapRiskLevel(finalScore);
  const classification = mapClassification(finalScore, flags);
  const summary = generateSummary(finalScore, flags, scores);
  const recommendation = generateRecommendation(finalScore, flags);

  const positiveSignals = mergeSignals([
    sourceResult.positiveSignals,
    contentResult.positiveSignals,
    toneResult.positiveSignals,
    factCheckResult.positiveSignals,
    multimediaResult.positiveSignals
  ]);

  const negativeSignals = mergeSignals([
    sourceResult.negativeSignals,
    contentResult.negativeSignals,
    toneResult.negativeSignals,
    factCheckResult.negativeSignals,
    multimediaResult.negativeSignals
  ]);

  return {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    score: finalScore,
    riskLevel,
    classification,
    summary,
    positiveSignals,
    negativeSignals,
    claims: factCheckResult.claims,
    recommendation,
    scores,
    input: {
      title: input.title,
      url: input.url,
      textSample: toSample(textForAnalysis, 180)
    }
  };
}
