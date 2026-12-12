window.COURSE_UNITS = window.COURSE_UNITS || [];
window.COURSE_UNITS.push({
  id: "u2",
  number: 2,
  title: "Relaciones de Recurrencia",
  source: "U2 apunte recurrencias.pdf",
  sections: [
    {
      id: "u2-s1",
      number: "1",
      title: "Presentación y Clasificación",
      topics: [
        {
          id: "u2-1-1",
          code: "1.1",
          title: "Definición",
          summary: "Una <strong>relación de recurrencia</strong> (RR) es una igualdad que expresa un término de una sucesión en función de ciertos términos anteriores. A diferencia de una fórmula cerrada \\(a_n = f(n)\\), para calcular un término con la RR se necesitan los anteriores.",
          keyPoints: [
            { term: "Definición", text: "Igualdad que relaciona un término de la sucesión con términos anteriores: \\(a_n = f(a_{n-1}, a_{n-2}, \\dots, a_{n-k})\\). También se la llama simplemente <em>recurrencia</em>." },
            { term: "Fórmula cerrada vs. RR", text: "En \\(3, 6, 9, 12, \\dots\\) se infiere \\(a_n = 3(n+1)\\) (depende solo de \\(n\\)). En \\(1, 1, 2, 3, 5, 8, \\dots\\) cada término es la suma de los dos anteriores: \\(a_n = a_{n-1} + a_{n-2}\\)." },
            { term: "Cálculo término a término", text: "Con una RR, para obtener \\(a_{100}\\) hace falta \\(a_{99}\\), y para éste \\(a_{98}\\), etc. Por eso interesa <em>resolverla</em>: hallar una fórmula que dependa solo de \\(n\\)." },
            { term: "Índice", text: "Los subíndices suelen empezar en \\(n = 0\\) (o en \\(n = 1\\)); la RR vale a partir del primer \\(n\\) para el cual todos los términos que usa están definidos." }
          ],
          formulas: [
            { label: "Forma general de una RR", tex: "a_n = f(a_{n-1}, a_{n-2}, \\dots, a_{n-k})" }
          ],
          example: {
            title: "Generar términos a partir de una RR",
            statement: "Dar los primeros cinco términos de la sucesión que verifica \\(a_n = a_{n-1} + n^2\\), \\(n \\geq 1\\), con \\(a_0 = 0\\).",
            steps: [
              "\\(n = 1\\): \\(a_1 = a_0 + 1^2 = 0 + 1 = 1\\).",
              "\\(n = 2\\): \\(a_2 = a_1 + 2^2 = 1 + 4 = 5\\).",
              "\\(n = 3\\): \\(a_3 = a_2 + 3^2 = 5 + 9 = 14\\).",
              "\\(n = 4\\): \\(a_4 = a_3 + 4^2 = 14 + 16 = 30\\).",
              "Cada término se obtuvo usando el anterior: eso es lo que caracteriza a una definición recursiva."
            ],
            result: "\\(a_0 = 0,\\ a_1 = 1,\\ a_2 = 5,\\ a_3 = 14,\\ a_4 = 30\\)."
          },
          examTip: "En el parcial se pide la definición con palabras propias: una RR calcula el valor actual de una sucesión a partir de uno o más valores anteriores. No confundir con la fórmula cerrada, que es justamente la <em>solución</em> de la RR.",
          sources: ["U2 apunte recurrencias.pdf", "Matematica discreta Parcial 1.pdf", "Relaciones de recurrencia (parte 1)", "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"],
          quiz: [
            {
              q: "¿Cuál de las siguientes expresiones es una relación de recurrencia?",
              options: ["\\(a_n = 3(n+1)\\)", "\\(a_n = 2^n - 1\\)", "\\(a_n = a_{n-1} + 2^{n-1}\\)", "\\(a_n = \\frac{n}{2n+1}\\)"],
              answer: 2,
              explain: "Es la única que expresa \\(a_n\\) en función de un término anterior (\\(a_{n-1}\\)). Las demás son fórmulas cerradas que dependen solo de \\(n\\)."
            },
            {
              q: "Sea \\(a_n = n\\, a_{n-1}\\), \\(n \\geq 1\\), con \\(a_0 = 1\\). ¿Cuánto vale \\(a_4\\)?",
              options: ["\\(10\\)", "\\(24\\)", "\\(16\\)", "\\(120\\)"],
              answer: 1,
              explain: "\\(a_1 = 1 \\cdot 1 = 1\\), \\(a_2 = 2 \\cdot 1 = 2\\), \\(a_3 = 3 \\cdot 2 = 6\\), \\(a_4 = 4 \\cdot 6 = 24\\)."
            },
            {
              q: "¿Por qué interesa resolver una RR?",
              options: [
                "Para obtener una fórmula que dé \\(a_n\\) directamente a partir de \\(n\\), sin calcular todos los términos anteriores",
                "Para aumentar su orden",
                "Para convertirla en no lineal",
                "Porque una RR no permite calcular ningún término"
              ],
              answer: 0,
              explain: "La RR sí permite calcular términos, pero uno por uno. Resolverla da una fórmula directa en función de la posición \\(n\\)."
            }
          ]
        },
        {
          id: "u2-1-2",
          code: "1.2",
          title: "Orden de una RR",
          summary: "El <strong>orden</strong> de una RR es la cantidad de términos anteriores que intervienen, contando también los que aparecen con coeficiente nulo. Una RR \\(a_n = f(a_{n-1}, \\dots, a_{n-k})\\) tiene orden \\(k\\).",
          keyPoints: [
            { term: "Definición", text: "Orden = distancia hacia atrás del término más lejano que interviene: si el más lejano es \\(a_{n-k}\\), el orden es \\(k\\)." },
            { term: "Términos nulos", text: "Se cuentan los términos intermedios aunque no aparezcan: \\(a_n = (n+1)\\, a_{n-2}\\) tiene orden 2, aunque \\(a_{n-1}\\) tenga coeficiente 0." },
            { term: "Normalización", text: "Antes de determinar el orden conviene escribir la RR con \\(a_n\\) en función de términos anteriores. Por ejemplo, \\(10a_{n+1} + 4a_n = 0\\) (\\(n \\geq 0\\)) se reescribe \\(10a_n + 4a_{n-1} = 0\\) (\\(n \\geq 1\\)): orden 1." },
            { term: "Consecuencia", text: "El orden indica cuántas condiciones iniciales hacen falta para que la solución sea única (ver 1.3 a 1.4)." }
          ],
          formulas: [
            { label: "Orden k", tex: "a_n = f(a_{n-1}, a_{n-2}, \\dots, a_{n-k}) \\;\\Rightarrow\\; \\text{orden } k" }
          ],
          example: {
            title: "Determinar el orden",
            statement: "Indicar el orden de: (a) \\(a_n = a_{n-1} + a_{n-2}\\); (b) \\(a_n = (n+1)\\,a_{n-2}\\); (c) \\(a_{n+1} - 5a_n + 6a_{n-1} = 0\\); (d) \\(8a_{n+2} + 4a_{n+1} - 4a_n = 0\\).",
            steps: [
              "(a) El término más lejano es \\(a_{n-2}\\): orden 2.",
              "(b) Interviene solo \\(a_{n-2}\\), pero se cuenta \\(a_{n-1}\\) con coeficiente nulo: orden 2.",
              "(c) Se normaliza restando 1 a cada subíndice: \\(a_n - 5a_{n-1} + 6a_{n-2} = 0\\). Orden 2.",
              "(d) Se normaliza restando 2 a cada subíndice: \\(8a_n + 4a_{n-1} - 4a_{n-2} = 0\\). Orden 2."
            ],
            result: "Las cuatro RR son de orden 2, por lo que cada una necesita 2 condiciones iniciales."
          },
          examTip: "Para el orden importa la diferencia entre el subíndice mayor y el menor, no los subíndices absolutos: \\(a_{n+2}\\) y \\(a_n\\) dan orden 2, igual que \\(a_n\\) y \\(a_{n-2}\\).",
          sources: ["U2 apunte recurrencias.pdf", "Relaciones de Recurrencia: Introducción", "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"],
          quiz: [
            {
              q: "¿Cuál es el orden de \\(a_n = a_{n-1} + 3a_{n-3}\\)?",
              options: ["1", "2", "3", "4"],
              answer: 2,
              explain: "El término más lejano es \\(a_{n-3}\\); \\(a_{n-2}\\) interviene con coeficiente nulo y también se cuenta. Orden 3."
            },
            {
              q: "¿Cuál es el orden de \\(10a_{n+1} + 4a_n = 0\\), \\(n \\geq 0\\)?",
              options: ["0", "1", "2", "10"],
              answer: 1,
              explain: "Normalizada: \\(10a_n + 4a_{n-1} = 0\\). Solo interviene un término anterior: orden 1."
            },
            {
              q: "La RR \\(a_n = \\dfrac{a_{n-1}}{a_{n-2}}\\) tiene orden:",
              options: ["1, porque es un cociente", "2", "No tiene orden por ser no lineal", "3"],
              answer: 1,
              explain: "El orden no depende de que la RR sea lineal o no: intervienen \\(a_{n-1}\\) y \\(a_{n-2}\\), así que es de orden 2 (y no lineal)."
            }
          ]
        },
        {
          id: "u2-1-3",
          code: "1.3 a 1.4",
          title: "Solución y condiciones iniciales",
          summary: "Una <strong>solución</strong> de una RR es una sucesión que la verifica. Una RR tiene en general infinitas soluciones; si es de orden \\(k\\) y se especifican sus primeros \\(k\\) términos (las <strong>condiciones iniciales</strong>, CI), la solución es única.",
          keyPoints: [
            { term: "Solución", text: "Sucesión cuyos términos satisfacen la RR para todo \\(n\\) válido. Resolver la RR es encontrar esa sucesión como fórmula en \\(n\\)." },
            { term: "Infinitas soluciones", text: "\\(a_n = 3a_{n-1}\\) la verifican \\(3, 9, 27, \\dots\\), pero también \\(4, 12, 36, \\dots\\): cada valor inicial produce otra sucesión." },
            { term: "Condiciones iniciales", text: "En una RR de orden \\(k\\), fijar \\(a_0, a_1, \\dots, a_{k-1}\\) determina una única solución. Orden 1: una CI; orden 2: dos CI." },
            { term: "Solución general vs. particular", text: "La solución general contiene constantes (\\(\\alpha, \\alpha_1, \\alpha_2, \\dots\\)); las CI permiten calcularlas." },
            { term: "Verificar una solución", text: "Se reemplaza la sucesión propuesta en la RR y se comprueba la igualdad para todo \\(n\\); las CI que le corresponden se obtienen evaluando en \\(n = 0, 1, \\dots\\)" }
          ],
          formulas: [
            { label: "RR de orden k con sus CI", tex: "\\begin{cases} \\text{RR: } a_n = f(a_{n-1}, \\dots, a_{n-k}) \\\\ \\text{CI: } a_0, a_1, \\dots, a_{k-1} \\end{cases}" }
          ],
          example: {
            title: "Inferir la solución a partir de la RR y su CI",
            statement: "Dada la RR \\(a_n = 2a_{n-1}\\) para \\(n \\geq 1\\), con CI \\(a_0 = -\\frac{1}{3}\\), calcular los primeros términos e inferir la solución.",
            steps: [
              "Orden 1: basta una CI, \\(a_0 = -\\frac{1}{3}\\).",
              "\\(n = 1\\): \\(a_1 = 2a_0 = 2\\left(-\\frac{1}{3}\\right) = -\\frac{2}{3}\\).",
              "\\(n = 2\\): \\(a_2 = 2a_1 = -\\frac{4}{3}\\).",
              "\\(n = 3\\): \\(a_3 = 2a_2 = -\\frac{8}{3}\\); \\(n = 4\\): \\(a_4 = -\\frac{16}{3}\\).",
              "Patrón: en cada paso se multiplica por 2, por lo que \\(a_n = -\\frac{1}{3} \\cdot 2^n\\).",
              "Verificación: \\(2a_{n-1} = 2\\left(-\\frac{1}{3}\\right)2^{n-1} = -\\frac{1}{3}\\,2^n = a_n\\), y \\(a_0 = -\\frac{1}{3}\\,2^0 = -\\frac{1}{3}\\)."
            ],
            result: "\\(a_n = -\\frac{1}{3} \\cdot 2^n\\)."
          },
          examTip: "Pregunta clásica de parcial: «¿cuántas CI se requieren para que la solución sea única?». Respuesta: tantas como el orden de la RR. Para decidir si una sucesión es solución, reemplazarla en la RR; si lo es, las CI se obtienen evaluándola en \\(n = 0\\) y \\(n = 1\\).",
          sources: ["U2 apunte recurrencias.pdf", "Matematica discreta Parcial 1.pdf", "Relaciones de Recurrencia: Introducción", "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"],
          quiz: [
            {
              q: "¿Cuántas condiciones iniciales se necesitan para que la solución de \\(a_n = 4a_{n-1} - 4a_{n-2}\\) sea única?",
              options: ["1", "2", "3", "Ninguna"],
              answer: 1,
              explain: "La RR es de orden 2, por lo que se necesitan sus primeros 2 términos: \\(a_0\\) y \\(a_1\\)."
            },
            {
              q: "Dada \\(a_{n+2} - a_n = 0\\), ¿cuál de estas sucesiones es solución?",
              options: ["\\(a_n = \\frac{1}{3}\\,2^n\\)", "\\(a_n = 3\\left(-\\frac{1}{2}\\right)^n + 1\\)", "\\(a_n = 7 + 2(-1)^n\\)", "\\(a_n = n\\)"],
              answer: 2,
              explain: "\\(a_{n+2} = 7 + 2(-1)^{n+2} = 7 + 2(-1)^n = a_n\\). Sus CI serían \\(a_0 = 9\\), \\(a_1 = 5\\). Las demás no cumplen \\(a_{n+2} = a_n\\)."
            },
            {
              q: "Una sucesión verifica \\(a_n = n\\, a_{n-1}\\) y se sabe que \\(a_3 = 18\\). ¿Cuánto vale \\(a_0\\)?",
              options: ["\\(6\\)", "\\(1\\)", "\\(3\\)", "\\(9\\)"],
              answer: 2,
              explain: "Hacia atrás: \\(a_3 = 3a_2 \\Rightarrow a_2 = 6\\); \\(a_2 = 2a_1 \\Rightarrow a_1 = 3\\); \\(a_1 = 1 \\cdot a_0 \\Rightarrow a_0 = 3\\)."
            }
          ]
        },
        {
          id: "u2-1-5",
          code: "1.5",
          title: "Tipos de RR",
          summary: "Las RR se clasifican en <strong>lineales</strong> y <strong>no lineales</strong>. Las lineales tienen la forma \\(a_n = c_1 a_{n-1} + \\dots + c_k a_{n-k} + g(n)\\) y son <strong>homogéneas</strong> si \\(g(n) = 0\\) o <strong>no homogéneas</strong> si \\(g(n) \\neq 0\\). Las no lineales no se abordan en el curso.",
          keyPoints: [
            { term: "Lineal", text: "Los términos anteriores aparecen a la primera potencia, multiplicados por coeficientes constantes \\(c_i\\), sin productos entre ellos." },
            { term: "Homogénea", text: "\\(g(n) = 0\\): solo hay sumas de términos anteriores con coeficientes. Se subdivide en orden 1, orden 2 (raíces distintas o iguales del polinomio característico) y orden superior." },
            { term: "No homogénea", text: "\\(g(n) \\neq 0\\): aparece un término independiente que no involucra términos de la sucesión, por ejemplo \\(3^n\\), \\(n^2\\) o una constante." },
            { term: "No lineal", text: "Hay potencias, productos o cocientes de términos de la sucesión, como \\(a_n = \\frac{a_{n-1}}{a_{n-2}}\\) o \\(a_n = a_{n-1}^2\\). No se abordan en este curso." },
            { term: "Coeficiente del término más lejano", text: "En una RR lineal de orden \\(k\\) se exige \\(c_k \\neq 0\\); si no, el orden real sería menor." }
          ],
          formulas: [
            { label: "RR lineal de orden k", tex: "a_n = c_1 a_{n-1} + c_2 a_{n-2} + \\dots + c_k a_{n-k} + g(n)" }
          ],
          table: {
            title: "Clasificación de las RR",
            headers: ["Tipo", "Condición", "Ejemplo"],
            rows: [
              ["Lineal homogénea", "\\(g(n) = 0\\)", "\\(a_n = 3a_{n-1} - 2a_{n-2}\\)"],
              ["Lineal no homogénea", "\\(g(n) \\neq 0\\)", "\\(a_n = 2a_{n-1} + 3^n\\)"],
              ["No lineal", "potencias, productos o cocientes de términos", "\\(a_n = a_{n-1}/a_{n-2}\\)"]
            ]
          },
          example: {
            title: "Clasificar recurrencias",
            statement: "Clasificar e indicar el orden: (a) \\(a_n = 3a_{n-1} - 2a_{n-2}\\); (b) \\(a_n = 2a_{n-1} + 3^n\\); (c) \\(a_n = a_{n-1} + 3\\); (d) \\(a_n = \\frac{a_{n-1}}{a_{n-2}}\\).",
            steps: [
              "(a) Coeficientes constantes y \\(g(n) = 0\\): lineal homogénea de orden 2.",
              "(b) \\(g(n) = 3^n \\neq 0\\): lineal no homogénea de orden 1.",
              "(c) \\(g(n) = 3\\) (constante no nula): lineal no homogénea de orden 1.",
              "(d) Cociente entre términos de la sucesión: no lineal, de orden 2."
            ],
            result: "(a) lineal homogénea, orden 2; (b) y (c) lineales no homogéneas, orden 1; (d) no lineal, orden 2."
          },
          examTip: "Un término constante también hace no homogénea a la RR: \\(a_n = a_{n-1} + 3\\) tiene \\(g(n) = 3\\). Para identificar \\(g(n)\\), pasar todos los términos de la sucesión a un mismo lado: lo que queda del otro lado es \\(g(n)\\).",
          sources: ["U2 apunte recurrencias.pdf", "Relaciones de Recurrencia: Introducción", "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"],
          quiz: [
            {
              q: "La RR \\(A_n = 1{,}09\\,A_{n-1} + 15000\\) es:",
              options: ["Lineal homogénea de orden 1", "Lineal no homogénea de orden 1", "No lineal", "Lineal homogénea de orden 2"],
              answer: 1,
              explain: "Es lineal (coeficiente constante 1,09) y tiene término independiente \\(g(n) = 15000 \\neq 0\\): no homogénea, orden 1."
            },
            {
              q: "¿Cuál de las siguientes RR es lineal y homogénea?",
              options: ["\\(a_n = a_{n-1}^2\\)", "\\(a_n = a_{n-1} + n^2\\)", "\\(8a_n - 6a_{n-1} + a_{n-2} = 0\\)", "\\(a_n = a_{n-1}\\,a_{n-2}\\)"],
              answer: 2,
              explain: "Coeficientes constantes, términos a la primera potencia y sin término independiente. \\(a_{n-1}^2\\) y \\(a_{n-1}a_{n-2}\\) son no lineales; \\(n^2\\) es un \\(g(n) \\neq 0\\)."
            },
            {
              q: "En \\(a_n = 2a_{n-1} + 3^n\\), el término \\(g(n)\\) es:",
              options: ["\\(2\\)", "\\(3^n\\)", "\\(2a_{n-1}\\)", "\\(0\\)"],
              answer: 1,
              explain: "\\(g(n)\\) es el término que no involucra términos de la sucesión: \\(3^n\\)."
            }
          ]
        }
      ]
    },
    {
      id: "u2-s2",
      number: "2",
      title: "Resolución de Relaciones de Recurrencia",
      topics: [
        {
          id: "u2-2-1",
          code: "2.1",
          title: "Orden 1 lineal homogénea",
          summary: "Una RR \\(a_n = c\\,a_{n-1}\\) (\\(n \\geq 1\\)) con CI \\(a_0\\) tiene solución \\(a_n = \\alpha\\, c^n\\), donde \\(\\alpha = a_0\\). Cada término es el anterior multiplicado por \\(c\\): una progresión geométrica.",
          keyPoints: [
            { term: "Forma", text: "\\(a_n = c\\,a_{n-1}\\), \\(n \\geq 1\\), CI: \\(a_0\\)." },
            { term: "Solución general", text: "\\(a_n = \\alpha\\, c^n\\). Equivale a la raíz \\(r = c\\) de la ecuación característica \\(r - c = 0\\)." },
            { term: "Cálculo de α", text: "Se evalúa en \\(n = 0\\): \\(a_0 = \\alpha c^0 = \\alpha\\). Por lo tanto \\(\\alpha = a_0\\)." },
            { term: "Normalizar primero", text: "Si la RR viene como \\(10a_{n+1} + 4a_n = 0\\), \\(n \\geq 0\\), se baja el índice (\\(10a_n + 4a_{n-1} = 0\\), \\(n \\geq 1\\)) y se despeja \\(a_n = -\\frac{2}{5}a_{n-1}\\)." }
          ],
          formulas: [
            { label: "RR y solución", tex: "a_n = c\\,a_{n-1} \\;\\Rightarrow\\; a_n = \\alpha\\, c^n, \\qquad \\alpha = a_0" }
          ],
          example: {
            title: "Ejemplo del apunte",
            statement: "Resolver \\(10a_{n+1} + 4a_n = 0\\) para \\(n \\geq 0\\), con \\(a_0 = 3\\). Calcular \\(a_4\\).",
            steps: [
              "Normalización: \\(10a_n + 4a_{n-1} = 0\\), \\(n \\geq 1\\).",
              "Despeje: \\(10a_n = -4a_{n-1} \\Rightarrow a_n = -\\frac{2}{5}\\,a_{n-1}\\). Entonces \\(c = -\\frac{2}{5}\\).",
              "Ecuación característica: \\(r + \\frac{2}{5} = 0 \\Rightarrow r = -\\frac{2}{5}\\). Solución general: \\(a_n = \\alpha\\left(-\\frac{2}{5}\\right)^n\\).",
              "CI: \\(n = 0 \\Rightarrow \\alpha = a_0 = 3\\). Solución: \\(a_n = 3\\left(-\\frac{2}{5}\\right)^n\\).",
              "Comprobación: por la RR, \\(a_1 = -\\frac{2}{5} \\cdot 3 = -\\frac{6}{5}\\) y \\(a_2 = -\\frac{2}{5}\\cdot\\left(-\\frac{6}{5}\\right) = \\frac{12}{25}\\); por la fórmula, \\(a_2 = 3 \\cdot \\frac{4}{25} = \\frac{12}{25}\\).",
              "\\(a_4 = 3\\left(-\\frac{2}{5}\\right)^4 = 3 \\cdot \\frac{16}{625} = \\frac{48}{625}\\)."
            ],
            result: "\\(a_n = 3\\left(-\\frac{2}{5}\\right)^n\\), \\(a_4 = \\frac{48}{625}\\)."
          },
          examTip: "El error más común es no normalizar: en \\(2a_{n+1} - 3a_n = 0\\) la constante es \\(c = \\frac{3}{2}\\), no \\(3\\) ni \\(\\frac{2}{3}\\). Despejar siempre \\(a_n\\) (o \\(a_{n+1}\\)) antes de leer \\(c\\), y conservar el signo.",
          sources: ["U2 apunte recurrencias.pdf", "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"],
          quiz: [
            {
              q: "Resolver \\(a_n - \\frac{2}{3}a_{n-1} = 0\\), \\(n \\geq 1\\), \\(a_0 = -1\\). ¿Cuánto vale \\(a_3\\)?",
              options: ["\\(\\frac{8}{27}\\)", "\\(-\\frac{8}{27}\\)", "\\(-\\frac{2}{9}\\)", "\\(-\\frac{27}{8}\\)"],
              answer: 1,
              explain: "\\(a_n = \\frac{2}{3}a_{n-1}\\), así que \\(a_n = -\\left(\\frac{2}{3}\\right)^n\\) y \\(a_3 = -\\frac{8}{27}\\). Por la RR: \\(-1, -\\frac{2}{3}, -\\frac{4}{9}, -\\frac{8}{27}\\)."
            },
            {
              q: "La solución de \\(2a_{n+1} - 3a_n = 0\\), \\(n \\geq 0\\), \\(a_0 = -2\\), es:",
              options: ["\\(a_n = -2\\left(\\frac{2}{3}\\right)^n\\)", "\\(a_n = -2 \\cdot 3^n\\)", "\\(a_n = -2\\left(\\frac{3}{2}\\right)^n\\)", "\\(a_n = 2\\left(-\\frac{3}{2}\\right)^n\\)"],
              answer: 2,
              explain: "\\(a_{n+1} = \\frac{3}{2}a_n\\), entonces \\(c = \\frac{3}{2}\\) y \\(\\alpha = a_0 = -2\\). Control: \\(a_1 = -3\\) por la RR y por la fórmula."
            },
            {
              q: "Una población sigue una RR lineal homogénea de orden 1. En 2015 tenía 1500 individuos y en 2016, 1650. ¿Cuántos tendrá en 2017?",
              options: ["1800", "1815", "1795", "1965"],
              answer: 1,
              explain: "\\(c = \\frac{1650}{1500} = 1{,}1\\). Entonces \\(P_{2017} = 1{,}1 \\cdot 1650 = 1815\\). (1800 sería un crecimiento aditivo, que no es de la forma \\(a_n = c\\,a_{n-1}\\).)"
            }
          ]
        },
        {
          id: "u2-2-2a",
          code: "2.2 a",
          title: "Orden 2 · Raíces distintas",
          summary: "Para \\(a_n = c_1 a_{n-1} + c_2 a_{n-2}\\) se plantea el polinomio característico \\(P(r): r^2 - c_1 r - c_2 = 0\\). Si tiene dos raíces distintas \\(r_1 \\neq r_2\\), la solución es \\(a_n = \\alpha_1 r_1^n + \\alpha_2 r_2^n\\), y las constantes se hallan con las CI \\(a_0, a_1\\).",
          keyPoints: [
            { term: "Forma", text: "\\(a_n = c_1 a_{n-1} + c_2 a_{n-2}\\), \\(n \\geq 2\\), CI: \\(a_0, a_1\\)." },
            { term: "Polinomio característico", text: "\\(P(r): r^2 - c_1 r - c_2 = 0\\). Se pasan todos los términos a un lado y se reemplaza \\(a_{n-j}\\) por \\(r^{2-j}\\). Ojo con los signos de \\(c_1\\) y \\(c_2\\)." },
            { term: "Raíces (Bhaskara)", text: "\\(r_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\). Raíces distintas cuando el discriminante es positivo." },
            { term: "Sistema por CI", text: "\\(n = 0\\): \\(\\alpha_1 + \\alpha_2 = a_0\\) (siempre). \\(n = 1\\): \\(\\alpha_1 r_1 + \\alpha_2 r_2 = a_1\\)." },
            { term: "Control", text: "Calcular \\(a_2\\) (o \\(a_3\\)) con la RR y con la fórmula: deben coincidir." }
          ],
          formulas: [
            { label: "Polinomio característico", tex: "P(r): \\; r^2 - c_1 r - c_2 = 0" },
            { label: "Solución (raíces distintas)", tex: "a_n = \\alpha_1 r_1^n + \\alpha_2 r_2^n" },
            { label: "Sistema por CI", tex: "\\begin{cases} \\alpha_1 + \\alpha_2 = a_0 \\\\ \\alpha_1 r_1 + \\alpha_2 r_2 = a_1 \\end{cases}" }
          ],
          example: {
            title: "Resolución completa (guía Bergamini)",
            statement: "Resolver \\(a_{n+1} - 5a_n + 6a_{n-1} = 0\\), \\(n \\geq 1\\), con \\(a_0 = 0\\), \\(a_1 = 2\\).",
            steps: [
              "Normalización: \\(a_n - 5a_{n-1} + 6a_{n-2} = 0\\), es decir \\(a_n = 5a_{n-1} - 6a_{n-2}\\), \\(n \\geq 2\\) (\\(c_1 = 5\\), \\(c_2 = -6\\)).",
              "Polinomio característico: \\(P(r): r^2 - 5r + 6 = 0\\).",
              "Raíces: \\(r_{1,2} = \\frac{5 \\pm \\sqrt{25 - 24}}{2} = \\frac{5 \\pm 1}{2} \\Rightarrow r_1 = 3,\\ r_2 = 2\\). Distintas.",
              "Solución general: \\(a_n = \\alpha_1 3^n + \\alpha_2 2^n\\).",
              "CI: \\(n = 0\\): \\(\\alpha_1 + \\alpha_2 = 0\\) (1); \\(n = 1\\): \\(3\\alpha_1 + 2\\alpha_2 = 2\\) (2).",
              "De (1), \\(\\alpha_2 = -\\alpha_1\\). En (2): \\(3\\alpha_1 - 2\\alpha_1 = 2 \\Rightarrow \\alpha_1 = 2\\), \\(\\alpha_2 = -2\\).",
              "Solución: \\(a_n = 2 \\cdot 3^n - 2 \\cdot 2^n\\).",
              "Control: por la RR, \\(a_2 = 5 \\cdot 2 - 6 \\cdot 0 = 10\\) y \\(a_3 = 5 \\cdot 10 - 6 \\cdot 2 = 38\\); por la fórmula, \\(a_2 = 18 - 8 = 10\\) y \\(a_3 = 54 - 16 = 38\\)."
            ],
            result: "\\(a_n = 2 \\cdot 3^n - 2^{n+1}\\)."
          },
          examTip: "En el modelo de parcial aparece \\(8a_n - 6a_{n-1} + a_{n-2} = 0\\): el polinomio es \\(8r^2 - 6r + 1 = 0\\) (se puede usar Bhaskara sin dividir por 8). Puede ocurrir que una constante dé 0; no es un error si la verificación de \\(a_2\\) cierra.",
          sources: ["U2 apunte recurrencias.pdf", "Modelo parcial.pdf", "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"],
          quiz: [
            {
              q: "Modelo de parcial: \\(8a_n - 6a_{n-1} + a_{n-2} = 0\\), \\(n \\geq 2\\), con \\(a_0 = 30\\) y \\(a_1 = 15\\) (porcentajes). ¿Cuál es la solución?",
              options: ["\\(a_n = 30\\left(\\frac{1}{2}\\right)^n\\)", "\\(a_n = 15\\left(\\frac{1}{2}\\right)^n + 15\\left(\\frac{1}{4}\\right)^n\\)", "\\(a_n = 30\\left(\\frac{1}{4}\\right)^n\\)", "\\(a_n = 30 \\cdot 2^n - 15 \\cdot 4^n\\)"],
              answer: 0,
              explain: "\\(8r^2 - 6r + 1 = 0 \\Rightarrow r = \\frac{6 \\pm 2}{16}\\): \\(r_1 = \\frac{1}{2}\\), \\(r_2 = \\frac{1}{4}\\). Sistema: \\(\\alpha_1 + \\alpha_2 = 30\\), \\(\\frac{\\alpha_1}{2} + \\frac{\\alpha_2}{4} = 15\\) \\(\\Rightarrow \\alpha_1 = 30, \\alpha_2 = 0\\). Control: \\(a_2 = \\frac{6 \\cdot 15 - 30}{8} = 7{,}5 = \\frac{30}{4}\\)."
            },
            {
              q: "Con la solución anterior, ¿para cuántos valores de \\(n\\) el porcentaje \\(a_n\\) supera el 5%?",
              options: ["2", "3", "4", "Para infinitos"],
              answer: 1,
              explain: "\\(30/2^n > 5 \\iff 2^n < 6\\): vale para \\(n = 0, 1, 2\\) (\\(30\\), \\(15\\), \\(7{,}5\\)); en \\(n = 3\\) ya es \\(3{,}75\\)."
            },
            {
              q: "La proporción de equipos infectados por un virus cumple \\(a_n = \\frac{4}{3}a_{n-1} - \\frac{1}{3}a_{n-2}\\), con \\(a_0 = 0\\) y \\(a_1 = \\frac{1}{3}\\). ¿Cuánto vale \\(a_3\\)?",
              options: ["\\(\\frac{4}{9}\\)", "\\(\\frac{13}{27}\\)", "\\(\\frac{1}{2}\\)", "\\(\\frac{16}{27}\\)"],
              answer: 1,
              explain: "\\(3r^2 - 4r + 1 = 0 \\Rightarrow r = 1, \\frac{1}{3}\\); con las CI, \\(a_n = \\frac{1}{2} - \\frac{1}{2}\\left(\\frac{1}{3}\\right)^n\\), así que \\(a_3 = \\frac{1}{2} - \\frac{1}{54} = \\frac{13}{27}\\). Por la RR: \\(a_2 = \\frac{4}{9}\\), \\(a_3 = \\frac{16}{27} - \\frac{1}{9} = \\frac{13}{27}\\). Nunca supera el 50%."
            }
          ]
        },
        {
          id: "u2-2-2b",
          code: "2.2 b",
          title: "Orden 2 · Raíz doble",
          summary: "Si el polinomio característico \\(r^2 - c_1 r - c_2 = 0\\) tiene una raíz doble \\(r_1 = r_2 = r\\), la solución es \\(a_n = \\alpha_1 r^n + n\\,\\alpha_2 r^n\\). El factor \\(n\\) en el segundo término es lo que distingue este caso.",
          keyPoints: [
            { term: "Cuándo ocurre", text: "Discriminante nulo en Bhaskara: \\(b^2 - 4ac = 0\\), por ejemplo \\(r^2 - 2r + 1 = 0\\) o \\(r^2 - 4r + 4 = 0\\)." },
            { term: "Solución general", text: "\\(a_n = \\alpha_1 r^n + n\\,\\alpha_2 r^n\\). No sirve \\(\\alpha_1 r^n + \\alpha_2 r^n\\), porque es en realidad una sola constante y no alcanza para dos CI." },
            { term: "Sistema por CI", text: "\\(n = 0\\): \\(\\alpha_1 = a_0\\) (siempre). \\(n = 1\\): \\(\\alpha_1 r + \\alpha_2 r = a_1\\)." },
            { term: "Simplificar", text: "Si la RR tiene un factor común (\\(2a_n - 4a_{n-1} + 2a_{n-2} = 0\\)), dividir ambos miembros por él facilita los cálculos." }
          ],
          formulas: [
            { label: "Solución (raíz doble r)", tex: "a_n = \\alpha_1 r^n + n\\,\\alpha_2 r^n" },
            { label: "Sistema por CI", tex: "\\begin{cases} \\alpha_1 = a_0 \\\\ \\alpha_1 r + \\alpha_2 r = a_1 \\end{cases}" }
          ],
          example: {
            title: "Resolución completa (guía Bergamini)",
            statement: "Resolver \\(a_n = 4a_{n-1} - 4a_{n-2}\\), \\(n \\geq 2\\), con \\(a_0 = 6\\), \\(a_1 = 8\\).",
            steps: [
              "\\(c_1 = 4\\), \\(c_2 = -4\\). Polinomio característico: \\(P(r): r^2 - 4r + 4 = 0\\).",
              "Raíces: \\(r_{1,2} = \\frac{4 \\pm \\sqrt{16 - 16}}{2} = 2\\). Raíz doble \\(r = 2\\).",
              "Solución general: \\(a_n = \\alpha_1 2^n + n\\,\\alpha_2 2^n\\).",
              "CI: \\(n = 0\\): \\(\\alpha_1 = 6\\). \\(n = 1\\): \\(2\\alpha_1 + 2\\alpha_2 = 8 \\Rightarrow 12 + 2\\alpha_2 = 8 \\Rightarrow \\alpha_2 = -2\\).",
              "Solución: \\(a_n = 6 \\cdot 2^n - 2n \\cdot 2^n = (6 - 2n)\\,2^n\\).",
              "Control: por la RR, \\(a_2 = 4 \\cdot 8 - 4 \\cdot 6 = 8\\), \\(a_3 = 4 \\cdot 8 - 4 \\cdot 8 = 0\\); por la fórmula, \\(a_2 = (6-4) \\cdot 4 = 8\\), \\(a_3 = (6-6) \\cdot 8 = 0\\)."
            ],
            result: "\\(a_n = (6 - 2n)\\,2^n\\)."
          },
          examTip: "Si al aplicar Bhaskara el discriminante da 0, escribir de inmediato el término con \\(n\\): \\(n\\,\\alpha_2 r^n\\). Olvidarlo lleva a un sistema incompatible o a una solución que no verifica \\(a_1\\).",
          sources: ["U2 apunte recurrencias.pdf", "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"],
          quiz: [
            {
              q: "Resolver \\(a_n = 2a_{n-1} - a_{n-2}\\), \\(n \\geq 2\\), con \\(a_0 = 1\\), \\(a_1 = 2\\).",
              options: ["\\(a_n = 2^n\\)", "\\(a_n = 1 + n\\)", "\\(a_n = 1 + 2n\\)", "\\(a_n = 2 - n\\)"],
              answer: 1,
              explain: "\\(r^2 - 2r + 1 = 0 \\Rightarrow r = 1\\) doble. \\(\\alpha_1 = 1\\), \\(\\alpha_1 + \\alpha_2 = 2 \\Rightarrow \\alpha_2 = 1\\). \\(a_n = 1 + n\\). Control: \\(a_2 = 2 \\cdot 2 - 1 = 3 = 1 + 2\\)."
            },
            {
              q: "Ejemplo del apunte: \\(2a_n - 4a_{n-1} + 2a_{n-2} = 0\\), \\(a_0 = 11\\), \\(a_1 = 7\\), cuya solución es \\(a_n = 11 - 4n\\). ¿Cuánto vale \\(a_4\\)?",
              options: ["\\(-1\\)", "\\(-5\\)", "\\(5\\)", "\\(-9\\)"],
              answer: 1,
              explain: "\\(a_4 = 11 - 16 = -5\\). Por la RR (\\(a_n = 2a_{n-1} - a_{n-2}\\)): \\(11, 7, 3, -1, -5\\)."
            },
            {
              q: "Si \\(P(r)\\) tiene raíz doble \\(r = 3\\), la solución general es:",
              options: ["\\(a_n = (\\alpha_1 + \\alpha_2)\\,3^n\\)", "\\(a_n = \\alpha_1 3^n + \\alpha_2 (-3)^n\\)", "\\(a_n = \\alpha_1 3^n + n\\,\\alpha_2 3^n\\)", "\\(a_n = \\alpha_1 3^n + \\alpha_2 n^3\\)"],
              answer: 2,
              explain: "Con raíz doble, el segundo término lleva el factor \\(n\\). La primera opción equivale a una única constante y no permite satisfacer dos CI arbitrarias."
            }
          ]
        },
        {
          id: "u2-2-3",
          code: "2.3",
          title: "Orden superior lineal homogénea",
          summary: "Para \\(a_n = c_1 a_{n-1} + \\dots + c_k a_{n-k}\\) con \\(k > 2\\), el polinomio característico es \\(P(r) = r^k - c_1 r^{k-1} - \\dots - c_k = 0\\). Con raíces \\(r_1, \\dots, r_k\\), la solución es \\(a_n = \\alpha_1 r_1^n + \\dots + \\alpha_k r_k^n\\) y las \\(k\\) constantes salen de un sistema de \\(k\\) ecuaciones con las CI.",
          keyPoints: [
            { term: "Forma", text: "\\(a_n = c_1 a_{n-1} + \\dots + c_k a_{n-k}\\), \\(n \\geq k\\), CI: \\(a_0, a_1, \\dots, a_{k-1}\\)." },
            { term: "Dificultad 1: raíces", text: "Factorizar \\(P(r)\\) con el método de Ruffini hasta llegar a un polinomio de grado 2, al que se le aplica la resolvente (Bhaskara). Como candidatos a raíz se prueban los divisores del término independiente." },
            { term: "Dificultad 2: sistema", text: "El sistema de \\(k \\times k\\) es cuadrado: conviene resolverlo con Gauss-Jordan, regla de Cramer o matriz inversa, en lugar de sustitución." },
            { term: "Generalización", text: "Es la extensión directa del caso de orden 2 con raíces distintas: un término \\(\\alpha_i r_i^n\\) por cada raíz." }
          ],
          formulas: [
            { label: "Polinomio característico", tex: "P(r): \\; r^k - c_1 r^{k-1} - c_2 r^{k-2} - \\dots - c_k = 0" },
            { label: "Solución general", tex: "a_n = \\alpha_1 r_1^n + \\alpha_2 r_2^n + \\dots + \\alpha_k r_k^n" }
          ],
          table: {
            title: "Ruffini para \\(r^3 - 2r^2 - r + 2\\) con la raíz \\(r = 1\\)",
            headers: ["", "\\(r^3\\)", "\\(r^2\\)", "\\(r\\)", "indep."],
            rows: [
              ["Coeficientes", "1", "-2", "-1", "2"],
              ["\\(r = 1\\)", "", "1", "-1", "-2"],
              ["Resultado", "1", "-1", "-2", "0 (resto)"]
            ]
          },
          example: {
            title: "Orden 3 con Ruffini",
            statement: "Resolver \\(a_n = 2a_{n-1} + a_{n-2} - 2a_{n-3}\\), \\(n \\geq 3\\), con \\(a_0 = 2\\), \\(a_1 = 5\\), \\(a_2 = 5\\).",
            steps: [
              "\\(P(r): r^3 - 2r^2 - r + 2 = 0\\).",
              "Ruffini con \\(r = 1\\) (ver tabla): resto 0, cociente \\(r^2 - r - 2\\). Entonces \\(P(r) = (r - 1)(r^2 - r - 2)\\).",
              "Bhaskara en el cociente: \\(r = \\frac{1 \\pm \\sqrt{1 + 8}}{2} = \\frac{1 \\pm 3}{2} \\Rightarrow r = 2,\\ r = -1\\). Raíces: \\(1, 2, -1\\).",
              "Solución general: \\(a_n = \\alpha_1 \\cdot 1^n + \\alpha_2 2^n + \\alpha_3 (-1)^n\\).",
              "CI: \\(n = 0\\): \\(\\alpha_1 + \\alpha_2 + \\alpha_3 = 2\\); \\(n = 1\\): \\(\\alpha_1 + 2\\alpha_2 - \\alpha_3 = 5\\); \\(n = 2\\): \\(\\alpha_1 + 4\\alpha_2 + \\alpha_3 = 5\\).",
              "Tercera menos primera: \\(3\\alpha_2 = 3 \\Rightarrow \\alpha_2 = 1\\). Primera más segunda: \\(2\\alpha_1 + 3\\alpha_2 = 7 \\Rightarrow \\alpha_1 = 2\\). Luego \\(\\alpha_3 = 2 - 2 - 1 = -1\\).",
              "Solución: \\(a_n = 2 + 2^n - (-1)^n\\).",
              "Control: por la RR, \\(a_3 = 2 \\cdot 5 + 5 - 2 \\cdot 2 = 11\\); por la fórmula, \\(a_3 = 2 + 8 + 1 = 11\\). También \\(a_4 = 17\\) por ambos caminos."
            ],
            result: "\\(a_n = 2 + 2^n - (-1)^n\\)."
          },
          examTip: "Al armar \\(P(r)\\), todos los coeficientes de la RR cambian de signo al pasar al primer miembro: \\(a_n = 2a_{n-1} + a_{n-2} - 2a_{n-3}\\) da \\(r^3 - 2r^2 - r + 2\\). Verificar el resto 0 de Ruffini antes de seguir.",
          sources: ["U2 apunte recurrencias.pdf"],
          quiz: [
            {
              q: "¿Cuál es el polinomio característico de \\(a_n = 6a_{n-1} - 11a_{n-2} + 6a_{n-3}\\)?",
              options: ["\\(r^3 + 6r^2 - 11r + 6\\)", "\\(r^3 - 6r^2 + 11r - 6\\)", "\\(6r^2 - 11r + 6\\)", "\\(r^3 - 6r^2 - 11r - 6\\)"],
              answer: 1,
              explain: "\\(P(r) = r^3 - c_1 r^2 - c_2 r - c_3\\) con \\(c_1 = 6\\), \\(c_2 = -11\\), \\(c_3 = 6\\): \\(r^3 - 6r^2 + 11r - 6\\). Se factoriza como \\((r-1)(r-2)(r-3)\\)."
            },
            {
              q: "Para \\(a_n = 6a_{n-1} - 11a_{n-2} + 6a_{n-3}\\) con \\(a_0 = 3\\), \\(a_1 = 6\\), \\(a_2 = 14\\), la solución es \\(a_n = 1 + 2^n + 3^n\\). ¿Cuánto vale \\(a_3\\)?",
              options: ["\\(30\\)", "\\(34\\)", "\\(36\\)", "\\(42\\)"],
              answer: 2,
              explain: "Por la fórmula: \\(1 + 8 + 27 = 36\\). Por la RR: \\(6 \\cdot 14 - 11 \\cdot 6 + 6 \\cdot 3 = 84 - 66 + 18 = 36\\)."
            },
            {
              q: "Según el apunte, ¿qué método conviene para el sistema de las constantes en una RR de orden 3?",
              options: ["Sustitución, como en orden 2", "Gauss-Jordan, regla de Cramer o matriz inversa", "Ruffini", "Bhaskara"],
              answer: 1,
              explain: "El sistema es cuadrado (3 × 3), por lo que se recomiendan Gauss-Jordan, Cramer o matriz inversa. Ruffini y Bhaskara sirven para hallar las raíces, no para el sistema."
            }
          ]
        },
        {
          id: "u2-2-4",
          code: "2.4",
          title: "RR lineales no homogéneas",
          summary: "Una RR \\(a_n = c_1 a_{n-1} + \\dots + c_k a_{n-k} + g(n)\\) con \\(g(n) \\neq 0\\) se resuelve como \\(a_n = a_n^{(h)} + a_n^{(p)}\\): la solución del homogéneo asociado más una solución particular con la misma forma funcional que \\(g(n)\\). Las constantes \\(\\alpha_i\\) se calculan al final, con las CI aplicadas a la solución completa.",
          keyPoints: [
            { term: "Homogéneo asociado", text: "Se elimina \\(g(n)\\) y se resuelve como en 2.1 a 2.3, dejando las \\(\\alpha_i\\) sin calcular." },
            { term: "Solución particular", text: "Se propone una sucesión con la forma de \\(g(n)\\) y constantes a determinar (por ejemplo \\(A \\cdot 3^n\\) si \\(g(n) = 3^n\\)); se reemplaza en la RR no homogénea y se despejan las constantes." },
            { term: "Orden de los pasos", text: "1) \\(a_n^{(h)}\\) con \\(\\alpha_i\\) libres; 2) \\(a_n^{(p)}\\); 3) \\(a_n = a_n^{(h)} + a_n^{(p)}\\); 4) recién ahora aplicar las CI." },
            { term: "Caso especial", text: "Si la forma propuesta ya es solución del homogéneo, el reemplazo da un absurdo (por ejemplo \\(0 = 3\\)): se multiplica la propuesta por \\(n\\)." }
          ],
          formulas: [
            { label: "Estructura de la solución", tex: "a_n = a_n^{(h)} + a_n^{(p)}" }
          ],
          table: {
            title: "Forma de la solución particular según g(n)",
            headers: ["\\(g(n)\\)", "Propuesta \\(a_n^{(p)}\\)"],
            rows: [
              ["constante \\(c\\)", "\\(A\\)"],
              ["polinomio de grado 1, p. ej. \\(n\\)", "\\(An + B\\)"],
              ["polinomio de grado 2, p. ej. \\(n^2\\)", "\\(An^2 + Bn + C\\)"],
              ["\\(c \\cdot d^n\\)", "\\(A \\cdot d^n\\)"]
            ]
          },
          example: {
            title: "Ejemplo del apunte",
            statement: "Resolver \\(a_n = 2a_{n-1} + 3^n\\), con \\(a_0 = 1\\).",
            steps: [
              "Homogéneo asociado: \\(a_n = 2a_{n-1}\\) (orden 1, \\(r = 2\\)) \\(\\Rightarrow a_n^{(h)} = \\alpha\\, 2^n\\).",
              "Particular: \\(g(n) = 3^n\\), se propone \\(a_n^{(p)} = A \\cdot 3^n\\), con \\(a_{n-1}^{(p)} = A \\cdot 3^{n-1}\\).",
              "Reemplazo: \\(A \\cdot 3^n = 2A \\cdot 3^{n-1} + 3^n\\). Dividiendo por \\(3^{n-1}\\): \\(3A = 2A + 3 \\Rightarrow A = 3\\). Así \\(a_n^{(p)} = 3 \\cdot 3^n = 3^{n+1}\\).",
              "Solución general: \\(a_n = \\alpha\\, 2^n + 3^{n+1}\\).",
              "CI (\\(n = 0\\)): \\(1 = \\alpha + 3 \\Rightarrow \\alpha = -2\\).",
              "Solución: \\(a_n = -2 \\cdot 2^n + 3^{n+1} = -2^{n+1} + 3^{n+1}\\).",
              "Control: por la RR, \\(a_1 = 2 + 3 = 5\\), \\(a_2 = 10 + 9 = 19\\); por la fórmula, \\(a_1 = -4 + 9 = 5\\), \\(a_2 = -8 + 27 = 19\\)."
            ],
            result: "\\(a_n = 3^{n+1} - 2^{n+1}\\)."
          },
          examTip: "Trampa típica: calcular \\(\\alpha\\) con las CI aplicadas solo a \\(a_n^{(h)}\\). Las CI se aplican a la solución completa \\(a_n^{(h)} + a_n^{(p)}\\). Y si \\(g(n)\\) coincide en forma con la homogénea (como en \\(a_n = a_{n-1} + 3\\), donde \\(r = 1\\)), proponer \\(An\\) en lugar de \\(A\\).",
          sources: ["U2 apunte recurrencias.pdf", "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"],
          quiz: [
            {
              q: "Para \\(a_n - 3a_{n-1} = 5 \\cdot 7^n\\) se propone \\(a_n^{(p)} = A \\cdot 7^n\\). ¿Cuánto vale \\(A\\)?",
              options: ["\\(\\frac{5}{4}\\)", "\\(\\frac{35}{4}\\)", "\\(\\frac{5}{7}\\)", "\\(\\frac{35}{10}\\)"],
              answer: 1,
              explain: "\\(A \\cdot 7^n - 3A \\cdot 7^{n-1} = 5 \\cdot 7^n\\); dividiendo por \\(7^{n-1}\\): \\(7A - 3A = 35 \\Rightarrow A = \\frac{35}{4}\\). Con \\(a_0 = 2\\): \\(a_n = -\\frac{27}{4}3^n + \\frac{35}{4}7^n\\), y \\(a_1 = 41\\) por ambos caminos."
            },
            {
              q: "Resolver \\(a_n = a_{n-1} + 3\\), \\(a_0 = 1\\).",
              options: ["\\(a_n = 1 + 3n\\)", "\\(a_n = 3^n\\)", "\\(a_n = 4 - 3n\\)", "\\(a_n = 1 + 3^n\\)"],
              answer: 0,
              explain: "\\(a_n^{(h)} = \\alpha \\cdot 1^n = \\alpha\\). Proponer \\(A\\) da \\(A = A + 3\\) (absurdo), así que se propone \\(An\\): \\(An = A(n-1) + 3 \\Rightarrow A = 3\\). Con \\(a_0 = 1\\): \\(a_n = 1 + 3n\\) (1, 4, 7, …)."
            },
            {
              q: "Un virus infecta 1 equipo el día 1; cada equipo infectado contagia a otros 3 por día y además se copia el virus en 1 equipo nuevo por día: \\(a_n = 4a_{n-1} + 1\\), \\(a_1 = 1\\). ¿Cuántos equipos infectados hay el día 5?",
              options: ["\\(256\\)", "\\(341\\)", "\\(85\\)", "\\(1023\\)"],
              answer: 1,
              explain: "Por la RR: \\(1, 5, 21, 85, 341\\). Resolviendo: \\(A = 4A + 1 \\Rightarrow A = -\\frac{1}{3}\\), \\(a_n = \\alpha 4^n - \\frac{1}{3}\\) con \\(a_1 = 1 \\Rightarrow \\alpha = \\frac{1}{3}\\): \\(a_n = \\frac{4^n - 1}{3}\\), \\(a_5 = \\frac{1023}{3} = 341\\)."
            }
          ]
        }
      ]
    },
    {
      id: "u2-s3",
      number: "3",
      title: "Aplicaciones de Interés",
      topics: [
        {
          id: "u2-3-1",
          code: "3.1",
          title: "Modelos de crecimiento e interés",
          summary: "Con una tasa de crecimiento \\(t\\) por período y una cantidad inicial \\(P_0\\), la cantidad en el período siguiente es \\(P_n = P_{n-1} + P_{n-1}t = (1+t)P_{n-1}\\): una RR lineal homogénea de orden 1 con solución \\(P_n = P_0(1+t)^n\\). El interés compuesto es el caso \\(c_n = (1+i)c_{n-1}\\), \\(c_n = c_0(1+i)^n\\).",
          keyPoints: [
            { term: "Modelo", text: "\\(P_n = (1+t)\\,P_{n-1}\\), CI: \\(P_0\\). Es el caso 2.1 con \\(c = 1 + t\\) y \\(\\alpha = P_0\\)." },
            { term: "Interés compuesto", text: "Capital prestado \\(c_0\\), interés anual \\(i\\): \\(c_n = (1+i)\\,c_{n-1}\\), solución \\(c_n = c_0(1+i)^n\\). Se usa para calcular cuotas de préstamos." },
            { term: "Tasa en porcentaje", text: "Un crecimiento del 25% corresponde a \\(t = 0{,}25\\), es decir, multiplicar por \\(1{,}25\\) en cada período." },
            { term: "Con aportes o cuotas fijas", text: "Si además se suma o resta un monto fijo por período (\\(a_n = 1{,}08\\,a_{n-1} - 300\\)), la RR pasa a ser no homogénea (ver 2.4)." }
          ],
          formulas: [
            { label: "Crecimiento", tex: "P_n = (1+t)\\,P_{n-1} \\;\\Rightarrow\\; P_n = P_0 (1+t)^n" },
            { label: "Interés compuesto", tex: "c_n = (1+i)\\,c_{n-1} \\;\\Rightarrow\\; c_n = c_0 (1+i)^n" }
          ],
          example: {
            title: "Ingresos que crecen un porcentaje fijo (guía Bergamini)",
            statement: "Una empresa de catering ingresa $11000 en su primer mes (enero). Se predice que los ingresos crecerán un 23% cada mes. Plantear la RR con sus CI, resolverla y calcular los ingresos de marzo.",
            steps: [
              "Sea \\(P_n\\) el ingreso del mes \\(n\\), con \\(n = 0\\) para enero. CI: \\(P_0 = 11000\\).",
              "Cada mes: \\(P_n = P_{n-1} + 0{,}23\\,P_{n-1} = 1{,}23\\,P_{n-1}\\), \\(n \\geq 1\\). RR lineal homogénea de orden 1.",
              "Ecuación característica: \\(r - 1{,}23 = 0 \\Rightarrow r = 1{,}23\\). Solución: \\(P_n = \\alpha\\,(1{,}23)^n\\) con \\(\\alpha = P_0 = 11000\\).",
              "Marzo corresponde a \\(n = 2\\): \\(P_2 = 11000 \\cdot 1{,}23^2 = 11000 \\cdot 1{,}5129 = 16641{,}9\\).",
              "Control con la RR: \\(P_1 = 1{,}23 \\cdot 11000 = 13530\\); \\(P_2 = 1{,}23 \\cdot 13530 = 16641{,}9\\)."
            ],
            result: "\\(P_n = 11000 \\cdot (1{,}23)^n\\); en marzo, $16641,90."
          },
          examTip: "Definir con claridad qué período corresponde a \\(n = 0\\): si enero es \\(n = 0\\), marzo es \\(n = 2\\). Un desfase en el índice cambia el exponente y el resultado.",
          sources: ["U2 apunte recurrencias.pdf", "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"],
          quiz: [
            {
              q: "Un sitio web tiene 1000 usuarios y la cantidad aumenta un 25% por día. ¿Cuántos usuarios tendrá a los 2 días?",
              options: ["\\(1500\\)", "\\(1562{,}5\\)", "\\(1250\\)", "\\(1953{,}125\\)"],
              answer: 1,
              explain: "\\(U_n = 1{,}25\\,U_{n-1}\\), \\(U_0 = 1000 \\Rightarrow U_n = 1000 \\cdot 1{,}25^n\\). \\(U_2 = 1000 \\cdot 1{,}5625 = 1562{,}5\\). (1500 correspondería a sumar 25% del valor inicial cada día.)"
            },
            {
              q: "Un capital \\(c_0 = 100000\\) se presta al 10% anual con interés compuesto. ¿Cuánto vale \\(c_3\\)?",
              options: ["\\(130000\\)", "\\(133100\\)", "\\(121000\\)", "\\(110000\\)"],
              answer: 1,
              explain: "\\(c_3 = 100000 \\cdot 1{,}1^3 = 100000 \\cdot 1{,}331 = 133100\\)."
            },
            {
              q: "Un préstamo de $2500 se paga con cuotas fijas de $300 por mes y un interés mensual del 8%. Si \\(a_n\\) es lo adeudado en el mes \\(n\\), ¿qué RR lo modela?",
              options: ["\\(a_n = 1{,}08\\,a_{n-1}\\)", "\\(a_n = 1{,}08\\,a_{n-1} - 300\\)", "\\(a_n = a_{n-1} - 300\\)", "\\(a_n = 0{,}08\\,a_{n-1} - 300\\)"],
              answer: 1,
              explain: "La deuda crece un 8% (\\(\\times 1{,}08\\)) y se descuenta la cuota: \\(a_n = 1{,}08\\,a_{n-1} - 300\\), \\(a_0 = 2500\\). Es no homogénea; por ejemplo \\(a_1 = 2700 - 300 = 2400\\)."
            }
          ]
        },
        {
          id: "u2-3-2",
          code: "3.2",
          title: "Geometría fractal: Sierpinski",
          summary: "Un <strong>fractal</strong> es un objeto geométrico en el que una misma estructura se repite a diferentes escalas (autosimilitud). El triángulo de Sierpinski se construye por un proceso iterativo descrito con RR de orden 1: la cantidad de triángulos \\(N_n = 3N_{n-1}\\) y el área restante \\(A_n = \\frac{3}{4}A_{n-1}\\).",
          keyPoints: [
            { term: "Construcción", text: "Iteración 0: triángulo equilátero sólido. En cada iteración se unen los puntos medios de los lados de cada triángulo y se elimina el triángulo central invertido; quedan 3 triángulos más chicos por cada uno." },
            { term: "Cantidad de triángulos", text: "\\(N_n = 3N_{n-1}\\), CI \\(N_0 = 1\\). RR lineal homogénea de orden 1: \\(N_n = 3^n\\)." },
            { term: "Área restante", text: "El triángulo eliminado tiene \\(\\frac{1}{4}\\) del área: queda \\(\\frac{3}{4}\\) del área anterior. \\(A_n = \\frac{3}{4}A_{n-1}\\), \\(A_0 = A\\), con solución \\(A_n = A\\left(\\frac{3}{4}\\right)^n\\)." },
            { term: "Resultado paradójico", text: "Cuando \\(n \\to \\infty\\), el número de triángulos tiende a infinito mientras el área tiende a cero." },
            { term: "Fractales y recurrencias", text: "Mandelbrot, Cantor, Julia y Sierpinski se generan mediante procesos iterativos que son, esencialmente, relaciones de recurrencia. La dimensión de un fractal en general no es entera." }
          ],
          formulas: [
            { label: "Triángulos", tex: "N_n = 3N_{n-1},\\; N_0 = 1 \\;\\Rightarrow\\; N_n = 3^n" },
            { label: "Área", tex: "A_n = \\tfrac{3}{4}A_{n-1},\\; A_0 = A \\;\\Rightarrow\\; A_n = A\\left(\\tfrac{3}{4}\\right)^n" }
          ],
          table: {
            title: "Primeras iteraciones (área inicial A = 16)",
            headers: ["Iteración \\(n\\)", "\\(N_n\\)", "\\(A_n\\)"],
            rows: [
              ["0", "1", "16"],
              ["1", "3", "12"],
              ["2", "9", "9"],
              ["3", "27", "6,75"]
            ]
          },
          example: {
            title: "Sierpinski con área inicial 16 cm²",
            statement: "Se parte de un triángulo equilátero de área \\(16\\ \\text{cm}^2\\). Hallar la cantidad de triángulos y el área restante en la iteración 3.",
            steps: [
              "Triángulos: \\(N_n = 3N_{n-1}\\), \\(N_0 = 1\\). Es orden 1 con \\(c = 3\\), \\(\\alpha = N_0 = 1\\): \\(N_n = 3^n\\), así que \\(N_3 = 27\\).",
              "Área: \\(A_n = \\frac{3}{4}A_{n-1}\\), \\(A_0 = 16\\). Orden 1 con \\(c = \\frac{3}{4}\\), \\(\\alpha = 16\\): \\(A_n = 16\\left(\\frac{3}{4}\\right)^n\\).",
              "\\(A_3 = 16 \\cdot \\frac{27}{64} = \\frac{27}{4} = 6{,}75\\ \\text{cm}^2\\).",
              "Control con la RR: \\(A_1 = 12\\), \\(A_2 = 9\\), \\(A_3 = \\frac{3}{4} \\cdot 9 = 6{,}75\\).",
              "Cada triángulo de la iteración 3 tiene área \\(\\frac{A_3}{N_3} = \\frac{6{,}75}{27} = 0{,}25 = \\frac{16}{4^3}\\)."
            ],
            result: "\\(N_3 = 27\\) triángulos; área restante \\(6{,}75\\ \\text{cm}^2\\)."
          },
          examTip: "No confundir la fracción que se elimina (\\(\\frac{1}{4}\\)) con la que queda (\\(\\frac{3}{4}\\)): la RR del área usa \\(\\frac{3}{4}\\). Ambas recurrencias son lineales homogéneas de orden 1 y se resuelven como en 2.1.",
          sources: ["U2 apunte recurrencias.pdf"],
          quiz: [
            {
              q: "¿Cuántos triángulos sólidos tiene el triángulo de Sierpinski en la iteración 4?",
              options: ["\\(12\\)", "\\(64\\)", "\\(81\\)", "\\(243\\)"],
              answer: 2,
              explain: "\\(N_n = 3^n\\), así que \\(N_4 = 3^4 = 81\\)."
            },
            {
              q: "Si el área inicial es \\(A = 64\\), ¿cuál es el área restante en la iteración 2?",
              options: ["\\(48\\)", "\\(36\\)", "\\(16\\)", "\\(4\\)"],
              answer: 1,
              explain: "\\(A_2 = 64\\left(\\frac{3}{4}\\right)^2 = 64 \\cdot \\frac{9}{16} = 36\\). (16 sería el área de lo que se eliminó en la primera iteración.)"
            },
            {
              q: "Cuando \\(n \\to \\infty\\), en el triángulo de Sierpinski:",
              options: [
                "El número de triángulos y el área tienden a infinito",
                "El número de triángulos tiende a infinito y el área tiende a cero",
                "El número de triángulos se estabiliza y el área tiende a cero",
                "El área tiende a \\(\\frac{3}{4}A\\)"
              ],
              answer: 1,
              explain: "\\(3^n \\to \\infty\\) y \\(\\left(\\frac{3}{4}\\right)^n \\to 0\\): es el comportamiento paradójico que señala el apunte."
            }
          ]
        }
      ]
    }
  ]
});
