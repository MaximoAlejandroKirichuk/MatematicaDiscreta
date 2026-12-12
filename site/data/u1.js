// Unidad 1 — Grafos. Content grounded in "U1 apunte grafos.pdf" (Kamlofsky) plus support sources.
(function () {
  const AP = "U1 apunte grafos.pdf";
  const CLASE = "clase 1 U1.docx";
  const GUIA = "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx";
  const P1 = "Matematica discreta Parcial 1.pdf";
  const MOD = "Modelo parcial.pdf";
  const V_DIJ = "Algoritmo de Dijkstra (1) - Teoría de Grafos";
  const V_ARB = "Arboles (Grafos) Matematicas Discretas";
  const V_BIN = "ÁRBOLES BINARIOS (Matemática discreta)";
  const V_PRIM = "Grafos: árbol parcial mínimo con algoritmo de PRIM |  | UPV";
  const V_G1 = "Lógica y Matemática Discreta - Grafos (I)";
  const V_PI = "Alterados por Pi - Capitulo 6";

  window.COURSE_UNITS = window.COURSE_UNITS || [];
  window.COURSE_UNITS.push({
    id: "u1",
    number: 1,
    title: "Grafos",
    source: AP,
    sections: [
      {
        id: "u1-s1",
        number: "1",
        title: "Introducción a la Teoría de Grafos",
        topics: [
          {
            id: "u1-1-1",
            code: "1.1",
            title: "Grafos",
            summary:
              "Un grafo \\(G = (V; A)\\) es una representación discreta formada por un conjunto de vértices (nodos) \\(V\\) y un conjunto de aristas (arcos) \\(A\\), donde cada arista queda asociada a un <strong>par no ordenado</strong> de vértices.",
            keyPoints: [
              { term: "Definición", text: "Un grafo consta de un conjunto de vértices \\(V\\) y un conjunto de aristas \\(A\\) tales que cada arista se asocia a un par no ordenado de vértices." },
              { term: "Notación", text: "\\(V = \\{v_1, v_2, \\dots, v_m\\}\\), \\(A = \\{a_1, a_2, \\dots, a_n\\}\\) y \\(G = (V; A)\\). Una arista se escribe \\(a_1 = (v_1; v_2)\\)." },
              { term: "Par no ordenado", text: "Como el par no está ordenado, \\((v_1; v_2) = (v_2; v_1)\\): es la misma arista leída en los dos sentidos." },
              { term: "Representación gráfica", text: "Cada vértice se dibuja como un punto y cada arista como una línea entre sus dos vértices. Lo que define al grafo es qué pares están asociados a cada arista." },
              { term: "Grafos como modelo", text: "Los vértices representan objetos, personas o lugares, y las aristas los vínculos entre ellos (rutas, conexiones, relaciones)." }
            ],
            formulas: [
              { label: "Grafo", tex: "G = (V;\\,A)" },
              { label: "Arista como par no ordenado", tex: "a_1 = (v_1;\\,v_2) = (v_2;\\,v_1)" }
            ],
            example: {
              title: "Escribir formalmente un grafo",
              statement: "Cuatro computadoras \\(v_1, v_2, v_3, v_4\\) están conectadas así: \\(v_1\\)–\\(v_2\\), \\(v_1\\)–\\(v_3\\), \\(v_2\\)–\\(v_3\\), \\(v_2\\)–\\(v_4\\) y \\(v_3\\)–\\(v_4\\). Modelarlo como grafo (es el grafo \\(G\\) del apunte).",
              steps: [
                "Vértices: \\(V = \\{v_1, v_2, v_3, v_4\\}\\), así que \\(|V| = 4\\).",
                "Aristas: \\(a_1 = (v_1; v_2)\\), \\(a_2 = (v_1; v_3)\\), \\(a_3 = (v_2; v_3)\\), \\(a_4 = (v_2; v_4)\\), \\(a_5 = (v_3; v_4)\\), así que \\(|A| = 5\\).",
                "Cada conexión funciona en ambos sentidos, por eso se usan pares no ordenados: \\(a_4 = (v_2; v_4) = (v_4; v_2)\\).",
                "El par \\((v_1; v_4)\\) no aparece: en el dibujo no hay línea entre \\(v_1\\) y \\(v_4\\)."
              ],
              result: "\\(G = (V; A)\\) con \\(V = \\{v_1, v_2, v_3, v_4\\}\\) y \\(A = \\{a_1, \\dots, a_5\\}\\)."
            },
            examTip: "En un grafo no dirigido, \\((v_1; v_2)\\) y \\((v_2; v_1)\\) son la <strong>misma</strong> arista. No hay que contarla dos veces al calcular \\(|A|\\).",
            sources: [AP, CLASE, V_PI, V_G1],
            quiz: [
              {
                q: "¿Qué caracteriza a una arista de un grafo (no dirigido)?",
                options: ["Está asociada a un par ordenado de vértices", "Está asociada a un par no ordenado de vértices", "Une siempre un vértice consigo mismo", "Está asociada a tres vértices"],
                answer: 1,
                explain: "Según la definición del apunte, cada arista de un grafo se asocia a un par no ordenado de vértices: \\((v_1; v_2) = (v_2; v_1)\\)."
              },
              {
                q: "En el grafo \\(G\\) con \\(A = \\{(v_1;v_2), (v_1;v_3), (v_2;v_3), (v_2;v_4), (v_3;v_4)\\}\\), ¿qué afirmación es correcta?",
                options: ["Tiene 10 aristas porque cada par se lee en dos sentidos", "\\((v_4; v_2)\\) es una arista distinta de \\((v_2; v_4)\\)", "Tiene 5 aristas y \\((v_1; v_4)\\) no es arista", "Tiene 4 aristas"],
                answer: 2,
                explain: "Hay 5 pares listados. Como no están ordenados, \\((v_4;v_2)\\) es la misma arista que \\((v_2;v_4)\\). El par \\((v_1;v_4)\\) no figura."
              },
              {
                q: "Sea \\(V = \\{p, q, r, s\\}\\) y \\(A = \\{(p;q), (q;r), (r;p)\\}\\). ¿Qué vale?",
                options: ["\\(G = (V;A)\\) no es un grafo porque \\(s\\) no está en ninguna arista", "\\(|V| = 4\\) y \\(|A| = 3\\)", "\\(|V| = 3\\) y \\(|A| = 3\\)", "\\(|V| = 4\\) y \\(|A| = 6\\)"],
                answer: 1,
                explain: "\\(s\\) pertenece a \\(V\\) aunque no incida en ninguna arista (es un vértice aislado). Hay 3 aristas."
              }
            ]
          },
          {
            id: "u1-1-2",
            code: "1.2",
            title: "Digrafos",
            summary:
              "Un digrafo (grafo dirigido) es un grafo en el que cada arista se asocia a un <strong>par ordenado</strong> de vértices, por lo que \\((v_1; v_2) \\neq (v_2; v_1)\\).",
            keyPoints: [
              { term: "Definición", text: "Conjunto de vértices \\(V\\) y de aristas \\(A\\) donde cada arista queda asociada a un par ordenado de vértices." },
              { term: "Notación", text: "\\(a_1 = (v_1; v_2)\\) y \\(a_2 = (v_2; v_1)\\) son aristas distintas: \\(a_1 \\neq a_2\\). El primer vértice es el origen y el segundo el destino." },
              { term: "Representación", text: "Las aristas se dibujan como flechas que van del primer vértice del par al segundo." },
              { term: "Grados de entrada y salida", text: "El grado de entrada de un vértice es la cantidad de aristas que llegan a él; el grado de salida, la cantidad de aristas que salen de él." },
              { term: "Relación con las aristas", text: "Cada arista sale de un vértice y llega a otro, así que la suma de los grados de entrada es igual a la suma de los grados de salida, y ambas valen \\(|A|\\)." }
            ],
            formulas: [
              { label: "Grados en un digrafo", tex: "\\sum_{v \\in V} d_{\\text{ent}}(v) = \\sum_{v \\in V} d_{\\text{sal}}(v) = |A|" }
            ],
            table: {
              title: "Grafo vs Digrafo",
              headers: ["Concepto", "Grafo", "Digrafo"],
              rows: [
                ["Arista", "Par no ordenado", "Par ordenado"],
                ["\\((v_1;v_2)\\) y \\((v_2;v_1)\\)", "Misma arista", "Aristas distintas"],
                ["Dibujo", "Líneas", "Flechas"],
                ["Grado", "\\(d(v)\\)", "Grado de entrada y grado de salida"]
              ]
            },
            example: {
              title: "Grados de entrada y salida en el digrafo G'",
              statement: "Digrafo \\(G'\\) del apunte: \\(a_1 = (v_1; v_2)\\), \\(a_2 = (v_3; v_1)\\), \\(a_3 = (v_3; v_2)\\), \\(a_4 = (v_2; v_4)\\), \\(a_5 = (v_3; v_4)\\). Calcular los grados de entrada y salida.",
              steps: [
                "Grado de salida (primer vértice del par): \\(v_1\\): 1 (\\(a_1\\)); \\(v_2\\): 1 (\\(a_4\\)); \\(v_3\\): 3 (\\(a_2, a_3, a_5\\)); \\(v_4\\): 0.",
                "Grado de entrada (segundo vértice del par): \\(v_1\\): 1 (\\(a_2\\)); \\(v_2\\): 2 (\\(a_1, a_3\\)); \\(v_3\\): 0; \\(v_4\\): 2 (\\(a_4, a_5\\)).",
                "Control: suma de salidas \\(1+1+3+0 = 5\\); suma de entradas \\(1+2+0+2 = 5\\); ambas valen \\(|A| = 5\\)."
              ],
              result: "Desde \\(v_3\\) solo salen aristas y a \\(v_4\\) solo llegan aristas; desde \\(v_4\\) no se puede ir a ningún otro vértice."
            },
            examTip: "En un digrafo \\((v_3; v_1)\\) significa “de \\(v_3\\) hacia \\(v_1\\)”. Si se invierte el sentido de una flecha, el digrafo cambia.",
            sources: [AP, CLASE, P1, V_G1],
            quiz: [
              {
                q: "En el digrafo \\(G'\\) (\\(a_1=(v_1;v_2)\\), \\(a_2=(v_3;v_1)\\), \\(a_3=(v_3;v_2)\\), \\(a_4=(v_2;v_4)\\), \\(a_5=(v_3;v_4)\\)), ¿cuál de estas aristas existe?",
                options: ["\\((v_1; v_3)\\)", "\\((v_4; v_2)\\)", "\\((v_3; v_1)\\)", "\\((v_2; v_3)\\)"],
                answer: 2,
                explain: "Solo \\(a_2 = (v_3; v_1)\\) está en la lista. En un digrafo, \\((v_1;v_3)\\) sería otra arista distinta, que no está."
              },
              {
                q: "Un digrafo tiene 7 aristas. ¿Cuánto vale la suma de los grados de entrada de todos sus vértices?",
                options: ["14", "7", "3,5", "Depende de la cantidad de vértices"],
                answer: 1,
                explain: "Cada arista llega exactamente a un vértice, por lo que la suma de los grados de entrada es igual a \\(|A| = 7\\) (lo mismo vale para la de salida)."
              },
              {
                q: "En el mismo digrafo \\(G'\\), ¿cuál es el grado de entrada de \\(v_2\\)?",
                options: ["1", "3", "0", "2"],
                answer: 3,
                explain: "A \\(v_2\\) llegan \\(a_1 = (v_1; v_2)\\) y \\(a_3 = (v_3; v_2)\\): grado de entrada 2. La arista \\(a_4 = (v_2; v_4)\\) sale de \\(v_2\\)."
              }
            ]
          },
          {
            id: "u1-1-3",
            code: "1.3",
            title: "Incidencia y adyacencia",
            summary:
              "La incidencia relaciona una arista con los vértices a los que está asociada; la adyacencia relaciona dos vértices que comparten una arista.",
            keyPoints: [
              { term: "Incidencia", text: "Si la arista \\(a\\) está asociada al par de vértices \\(v\\) y \\(w\\), se dice que \\(a\\) es incidente en \\(v\\) y \\(w\\), y que \\(v\\) y \\(w\\) son incidentes en \\(a\\)." },
              { term: "Adyacencia", text: "Si dos vértices son incidentes en una misma arista, esos vértices son adyacentes." },
              { term: "Diferencia", text: "La incidencia es una relación arista–vértice; la adyacencia es una relación vértice–vértice." },
              { term: "Aristas adyacentes", text: "Por extensión, dos aristas son adyacentes cuando tienen un vértice en común." }
            ],
            example: {
              title: "Leer incidencias y adyacencias",
              statement: "En el grafo \\(G\\) del apunte (\\(a_1 = (v_1;v_2)\\), \\(a_2 = (v_1;v_3)\\), \\(a_3 = (v_2;v_3)\\), \\(a_4 = (v_2;v_4)\\), \\(a_5 = (v_3;v_4)\\)):",
              steps: [
                "\\(a_4\\) es incidente en \\(v_2\\) y en \\(v_4\\); por lo tanto \\(v_2\\) y \\(v_4\\) son adyacentes.",
                "Aristas incidentes en \\(v_3\\): \\(a_2\\), \\(a_3\\) y \\(a_5\\).",
                "Vértices adyacentes a \\(v_2\\): \\(v_1\\) (por \\(a_1\\)), \\(v_3\\) (por \\(a_3\\)) y \\(v_4\\) (por \\(a_4\\)).",
                "\\(v_1\\) y \\(v_4\\) no son adyacentes: ninguna arista es incidente en ambos."
              ],
              result: "La cantidad de aristas incidentes en un vértice será su grado (tema 1.7)."
            },
            examTip: "No confundir los términos: se dice “la arista es incidente en el vértice” y “los vértices son adyacentes”. Decir que una arista es adyacente a un vértice es un error de vocabulario.",
            sources: [AP, V_G1],
            quiz: [
              {
                q: "En \\(G\\), ¿qué vértices son adyacentes a \\(v_3\\)?",
                options: ["\\(v_1\\), \\(v_2\\) y \\(v_4\\)", "Solo \\(v_4\\)", "\\(v_1\\) y \\(v_2\\)", "\\(v_2\\) y \\(v_4\\)"],
                answer: 0,
                explain: "\\(v_3\\) comparte \\(a_2\\) con \\(v_1\\), \\(a_3\\) con \\(v_2\\) y \\(a_5\\) con \\(v_4\\)."
              },
              {
                q: "¿Cuál es la expresión correcta?",
                options: ["Dos aristas son incidentes si comparten un vértice", "La arista \\(a\\) es incidente en los vértices \\(v\\) y \\(w\\) a los que está asociada", "Un vértice es adyacente a una arista", "Dos vértices son incidentes si están en la misma componente"],
                answer: 1,
                explain: "La incidencia vincula una arista con sus vértices. La adyacencia es entre vértices (o, por extensión, entre aristas con un vértice común)."
              },
              {
                q: "En \\(G\\), ¿qué par de vértices NO es adyacente?",
                options: ["\\(v_1\\) y \\(v_2\\)", "\\(v_2\\) y \\(v_4\\)", "\\(v_3\\) y \\(v_4\\)", "\\(v_1\\) y \\(v_4\\)"],
                answer: 3,
                explain: "No hay ninguna arista asociada al par \\((v_1; v_4)\\)."
              }
            ]
          },
          {
            id: "u1-1-4",
            code: "1.4",
            title: "Vértices y aristas especiales",
            summary:
              "Un lazo es una arista incidente en un solo vértice, un vértice aislado no tiene aristas incidentes y dos aristas son paralelas si están asociadas al mismo par de vértices. Un grafo sin lazos ni aristas paralelas es un grafo simple.",
            keyPoints: [
              { term: "Lazo", text: "Arista incidente en un solo vértice (une un vértice consigo mismo)." },
              { term: "Vértice aislado", text: "Vértice que no es incidente en ninguna arista." },
              { term: "Aristas paralelas", text: "Dos aristas asociadas al mismo par de vértices." },
              { term: "Grafo simple", text: "Grafo sin lazos ni aristas paralelas." },
              { term: "Consecuencia en caminos", text: "Si no hay aristas paralelas, un camino puede escribirse solo con la sucesión de vértices (tema 1.5)." }
            ],
            example: {
              title: "Clasificar elementos especiales",
              statement: "Sea \\(V = \\{p, q, r, s\\}\\) con \\(a_1 = (p; q)\\), \\(a_2 = (p; q)\\), \\(a_3 = (r; r)\\), \\(a_4 = (q; r)\\).",
              steps: [
                "\\(a_1\\) y \\(a_2\\) están asociadas al mismo par \\(\\{p, q\\}\\): son aristas paralelas.",
                "\\(a_3 = (r; r)\\) es incidente en un solo vértice: es un lazo.",
                "\\(s\\) no es incidente en ninguna arista: es un vértice aislado.",
                "Como tiene lazo y aristas paralelas, el grafo no es simple.",
                "Si se eliminan \\(a_2\\) y \\(a_3\\), queda \\(\\{(p;q), (q;r)\\}\\): un grafo simple (el vértice aislado no impide que sea simple)."
              ],
              result: "Paralelas: \\(a_1, a_2\\). Lazo: \\(a_3\\). Aislado: \\(s\\). No es simple."
            },
            examTip: "Un vértice aislado no impide que un grafo sea simple; lo que lo impide son los lazos y las aristas paralelas. Recordar además que un lazo aporta 2 al grado del vértice.",
            sources: [AP, V_G1],
            quiz: [
              {
                q: "¿Cuál de estos grafos es simple?",
                options: ["\\(A = \\{(a;b), (b;a)\\}\\) como dos aristas distintas", "\\(A = \\{(a;b), (b;c), (c;c)\\}\\)", "\\(A = \\{(a;b), (b;c)\\}\\) con \\(V = \\{a, b, c, d\\}\\)", "\\(A = \\{(a;a)\\}\\)"],
                answer: 2,
                explain: "El tercero no tiene lazos ni aristas paralelas; que \\(d\\) sea aislado no importa. El primero tiene paralelas y el segundo y cuarto tienen lazos."
              },
              {
                q: "Dos aristas distintas asociadas al mismo par de vértices se llaman:",
                options: ["Lazos", "Aristas paralelas", "Aristas adyacentes", "Aristas incidentes"],
                answer: 1,
                explain: "Es la definición de aristas paralelas del apunte."
              },
              {
                q: "En el grafo del ejemplo (\\(a_1=(p;q)\\), \\(a_2=(p;q)\\), \\(a_3=(r;r)\\), \\(a_4=(q;r)\\)), ¿cuánto vale la suma de los grados de todos los vértices?",
                options: ["6", "7", "8", "4"],
                answer: 2,
                explain: "\\(d(p) = 2\\), \\(d(q) = 3\\), \\(d(r) = 2 + 1 = 3\\) (el lazo aporta 2), \\(d(s) = 0\\). Suma \\(= 8 = 2 \\cdot 4\\) aristas."
              }
            ]
          },
          {
            id: "u1-1-5",
            code: "1.5",
            title: "Caminos y ciclos",
            summary:
              "Un camino de \\(v_0\\) a \\(v_n\\) de longitud \\(n\\) es una sucesión alternante de \\(n+1\\) vértices y \\(n\\) aristas. Un ciclo es un camino cerrado de longitud no nula; si no repite vértices (salvo el inicial/final) es un ciclo simple.",
            keyPoints: [
              { term: "Camino", text: "\\(C_{v_0,v_n} = \\{v_0, a_1, v_1, a_2, \\dots, a_n, v_n\\}\\), donde cada \\(a_i\\) es incidente en \\(v_{i-1}\\) y \\(v_i\\). Su longitud \\(n\\) es la cantidad de aristas." },
              { term: "Sin aristas paralelas", text: "El camino puede escribirse solo con vértices: \\(C_{v_0,v_n} = \\{v_0, v_1, \\dots, v_n\\}\\)." },
              { term: "Camino simple", text: "Camino sin vértices repetidos." },
              { term: "Ciclo", text: "Camino de \\(v\\) a \\(v\\) de longitud no nula." },
              { term: "Ciclo simple", text: "Ciclo sin vértices repetidos, excepto el vértice inicial/final." }
            ],
            formulas: [
              { label: "Longitud de un camino", tex: "\\text{longitud} = n \\text{ aristas} \\quad (n+1 \\text{ vértices})" }
            ],
            table: {
              title: "Clasificación de sucesiones en el grafo G",
              headers: ["Sucesión", "Tipo", "Longitud"],
              rows: [
                ["{v<sub>2</sub>, v<sub>4</sub>, v<sub>3</sub>}", "Camino simple de v<sub>2</sub> a v<sub>3</sub>", "2"],
                ["{v<sub>2</sub>, v<sub>4</sub>, v<sub>3</sub>, v<sub>1</sub>}", "Camino simple de v<sub>2</sub> a v<sub>1</sub>", "3"],
                ["{v<sub>2</sub>, v<sub>4</sub>, v<sub>3</sub>, v<sub>2</sub>}", "Ciclo simple", "3"],
                ["{v<sub>2</sub>, v<sub>4</sub>, v<sub>3</sub>, v<sub>1</sub>, v<sub>2</sub>, v<sub>3</sub>, v<sub>1</sub>, v<sub>2</sub>}", "Ciclo (no simple: repite vértices)", "7"],
                ["{v<sub>1</sub>, v<sub>4</sub>, v<sub>3</sub>}", "No es camino (v<sub>1</sub> y v<sub>4</sub> no son adyacentes)", "—"]
              ]
            },
            example: {
              title: "Reconocer caminos y ciclos",
              statement: "En el grafo \\(G\\) (\\(a_1 = (v_1;v_2)\\), \\(a_2 = (v_1;v_3)\\), \\(a_3 = (v_2;v_3)\\), \\(a_4 = (v_2;v_4)\\), \\(a_5 = (v_3;v_4)\\)), clasificar las sucesiones de la tabla.",
              steps: [
                "Primero se verifica que cada par consecutivo sea adyacente; si falla uno, la sucesión no es un camino (último renglón).",
                "Con aristas: \\(C_{v_2,v_3} = \\{v_2, a_4, v_4, a_5, v_3\\}\\); como no hay paralelas, basta \\(\\{v_2, v_4, v_3\\}\\). Tiene 3 vértices, entonces longitud 2.",
                "Si empieza y termina en el mismo vértice con longitud no nula, es ciclo; se mira si repite vértices intermedios para decidir si es simple.",
                "La longitud se cuenta como (cantidad de vértices listados) − 1: la sucesión de 8 vértices tiene longitud 7."
              ],
              result: "Ver la tabla: dos caminos simples, un ciclo simple, un ciclo no simple y una sucesión que no es camino."
            },
            examTip: "La longitud se mide en <strong>aristas</strong>, no en vértices. Un camino simple en un grafo de \\(n\\) vértices tiene longitud a lo sumo \\(n-1\\).",
            sources: [AP, CLASE],
            quiz: [
              {
                q: "Un camino se escribe \\(\\{u, v, w, x, y, z\\}\\). ¿Cuál es su longitud?",
                options: ["6", "5", "7", "3"],
                answer: 1,
                explain: "Hay 6 vértices, por lo tanto \\(6 - 1 = 5\\) aristas."
              },
              {
                q: "En \\(G\\), ¿cuál de estas sucesiones es un ciclo simple?",
                options: ["\\(\\{v_1, v_2, v_4, v_3, v_1\\}\\)", "\\(\\{v_1, v_4, v_3, v_1\\}\\)", "\\(\\{v_1, v_2, v_3\\}\\)", "\\(\\{v_2, v_3, v_1, v_2, v_4, v_3, v_2\\}\\)"],
                answer: 0,
                explain: "\\(v_1v_2\\), \\(v_2v_4\\), \\(v_4v_3\\) y \\(v_3v_1\\) son aristas, vuelve al inicio y no repite vértices intermedios. La segunda usa \\(v_1v_4\\), que no existe; la tercera no es cerrada; la cuarta repite \\(v_2\\) y \\(v_3\\)."
              },
              {
                q: "En un grafo de 6 vértices, ¿cuál es la longitud máxima posible de un camino simple?",
                options: ["6", "Ilimitada", "5", "12"],
                answer: 2,
                explain: "Un camino simple no repite vértices: como máximo pasa por los 6, lo que da 5 aristas."
              }
            ]
          },
          {
            id: "u1-1-6",
            code: "1.6",
            title: "Conexión, subgrafo y componentes",
            summary:
              "Un grafo es conexo si entre cualquier par de vértices existe un camino (es “una sola pieza”). Un subgrafo toma parte de los vértices y aristas respetando la incidencia, y una componente es el subgrafo de todos los vértices que pueden unirse por caminos con uno dado.",
            keyPoints: [
              { term: "Grafo conexo", text: "Para cualquier par de vértices de \\(G\\) es posible establecer un camino que los una." },
              { term: "Subgrafo", text: "\\(G' = (V'; A')\\) es subgrafo de \\(G = (V; A)\\) si \\(V' \\subseteq V\\), \\(A' \\subseteq A\\) y toda arista de \\(A'\\) incide en vértices que están en \\(V'\\)." },
              { term: "Componente", text: "La componente de \\(G\\) que contiene a \\(v\\) es el subgrafo formado por los vértices y aristas de \\(G\\) que pueden conectarse por un camino con \\(v\\)." },
              { term: "Relación", text: "Un grafo es conexo si y solo si tiene una única componente." }
            ],
            formulas: [
              { label: "Condición de subgrafo", tex: "V' \\subseteq V \\;\\wedge\\; A' \\subseteq A \\;\\wedge\\; \\big(a' = (v';w') \\in A' \\Rightarrow v' \\in V' \\wedge w' \\in V'\\big)" }
            ],
            example: {
              title: "Componentes y subgrafos",
              statement: "Sea \\(V = \\{1, 2, 3, 4, 5, 6\\}\\) y \\(A = \\{(1;2), (2;3), (1;3), (4;5)\\}\\).",
              steps: [
                "Desde 1 se llega a 2 y 3; ninguno de ellos llega a 4, 5 o 6. Componente de 1: vértices \\(\\{1,2,3\\}\\) con las aristas \\((1;2), (2;3), (1;3)\\).",
                "Componente de 4: vértices \\(\\{4, 5\\}\\) con la arista \\((4;5)\\) (igual que \\(G'_4\\) en el grafo \\(G_4\\) del apunte).",
                "El vértice 6 es aislado: forma su propia componente.",
                "Hay 3 componentes, así que el grafo no es conexo (por ejemplo, no existe camino de 1 a 6).",
                "\\((\\{1,2\\}; \\{(1;2)\\})\\) es subgrafo. \\((\\{1,2\\}; \\{(2;3)\\})\\) no lo es, porque la arista incide en 3, que no pertenece a \\(V'\\)."
              ],
              result: "3 componentes: \\(\\{1,2,3\\}\\), \\(\\{4,5\\}\\), \\(\\{6\\}\\). El grafo no es conexo."
            },
            examTip: "Al verificar un subgrafo no alcanza con \\(V' \\subseteq V\\) y \\(A' \\subseteq A\\): cada arista elegida debe tener sus dos vértices dentro de \\(V'\\).",
            sources: [AP, GUIA, CLASE],
            quiz: [
              {
                q: "Sea \\(V = \\{1,\\dots,6\\}\\) y \\(A = \\{(1;2), (3;4), (4;5)\\}\\). ¿Cuántas componentes tiene el grafo?",
                options: ["2", "3", "4", "6"],
                answer: 1,
                explain: "Las componentes son \\(\\{1,2\\}\\), \\(\\{3,4,5\\}\\) y \\(\\{6\\}\\) (vértice aislado)."
              },
              {
                q: "Sea \\(G = (V;A)\\). ¿Cuándo \\(G' = (V';A')\\) NO es subgrafo de \\(G\\), aunque \\(V' \\subseteq V\\) y \\(A' \\subseteq A\\)?",
                options: ["Cuando \\(G'\\) no es conexo", "Cuando \\(V' = V\\)", "Cuando alguna arista de \\(A'\\) incide en un vértice que no está en \\(V'\\)", "Cuando \\(A'\\) es vacío"],
                answer: 2,
                explain: "La segunda condición de la definición exige que los vértices de cada arista de \\(A'\\) pertenezcan a \\(V'\\)."
              },
              {
                q: "En \\(G_4\\) del apunte (triángulo \\(v_1v_2v_3\\) y la arista \\(a_4 = (v_4;v_5)\\)), ¿cuál es la componente que contiene a \\(v_4\\)?",
                options: ["\\(G_4\\) completo", "\\((\\{v_4\\}; \\varnothing)\\)", "\\((\\{v_4, v_5\\}; \\{a_4\\})\\)", "\\((\\{v_3, v_4, v_5\\}; \\{a_4\\})\\)"],
                answer: 2,
                explain: "Desde \\(v_4\\) solo se alcanza \\(v_5\\) mediante \\(a_4\\). Es el ejemplo 1.6.6 del apunte."
              }
            ]
          },
          {
            id: "u1-1-7",
            code: "1.7",
            title: "Grado, ciclo y camino de Euler",
            summary:
              "El grado \\(d(v)\\) es la cantidad de aristas incidentes en \\(v\\) (un lazo aporta 2). La suma de los grados es par (igual a \\(2|A|\\)), por eso la cantidad de vértices de grado impar es par. Los grados determinan si existe ciclo o camino de Euler.",
            keyPoints: [
              { term: "Grado", text: "\\(d(v)\\): número de aristas que inciden en \\(v\\). Por definición, un lazo aporta 2 al grado." },
              { term: "Propiedad", text: "La suma de los grados de todos los vértices es siempre par; más precisamente, es el doble de la cantidad de aristas, porque cada arista aporta 1 a cada uno de sus extremos." },
              { term: "Corolario", text: "En todo grafo hay un número par (o nulo) de vértices de grado impar." },
              { term: "Ciclo de Euler", text: "Ciclo que recorre todas las aristas exactamente una vez. Existe si y solo si todos los vértices tienen grado par." },
              { term: "Camino de Euler", text: "Camino que recorre todas las aristas exactamente una vez. Existe si y solo si todos los vértices tienen grado par salvo los dos extremos (inicial y final), que tienen grado impar." }
            ],
            formulas: [
              { label: "Suma de grados", tex: "\\sum_{v \\in V} d(v) = 2\\,|A|" }
            ],
            table: {
              title: "Criterio de Euler (grafo conexo)",
              headers: ["Vértices de grado impar", "Conclusión"],
              rows: [
                ["0", "Admite ciclo de Euler"],
                ["2", "Admite camino de Euler, que empieza en uno de esos vértices y termina en el otro"],
                ["4 o más", "No admite camino ni ciclo de Euler"]
              ]
            },
            example: {
              title: "Grados y recorrido de Euler",
              statement: "(a) En \\(G\\) (\\(a_1 = (v_1;v_2)\\), \\(a_2 = (v_1;v_3)\\), \\(a_3 = (v_2;v_3)\\), \\(a_4 = (v_2;v_4)\\), \\(a_5 = (v_3;v_4)\\)), calcular los grados y analizar Euler. (b) ¿Es posible que en un grupo de 25 personas cada una se lleve bien con exactamente 5?",
              steps: [
                "(a) \\(d(v_1) = 2\\), \\(d(v_2) = 3\\), \\(d(v_3) = 3\\), \\(d(v_4) = 2\\). Control: \\(2+3+3+2 = 10 = 2 \\cdot 5\\).",
                "Hay exactamente 2 vértices de grado impar (\\(v_2\\) y \\(v_3\\)): no hay ciclo de Euler, pero sí camino de Euler entre \\(v_2\\) y \\(v_3\\).",
                "Un camino de Euler: \\(\\{v_2, v_1, v_3, v_2, v_4, v_3\\}\\), que usa \\(a_1, a_2, a_3, a_4, a_5\\) una vez cada una.",
                "(b) Grafo: vértices = personas, aristas = “se lleva bien”. La suma de grados sería \\(25 \\cdot 5 = 125\\), que es impar.",
                "Esto contradice la propiedad (la suma de grados es par), por lo tanto la situación es imposible."
              ],
              result: "(a) Camino de Euler de \\(v_2\\) a \\(v_3\\), sin ciclo de Euler. (b) Imposible: la suma de grados daría impar."
            },
            examTip: "Euler trata de <strong>aristas</strong> (recorrer cada una una vez); Hamilton, de <strong>vértices</strong>. Para Euler alcanza con contar los vértices de grado impar, siempre que el grafo sea conexo.",
            sources: [AP, CLASE, P1, GUIA],
            quiz: [
              {
                q: "Un grafo tiene grados 3, 3, 2, 2, 2, 2. ¿Cuántas aristas tiene?",
                options: ["14", "6", "7", "12"],
                answer: 2,
                explain: "La suma de los grados es \\(14 = 2|A|\\), entonces \\(|A| = 7\\)."
              },
              {
                q: "¿Cuál de estas sucesiones de grados NO puede corresponder a ningún grafo?",
                options: ["2, 2, 2", "3, 3, 2, 2", "3, 2, 2, 1, 1", "1, 1"],
                answer: 2,
                explain: "\\(3+2+2+1+1 = 9\\) es impar (y tiene 3 vértices de grado impar), lo que contradice la propiedad de la suma de grados."
              },
              {
                q: "En \\(G_3\\) del apunte, \\(d(v_1)=2\\), \\(d(v_2)=2\\), \\(d(v_3)=3\\), \\(d(v_4)=2\\), \\(d(v_5)=1\\). ¿Qué admite?",
                options: ["Ciclo de Euler", "Camino de Euler entre \\(v_3\\) y \\(v_5\\), pero no ciclo", "Ni camino ni ciclo de Euler", "Camino de Euler entre \\(v_1\\) y \\(v_2\\)"],
                answer: 1,
                explain: "Solo \\(v_3\\) y \\(v_5\\) tienen grado impar, así que el camino de Euler empieza en uno y termina en el otro: por ejemplo \\(\\{v_3, v_2, v_1, v_3, v_4, v_5\\}\\)."
              }
            ]
          },
          {
            id: "u1-1-8",
            code: "1.8",
            title: "Grafos completos \\(K_n\\)",
            summary:
              "El grafo completo \\(K_n\\) es un grafo simple de \\(n\\) vértices en el que cada vértice está conectado con todos los demás, es decir, tiene grado \\(n-1\\). Tiene \\(\\frac{n(n-1)}{2}\\) aristas.",
            keyPoints: [
              { term: "Definición", text: "Grafo simple de \\(n\\) vértices donde \\(d(v) = n-1\\) para todo vértice. Se denota \\(K_n\\)." },
              { term: "Cantidad de aristas", text: "\\(K_n\\) tiene \\(\\frac{n(n-1)}{2}\\) aristas." },
              { term: "Justificación", text: "Por la suma de grados: \\(n \\cdot (n-1) = 2|A|\\), entonces \\(|A| = \\frac{n(n-1)}{2}\\)." },
              { term: "Euler en \\(K_n\\)", text: "Todos los grados valen \\(n-1\\): si \\(n\\) es impar son pares y hay ciclo de Euler; si \\(n\\) es par, los \\(n\\) vértices tienen grado impar." },
              { term: "Hamilton en \\(K_n\\)", text: "Todo \\(K_n\\) con \\(n \\ge 3\\) es hamiltoniano (condición suficiente del tema 1.9)." }
            ],
            formulas: [
              { label: "Grado en \\(K_n\\)", tex: "d(v) = n - 1" },
              { label: "Aristas de \\(K_n\\)", tex: "|A(K_n)| = \\frac{n(n-1)}{2}" }
            ],
            example: {
              title: "Contar aristas y analizar \\(K_6\\)",
              statement: "(a) ¿Cuántas aristas tiene \\(K_6\\)? ¿Admite ciclo de Euler? (b) ¿Cuántos vértices tiene un grafo completo con 28 aristas?",
              steps: [
                "(a) Cada vértice de \\(K_6\\) tiene grado \\(6 - 1 = 5\\).",
                "Aristas: \\(\\frac{6 \\cdot 5}{2} = 15\\). Control: suma de grados \\(6 \\cdot 5 = 30 = 2 \\cdot 15\\).",
                "Los 6 vértices tienen grado impar (5): no admite ciclo ni camino de Euler.",
                "(b) \\(\\frac{n(n-1)}{2} = 28 \\Rightarrow n(n-1) = 56 = 8 \\cdot 7\\), entonces \\(n = 8\\)."
              ],
              result: "(a) 15 aristas, sin recorrido de Euler. (b) \\(n = 8\\)."
            },
            examTip: "Para despejar \\(n\\) a partir de la cantidad de aristas, se multiplica por 2 y se buscan dos naturales consecutivos cuyo producto dé ese valor.",
            sources: [AP, P1, GUIA],
            quiz: [
              {
                q: "¿Cuántas aristas tiene \\(K_7\\)?",
                options: ["42", "21", "14", "28"],
                answer: 1,
                explain: "\\(\\frac{7 \\cdot 6}{2} = 21\\)."
              },
              {
                q: "Un grafo completo tiene 45 aristas. ¿Cuántos vértices tiene?",
                options: ["9", "15", "10", "45"],
                answer: 2,
                explain: "\\(n(n-1) = 90 = 10 \\cdot 9\\), entonces \\(n = 10\\)."
              },
              {
                q: "¿Para qué valores de \\(n \\ge 3\\) el grafo \\(K_n\\) admite un ciclo de Euler?",
                options: ["Para \\(n\\) impar", "Para \\(n\\) par", "Para todo \\(n\\)", "Para ningún \\(n\\)"],
                answer: 0,
                explain: "Todos los vértices tienen grado \\(n-1\\), que es par exactamente cuando \\(n\\) es impar."
              }
            ]
          },
          {
            id: "u1-1-9",
            code: "1.9",
            title: "Grafos hamiltonianos",
            summary:
              "Un camino hamiltoniano pasa por todos los vértices sin repetirlos; si además es un ciclo, es un ciclo hamiltoniano, y el grafo que lo contiene es hamiltoniano. Decidirlo en general es un problema NP-completo (problema del viajero), por eso se usan condiciones necesarias y suficientes.",
            keyPoints: [
              { term: "Problema del viajero", text: "Recorrer todas las ciudades pasando exactamente una vez por cada una y volver a la ciudad de origen. En un grafo: visitar cada vértice una vez y regresar al inicial." },
              { term: "Definiciones", text: "Camino hamiltoniano: camino sin vértices repetidos que recorre todos los vértices. Ciclo hamiltoniano: camino hamiltoniano que es un ciclo. Grafo hamiltoniano: grafo que contiene un ciclo hamiltoniano." },
              { term: "NP-completo", text: "Encontrar un ciclo (o camino) hamiltoniano en un grafo arbitrario es NP-completo: una solución propuesta se verifica en tiempo polinómico, pero no se conoce un algoritmo eficiente para resolverlo en todos los casos." },
              { term: "Condiciones necesarias", text: "Un grafo hamiltoniano debe ser conexo y no puede tener vértices de grado 1. Además, si al quitar un conjunto pequeño \\(S\\) de vértices el grafo \\(G - S\\) se rompe en demasiadas piezas (más componentes que \\(|S|\\)), no hay ciclo hamiltoniano." },
              { term: "Condiciones suficientes", text: "Todo grafo completo \\(K_n\\) (\\(n \\ge 3\\)) es hamiltoniano. Corolario de Ore-Dirac: si \\(G\\) es conexo, simple, con \\(n \\ge 3\\) y \\(d(u) + d(v) \\ge n-1\\) para todo par de vértices no adyacentes, entonces \\(G\\) tiene un <strong>camino</strong> hamiltoniano." },
              { term: "Clausura y Bondy-Chvátal", text: "La clausura de \\(G\\) se obtiene agregando la arista \\(\\{u,v\\}\\) para todo par no adyacente con \\(d(u) + d(v) \\ge n\\). Teorema de Bondy-Chvátal: \\(G\\) es hamiltoniano si y solo si su clausura es hamiltoniana." }
            ],
            formulas: [
              { label: "Corolario de Ore-Dirac (camino hamiltoniano)", tex: "u, v \\text{ no adyacentes} \\Rightarrow d(u) + d(v) \\ge n - 1" },
              { label: "Arista agregada en la clausura", tex: "u, v \\text{ no adyacentes},\\; d(u) + d(v) \\ge n \\Rightarrow \\text{se agrega } \\{u, v\\}" }
            ],
            table: {
              title: "Euler vs Hamilton",
              headers: ["", "Euler", "Hamilton"],
              rows: [
                ["Qué se recorre una vez", "Cada arista", "Cada vértice"],
                ["Criterio", "Grados pares (o exactamente 2 impares para camino)", "No hay criterio simple: condiciones necesarias o suficientes"],
                ["Dificultad", "Se decide contando grados", "Problema NP-completo"]
              ]
            },
            example: {
              title: "Decidir si hay ciclo hamiltoniano",
              statement: "(a) Grafo del Modelo de parcial (9 vértices) donde \\(v_3\\) solo es adyacente a \\(v_6\\). (b) “Moño”: triángulos \\(a\\)–\\(b\\)–\\(c\\) y \\(c\\)–\\(d\\)–\\(e\\) con el vértice \\(c\\) común. (c) Ciclo \\(C_4\\) de vértices \\(1, 2, 3, 4\\).",
              steps: [
                "(a) \\(d(v_3) = 1\\). Un grafo hamiltoniano no puede tener vértices de grado 1 (el ciclo debe entrar y salir de cada vértice por aristas distintas). No admite un camino cerrado que pase por todos los vértices una sola vez.",
                "(b) El moño es conexo y no tiene vértices de grado 1 (grados 2, 2, 4, 2, 2), así que las dos primeras condiciones no deciden.",
                "Con \\(S = \\{c\\}\\): \\(G - S\\) queda con 2 piezas, \\(\\{a, b\\}\\) y \\(\\{d, e\\}\\). Si se quita un vértice de un ciclo, lo que queda sigue siendo una sola pieza; por lo tanto el moño no es hamiltoniano.",
                "Sí tiene camino hamiltoniano: \\(\\{a, b, c, d, e\\}\\). Coincide con Ore-Dirac: \\(n = 5\\) y cada par no adyacente (\\(a\\)–\\(d\\), \\(a\\)–\\(e\\), \\(b\\)–\\(d\\), \\(b\\)–\\(e\\)) suma \\(2+2 = 4 \\ge n - 1\\).",
                "(c) En \\(C_4\\) los pares no adyacentes son \\(\\{1,3\\}\\) y \\(\\{2,4\\}\\), con \\(d(u)+d(v) = 4 \\ge n = 4\\). La clausura agrega esas 2 aristas y queda \\(K_4\\), que es hamiltoniano; por Bondy-Chvátal, \\(C_4\\) también lo es."
              ],
              result: "(a) No hamiltoniano (vértice de grado 1). (b) No hamiltoniano, pero con camino hamiltoniano. (c) Hamiltoniano."
            },
            examTip: "El apunte escribe “\\(G\\) completo \\(\\iff\\) \\(G\\) hamiltoniano”, pero como condición suficiente se usa solo la ida: completo \\(\\Rightarrow\\) hamiltoniano. El recíproco no vale: \\(C_5\\) es hamiltoniano y no es completo. Además, el corolario de Ore-Dirac garantiza un <em>camino</em>, no un ciclo.",
            sources: [AP, MOD, P1, GUIA],
            quiz: [
              {
                q: "Un grafo conexo tiene un vértice de grado 1. ¿Qué se puede afirmar?",
                options: ["Es hamiltoniano", "No es hamiltoniano", "Tiene ciclo de Euler", "Es completo"],
                answer: 1,
                explain: "Es una condición necesaria: en un grafo hamiltoniano inciden al menos dos aristas en cada vértice."
              },
              {
                q: "\\(G\\) es conexo, simple, con \\(n = 6\\), y para todo par de vértices no adyacentes \\(d(u)+d(v) \\ge 5\\). Según el corolario de Ore-Dirac:",
                options: ["\\(G\\) es completo", "\\(G\\) tiene un ciclo de Euler", "\\(G\\) tiene un camino hamiltoniano", "\\(G\\) no es hamiltoniano"],
                answer: 2,
                explain: "\\(5 = n - 1\\): se cumple la hipótesis del corolario, que asegura un camino hamiltoniano (no necesariamente un ciclo)."
              },
              {
                q: "¿Cuántas aristas se agregan al construir la clausura del ciclo \\(C_4\\)?",
                options: ["0", "1", "4", "2"],
                answer: 3,
                explain: "Los dos pares de vértices opuestos no son adyacentes y suman \\(2+2 = 4 \\ge n = 4\\); se agregan 2 aristas y la clausura es \\(K_4\\)."
              }
            ]
          },
          {
            id: "u1-1-10",
            code: "1.10",
            title: "Representación matricial",
            summary:
              "Un grafo se representa en computadora con matrices: la matriz de adyacencia (vértices × vértices, 1 si son adyacentes) y la matriz de incidencia (vértices × aristas, 1 si el vértice incide en la arista).",
            keyPoints: [
              { term: "Matriz de adyacencia", text: "Se elige un orden para los vértices y se etiquetan filas y columnas con ese orden. La entrada \\((i,j)\\) vale 1 si \\(v_i\\) es adyacente a \\(v_j\\) y 0 en otro caso." },
              { term: "Matriz de incidencia", text: "Filas = vértices, columnas = aristas. La entrada \\((i,j)\\) vale 1 si el vértice \\(v_i\\) incide en la arista \\(a_j\\) y 0 en otro caso." },
              { term: "Lectura de grados", text: "En un grafo simple, la suma de la fila \\(i\\) de la matriz de adyacencia es \\(d(v_i)\\). La matriz de adyacencia de un grafo es simétrica." },
              { term: "Columnas de la incidencia", text: "En un grafo sin lazos, cada columna tiene exactamente dos unos (los extremos de la arista)." },
              { term: "Potencias", text: "El elemento \\((i,j)\\) de \\(A^k\\) es la cantidad de caminos de longitud \\(k\\) entre \\(v_i\\) y \\(v_j\\)." }
            ],
            formulas: [
              { label: "Grado desde la adyacencia", tex: "d(v_i) = \\sum_{j} a_{ij}" },
              { label: "Aristas desde la adyacencia", tex: "|A| = \\frac{1}{2} \\sum_{i}\\sum_{j} a_{ij}" }
            ],
            table: {
              title: "Matriz de adyacencia del grafo G (a1=v1v2, a2=v1v3, a3=v2v3, a4=v2v4, a5=v3v4)",
              headers: ["", "v1", "v2", "v3", "v4", "Suma = d(v)"],
              rows: [
                ["v1", "0", "1", "1", "0", "2"],
                ["v2", "1", "0", "1", "1", "3"],
                ["v3", "1", "1", "0", "1", "3"],
                ["v4", "0", "1", "1", "0", "2"]
              ]
            },
            example: {
              title: "Modelo de parcial: grados y aristas desde la matriz",
              statement: "Dada la matriz de adyacencia (filas \\(v_1\\) a \\(v_9\\)): 010000111 / 100111100 / 000001000 / 010010100 / 010100100 / 011000000 / 110110010 / 100000101 / 100000010. Indicar el grado de cada vértice y la cantidad de aristas.",
              steps: [
                "Se verifica que es simétrica (por ejemplo \\(a_{17} = a_{71} = 1\\)) y con diagonal nula: es un grafo simple.",
                "Adyacencias por fila: \\(v_1\\): \\(v_2, v_7, v_8, v_9\\); \\(v_2\\): \\(v_1, v_4, v_5, v_6, v_7\\); \\(v_3\\): \\(v_6\\); \\(v_4\\): \\(v_2, v_5, v_7\\); \\(v_5\\): \\(v_2, v_4, v_7\\); \\(v_6\\): \\(v_2, v_3\\); \\(v_7\\): \\(v_1, v_2, v_4, v_5, v_8\\); \\(v_8\\): \\(v_1, v_7, v_9\\); \\(v_9\\): \\(v_1, v_8\\).",
                "Grados (sumas de filas): 4, 5, 1, 3, 3, 2, 5, 3, 2.",
                "Suma \\(= 28\\), entonces \\(|A| = 28/2 = 14\\).",
                "Como \\(d(v_3) = 1\\), no hay camino cerrado que pase una sola vez por todos los vértices (tema 1.9).",
                "Matriz de incidencia de \\(G\\) (columnas \\(a_1\\) a \\(a_5\\)): \\(v_1\\): 11000, \\(v_2\\): 10110, \\(v_3\\): 01101, \\(v_4\\): 00011; cada columna suma 2."
              ],
              result: "Grados 4, 5, 1, 3, 3, 2, 5, 3, 2; 14 aristas."
            },
            examTip: "Para contar aristas desde la matriz de adyacencia hay que dividir por 2 la suma total, porque cada arista aparece dos veces (en \\((i,j)\\) y en \\((j,i)\\)).",
            sources: [AP, MOD, GUIA, CLASE, P1],
            quiz: [
              {
                q: "En la matriz de adyacencia del Modelo de parcial, la suma de todas las entradas es 28. ¿Cuántas aristas tiene el grafo?",
                options: ["28", "14", "9", "56"],
                answer: 1,
                explain: "Cada arista se cuenta dos veces en una matriz simétrica: \\(28/2 = 14\\)."
              },
              {
                q: "En el grafo \\(G\\) (adyacencia de la tabla), ¿cuánto vale el elemento \\((1,4)\\) de \\(A^2\\)?",
                options: ["0", "1", "3", "2"],
                answer: 3,
                explain: "Fila 1 por columna 4: \\((0,1,1,0) \\cdot (0,1,1,0) = 2\\). Son los caminos de longitud 2 \\(v_1 v_2 v_4\\) y \\(v_1 v_3 v_4\\)."
              },
              {
                q: "En la matriz de incidencia de un grafo sin lazos, cada columna tiene:",
                options: ["Exactamente dos unos", "Exactamente un uno", "Tantos unos como vértices", "Una cantidad de unos igual al grado del vértice"],
                answer: 0,
                explain: "Cada columna es una arista, y una arista que no es lazo incide en exactamente dos vértices."
              }
            ]
          }
        ]
      },
      {
        id: "u1-s2",
        number: "2",
        title: "Árboles",
        topics: [
          {
            id: "u1-2-1",
            code: "2.1 a 2.3",
            title: "Árbol, bosque y árbol con raíz",
            summary:
              "Un árbol es un grafo conexo y sin ciclos. Un bosque es un grafo acíclico no conexo cuyas componentes son árboles. Un árbol con raíz tiene un vértice designado como raíz y todas las aristas orientadas alejándose de ella.",
            keyPoints: [
              { term: "Árbol", text: "Grafo conexo que no contiene ciclos (conexo y acíclico); las dos formulaciones del apunte son equivalentes." },
              { term: "Propiedades", text: "Entre dos vértices cualesquiera hay un único camino, y un árbol con \\(n\\) vértices tiene \\(n - 1\\) aristas." },
              { term: "Bosque", text: "Grafo acíclico y no conexo en el que cada componente conexa es un árbol: un conjunto de árboles." },
              { term: "Árbol con raíz", text: "Árbol en el que un vértice se designa como raíz y todas las aristas se orientan alejándose de ella. La raíz está en el nivel 0, sus hijos en el nivel 1, y así sucesivamente." },
              { term: "Aplicaciones", text: "Estudio de juegos (estrategias), árboles genealógicos y algoritmos informáticos (búsqueda en listas, compresión)." }
            ],
            formulas: [
              { label: "Aristas de un árbol", tex: "|A| = n - 1" }
            ],
            example: {
              title: "¿Árbol, bosque o ninguno?",
              statement: "Con \\(V = \\{a, b, c, d, e, f\\}\\): (i) \\(A_1 = \\{ab, ac, bd, be, cf\\}\\); (ii) \\(A_2 = A_1 \\cup \\{de\\}\\); (iii) \\(A_3 = \\{ab, bd, be, cf\\}\\).",
              steps: [
                "(i) Es conexo (desde \\(a\\) se llega a todos) y tiene \\(5 = 6 - 1\\) aristas sin formar ciclos: es un árbol.",
                "(ii) Aparece el ciclo \\(\\{b, d, e, b\\}\\); además tiene 6 aristas, más de \\(n - 1\\). No es árbol.",
                "(iii) No hay ciclos, pero \\(\\{a, b, d, e\\}\\) y \\(\\{c, f\\}\\) no se conectan: es un bosque de 2 árboles.",
                "Control (iii): cada árbol tiene (vértices − 1) aristas: \\(3 + 1 = 4 = |A_3|\\)."
              ],
              result: "(i) Árbol. (ii) No es árbol (tiene ciclo). (iii) Bosque con 2 árboles."
            },
            examTip: "Para justificar que no es árbol, conviene mostrar un ciclo concreto o un par de vértices sin camino, como hace el apunte (“\\(\\exists\\) un ciclo” o “no es conexo”).",
            sources: [AP, P1, V_ARB, V_BIN],
            quiz: [
              {
                q: "Un grafo conexo tiene 10 vértices y 10 aristas. ¿Es un árbol?",
                options: ["Sí, porque es conexo", "No: un árbol de 10 vértices tiene 9 aristas, así que tiene un ciclo", "Sí, porque tiene igual cantidad de vértices y aristas", "No se puede saber"],
                answer: 1,
                explain: "Un árbol con \\(n\\) vértices tiene \\(n - 1\\) aristas. Con 10 aristas y conexo, necesariamente contiene un ciclo."
              },
              {
                q: "Un bosque tiene 12 vértices y está formado por 3 árboles. ¿Cuántas aristas tiene?",
                options: ["11", "12", "9", "3"],
                answer: 2,
                explain: "Cada árbol tiene (sus vértices − 1) aristas; sumando: \\(12 - 3 = 9\\)."
              },
              {
                q: "¿Qué es un bosque?",
                options: ["Un grafo acíclico no conexo cuyas componentes son árboles", "Un árbol con raíz", "Un grafo conexo con exactamente un ciclo", "Un árbol con más de una raíz"],
                answer: 0,
                explain: "Definición del apunte: grafo acíclico y no conexo; cada componente conexa es un árbol."
              }
            ]
          },
          {
            id: "u1-2-4",
            code: "2.4",
            title: "Clasificación de vértices",
            summary:
              "En un árbol con raíz, cada vértice (salvo la raíz) tiene un padre; los vértices se clasifican en hijos, hermanos, antecesores, descendientes, hojas e internos, y cada vértice define un subárbol.",
            keyPoints: [
              { term: "Padre e hijo", text: "\\(u\\) es padre de \\(v\\) si hay una arista dirigida de \\(u\\) a \\(v\\); entonces \\(v\\) es hijo de \\(u\\)." },
              { term: "Hermanos", text: "Vértices con el mismo padre." },
              { term: "Antecesores y descendientes", text: "Antecesores de \\(v\\): los vértices del camino desde la raíz hasta \\(v\\). Descendientes de \\(v\\): los que tienen a \\(v\\) como antecesor." },
              { term: "Hoja e interno", text: "Hoja: vértice sin hijos. Vértice interno: vértice con hijos." },
              { term: "Subárbol", text: "Para un vértice \\(a\\), subgrafo formado por \\(a\\), todos sus descendientes y las aristas incidentes en ellos." }
            ],
            table: {
              title: "Árbol de ejemplo (raíz a)",
              headers: ["Vértice", "Hijos", "Nivel", "Tipo"],
              rows: [
                ["a", "b, c, d", "0", "Raíz (interno)"],
                ["b", "e, f", "1", "Interno"],
                ["c", "g", "1", "Interno"],
                ["d", "—", "1", "Hoja"],
                ["e", "—", "2", "Hoja"],
                ["f", "h, i", "2", "Interno"],
                ["g", "—", "2", "Hoja"],
                ["h", "—", "3", "Hoja"],
                ["i", "—", "3", "Hoja"]
              ]
            },
            example: {
              title: "Clasificar los vértices del árbol de la tabla",
              statement: "Raíz \\(a\\); hijos de \\(a\\): \\(b, c, d\\); hijos de \\(b\\): \\(e, f\\); hijo de \\(c\\): \\(g\\); hijos de \\(f\\): \\(h, i\\).",
              steps: [
                "Padre de \\(f\\): \\(b\\). Hermanos de \\(b\\): \\(c\\) y \\(d\\). Hermano de \\(h\\): \\(i\\).",
                "Antecesores de \\(h\\): \\(f\\), \\(b\\) y \\(a\\) (camino desde la raíz \\(a, b, f, h\\)).",
                "Descendientes de \\(b\\): \\(e, f, h, i\\).",
                "Hojas: \\(d, e, g, h, i\\) (5). Internos: \\(a, b, c, f\\) (4).",
                "Subárbol de raíz \\(b\\): vértices \\(\\{b, e, f, h, i\\}\\) con las aristas \\(be, bf, fh, fi\\).",
                "Control: 9 vértices y 8 aristas, como corresponde a un árbol."
              ],
              result: "5 hojas, 4 vértices internos; altura 3 (nivel máximo, alcanzado por \\(h\\) e \\(i\\))."
            },
            examTip: "La raíz es un vértice interno si tiene hijos. Los antecesores de \\(v\\) no incluyen a \\(v\\), y los descendientes son todos los vértices por debajo, no solo los hijos.",
            sources: [AP, V_ARB, V_BIN, GUIA],
            quiz: [
              {
                q: "En el árbol de la tabla, ¿cuántas hojas hay?",
                options: ["4", "5", "6", "3"],
                answer: 1,
                explain: "Las hojas (vértices sin hijos) son \\(d, e, g, h, i\\)."
              },
              {
                q: "¿Cuáles son los antecesores de \\(i\\)?",
                options: ["\\(f\\)", "\\(h\\) y \\(f\\)", "\\(f\\), \\(b\\) y \\(a\\)", "\\(b\\) y \\(a\\)"],
                answer: 2,
                explain: "El camino desde la raíz es \\(a, b, f, i\\): los antecesores son \\(f\\), \\(b\\) y \\(a\\)."
              },
              {
                q: "¿Qué vértices forman el subárbol de raíz \\(c\\)?",
                options: ["\\(\\{c\\}\\)", "\\(\\{a, c, g\\}\\)", "\\(\\{c, d, g\\}\\)", "\\(\\{c, g\\}\\)"],
                answer: 3,
                explain: "El subárbol contiene a \\(c\\) y a todos sus descendientes; el único es \\(g\\)."
              }
            ]
          },
          {
            id: "u1-2-5",
            code: "2.5",
            title: "Árboles \\(m\\)-arios",
            summary:
              "Un árbol con raíz es \\(m\\)-ario si cada vértice interno tiene a lo sumo \\(m\\) hijos, y \\(m\\)-ario completo si tiene exactamente \\(m\\). En los completos, \\(n\\), \\(i\\) y \\(L\\) se relacionan con fórmulas cerradas, y la altura acota las hojas: \\(L \\le m^h\\).",
            keyPoints: [
              { term: "Árbol \\(m\\)-ario", text: "Árbol con raíz en el que todos los vértices internos tienen a lo sumo \\(m\\) hijos (binario: \\(m = 2\\); trinario: \\(m = 3\\))." },
              { term: "Altura \\(h\\)", text: "Máximo de los niveles de los vértices; también, la longitud del camino más largo desde la raíz." },
              { term: "\\(m\\)-ario completo", text: "Todos los vértices internos tienen exactamente \\(m\\) hijos." },
              { term: "Relación básica", text: "\\(n = i + L\\) (vértices = internos + hojas), y en el completo \\(n = m\\,i + 1\\): cada interno aporta \\(m\\) hijos y la raíz no es hija de nadie." },
              { term: "Propiedad 4", text: "Un árbol \\(m\\)-ario de altura \\(h\\) tiene a lo sumo \\(m^h\\) hojas." }
            ],
            formulas: [
              { label: "Prop. 1 (dado \\(n\\))", tex: "i = \\frac{n-1}{m}, \\qquad L = \\frac{(m-1)\\,n + 1}{m}" },
              { label: "Prop. 2 (dado \\(i\\))", tex: "n = m\\,i + 1, \\qquad L = (m-1)\\,i + 1" },
              { label: "Prop. 3 (dado \\(L\\))", tex: "n = \\frac{m\\,L - 1}{m - 1}, \\qquad i = \\frac{L - 1}{m - 1}" },
              { label: "Prop. 4 (altura)", tex: "L \\le m^{h}" }
            ],
            example: {
              title: "Aplicar las propiedades",
              statement: "(a) Verificar en \\(T_1\\) (binario completo, \\(n = 9\\), \\(h = 4\\)) y \\(T_3\\) (trinario completo, \\(n = 19\\), \\(h = 3\\)). (b) ¿Cuántas hojas tiene un árbol ternario completo con 100 vértices? (c) ¿Y cuántos vértices un árbol 5-ario completo con 100 internos?",
              steps: [
                "(a) \\(T_1\\): \\(i = \\frac{9-1}{2} = 4\\), \\(L = \\frac{1 \\cdot 9 + 1}{2} = 5\\); \\(4 + 5 = 9\\) y \\(L = 5 \\le 2^4 = 16\\).",
                "\\(T_3\\): \\(i = \\frac{19-1}{3} = 6\\), \\(L = \\frac{2 \\cdot 19 + 1}{3} = 13\\); \\(6 + 13 = 19\\) y \\(13 \\le 3^3 = 27\\).",
                "(b) \\(m = 3\\), \\(n = 100\\): \\(L = \\frac{2 \\cdot 100 + 1}{3} = \\frac{201}{3} = 67\\) e \\(i = \\frac{99}{3} = 33\\). Control: \\(33 + 67 = 100\\).",
                "(c) \\(m = 5\\), \\(i = 100\\): \\(n = 5 \\cdot 100 + 1 = 501\\) y \\(L = 4 \\cdot 100 + 1 = 401\\). Control: \\(100 + 401 = 501\\)."
              ],
              result: "(b) 67 hojas. (c) 501 vértices."
            },
            examTip: "Las fórmulas valen solo para árboles \\(m\\)-arios <strong>completos</strong>. Si \\(\\frac{n-1}{m}\\) no es entero, no existe un árbol \\(m\\)-ario completo con esos \\(n\\) vértices.",
            sources: [AP, V_BIN, V_ARB],
            quiz: [
              {
                q: "Un árbol ternario completo tiene 100 vértices. ¿Cuántas hojas tiene?",
                options: ["33", "66", "67", "75"],
                answer: 2,
                explain: "\\(L = \\frac{(3-1) \\cdot 100 + 1}{3} = \\frac{201}{3} = 67\\)."
              },
              {
                q: "¿Existe un árbol ternario completo con 50 vértices?",
                options: ["Sí, con 16 internos", "No, porque \\(\\frac{50-1}{3}\\) no es entero", "Sí, con 17 internos", "Solo si su altura es 3"],
                answer: 1,
                explain: "Debería ser \\(i = \\frac{n-1}{m} = \\frac{49}{3}\\), que no es entero; por lo tanto no existe."
              },
              {
                q: "¿Cuántas hojas puede tener como máximo un árbol binario de altura 4?",
                options: ["8", "15", "31", "16"],
                answer: 3,
                explain: "Propiedad 4: \\(L \\le m^h = 2^4 = 16\\)."
              }
            ]
          },
          {
            id: "u1-2-6",
            code: "2.6 y 2.7",
            title: "Árboles recubridores: DFS y BFS",
            summary:
              "Un árbol generador o recubridor de un grafo simple \\(G\\) es un subgrafo que es árbol y contiene todos los vértices de \\(G\\). Existe si y solo si \\(G\\) es conexo, y se obtiene sistemáticamente con búsqueda en profundidad (DFS) o en anchura (BFS).",
            keyPoints: [
              { term: "Definición", text: "Subgrafo de \\(G\\) que es un árbol y contiene todos los vértices de \\(G\\): conecta todo con la mínima cantidad de aristas, \\(n - 1\\)." },
              { term: "Propiedad", text: "Un grafo simple es conexo si y solo si admite un árbol recubridor." },
              { term: "Búsqueda en profundidad (DFS)", text: "Se elige una raíz y se forma un camino agregando aristas hacia vértices que no están en el árbol. Cuando no se puede seguir, se retrocede al vértice anterior y se forma un nuevo camino. Se repite hasta incluir todos los vértices." },
              { term: "Búsqueda en anchura (BFS)", text: "Se elige una raíz y se agregan todas sus aristas incidentes y vértices adyacentes (nivel 1). Luego, para cada vértice de nivel 1 en orden, se agregan sus vecinos todavía no incluidos, y así nivel por nivel, sin formar ciclos." },
              { term: "Enfoque básico", text: "Eliminar aristas redundantes “a ojo” funciona en grafos chicos, pero no es fácil de automatizar; DFS y BFS sí lo son." }
            ],
            formulas: [
              { label: "Aristas eliminadas", tex: "|A| - (n - 1)" }
            ],
            table: {
              title: "Grafo de ejemplo: listas de adyacencia (orden alfabético)",
              headers: ["Vértice", "Adyacentes"],
              rows: [
                ["a", "b, c"],
                ["b", "a, d, e"],
                ["c", "a, d, f"],
                ["d", "b, c"],
                ["e", "b, f"],
                ["f", "c, e, g"],
                ["g", "f"]
              ]
            },
            example: {
              title: "DFS y BFS desde \\(a\\)",
              statement: "Grafo con \\(V = \\{a, \\dots, g\\}\\) y \\(A = \\{ab, ac, bd, be, cd, cf, ef, fg\\}\\) (8 aristas). Obtener árboles recubridores por DFS y BFS con raíz \\(a\\), eligiendo los vecinos en orden alfabético.",
              steps: [
                "DFS: \\(a \\to b\\) (\\(ab\\)), \\(b \\to d\\) (\\(bd\\)), \\(d \\to c\\) (\\(dc\\)), \\(c \\to f\\) (\\(cf\\)), \\(f \\to e\\) (\\(fe\\)).",
                "DFS: en \\(e\\) los vecinos \\(b\\) y \\(f\\) ya están en el árbol, así que se retrocede a \\(f\\) y se agrega \\(fg\\). Orden de visita: \\(a, b, d, c, f, e, g\\).",
                "Árbol DFS: \\(\\{ab, bd, cd, cf, ef, fg\\}\\), 6 aristas; quedan afuera \\(ac\\) y \\(be\\).",
                "BFS, nivel 1: \\(b, c\\) (\\(ab, ac\\)). Desde \\(b\\): \\(d, e\\) (\\(bd, be\\)). Desde \\(c\\): \\(d\\) ya está; se agrega \\(f\\) (\\(cf\\)). Nivel 2: \\(d, e, f\\).",
                "BFS, desde el nivel 2: \\(d\\) y \\(e\\) no aportan nada (\\(cd\\) y \\(ef\\) formarían ciclo); desde \\(f\\) se agrega \\(g\\) (\\(fg\\)). Orden: \\(a, b, c, d, e, f, g\\).",
                "Árbol BFS: \\(\\{ab, ac, bd, be, cf, fg\\}\\), 6 aristas; quedan afuera \\(cd\\) y \\(ef\\). En ambos casos se eliminan \\(8 - 6 = 2\\) aristas."
              ],
              result: "Ambos árboles tienen \\(n - 1 = 6\\) aristas. El BFS tiene altura 3 y el DFS, altura 5 (camino \\(a, b, d, c, f, e\\))."
            },
            examTip: "Si se pide “dar un árbol recubridor” (como en el Modelo de parcial), conviene indicar la raíz, el algoritmo y el criterio de desempate, y verificar que el resultado tenga \\(n - 1\\) aristas. Si el algoritmo no alcanza todos los vértices, el grafo no es conexo.",
            sources: [AP, MOD, GUIA, P1],
            quiz: [
              {
                q: "Aplicando BFS con raíz \\(v_1\\) al grafo del Modelo de parcial (\\(v_1\\) adyacente a \\(v_2, v_7, v_8, v_9\\)), ¿cuántos vértices quedan en el nivel 1?",
                options: ["2", "4", "5", "8"],
                answer: 1,
                explain: "En BFS el nivel 1 está formado por todos los vecinos de la raíz: \\(v_2, v_7, v_8, v_9\\)."
              },
              {
                q: "Un grafo conexo tiene 7 vértices y 8 aristas. ¿Cuántas aristas se descartan al obtener un árbol recubridor?",
                options: ["1", "6", "2", "Depende del algoritmo"],
                answer: 2,
                explain: "Todo árbol recubridor tiene \\(n - 1 = 6\\) aristas, sea cual sea el algoritmo: se descartan \\(8 - 6 = 2\\)."
              },
              {
                q: "Si un grafo simple no es conexo, entonces:",
                options: ["No admite árbol recubridor", "Admite un único árbol recubridor", "DFS siempre lo recorre completo", "Su árbol recubridor tiene \\(n\\) aristas"],
                answer: 0,
                explain: "Un grafo simple es conexo si y solo si admite árbol recubridor; sin conexión no hay un árbol que contenga todos los vértices."
              }
            ]
          },
          {
            id: "u1-2-8",
            code: "2.8",
            title: "Árboles binarios de búsqueda (ABB)",
            summary:
              "En un árbol binario de búsqueda cada hijo se designa izquierdo o derecho; las claves menores van a la izquierda y las mayores a la derecha. Insertar una lista desordenada y luego recorrer el árbol en orden produce la lista ordenada.",
            keyPoints: [
              { term: "Estructura", text: "Cada vértice tiene a lo sumo un hijo izquierdo y uno derecho, y contiene una clave." },
              { term: "Criterio", text: "La raíz del subárbol izquierdo tiene una clave menor que la del derecho: menor a la izquierda, mayor a la derecha." },
              { term: "Inserción", text: "Se compara el nuevo elemento con las claves desde la raíz: si es menor se baja a la izquierda y si es mayor, a la derecha. Cuando el lado correspondiente está vacío, se inserta ahí como hijo." },
              { term: "Ordenamiento", text: "Recorriendo el árbol en orden (subárbol izquierdo, padre, subárbol derecho) se obtiene la lista ordenada." },
              { term: "Utilidad", text: "Permite buscar de manera eficiente elementos de una lista según un criterio de orden." }
            ],
            table: {
              title: "Ejemplo del apunte: inserción en orden alfabético",
              headers: ["Palabra", "Comparaciones", "Posición"],
              rows: [
                ["Matemáticas", "—", "Raíz"],
                ["Paleontología", "> Matemáticas", "Hijo derecho de Matemáticas"],
                ["Geografía", "< Matemáticas", "Hijo izquierdo de Matemáticas"],
                ["Zoología", "> Matemáticas, > Paleontología", "Hijo derecho de Paleontología"],
                ["Meteorología", "> Matemáticas, < Paleontología", "Hijo izquierdo de Paleontología"],
                ["Geología", "< Matemáticas, > Geografía", "Hijo derecho de Geografía"],
                ["Cosmología", "< Matemáticas, < Geografía", "Hijo izquierdo de Geografía"],
                ["Psicología", "> Matemáticas, > Paleontología, < Zoología", "Hijo izquierdo de Zoología"]
              ]
            },
            example: {
              title: "Construir un ABB y ordenar",
              statement: "Insertar en un ABB, en este orden: 50, 30, 70, 20, 40, 60, 80, 35. Dar la lista ordenada y la altura.",
              steps: [
                "50 es la raíz.",
                "30 < 50: hijo izquierdo de 50. 70 > 50: hijo derecho de 50.",
                "20 < 50 y 20 < 30: hijo izquierdo de 30. 40 < 50 y 40 > 30: hijo derecho de 30.",
                "60 > 50 y 60 < 70: hijo izquierdo de 70. 80 > 50 y 80 > 70: hijo derecho de 70.",
                "35 < 50, 35 > 30 y 35 < 40: hijo izquierdo de 40.",
                "Recorrido en orden (izquierdo, padre, derecho): 20, 30, 35, 40, 50, 60, 70, 80."
              ],
              result: "Lista ordenada: 20, 30, 35, 40, 50, 60, 70, 80. Altura 3 (35 está en el nivel 3)."
            },
            examTip: "El árbol depende del orden de inserción: el primer elemento siempre es la raíz. Al ubicar cada elemento, conviene escribir la cadena de comparaciones completa desde la raíz, como en la tabla del apunte.",
            sources: [AP, V_ARB, V_BIN],
            quiz: [
              {
                q: "Se insertan en un ABB: 8, 3, 10, 1, 6, 14, 4, 7, 13. ¿Dónde queda el 13?",
                options: ["Hijo derecho de 10", "Hijo izquierdo de 14", "Hijo derecho de 14", "Hijo derecho de 7"],
                answer: 1,
                explain: "13 > 8, 13 > 10 y 13 < 14; como 14 no tiene hijo izquierdo, el 13 se inserta ahí."
              },
              {
                q: "¿Qué recorrido de un ABB devuelve las claves ordenadas de menor a mayor?",
                options: ["Padre, izquierdo, derecho", "Izquierdo, derecho, padre", "Izquierdo, padre, derecho", "Por niveles desde la raíz"],
                answer: 2,
                explain: "En orden (izquierdo, padre, derecho): todo lo menor que un vértice está a su izquierda y todo lo mayor, a su derecha."
              },
              {
                q: "En el ejemplo del apunte, con la misma lista se cambia el primer elemento: se empieza por Geografía. ¿Qué cambia?",
                options: ["Nada, el árbol es el mismo", "Solo cambia la lista ordenada final", "Cambia la raíz y la forma del árbol, pero no la lista ordenada final", "El árbol deja de ser binario"],
                answer: 2,
                explain: "El primer elemento insertado es la raíz, así que la forma cambia. El recorrido en orden sigue produciendo el orden alfabético."
              }
            ]
          }
        ]
      },
      {
        id: "u1-s3",
        number: "3",
        title: "Grafos con Pesos o Ponderados",
        topics: [
          {
            id: "u1-3-1",
            code: "3.1",
            title: "Grafos ponderados: conceptos",
            summary:
              "Un grafo con pesos (ponderado) tiene números sobre las aristas que miden distancia, costo, tiempo, etc. La longitud de un camino es la suma de los pesos de sus aristas, y el peso del grafo es la suma de los pesos de todas sus aristas.",
            keyPoints: [
              { term: "Grafo con pesos", text: "Grafo con números sobre las aristas; si la arista \\(a\\) tiene la etiqueta \\(k\\), su peso es \\(k\\)." },
              { term: "Longitud de un camino", text: "En un grafo con pesos, es la suma de los pesos de las aristas del camino. En un grafo sin pesos, es la cantidad de aristas." },
              { term: "Peso de un grafo", text: "Suma de los pesos de todas sus aristas." },
              { term: "Fuerza bruta", text: "Enumerar todos los caminos entre dos vértices para hallar el mínimo es lento y poco eficiente; con muchos vértices se vuelve impracticable." },
              { term: "Aplicaciones", text: "Camino más corto (Dijkstra), camino crítico (PERT) y árbol recubridor minimal (Prim)." }
            ],
            formulas: [
              { label: "Longitud de un camino", tex: "L(C) = \\sum_{a \\in C} w(a)" },
              { label: "Peso de un grafo", tex: "W(G) = \\sum_{a \\in A} w(a)" }
            ],
            table: {
              title: "Algunos caminos de a a c en el grafo del apunte",
              headers: ["Camino", "Cálculo", "Longitud"],
              rows: [
                ["a, b, c", "40 + 75", "115"],
                ["a, e, c", "45 + 70", "115"],
                ["a, d, c", "35 + 60", "<strong>95</strong>"],
                ["a, e, d, c", "45 + 15 + 60", "120"],
                ["a, b, d, c", "40 + 20 + 60", "120"]
              ]
            },
            example: {
              title: "Longitudes y peso del grafo",
              statement: "Grafo del apunte con aristas \\(ab = 40\\), \\(bc = 75\\), \\(ae = 45\\), \\(ec = 70\\), \\(ad = 35\\), \\(dc = 60\\), \\(ed = 15\\), \\(bd = 20\\). Hallar el camino más corto de \\(a\\) a \\(c\\) y el peso del grafo.",
              steps: [
                "Se calcula la longitud de cada camino sumando sus pesos (tabla).",
                "El mínimo es \\(a, d, c\\) con \\(35 + 60 = 95\\).",
                "Peso del grafo: \\(40 + 75 + 45 + 70 + 35 + 60 + 15 + 20 = 360\\).",
                "Observación: el camino de menos aristas no tiene por qué ser el más corto; aquí \\(a, b, c\\) y \\(a, d, c\\) tienen 2 aristas cada uno, pero longitudes 115 y 95."
              ],
              result: "Camino más corto: \\(a, d, c\\) (95). Peso del grafo: 360."
            },
            examTip: "No confundir “peso del grafo” (todas las aristas) con “longitud de un camino” (solo las aristas del camino). En un grafo ponderado, la longitud se mide en pesos, no en cantidad de aristas.",
            sources: [AP, GUIA],
            quiz: [
              {
                q: "En el grafo del apunte, ¿cuál es el peso del grafo?",
                options: ["95", "360", "320", "8"],
                answer: 1,
                explain: "\\(40 + 75 + 45 + 70 + 35 + 60 + 15 + 20 = 360\\)."
              },
              {
                q: "¿Cuál es la longitud del camino \\(a, d, e, c\\)?",
                options: ["120", "110", "95", "130"],
                answer: 0,
                explain: "\\(ad + de + ec = 35 + 15 + 70 = 120\\)."
              },
              {
                q: "En un grafo <em>sin</em> pesos, ¿cómo se mide la longitud de un camino?",
                options: ["Por la suma de los grados", "No se define", "Por la cantidad de aristas", "Por la cantidad de vértices"],
                answer: 2,
                explain: "Sin pesos, el tránsito es uniforme y la longitud es la cantidad de aristas del camino."
              }
            ]
          },
          {
            id: "u1-3-2",
            code: "3.2",
            title: "Camino más corto: Dijkstra",
            summary:
              "El algoritmo de Dijkstra halla el camino más corto entre dos vértices de un grafo conexo con pesos. Etiqueta cada nodo con (distancia al origen, nodo anterior); las etiquetas empiezan tentativas en \\(\\infty\\) y en cada paso se hace permanente la de menor distancia.",
            keyPoints: [
              { term: "Etiqueta", text: "Cada nodo lleva \\((d, P)\\): la mejor distancia conocida al origen y el nodo desde el que se llega. Por ejemplo, \\((2, A)\\) significa “distancia 2 viniendo desde \\(A\\)”." },
              { term: "Inicio", text: "No se conocen rutas: todos los nodos tienen etiqueta \\((\\infty, -)\\) y el origen distancia 0." },
              { term: "Paso", text: "Se inspeccionan los vecinos del último nodo permanente \\(u\\) y se actualiza \\(d(v) = \\min\\{d(v),\\ d(u) + w(u,v)\\}\\). Luego se hace permanente la etiqueta tentativa de menor distancia." },
              { term: "Re-etiquetado", text: "Una etiqueta tentativa puede mejorar si se encuentra una ruta más corta (en el apunte, \\(G\\) pasa de \\((6, A)\\) a \\((5, E)\\))." },
              { term: "Fin", text: "El algoritmo termina al hacer permanente el nodo final; el camino se reconstruye hacia atrás siguiendo los nodos anteriores." }
            ],
            formulas: [
              { label: "Actualización", tex: "d(v) \\leftarrow \\min\\{\\,d(v),\\; d(u) + w(u,v)\\,\\}" }
            ],
            table: {
              title: "Dijkstra de A a D (ejemplo del apunte). En negrita, la etiqueta que se hace permanente en ese paso",
              headers: ["Inspecciona", "B", "C", "D", "E", "F", "G", "H"],
              rows: [
                ["A (0)", "<strong>(2,A)</strong>", "∞", "∞", "∞", "∞", "(6,A)", "∞"],
                ["B (2)", "✓", "(9,B)", "∞", "<strong>(4,B)</strong>", "∞", "(6,A)", "∞"],
                ["E (4)", "✓", "(9,B)", "∞", "✓", "(6,E)", "<strong>(5,E)</strong>", "∞"],
                ["G (5)", "✓", "(9,B)", "∞", "✓", "<strong>(6,E)</strong>", "✓", "(9,G)"],
                ["F (6)", "✓", "(9,B)", "∞", "✓", "✓", "✓", "<strong>(8,F)</strong>"],
                ["H (8)", "✓", "<strong>(9,B)</strong>", "(11,H)", "✓", "✓", "✓", "✓"],
                ["C (9)", "✓", "✓", "<strong>(11,H)</strong>", "✓", "✓", "✓", "✓"]
              ]
            },
            example: {
              title: "Camino más corto de A a D",
              statement: "Grafo del apunte: \\(AB = 2\\), \\(AG = 6\\), \\(BC = 7\\), \\(BE = 2\\), \\(EF = 2\\), \\(EG = 1\\), \\(FC = 3\\), \\(FH = 2\\), \\(GH = 4\\), \\(CD = 3\\), \\(HD = 3\\).",
              steps: [
                "Desde \\(A\\): \\(B(2,A)\\), \\(G(6,A)\\). La menor es \\(B\\): permanente.",
                "Desde \\(B\\): \\(C(2+7 = 9, B)\\), \\(E(2+2 = 4, B)\\). Permanente: \\(E(4)\\).",
                "Desde \\(E\\): \\(F(4+2 = 6, E)\\); \\(G\\) mejora a \\((4+1 = 5, E)\\). Permanente: \\(G(5)\\).",
                "Desde \\(G\\): \\(H(5+4 = 9, G)\\). Permanente: \\(F(6)\\).",
                "Desde \\(F\\): \\(H\\) mejora a \\((6+2 = 8, F)\\); \\(C\\) vía \\(F\\) da \\(6+3 = 9\\), igual a la actual, así que se mantiene \\((9, B)\\). Permanente: \\(H(8)\\).",
                "Desde \\(H\\): \\(D(8+3 = 11, H)\\). La menor tentativa ahora es \\(C(9)\\): permanente. Desde \\(C\\): \\(D\\) vía \\(C\\) daría \\(9+3 = 12 > 11\\), no cambia.",
                "Permanente: \\(D(11, H)\\). Hacia atrás: \\(D \\leftarrow H \\leftarrow F \\leftarrow E \\leftarrow B \\leftarrow A\\)."
              ],
              result: "Camino más corto: \\(A, B, E, F, H, D\\), de longitud \\(2+2+2+2+3 = 11\\)."
            },
            examTip: "En cada paso se hace permanente la <strong>menor etiqueta tentativa de todo el grafo</strong>, no solo entre los vecinos recién inspeccionados (por eso \\(C(9)\\) se fija antes que \\(D(11)\\)). Mostrar la tabla con las etiquetas \\((d, P)\\) es lo que se evalúa.",
            sources: [AP, V_DIJ, GUIA],
            quiz: [
              {
                q: "Grafo del video: \\(sb = 4\\), \\(sc = 2\\), \\(cb = 1\\), \\(cd = 8\\), \\(ce = 10\\), \\(bd = 5\\), \\(de = 2\\), \\(dt = 6\\), \\(et = 3\\). ¿Cuál es la longitud del camino más corto de \\(s\\) a \\(t\\)?",
                options: ["14", "13", "12", "16"],
                answer: 1,
                explain: "\\(c = 2\\); \\(b = \\min(4, 2+1) = 3\\); \\(d = \\min(2+8, 3+5) = 8\\); \\(e = \\min(2+10, 8+2) = 10\\); \\(t = \\min(8+6, 10+3) = 13\\). Camino \\(s, c, b, d, e, t\\)."
              },
              {
                q: "En el ejemplo del apunte, ¿con qué etiqueta queda finalmente el nodo \\(G\\)?",
                options: ["\\((6, A)\\)", "\\((9, H)\\)", "\\((5, E)\\)", "\\((4, B)\\)"],
                answer: 2,
                explain: "Al inspeccionar \\(E\\) se encuentra \\(4 + 1 = 5 < 6\\), y \\(G\\) se re-etiqueta como \\((5, E)\\)."
              },
              {
                q: "¿Cuándo termina el algoritmo de Dijkstra, según el apunte?",
                options: ["Cuando todas las etiquetas son \\(\\infty\\)", "Al inspeccionar el nodo final, cuando su etiqueta se vuelve permanente", "Cuando se agregan \\(n-1\\) aristas", "Cuando se encuentra el primer camino al destino"],
                answer: 1,
                explain: "El algoritmo finaliza con la inspección del nodo final. Encontrar un primer camino no alcanza: su etiqueta tentativa todavía puede mejorar."
              }
            ]
          },
          {
            id: "u1-3-3",
            code: "3.3",
            title: "Camino crítico: PERT",
            summary:
              "En la planificación de proyectos, el camino crítico es el de mayor duración y fija la duración total. Con el método PERT se calculan en cada nodo la fecha temprana y la tardía; la holgura es su diferencia y los nodos críticos son los de holgura cero.",
            keyPoints: [
              { term: "Grafo PERT", text: "Tiene un nodo de inicio y uno de fin; cada nodo representa el inicio/fin de tareas. Las tareas son aristas identificadas con una letra y su duración (por ejemplo \\(G = 2\\))." },
              { term: "Nodo PERT", text: "Cada nodo muestra fecha temprana, fecha tardía y fecha estimada." },
              { term: "Fecha temprana", text: "Se calcula hacia adelante desde el inicio (fecha 0): en cada nodo, el <strong>máximo</strong> entre (fecha temprana del nodo anterior + duración de la tarea) para todas las tareas que llegan." },
              { term: "Fecha tardía", text: "Se calcula hacia atrás desde el fin (tardía = temprana del fin): en cada nodo, el <strong>mínimo</strong> entre (fecha tardía del nodo siguiente − duración) para todas las tareas que salen." },
              { term: "Holgura y camino crítico", text: "\\(h = F_{\\text{tardía}} - F_{\\text{temprana}}\\). Las actividades críticas tienen holgura cero: un retraso en ellas retrasa todo el proyecto. Las demás pueden retrasarse hasta su holgura." },
              { term: "PERT-Cost", text: "Para acelerar el proyecto se reduce la duración de tareas del camino crítico; al hacerlo, las demás tareas van perdiendo holgura." }
            ],
            formulas: [
              { label: "Holgura", tex: "h = F_{\\text{tardía}} - F_{\\text{temprana}}" },
              { label: "Nodo crítico", tex: "h = 0 \\iff F_{\\text{temprana}} = F_{\\text{tardía}}" }
            ],
            table: {
              title: "Fechas y holguras del ejemplo",
              headers: ["Nodo", "F. temprana", "F. tardía", "Holgura h"],
              rows: [
                ["1 (inicio)", "0", "0", "0"],
                ["2", "3", "3", "0"],
                ["3", "2", "3", "1"],
                ["4", "7", "7", "0"],
                ["5", "5", "6", "1"],
                ["6 (fin)", "9", "9", "0"]
              ]
            },
            example: {
              title: "Camino crítico de un proyecto",
              statement: "Tareas (nodo origen → nodo destino, duración): \\(A\\): 1→2, 3; \\(B\\): 1→3, 2; \\(C\\): 2→4, 4; \\(D\\): 3→4, 2; \\(E\\): 3→5, 3; \\(F\\): 4→6, 2; \\(G\\): 5→6, 3.",
              steps: [
                "Fechas tempranas (hacia adelante): \\(T_1 = 0\\), \\(T_2 = 3\\), \\(T_3 = 2\\), \\(T_4 = \\max(3+4,\\ 2+2) = 7\\), \\(T_5 = 2+3 = 5\\), \\(T_6 = \\max(7+2,\\ 5+3) = 9\\).",
                "Fechas tardías (hacia atrás desde \\(9\\)): \\(L_6 = 9\\), \\(L_4 = 9-2 = 7\\), \\(L_5 = 9-3 = 6\\), \\(L_3 = \\min(7-2,\\ 6-3) = 3\\), \\(L_2 = 7-4 = 3\\), \\(L_1 = \\min(3-3,\\ 3-2) = 0\\).",
                "Holguras \\(h = L - T\\): nodos 1, 2, 4 y 6 tienen \\(h = 0\\); los nodos 3 y 5 tienen \\(h = 1\\).",
                "Camino crítico: \\(A, C, F\\) (nodos 1–2–4–6), con duración \\(3 + 4 + 2 = 9\\).",
                "Control: el camino \\(B, E, G\\) dura \\(2 + 3 + 3 = 8\\), una unidad menos (su holgura). \\(B, D, F\\) dura 6.",
                "PERT-Cost: si \\(C\\) se reduce a 3, \\(A, C, F\\) dura 8, igual que \\(B, E, G\\). El proyecto baja a 8 y \\(B, E, G\\) pierde su holgura (pasa a ser crítico)."
              ],
              result: "Duración del proyecto: 9. Camino crítico: \\(A\\)–\\(C\\)–\\(F\\)."
            },
            examTip: "Hacia adelante se toma el <strong>máximo</strong> y hacia atrás el <strong>mínimo</strong>. El camino crítico es el de <em>mayor</em> duración (no el más corto). En el ejemplo del apunte, la rama crítica es \\(C, F, H, L\\), con \\(2 + 4 + 3 + 4 = 13\\), y sus nodos tienen \\(h = 0\\).",
            sources: [AP],
            quiz: [
              {
                q: "Un nodo tiene fecha temprana 5 y fecha tardía 9. ¿Cuál es su holgura?",
                options: ["14", "4", "−4", "0"],
                answer: 1,
                explain: "\\(h = F_{\\text{tardía}} - F_{\\text{temprana}} = 9 - 5 = 4\\)."
              },
              {
                q: "Al nodo 4 llegan la tarea \\(C\\) (desde el nodo 2, \\(T_2 = 3\\), duración 4) y la tarea \\(D\\) (desde el nodo 3, \\(T_3 = 2\\), duración 2). ¿Cuál es la fecha temprana del nodo 4?",
                options: ["4", "11", "7", "5"],
                answer: 2,
                explain: "Se toma el máximo: \\(\\max(3 + 4,\\ 2 + 2) = 7\\). El nodo no puede empezar hasta que terminen todas las tareas que llegan a él."
              },
              {
                q: "Según PERT-Cost, para acortar la duración total de un proyecto conviene reducir:",
                options: ["Cualquier tarea con holgura positiva", "Las tareas del camino crítico", "Solo la primera tarea", "Las tareas del camino más corto"],
                answer: 1,
                explain: "La duración total la fija el camino crítico; reducir tareas con holgura no la acorta. Al reducir las críticas, las demás pierden holgura."
              }
            ]
          },
          {
            id: "u1-3-4",
            code: "3.4",
            title: "Árbol recubridor minimal: Prim",
            summary:
              "Un árbol recubridor minimal de un grafo con pesos es un árbol recubridor cuya suma de pesos es la mínima posible. El algoritmo de Prim es voraz: agrega en cada paso la arista de menor peso incidente en el árbol que no forme ciclo, hasta tener \\(n-1\\) aristas.",
            keyPoints: [
              { term: "Definición", text: "Árbol recubridor tal que la suma de los pesos de sus aristas es mínima entre todos los árboles recubridores del grafo." },
              { term: "Aplicación", text: "Conectar todos los puntos de una red (centros, servidores, cañerías) con el menor costo total." },
              { term: "Algoritmo voraz", text: "En cada paso realiza la mejor elección local." },
              { term: "Prim (apunte)", text: "Se comienza eligiendo una arista de peso mínimo. Luego se agregan, de a una, aristas de peso mínimo que sean incidentes en un vértice que ya está en el árbol y cuya incorporación no forme ciclo." },
              { term: "Fin", text: "Se termina cuando se agregaron \\(n - 1\\) aristas, con \\(n\\) la cantidad de vértices." }
            ],
            formulas: [
              { label: "Peso del árbol", tex: "\\text{Peso}(T) = \\sum_{a \\in T} w(a), \\qquad |T| = n - 1" }
            ],
            table: {
              title: "Prim paso a paso (ejemplo)",
              headers: ["Paso", "Árbol actual", "Candidatas (sin ciclo)", "Elegida"],
              rows: [
                ["1", "—", "Mínima del grafo", "BC = 1"],
                ["2", "{B, C}", "AB 4, AC 3, BD 5, CD 6, CE 4", "AC = 3"],
                ["3", "{A, B, C}", "BD 5, CD 6, CE 4 (AB forma ciclo)", "CE = 4"],
                ["4", "{A, B, C, E}", "BD 5, CD 6, DE 3, EF 6", "DE = 3"],
                ["5", "{A, B, C, D, E}", "DF 2, EF 6 (BD y CD forman ciclo)", "DF = 2"]
              ]
            },
            example: {
              title: "Árbol recubridor minimal con Prim",
              statement: "Grafo con \\(V = \\{A, \\dots, F\\}\\) y pesos \\(AB = 4\\), \\(AC = 3\\), \\(BC = 1\\), \\(BD = 5\\), \\(CD = 6\\), \\(CE = 4\\), \\(DE = 3\\), \\(DF = 2\\), \\(EF = 6\\).",
              steps: [
                "\\(n = 6\\), así que hay que agregar \\(n - 1 = 5\\) aristas.",
                "Paso 1: la arista de menor peso del grafo es \\(BC = 1\\).",
                "Pasos 2 a 5: entre las aristas que tocan el árbol y no forman ciclo se elige siempre la menor (ver tabla): \\(AC = 3\\), \\(CE = 4\\), \\(DE = 3\\), \\(DF = 2\\).",
                "En el paso 3, \\(AB = 4\\) empata con \\(CE\\), pero \\(A\\) y \\(B\\) ya están en el árbol: formaría ciclo y se descarta.",
                "Se agregaron 5 aristas: el algoritmo termina. \\(\\text{Peso}(T) = 1 + 3 + 4 + 3 + 2 = 13\\)."
              ],
              result: "\\(T = \\{BC, AC, CE, DE, DF\\}\\), con peso 13."
            },
            examTip: "No confundir con Dijkstra: Prim minimiza el peso <strong>total</strong> del árbol, Dijkstra la distancia desde un origen. En el ejemplo del apunte (ciudades de EE. UU.), \\(NY\\)–\\(CH\\) (1000) pesa menos que \\(CH\\)–\\(SF\\) (1200), pero formaría ciclo, y \\(SF\\)–\\(DE\\) (900) todavía no toca el árbol; el resultado es \\(700 + 800 + 1200 + 900 = 3600\\).",
            sources: [AP, V_PRIM, GUIA, P1],
            quiz: [
              {
                q: "En el ejemplo resuelto, ¿cuál es el peso del árbol recubridor minimal?",
                options: ["12", "15", "13", "14"],
                answer: 2,
                explain: "\\(BC + AC + CE + DE + DF = 1 + 3 + 4 + 3 + 2 = 13\\)."
              },
              {
                q: "En el paso 3 del ejemplo del apunte (árbol \\(\\{CH, AT, NY\\}\\)), ¿por qué no se elige \\(NY\\)–\\(CH\\) (1000) en lugar de \\(CH\\)–\\(SF\\) (1200)?",
                options: ["Porque \\(NY\\)–\\(CH\\) formaría un ciclo", "Porque Prim elige la arista más pesada", "Porque \\(NY\\)–\\(CH\\) no es incidente en el árbol", "Porque ya se agregaron \\(n - 1\\) aristas"],
                answer: 0,
                explain: "\\(NY\\) y \\(CH\\) ya están en el árbol: agregar esa arista cerraría el ciclo \\(CH, AT, NY, CH\\)."
              },
              {
                q: "Un grafo conexo con pesos tiene 8 vértices. ¿Cuántas aristas agrega el algoritmo de Prim?",
                options: ["8", "7", "Depende de los pesos", "28"],
                answer: 1,
                explain: "Todo árbol recubridor tiene \\(n - 1 = 7\\) aristas; Prim termina al agregar la séptima."
              }
            ]
          }
        ]
      }
    ]
  });
})();
