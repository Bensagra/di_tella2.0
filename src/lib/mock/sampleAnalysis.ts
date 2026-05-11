import { AnalysisResult } from "../types";

export const sampleAnalysis: AnalysisResult = {
  id: "sample-001",
  createdAt: "2026-05-11T12:00:00.000Z",
  score: 78,
  riskLevel: "Bajo",
  classification: "Bastante confiable",
  summary:
    "La noticia aporta datos verificables y un tono moderado, pero conviene contrastar algunas fuentes.",
  positiveSignals: [
    "Incluye fecha de publicacion",
    "Menciona una institucion verificable",
    "Incluye datos verificables"
  ],
  negativeSignals: [
    "No se detectaron verificaciones externas",
    "Fuente poco conocida"
  ],
  claims: [
    {
      text: "El informe indica una baja del 12% en el ultimo trimestre.",
      verificationStatus: "Coincide con fuentes confiables (simulado)"
    }
  ],
  recommendation:
    "Compartir con cautela y revisar fuentes oficiales si es relevante.",
  scores: {
    source: 72,
    content: 78,
    tone: 82,
    verification: 64,
    multimedia: 60
  },
  input: {
    title: "Reporte economico trimestral",
    url: "https://example.com/reporte",
    textSample: "El informe indica una baja del 12% en el ultimo trimestre."
  }
};
