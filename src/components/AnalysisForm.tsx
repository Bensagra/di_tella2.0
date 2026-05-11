"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveResult } from "@/lib/storage";
import { AnalysisResult } from "@/lib/types";

const MAX_CHARS = 8000;

export default function AnalysisForm() {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!title.trim() && !text.trim() && !url.trim()) {
      setError("Ingresar un titulo, texto o URL para analizar.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          text: text.trim(),
          url: url.trim()
        })
      });

      if (!response.ok) {
        const payload = (await response.json()) as { error?: string };
        throw new Error(payload.error || "No se pudo analizar la noticia.");
      }

      const result = (await response.json()) as AnalysisResult;
      saveResult(result);
      router.push("/results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="ts-card p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Titulo (opcional)
          </label>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Ej: Informe del ministerio sobre seguridad"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400"
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Texto de la noticia
          </label>
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value.slice(0, MAX_CHARS))}
            placeholder="Pega aqui el texto completo o un fragmento clave."
            rows={6}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400"
          />
          <div className="mt-2 text-xs text-slate-500">
            {text.length}/{MAX_CHARS} caracteres
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="text-xs uppercase tracking-[0.2em] text-slate-400">
            URL (opcional)
          </label>
          <input
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://sitio.com/noticia"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400"
          />
        </div>
      </div>

      {error && (
        <p className="mt-4 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-sm text-rose-200">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <p className="text-xs text-slate-400">
          Motor inicial basado en heuristicas. Integracion con IA lista para
          escalar.
        </p>
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Analizando..." : "Analizar noticia"}
        </button>
      </div>
    </form>
  );
}
