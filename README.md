# TruthScore AI

Plataforma web para analizar la confiabilidad de noticias con un score explicable de 0 a 100. Permite evaluar texto, titulo o URL, y entrega una clasificacion con senales positivas y negativas, claims detectados y una recomendacion final.

## Funcionalidades

- Analisis por criterios: fuente, calidad, tono, verificacion y multimedia.
- Score ponderado con semaforo de riesgo.
- Explicacion clara y recomendaciones de accion.
- Historial local de analisis realizados.
- Arquitectura modular lista para integrar IA.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- API route `POST /api/analyze`

## Comandos

```bash
npm install
npm run dev
```

La app corre en `http://localhost:3000`.

## API

`POST /api/analyze`

Body JSON:

```json
{
	"text": "Texto a analizar",
	"title": "Titulo opcional",
	"url": "https://sitio.com/noticia"
}
```

Respuesta: `score`, `riskLevel`, `classification`, `summary`, `positiveSignals`, `negativeSignals`, `claims`, `recommendation`.

## Variables de entorno

Copiar `.env.example` a `.env.local` y completar cuando se integre un LLM:

```
OPENAI_API_KEY=
OPENAI_MODEL=
```

## Notas

El motor actual es heuristico y explicable. La integracion con modelos de IA queda preparada en la arquitectura de servicios.
