import { extractSentences, lowerText } from "../utils/text";

const CLAIM_VERBS = [
  "es",
  "son",
  "fue",
  "fueron",
  "anuncio",
  "confirmo",
  "prohibio",
  "aseguro",
  "declaro",
  "revelo",
  "segun",
  "informo",
  "demostro",
  "aumento",
  "disminuyo"
];

export function extractClaims(textInput: string, limit = 4): string[] {
  const sentences = extractSentences(textInput);
  if (!sentences.length) {
    return [];
  }

  const claims = sentences.filter((sentence) => {
    if (sentence.length < 40) {
      return false;
    }
    const lowered = lowerText(sentence);
    return CLAIM_VERBS.some((verb) => lowered.includes(verb));
  });

  return claims.slice(0, limit);
}
