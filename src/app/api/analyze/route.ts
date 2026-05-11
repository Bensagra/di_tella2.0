import { analyzeContentInput } from "@/lib/analysis-engine";
import { AnalysisInput } from "@/lib/types";

const MAX_CHARS = 8000;

export async function POST(request: Request) {
  let payload: Partial<AnalysisInput> = {};

  try {
    payload = (await request.json()) as Partial<AnalysisInput>;
  } catch {
    return Response.json({ error: "JSON invalido." }, { status: 400 });
  }

  const text = typeof payload.text === "string" ? payload.text.slice(0, MAX_CHARS) : "";
  const title = typeof payload.title === "string" ? payload.title.slice(0, 200) : "";
  const url = typeof payload.url === "string" ? payload.url : "";

  if (!text.trim() && !title.trim() && !url.trim()) {
    return Response.json(
      { error: "Ingresar texto, titulo o URL para analizar." },
      { status: 400 }
    );
  }

  const result = analyzeContentInput({ text, title, url });

  return Response.json(result);
}
