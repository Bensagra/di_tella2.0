import { AnalysisFlags, AnalysisScores } from "../types";

export function generateSummary(
  score: number,
  flags: AnalysisFlags,
  scores: AnalysisScores
): string {
  if (score >= 86) {
    return "La noticia muestra respaldo consistente, tono moderado y señales claras de confiabilidad.";
  }
  if (score >= 71) {
    return "La noticia aporta elementos verificables, aunque hay puntos que conviene contrastar.";
  }
  if (score >= 51) {
    return "El contenido mezcla datos con vacios de evidencia. Requiere verificacion adicional.";
  }
  if (score >= 31) {
    return "La informacion carece de respaldo suficiente y presenta indicadores de riesgo.";
  }
  if (flags.hasManipulativeTone || scores.tone < 45) {
    return "El contenido usa un tono manipulador y carece de verificacion confiable.";
  }
  return "El contenido presenta patrones compatibles con desinformacion.";
}

export function generateRecommendation(score: number, flags: AnalysisFlags): string {
  if (score >= 86) {
    return "Se puede compartir con criterio, citando la fuente y manteniendo contexto.";
  }
  if (score >= 71) {
    return "Compartir con cautela y revisar fuentes oficiales si es relevante.";
  }
  if (score >= 51) {
    return "No compartir hasta verificar con medios confiables u organismos oficiales.";
  }
  if (score >= 31) {
    return "Evitar difundir y buscar confirmacion externa antes de tomarlo como hecho.";
  }
  return flags.hasManipulativeTone
    ? "No compartir. Probable contenido enganoso o manipulado."
    : "No compartir. Alta probabilidad de fake news.";
}
