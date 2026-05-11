export type RiskLevel = "Bajo" | "Medio" | "Alto" | "Critico";

export type Classification =
  | "Confiable"
  | "Bastante confiable"
  | "Dudoso / necesita verificacion"
  | "Enganoso"
  | "Falso"
  | "Sin evidencia suficiente"
  | "Opinion presentada como hecho"
  | "Contenido manipulado o fuera de contexto";

export type Claim = {
  text: string;
  verificationStatus: string;
};

export type AnalysisInput = {
  text: string;
  url?: string;
  title?: string;
};

export type AnalyzerResult = {
  score: number;
  positiveSignals: string[];
  negativeSignals: string[];
  details?: Record<string, number | boolean | string>;
};

export type AnalysisScores = {
  source: number;
  content: number;
  tone: number;
  verification: number;
  multimedia: number;
};

export type AnalysisFlags = {
  hasOpinion: boolean;
  hasManipulativeTone: boolean;
  hasLowEvidence: boolean;
  hasSuspiciousSource: boolean;
};

export type AnalysisResult = {
  id: string;
  createdAt: string;
  score: number;
  riskLevel: RiskLevel;
  classification: Classification;
  summary: string;
  positiveSignals: string[];
  negativeSignals: string[];
  claims: Claim[];
  recommendation: string;
  scores: AnalysisScores;
  input: {
    title?: string;
    url?: string;
    textSample: string;
  };
};
