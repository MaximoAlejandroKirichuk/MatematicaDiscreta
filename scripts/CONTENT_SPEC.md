# Content spec for site/data/u{N}.js

Each unit file pushes exactly ONE unit object:

```js
window.COURSE_UNITS = window.COURSE_UNITS || [];
window.COURSE_UNITS.push({
  id: "u1",                       // u1..u5
  number: 1,
  title: "Grafos",
  source: "U1 apunte grafos.pdf", // main apunte (Kamlofsky)
  sections: [
    {
      id: "u1-s1",
      number: "1",
      title: "Introducción a la Teoría de Grafos",
      topics: [
        {
          id: "u1-1-1",                 // unique, kebab, prefixed with unit id
          code: "1.1",                  // exactly as in the canonical tree (e.g. "2.1 a 2.3")
          title: "Grafos",              // short label for the node button (<= 40 chars)
          summary: "1–3 sentences, the core idea.",
          keyPoints: [                  // >= 2, ideally 3–6
            { term: "Definición", text: "..." }
          ],
          formulas: [                   // optional; tex WITHOUT delimiters, rendered display-mode
            { label: "Suma de grados", tex: "\\sum_{v \\in V} d(v) = 2|A|" }
          ],
          table: {                      // optional comparison table
            title: "Grafo vs Digrafo",
            headers: ["Concepto", "Grafo", "Digrafo"],
            rows: [["Aristas", "pares no ordenados", "pares ordenados"]]
          },
          example: {                    // strongly recommended: worked exercise, exam style
            title: "Ejemplo resuelto",
            statement: "optional enunciado",
            steps: ["Paso 1 ...", "Paso 2 ..."],
            result: "optional final answer"
          },
          examTip: "Trampa típica / clave de final (1–3 sentences).",
          sources: ["U1 apunte grafos.pdf", "Lógica y Matemática Discreta - Grafos (I)"],
          quiz: [                       // >= 2, ideally 3; multiple choice, 3–4 options
            { q: "...", options: ["A", "B", "C", "D"], answer: 1, explain: "Why B is right." }
          ]
        }
      ]
    }
  ]
});
```

## Rules

- Language: Spanish, neutral/professional register (no voseo, no slang). Content is for a university final exam.
- Strings are trusted HTML. Allowed tags: `<strong>`, `<em>`, `<code>`, `<br>`, `<sub>`, `<sup>`. Nothing else.
- Math: inline `\\( ... \\)`, display `\\[ ... \\]` (KaTeX). Inside JS strings EVERY backslash must be doubled
  (`"\\(a_n = c\\,a_{n-1}\\)"`). `formulas[].tex` has no delimiters. Overline for complement: `\\overline{x}`.
- Code blocks / tables of an algorithm run (Dijkstra, Euclides, tabla extendida, potenciación binaria, Karnaugh)
  go into `table` (headers + rows) or `example.steps`.
- Ground every claim in the sources (the unit's apunte first; guías Bergamini, parciales and video transcripts
  as support). Use the apunte's notation and terminology. Write your own explanations; do not paste long passages.
  If the apunte is silent on a detail, prefer omitting it over inventing it.
- `sources` lists source titles exactly as in `_sources/ids.tsv` (column 3).
- Quiz: test understanding and exam-style computation, not trivia. Distractors must be plausible. `answer` is the
  0-based index. Double-check every numeric answer by hand.
- Use the canonical tree (scripts/ARBOL.md) for the unit: every listed item becomes a topic (or the split given
  in the task), in order, with the given codes and titles. Do not add or drop items.
- Validate: `node scripts/validate.mjs u{N}` must print OK (warnings are fine only if justified).
