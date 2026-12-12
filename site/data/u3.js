window.COURSE_UNITS = window.COURSE_UNITS || [];
window.COURSE_UNITS.push({
  id: "u3",
  number: 3,
  title: "Aritmética Entera",
  source: "U3 apunte aritmetica entera.pdf",
  sections: [
    {
      id: "u3-s1",
      number: "1",
      title: "Divisibilidad Entera",
      topics: [
        {
          id: "u3-1-1",
          code: "1.1",
          title: "Divisibilidad Entera",
          summary:
            "Un entero \\(a\\) divide enteramente a otro entero \\(b\\) cuando \\(b\\) se obtiene multiplicando a \\(a\\) por algún entero \\(c\\). Es la noción base de toda la unidad: restos, MCD, primos y congruencias se apoyan en ella.",
          keyPoints: [
            { term: "Definición", text: "Sean \\(a, b \\in \\mathbb{Z}\\): \\(a \\mid b \\iff \\exists c \\in \\mathbb{Z} \\,/\\, b = c \\cdot a\\). Se lee «\\(a\\) divide a \\(b\\)»." },
            { term: "Ejemplo del apunte", text: "\\(3 \\mid 12\\) porque existe \\(c = 4 \\in \\mathbb{Z}\\) con \\(12 = 4 \\cdot 3\\)." },
            { term: "El testigo \\(c\\)", text: "Para probar \\(a \\mid b\\) alcanza con exhibir el entero \\(c\\). Si el cociente \\(b / a\\) no es entero, no existe tal \\(c\\) y \\(a \\nmid b\\)." },
            { term: "No confundir", text: "\\(a \\mid b\\) es una <strong>afirmación</strong> (verdadera o falsa), no una operación: no es lo mismo que la fracción \\(a / b\\)." }
          ],
          formulas: [{ label: "Divisibilidad entera", tex: "a \\mid b \\iff \\exists c \\in \\mathbb{Z} \\,/\\, b = c \\cdot a" }],
          example: {
            title: "Decidir divisibilidad",
            statement: "Determinar si \\(7 \\mid 91\\) y si \\(7 \\mid 100\\).",
            steps: [
              "\\(91 / 7 = 13\\), que es entero. Entonces existe \\(c = 13 \\in \\mathbb{Z}\\) tal que \\(91 = 13 \\cdot 7\\).",
              "Por definición, \\(7 \\mid 91\\).",
              "\\(100 / 7 = 14{,}28\\ldots\\), que no es entero: no existe \\(c \\in \\mathbb{Z}\\) con \\(100 = c \\cdot 7\\) (pues \\(14 \\cdot 7 = 98\\) y \\(15 \\cdot 7 = 105\\)).",
              "Por lo tanto, \\(7 \\nmid 100\\)."
            ],
            result: "\\(7 \\mid 91\\) (con \\(c = 13\\)); \\(7 \\nmid 100\\)."
          },
          examTip:
            "En las definiciones de final se pide la forma simbólica completa: \\(a \\mid b \\iff \\exists c \\in \\mathbb{Z} / b = c \\cdot a\\). Un error frecuente es invertir los roles y escribir \\(a = c \\cdot b\\).",
          sources: ["U3 apunte aritmetica entera.pdf"],
          quiz: [
            {
              q: "¿Cuál es la definición correcta de \\(a \\mid b\\) para \\(a, b \\in \\mathbb{Z}\\)?",
              options: [
                "\\(\\exists c \\in \\mathbb{Z} / a = c \\cdot b\\)",
                "\\(\\exists c \\in \\mathbb{Z} / b = c \\cdot a\\)",
                "\\(a / b\\) es un número entero",
                "\\(a < b\\) y \\(b - a\\) es par"
              ],
              answer: 1,
              explain: "\\(a\\) divide a \\(b\\) cuando \\(b\\) es un múltiplo entero de \\(a\\): \\(b = c \\cdot a\\) con \\(c \\in \\mathbb{Z}\\)."
            },
            {
              q: "¿Qué valor de \\(c\\) prueba que \\(13 \\mid 247\\)?",
              options: ["\\(c = 17\\)", "\\(c = 18\\)", "\\(c = 19\\)", "No existe: \\(13 \\nmid 247\\)"],
              answer: 2,
              explain: "\\(19 \\cdot 13 = 247\\), así que \\(c = 19 \\in \\mathbb{Z}\\) verifica \\(247 = c \\cdot 13\\)."
            },
            {
              q: "¿Cuál de las siguientes afirmaciones es verdadera?",
              options: ["\\(6 \\mid 15\\)", "\\(8 \\mid 4\\)", "\\(5 \\mid 35\\)", "\\(9 \\mid 30\\)"],
              answer: 2,
              explain: "\\(35 = 7 \\cdot 5\\). En los otros casos el cociente no es entero: \\(15/6 = 2{,}5\\), \\(4/8 = 0{,}5\\), \\(30/9 = 3{,}33\\ldots\\)"
            }
          ]
        },
        {
          id: "u3-1-2",
          code: "1.2",
          title: "Algoritmo de la División Entera",
          summary:
            "Al dividir \\(b\\) por \\(a\\) existen un único cociente \\(q\\) y un único resto \\(r_a(b)\\) tales que \\(b = q \\cdot a + r_a(b)\\) con \\(0 \\le r_a(b) < a\\). El resto puede obtenerse con calculadora a partir de la parte decimal del cociente.",
          keyPoints: [
            { term: "Existencia del cociente", text: "Para \\(a, b \\in \\mathbb{N}\\) existe \\(q \\in \\mathbb{Z}\\) con \\(q \\cdot a \\le b < (q+1) \\cdot a\\): \\(b\\) queda entre dos múltiplos consecutivos de \\(a\\)." },
            { term: "Resto", text: "\\(r_a(b) = b - q \\cdot a\\) es «lo que sobra» después del múltiplo \\(q \\cdot a\\); por eso \\(0 \\le r_a(b) < a\\)." },
            { term: "Unicidad", text: "\\(q\\) y \\(r_a(b)\\) son los <strong>únicos</strong> enteros que cumplen a la vez \\(b = q \\cdot a + r_a(b)\\) y \\(0 \\le r_a(b) < a\\)." },
            { term: "Lectura decimal", text: "En \\(b / a\\), \\(q\\) es la parte entera y \\(r_a(b) = a \\cdot \\text{(parte decimal)}\\). Ejemplo del apunte: \\(10/4 = 2{,}5\\Rightarrow q = 2\\), \\(r_4(10) = 0{,}5 \\cdot 4 = 2\\), y \\(10 = 2 \\cdot 4 + 2\\)." }
          ],
          formulas: [
            { label: "División entera", tex: "b = q \\cdot a + r_a(b), \\qquad 0 \\le r_a(b) < a" },
            { label: "Resto con calculadora", tex: "r_a(b) = a \\cdot \\left( \\frac{b}{a} - \\left\\lfloor \\frac{b}{a} \\right\\rfloor \\right)" }
          ],
          example: {
            title: "Cociente y resto con calculadora",
            statement: "Dividir \\(b = 158\\) por \\(a = 12\\).",
            steps: [
              "\\(158 / 12 = 13{,}1666\\ldots\\) → parte entera \\(q = 13\\).",
              "Parte decimal: \\(13{,}1666\\ldots - 13 = 0{,}1666\\ldots\\)",
              "Resto: \\(0{,}1666\\ldots \\cdot 12 = 2\\) (redondeando si hace falta) → \\(r_{12}(158) = 2\\).",
              "Verificación: \\(13 \\cdot 12 + 2 = 156 + 2 = 158\\) y \\(0 \\le 2 < 12\\). ✓"
            ],
            result: "\\(158 = 13 \\cdot 12 + 2\\): \\(q = 13\\), \\(r_{12}(158) = 2\\)."
          },
          examTip:
            "Siempre verificar las dos condiciones: la igualdad \\(b = q \\cdot a + r\\) y la cota \\(0 \\le r < a\\). Un «resto» mayor o igual que \\(a\\) indica que el cociente quedó corto.",
          sources: ["U3 apunte aritmetica entera.pdf"],
          quiz: [
            {
              q: "¿Cuáles son el cociente y el resto de dividir \\(92\\) por \\(17\\)?",
              options: ["\\(q = 5\\), \\(r = 7\\)", "\\(q = 5\\), \\(r = 4\\)", "\\(q = 4\\), \\(r = 24\\)", "\\(q = 6\\), \\(r = 10\\)"],
              answer: 0,
              explain: "\\(5 \\cdot 17 = 85\\) y \\(92 - 85 = 7\\), con \\(0 \\le 7 < 17\\). \\(q = 4, r = 24\\) cumple la igualdad pero no la cota \\(r < 17\\)."
            },
            {
              q: "¿Cuál de estas igualdades expresa la división entera de \\(50\\) por \\(14\\)?",
              options: [
                "\\(50 = 2 \\cdot 14 + 22\\)",
                "\\(50 = 3 \\cdot 14 + 8\\)",
                "\\(50 = 4 \\cdot 14 - 6\\)",
                "\\(50 = 1 \\cdot 14 + 36\\)"
              ],
              answer: 1,
              explain: "Todas las igualdades son ciertas, pero solo \\(50 = 3 \\cdot 14 + 8\\) cumple \\(0 \\le r < 14\\). Por eso \\(q = 3\\) y \\(r_{14}(50) = 8\\)."
            },
            {
              q: "Con calculadora, \\(b/a = 7{,}75\\) y \\(a = 8\\). ¿Cuánto vale \\(r_a(b)\\)?",
              options: ["\\(0{,}75\\)", "\\(6\\)", "\\(7\\)", "\\(75\\)"],
              answer: 1,
              explain: "\\(r_a(b) = a \\cdot \\text{(parte decimal)} = 8 \\cdot 0{,}75 = 6\\). En efecto \\(b = 62 = 7 \\cdot 8 + 6\\)."
            }
          ]
        },
        {
          id: "u3-1-3",
          code: "1.3",
          title: "Teorema: Divisibilidad y Resto",
          summary:
            "El teorema vincula la definición de divisibilidad con el algoritmo de la división: \\(a\\) divide a \\(b\\) exactamente cuando el resto de dividir \\(b\\) por \\(a\\) es cero.",
          keyPoints: [
            { term: "Enunciado", text: "\\(a \\mid b \\iff r_a(b) = 0\\)." },
            { term: "Idea (⇒)", text: "Si \\(b = c \\cdot a\\), entonces \\(b = c \\cdot a + 0\\) es una división entera válida; por unicidad, \\(r_a(b) = 0\\)." },
            { term: "Idea (⇐)", text: "Si \\(r_a(b) = 0\\), la división queda \\(b = q \\cdot a\\), y \\(c = q\\) es el entero que pide la definición." },
            { term: "Uso práctico", text: "Para decidir si \\(a \\mid b\\) basta calcular el resto (por ejemplo con calculadora): si da \\(0\\), divide; si no, no divide." }
          ],
          formulas: [{ label: "Teorema", tex: "a \\mid b \\iff r_a(b) = 0" }],
          example: {
            title: "Divisibilidad mediante el resto",
            statement: "Decidir si \\(13 \\mid 247\\) y si \\(13 \\mid 250\\).",
            steps: [
              "\\(247 / 13 = 19\\) exacto → \\(r_{13}(247) = 0\\).",
              "Por el teorema, \\(13 \\mid 247\\) (además \\(247 = 19 \\cdot 13\\)).",
              "\\(250 / 13 = 19{,}2307\\ldots\\) → \\(r_{13}(250) = 0{,}2307\\ldots \\cdot 13 = 3\\).",
              "Como \\(r_{13}(250) = 3 \\ne 0\\), \\(13 \\nmid 250\\). Verificación: \\(250 = 19 \\cdot 13 + 3\\)."
            ],
            result: "\\(13 \\mid 247\\); \\(13 \\nmid 250\\) porque \\(r_{13}(250) = 3\\)."
          },
          examTip:
            "Es un «si y solo si»: sirve tanto para probar que \\(a\\) divide a \\(b\\) como para probar que no lo divide. Este criterio es el que se aplica en la criba y en la factorización por tabla.",
          sources: ["U3 apunte aritmetica entera.pdf"],
          quiz: [
            {
              q: "Si \\(r_9(117) = 0\\), ¿qué se concluye?",
              options: ["\\(117 \\mid 9\\)", "\\(9 \\mid 117\\)", "\\(9\\) y \\(117\\) son coprimos", "\\(117\\) es primo"],
              answer: 1,
              explain: "Por el teorema \\(a \\mid b \\iff r_a(b) = 0\\): con \\(a = 9\\), \\(b = 117\\) se tiene \\(9 \\mid 117\\) (\\(117 = 13 \\cdot 9\\))."
            },
            {
              q: "¿Cuánto vale \\(r_{11}(100)\\) y qué implica?",
              options: [
                "\\(r_{11}(100) = 0\\), luego \\(11 \\mid 100\\)",
                "\\(r_{11}(100) = 1\\), luego \\(11 \\nmid 100\\)",
                "\\(r_{11}(100) = 9\\), luego \\(11 \\mid 100\\)",
                "\\(r_{11}(100) = 1\\), luego \\(11 \\mid 100\\)"
              ],
              answer: 1,
              explain: "\\(100 = 9 \\cdot 11 + 1\\), así que \\(r_{11}(100) = 1 \\ne 0\\) y, por el teorema, \\(11 \\nmid 100\\)."
            },
            {
              q: "¿Qué propiedad de la división entera se usa para probar (⇒) en \\(a \\mid b \\iff r_a(b) = 0\\)?",
              options: ["La unicidad de \\(q\\) y \\(r_a(b)\\)", "La conmutatividad del producto", "El Teorema de Fermat", "La criba de Eratóstenes"],
              answer: 0,
              explain: "Si \\(b = c \\cdot a + 0\\), esa es una división entera válida; como cociente y resto son únicos, el resto es necesariamente \\(0\\)."
            }
          ]
        },
        {
          id: "u3-1-4",
          code: "1.4",
          title: "Congruencias",
          summary:
            "Dos enteros son congruentes módulo \\(n\\) cuando dejan el mismo resto al dividirlos por \\(n\\). El apunte enseña además a obtener restos con calculadora, herramienta que se usa en toda la aritmética modular.",
          keyPoints: [
            { term: "Definición", text: "\\(x \\equiv y \\pmod n \\iff r_n(x) = r_n(y)\\)." },
            { term: "Ejemplo del apunte", text: "\\(39 \\equiv 159 \\pmod 5\\) ya que \\(r_5(39) = r_5(159) = 4\\)." },
            { term: "Forma equivalente", text: "Dejar el mismo resto equivale a que \\(n\\) divida a la diferencia: \\(x \\equiv y \\pmod n \\iff n \\mid (x - y)\\) (así se define en el video de congruencias). Ej.: \\(159 - 39 = 120 = 24 \\cdot 5\\)." },
            { term: "Resto con calculadora", text: "1) Calcular \\(c / n\\). 2) Restarle la parte entera. 3) Multiplicar el resultado por \\(n\\) (redondear si es necesario). Ej.: \\(92/17 = 5{,}4117647\\); \\(0{,}4117647 \\cdot 17 = 7\\) → \\(92 \\pmod{17} = 7\\)." }
          ],
          formulas: [
            { label: "Congruencia módulo n", tex: "x \\equiv y \\pmod n \\iff r_n(x) = r_n(y)" },
            { label: "Forma equivalente", tex: "x \\equiv y \\pmod n \\iff n \\mid (x - y)" }
          ],
          example: {
            title: "Verificar una congruencia",
            statement: "¿Es \\(100 \\equiv 236 \\pmod{17}\\)?",
            steps: [
              "\\(100 / 17 = 5{,}88235\\ldots\\) → \\(0{,}88235\\ldots \\cdot 17 = 15\\) → \\(r_{17}(100) = 15\\).",
              "\\(236 / 17 = 13{,}88235\\ldots\\) → \\(0{,}88235\\ldots \\cdot 17 = 15\\) → \\(r_{17}(236) = 15\\).",
              "Los restos coinciden: \\(r_{17}(100) = r_{17}(236) = 15\\).",
              "Control por la diferencia: \\(236 - 100 = 136 = 8 \\cdot 17\\), entonces \\(17 \\mid 136\\). ✓"
            ],
            result: "Sí: \\(100 \\equiv 236 \\pmod{17}\\)."
          },
          examTip:
            "Con calculadora, la parte decimal suele salir con muchos dígitos: el producto por \\(n\\) puede dar \\(14{,}9999\\ldots\\); se redondea al entero más cercano (15). El apunte sugiere guardar el módulo en memoria.",
          sources: [
            "U3 apunte aritmetica entera.pdf",
            "Congruencia módulo n | Parte 1: Ejercicios de congruencia módulo n",
            "PRINCIPIOS de la ARITMÉTICA MODULAR | Pensando Numéricamente"
          ],
          quiz: [
            {
              q: "¿Cuál de estos números es congruente con \\(39\\) módulo \\(5\\)?",
              options: ["\\(150\\)", "\\(159\\)", "\\(161\\)", "\\(42\\)"],
              answer: 1,
              explain: "\\(r_5(39) = 4\\) y \\(r_5(159) = 4\\). En cambio \\(r_5(150) = 0\\), \\(r_5(161) = 1\\), \\(r_5(42) = 2\\)."
            },
            {
              q: "¿Cuánto vale \\(1000 \\pmod 9\\)?",
              options: ["\\(0\\)", "\\(1\\)", "\\(8\\)", "\\(111\\)"],
              answer: 1,
              explain: "\\(1000 / 9 = 111{,}111\\ldots\\); \\(0{,}111\\ldots \\cdot 9 = 1\\). En efecto \\(1000 = 111 \\cdot 9 + 1\\)."
            },
            {
              q: "Si \\(x \\equiv y \\pmod n\\), ¿qué se puede asegurar?",
              options: ["\\(x = y\\)", "\\(n \\mid (x - y)\\)", "\\(n \\mid x\\) y \\(n \\mid y\\)", "\\(x \\mid y\\)"],
              answer: 1,
              explain: "Mismo resto implica que en \\(x - y\\) los restos se cancelan: \\(x - y\\) es múltiplo de \\(n\\). No hace falta que \\(n\\) divida a cada uno (ej.: \\(39\\) y \\(159\\) módulo \\(5\\))."
            }
          ]
        },
        {
          id: "u3-1-5",
          code: "1.5",
          title: "Máximo Común Divisor",
          summary:
            "El MCD \\((a : b)\\) es el mayor divisor positivo común de \\(a\\) y \\(b\\). El apunte presenta tres métodos: fuerza bruta, factorización (primos comunes con menor exponente) y el Algoritmo de Euclides (divisiones sucesivas hasta resto cero).",
          keyPoints: [
            { term: "Definición y notación", text: "Para \\(a, b \\in \\mathbb{N}\\), \\((a : b)\\) es el mayor divisor común positivo de ambos." },
            { term: "1) Fuerza bruta", text: "Listar \\(\\text{div}(a)\\) y \\(\\text{div}(b)\\) y tomar el mayor elemento común. Ej.: \\((120 : 84) = 12\\)." },
            { term: "2) Factorización", text: "Producto de los factores primos <strong>comunes</strong> con su <strong>menor</strong> exponente. Ej.: \\(120 = 2^3 \\cdot 3 \\cdot 5\\), \\(84 = 2^2 \\cdot 3 \\cdot 7\\) → \\((120 : 84) = 2^2 \\cdot 3 = 12\\)." },
            { term: "3) Euclides", text: "Dividir \\(b\\) por \\(a\\): \\(b = q_0 a + r_0\\); luego \\(a\\) por \\(r_0\\), \\(r_0\\) por \\(r_1\\), etc. Cuando \\(r_n = 0\\), \\((a : b) = r_{n-1}\\) (el último resto no nulo)." },
            { term: "Caso especial", text: "\\(a \\mid b \\iff (a : b) = a\\): si \\(r_0 = 0\\) ya en la primera división, el MCD es \\(a\\)." }
          ],
          formulas: [
            { label: "Paso de Euclides", tex: "r_{i-2} = q_i \\cdot r_{i-1} + r_i \\quad \\text{hasta } r_n = 0 \\Rightarrow (a : b) = r_{n-1}" },
            { label: "Caso especial", tex: "a \\mid b \\iff (a : b) = a" }
          ],
          table: {
            title: "Euclides para \\((231 : 1820)\\)",
            headers: ["Paso", "División", "Cociente", "Resto"],
            rows: [
              ["0", "\\(1820 = 7 \\cdot 231 + 203\\)", "\\(q_0 = 7\\)", "\\(r_0 = 203\\)"],
              ["1", "\\(231 = 1 \\cdot 203 + 28\\)", "\\(q_1 = 1\\)", "\\(r_1 = 28\\)"],
              ["2", "\\(203 = 7 \\cdot 28 + 7\\)", "\\(q_2 = 7\\)", "\\(r_2 = 7\\)"],
              ["3", "\\(28 = 4 \\cdot 7 + 0\\)", "\\(q_3 = 4\\)", "\\(r_3 = 0\\)"]
            ]
          },
          example: {
            title: "MCD por Euclides y control por factorización",
            statement: "Hallar \\((231 : 1820)\\) (ejercicio de la guía).",
            steps: [
              "Dividir \\(1820\\) por \\(231\\): \\(1820 = 7 \\cdot 231 + 203\\). Como \\(r_0 = 203 \\ne 0\\), seguir.",
              "Dividir \\(231\\) por \\(203\\): \\(231 = 1 \\cdot 203 + 28\\). Como \\(r_1 = 28 \\ne 0\\), seguir.",
              "Dividir \\(203\\) por \\(28\\): \\(203 = 7 \\cdot 28 + 7\\). Como \\(r_2 = 7 \\ne 0\\), seguir.",
              "Dividir \\(28\\) por \\(7\\): \\(28 = 4 \\cdot 7 + 0\\). Como \\(r_3 = 0\\), \\((231 : 1820) = r_2 = 7\\).",
              "Control: \\(231 = 3 \\cdot 7 \\cdot 11\\), \\(1820 = 2^2 \\cdot 5 \\cdot 7 \\cdot 13\\); el único primo común es \\(7\\). ✓"
            ],
            result: "\\((231 : 1820) = 7\\)."
          },
          examTip:
            "El MCD es el <strong>último resto no nulo</strong>, no el cero ni el último cociente. En la factorización se toman solo los primos comunes con el menor exponente (con el mayor exponente y todos los primos se obtiene el mcm).",
          sources: [
            "U3 apunte aritmetica entera.pdf",
            "MCD método Euclides - Máximo Común Divisor algoritmo de Euclides",
            "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"
          ],
          quiz: [
            {
              q: "Aplicando Euclides, ¿cuánto vale \\((250 : 110)\\)?",
              options: ["\\(5\\)", "\\(10\\)", "\\(20\\)", "\\(30\\)"],
              answer: 1,
              explain: "\\(250 = 2 \\cdot 110 + 30\\); \\(110 = 3 \\cdot 30 + 20\\); \\(30 = 1 \\cdot 20 + 10\\); \\(20 = 2 \\cdot 10 + 0\\). Último resto no nulo: \\(10\\)."
            },
            {
              q: "Si \\(a = 2^3 \\cdot 3^2 \\cdot 5\\) y \\(b = 2 \\cdot 3^3 \\cdot 7\\), ¿cuánto vale \\((a : b)\\)?",
              options: ["\\(2 \\cdot 3^2 = 18\\)", "\\(2^3 \\cdot 3^3 = 216\\)", "\\(2 \\cdot 3 = 6\\)", "\\(2^3 \\cdot 3^3 \\cdot 5 \\cdot 7\\)"],
              answer: 0,
              explain: "Primos comunes: \\(2\\) y \\(3\\), con su menor exponente: \\(2^1\\) y \\(3^2\\). \\(5\\) y \\(7\\) no son comunes."
            },
            {
              q: "En Euclides para \\((a : b)\\) la primera división da \\(r_0 = 0\\). ¿Qué se concluye?",
              options: ["\\((a : b) = 0\\)", "\\((a : b) = 1\\)", "\\((a : b) = a\\), porque \\(a \\mid b\\)", "\\((a : b) = q_0\\)"],
              answer: 2,
              explain: "\\(r_0 = 0\\) significa \\(a \\mid b\\), y por el caso especial \\((a : b) = a\\)."
            }
          ]
        },
        {
          id: "u3-1-6",
          code: "1.6",
          title: "Ecuaciones Diofánticas Lineales",
          summary:
            "Una ecuación diofántica lineal \\(c = ax + by\\) busca todas las soluciones enteras \\((x, y)\\). Es resoluble si y solo si \\((a : b) \\mid c\\); la tabla extendida (Euclides con columnas \\(x_i, y_i\\)) da una solución particular y, a partir de ella, la solución general.",
          keyPoints: [
            { term: "Combinación lineal entera", text: "\\(m\\) es CL de \\(a\\) y \\(b\\) \\(\\iff \\exists x, y \\in \\mathbb{Z} / m = ax + by\\). Las soluciones son los puntos de la «recta discreta» \\(m = ax + by\\)." },
            { term: "Condición de resolubilidad", text: "\\(c = ax + by\\) es resoluble \\(\\iff (a : b) \\mid c\\). Es lo primero que se verifica." },
            { term: "Tabla extendida", text: "Fila 0: \\((r, x, y) = (b, 0, 1)\\); fila 1: \\((a, 1, 0)\\). Luego \\(r_i = r_{i-2} - r_{i-1} q_{i-1}\\) (igual para \\(x_i, y_i\\)) y \\(q_i = r_{i-1} / r_i\\) (parte entera). Se detiene cuando \\(r_i = 0\\); la fila anterior cumple \\(a x_{i-1} + b y_{i-1} = d = (a : b)\\)." },
            { term: "Solución particular", text: "Se multiplica la identidad \\(a x_{i-1} + b y_{i-1} = d\\) por \\(c / d\\): \\(S_p = (x_0, y_0) = \\left(\\tfrac{c}{d} x_{i-1}, \\tfrac{c}{d} y_{i-1}\\right)\\)." },
            { term: "Solución general", text: "\\(x = x_0 + \\tfrac{b}{d} t\\), \\(y = y_0 - \\tfrac{a}{d} t\\), \\(t \\in \\mathbb{Z}\\) (\\(a\\): coeficiente de \\(x\\); \\(b\\): coeficiente de \\(y\\))." }
          ],
          formulas: [
            { label: "Resolubilidad", tex: "c = ax + by \\text{ es resoluble} \\iff (a : b) \\mid c" },
            { label: "Recurrencia de la tabla", tex: "r_i = r_{i-2} - r_{i-1} q_{i-1}, \\quad x_i = x_{i-2} - x_{i-1} q_{i-1}, \\quad y_i = y_{i-2} - y_{i-1} q_{i-1}" },
            { label: "Solución general", tex: "S = \\left\\{ \\left(x_0 + \\tfrac{b}{d} t,\\; y_0 - \\tfrac{a}{d} t\\right) : t \\in \\mathbb{Z} \\right\\}, \\quad d = (a : b)" }
          ],
          table: {
            title: "Tabla extendida para \\(110x + 250y = 30\\)",
            headers: ["\\(i\\)", "\\(r_i\\)", "\\(x_i\\)", "\\(y_i\\)", "\\(q_i\\)"],
            rows: [
              ["0", "250", "0", "1", "–"],
              ["1", "110", "1", "0", "2"],
              ["2", "30", "−2", "1", "3"],
              ["3", "20", "7", "−3", "1"],
              ["4", "10", "−9", "4", "2"],
              ["5", "0", "", "", ""]
            ]
          },
          example: {
            title: "Resolver \\(110x + 250y = 30\\)",
            statement: "Hallar todas las soluciones enteras (datos de la guía: \\(250\\) y \\(110\\)).",
            steps: [
              "Resolubilidad: \\((110 : 250) = 10\\) y \\(10 \\mid 30\\) → la ecuación es resoluble.",
              "Tabla: fila 0 \\((250, 0, 1)\\), fila 1 \\((110, 1, 0)\\), \\(q_1 = \\lfloor 250/110 \\rfloor = 2\\).",
              "Fila 2: \\(r_2 = 250 - 110 \\cdot 2 = 30\\), \\(x_2 = 0 - 1 \\cdot 2 = -2\\), \\(y_2 = 1 - 0 \\cdot 2 = 1\\), \\(q_2 = \\lfloor 110/30 \\rfloor = 3\\).",
              "Fila 3: \\(r_3 = 110 - 30 \\cdot 3 = 20\\), \\(x_3 = 1 - (-2) \\cdot 3 = 7\\), \\(y_3 = 0 - 1 \\cdot 3 = -3\\), \\(q_3 = 1\\).",
              "Fila 4: \\(r_4 = 30 - 20 = 10\\), \\(x_4 = -2 - 7 = -9\\), \\(y_4 = 1 - (-3) = 4\\), \\(q_4 = 2\\). Fila 5: \\(r_5 = 20 - 10 \\cdot 2 = 0\\) → stop.",
              "Fila 4: \\(110 \\cdot (-9) + 250 \\cdot 4 = -990 + 1000 = 10 = d\\).",
              "Como \\(30 = 3 \\cdot 10\\), multiplicar por \\(3\\): \\(110 \\cdot (-27) + 250 \\cdot 12 = 30\\) → \\(S_p = (-27, 12)\\).",
              "General: \\(x = -27 + \\tfrac{250}{10} t = -27 + 25t\\), \\(y = 12 - \\tfrac{110}{10} t = 12 - 11t\\)."
            ],
            result: "\\(S = \\{(x, y) \\in \\mathbb{Z}^2 / (x, y) = (-27, 12) + t(25, -11),\\ t \\in \\mathbb{Z}\\}\\)."
          },
          examTip:
            "Errores típicos: olvidar multiplicar por \\(c/d\\) (se toma la identidad de \\(d\\) como si fuera la de \\(c\\)), y cruzar los coeficientes en la solución general: a \\(x\\) se le suma \\(\\tfrac{b}{d} t\\) (coeficiente de \\(y\\)) y a \\(y\\) se le resta \\(\\tfrac{a}{d} t\\). Verificar siempre \\(S_p\\) reemplazando en la ecuación.",
          sources: [
            "U3 apunte aritmetica entera.pdf",
            "Ecuaciones diofánticas lineales",
            "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"
          ],
          quiz: [
            {
              q: "¿Tiene solución entera \\(126x + 819y = 21\\)?",
              options: [
                "Sí, porque \\(21 \\mid 126\\)",
                "No, porque \\((126 : 819) = 63\\) y \\(63 \\nmid 21\\)",
                "Sí, porque \\((126 : 819) = 21\\)",
                "No, porque \\(126\\) y \\(819\\) son coprimos"
              ],
              answer: 1,
              explain: "\\(819 = 6 \\cdot 126 + 63\\) y \\(126 = 2 \\cdot 63 + 0\\), así que \\((126 : 819) = 63\\). Como \\(63 \\nmid 21\\), no se cumple la condición de resolubilidad."
            },
            {
              q: "En el apunte, \\(240x + 448y = 256\\) tiene \\(S_p = (-208, 112)\\) y \\(d = 16\\). ¿Cuál es la solución general?",
              options: [
                "\\((-208 + 15t,\\ 112 - 28t)\\)",
                "\\((-208 + 28t,\\ 112 - 15t)\\)",
                "\\((-208 + 448t,\\ 112 - 240t)\\) y es la única forma correcta",
                "\\((-208 - 28t,\\ 112 - 15t)\\)"
              ],
              answer: 1,
              explain: "\\(x = x_0 + \\tfrac{b}{d} t = -208 + \\tfrac{448}{16} t = -208 + 28t\\); \\(y = y_0 - \\tfrac{a}{d} t = 112 - \\tfrac{240}{16} t = 112 - 15t\\)."
            },
            {
              q: "En la tabla extendida de \\(240x + 448y = 256\\) la fila previa a \\(r_i = 0\\) es \\((r, x, y) = (16, -13, 7)\\). ¿Cuál es \\(S_p\\)?",
              options: ["\\((-13, 7)\\)", "\\((-208, 112)\\)", "\\((-13 \\cdot 256, 7 \\cdot 256)\\)", "\\((13, -7)\\)"],
              answer: 1,
              explain: "\\(240(-13) + 448(7) = 16\\). Como \\(256 = 16 \\cdot 16\\), se multiplica por \\(16\\): \\(S_p = (-208, 112)\\)."
            }
          ]
        }
      ]
    },
    {
      id: "u3-s2",
      number: "2",
      title: "Primaridad",
      topics: [
        {
          id: "u3-2-1",
          code: "2.1",
          title: "Coprimos",
          summary:
            "Dos enteros son coprimos (primos entre sí) cuando su máximo común divisor es 1. No hace falta que ninguno de los dos sea primo: lo que importa es que no compartan factores primos.",
          keyPoints: [
            { term: "Definición", text: "\\(a \\perp b \\iff (a : b) = 1\\). Ejemplo del apunte: \\(7 \\perp 4\\) pues \\((7 : 4) = 1\\)." },
            { term: "Primos distintos", text: "Dos primos distintos son siempre coprimos: sus únicos divisores positivos son \\(1\\) y ellos mismos, así que el único común es \\(1\\) (pregunta del parcial)." },
            { term: "Coprimos ≠ primos", text: "\\(8\\) y \\(9\\) no son primos, pero \\((8 : 9) = 1\\): son coprimos. Lo mismo \\(6\\) y \\(25\\)." },
            { term: "Cómo verificarlo", text: "Calcular \\((a : b)\\) con Euclides o con la factorización: son coprimos si no tienen ningún primo en común." },
            { term: "Consecuencia", text: "Por la condición de resolubilidad, \\(ax + by = 1\\) tiene solución entera \\(\\iff (a : b) = 1\\), es decir, \\(\\iff a \\perp b\\)." }
          ],
          formulas: [{ label: "Coprimos", tex: "a \\perp b \\iff (a : b) = 1" }],
          example: {
            title: "¿Son coprimos 35 y 24?",
            steps: [
              "Euclides: \\(35 = 1 \\cdot 24 + 11\\).",
              "\\(24 = 2 \\cdot 11 + 2\\).",
              "\\(11 = 5 \\cdot 2 + 1\\).",
              "\\(2 = 2 \\cdot 1 + 0\\) → último resto no nulo: \\(1\\), entonces \\((35 : 24) = 1\\).",
              "Control: \\(35 = 5 \\cdot 7\\), \\(24 = 2^3 \\cdot 3\\): no comparten primos."
            ],
            result: "\\(35 \\perp 24\\), aunque ninguno de los dos es primo."
          },
          examTip:
            "Pregunta clásica de parcial: «¿Pueden dos primos distintos ser coprimos?» → Sí, siempre, y hay que justificarlo con el MCD. La recíproca es falsa: dos coprimos no tienen por qué ser primos.",
          sources: [
            "U3 apunte aritmetica entera.pdf",
            "Matematica discreta Parcial 1.pdf",
            "¿Qué son los Números Primos, Compuestos y Coprimos? (Aprende la Diferencia)"
          ],
          quiz: [
            {
              q: "¿Cuál de estos pares es coprimo?",
              options: ["\\(12\\) y \\(18\\)", "\\(15\\) y \\(28\\)", "\\(21\\) y \\(35\\)", "\\(22\\) y \\(33\\)"],
              answer: 1,
              explain: "\\(15 = 3 \\cdot 5\\) y \\(28 = 2^2 \\cdot 7\\) no comparten primos: \\((15 : 28) = 1\\). Los otros tienen MCD \\(6\\), \\(7\\) y \\(11\\)."
            },
            {
              q: "«Si \\(a \\perp b\\), entonces \\(a\\) y \\(b\\) son primos.» Esta afirmación es:",
              options: [
                "Verdadera, por definición de coprimo",
                "Falsa: por ejemplo \\(8 \\perp 9\\) y ninguno es primo",
                "Verdadera solo si \\(a\\) y \\(b\\) son impares",
                "Falsa, porque los primos nunca son coprimos"
              ],
              answer: 1,
              explain: "Ser coprimos es una propiedad del par (\\((a : b) = 1\\)), no de cada número. \\(8 = 2^3\\) y \\(9 = 3^2\\) son compuestos y coprimos."
            },
            {
              q: "¿Para cuál de estos pares tiene solución entera \\(ax + by = 1\\)?",
              options: ["\\(a = 14, b = 21\\)", "\\(a = 33, b = 17\\)", "\\(a = 25, b = 100\\)", "\\(a = 2, b = 12\\)"],
              answer: 1,
              explain: "\\(ax + by = 1\\) es resoluble \\(\\iff (a : b) \\mid 1 \\iff (a : b) = 1\\). Solo \\((33 : 17) = 1\\); los demás tienen MCD \\(7\\), \\(25\\) y \\(2\\)."
            }
          ]
        },
        {
          id: "u3-2-2",
          code: "2.2",
          title: "Números Primos y Compuestos",
          summary:
            "Un entero \\(p\\) es primo cuando admite exactamente cuatro divisores: \\(\\pm 1\\) y \\(\\pm p\\). Los enteros mayores que 1 que no son primos son compuestos, y la criba de Eratóstenes permite decidir primalidad probando solo primos hasta \\(\\sqrt{n}\\).",
          keyPoints: [
            { term: "Definición", text: "\\(p\\) es primo \\(\\iff \\text{div}(p) = \\{1, -1, p, -p\\}\\). Ej.: \\(\\text{div}(13) = \\{1, -1, 13, -13\\}\\)." },
            { term: "Observaciones", text: "\\(0\\), \\(1\\) y \\(-1\\) no son primos; \\(2\\) es el único primo par; si \\(a > 1\\) no es primo, es compuesto." },
            { term: "Propiedades", text: "Todo \\(a > 1\\) admite algún divisor primo; existen infinitos primos; todo \\(a > 1\\) es producto de primos; si \\(p\\) es primo y \\(p \\mid x \\cdot y\\), entonces \\(p \\mid x \\lor p \\mid y\\)." },
            { term: "Criba de Eratóstenes", text: "Si \\(n\\) es compuesto, \\(n\\) es divisible por algún primo \\(p \\le \\sqrt{n}\\). Contrarrecíproco: si ningún primo \\(p \\le \\sqrt{n}\\) divide a \\(n\\), \\(n\\) es primo." }
          ],
          formulas: [
            { label: "Primo", tex: "p \\text{ es primo} \\iff \\text{div}(p) = \\{1; -1; p; -p\\}" },
            { label: "Criba", tex: "n \\text{ compuesto} \\Rightarrow \\exists p \\text{ primo},\\ p \\le \\sqrt{n},\\ p \\mid n" }
          ],
          example: {
            title: "¿Es 211 primo?",
            steps: [
              "\\(\\sqrt{211} \\approx 14{,}53\\) → primos a probar: \\(P = \\{2, 3, 5, 7, 11, 13\\}\\).",
              "\\(r_2(211) = 1\\); \\(r_3(211) = 1\\) (\\(3 \\cdot 70 = 210\\)); \\(r_5(211) = 1\\).",
              "\\(r_7(211) = 1\\) (\\(7 \\cdot 30 = 210\\)); \\(r_{11}(211) = 2\\) (\\(11 \\cdot 19 = 209\\)); \\(r_{13}(211) = 3\\) (\\(13 \\cdot 16 = 208\\)).",
              "Ningún primo \\(p \\le \\sqrt{211}\\) divide a \\(211\\); por la criba, \\(211\\) no es compuesto."
            ],
            result: "\\(211\\) es primo."
          },
          examTip:
            "En el final se pide la definición del apunte (cuatro divisores \\(\\pm 1, \\pm p\\)), no solo «se divide por 1 y por sí mismo». Con la criba, la cota es \\(p \\le \\sqrt{n}\\): para \\(49 = 7 \\cdot 7\\) hay que probar el \\(7\\).",
          sources: [
            "U3 apunte aritmetica entera.pdf",
            "Matematica discreta Parcial 1.pdf",
            "N° Primos y Compuestos. Factorización de números"
          ],
          quiz: [
            {
              q: "Para decidir si \\(491\\) es primo con la criba, ¿qué primos hay que probar?",
              options: [
                "Todos los primos menores que \\(491\\)",
                "\\(\\{2, 3, 5, 7, 11, 13, 17, 19\\}\\)",
                "\\(\\{2, 3, 5, 7\\}\\)",
                "\\(\\{2, 3, 5, 7, 11, 13, 17, 19, 23\\}\\)"
              ],
              answer: 1,
              explain: "\\(\\sqrt{491} \\approx 22{,}16\\): se prueban los primos hasta \\(22\\). El \\(23\\) ya supera la raíz."
            },
            {
              q: "¿Cuál de estas afirmaciones es correcta según el apunte?",
              options: ["\\(1\\) es primo", "\\(-7\\) es primo", "Hay primos pares además del \\(2\\)", "\\(0\\) es compuesto"],
              answer: 1,
              explain: "\\(\\text{div}(-7) = \\{1, -1, 7, -7\\}\\): exactamente cuatro divisores, luego es primo. \\(0\\) y \\(1\\) no son primos, y \\(2\\) es el único primo par."
            },
            {
              q: "¿Es \\(221\\) primo?",
              options: ["Sí, ningún primo hasta \\(14\\) lo divide", "No, \\(221 = 13 \\cdot 17\\)", "No, \\(221 = 11 \\cdot 21\\)", "Sí, porque es impar y no termina en 5"],
              answer: 1,
              explain: "\\(\\sqrt{221} \\approx 14{,}87\\). Probando \\(2, 3, 5, 7, 11\\) no divide, pero \\(r_{13}(221) = 0\\): \\(221 = 13 \\cdot 17\\), compuesto."
            }
          ]
        },
        {
          id: "u3-2-3",
          code: "2.3",
          title: "Teorema Fundamental de la Aritmética",
          summary:
            "Todo entero positivo mayor que 1 se escribe de manera única como producto de potencias de primos distintos. Esa factorización permite calcular MCD, mcm y la cantidad de divisores.",
          keyPoints: [
            { term: "Enunciado", text: "Todo \\(n \\in \\mathbb{Z}\\), \\(n > 1\\), se factoriza <strong>unívocamente</strong> como \\(n = p_1^{e_1} \\cdot p_2^{e_2} \\cdots p_k^{e_k}\\) con \\(p_i\\) primos distintos. Ej.: \\(600 = 2^3 \\cdot 3 \\cdot 5^2\\)." },
            { term: "Unicidad", text: "Salvo el orden de los factores, no hay otra forma de escribir \\(n\\) como producto de primos." },
            { term: "MCD y mcm", text: "\\((a : b)\\): primos comunes con menor exponente. El mcm (pregunta de la guía): primos comunes y no comunes con mayor exponente. Además \\(a \\cdot b = (a : b) \\cdot \\text{mcm}(a, b)\\)." },
            { term: "Cantidad de divisores", text: "Si \\(n = p_1^{e_1} \\cdots p_k^{e_k}\\), la cantidad de divisores positivos es \\((e_1 + 1)(e_2 + 1) \\cdots (e_k + 1)\\) (la guía lo pide en los ejercicios de factorización)." }
          ],
          formulas: [
            { label: "Factorización", tex: "n = p_1^{e_1} \\cdot p_2^{e_2} \\cdots p_k^{e_k}" },
            { label: "Divisores positivos", tex: "\\#\\text{div}^{+}(n) = (e_1 + 1)(e_2 + 1) \\cdots (e_k + 1)" }
          ],
          example: {
            title: "Usar la factorización de 120 y 84",
            statement: "Con \\(120 = 2^3 \\cdot 3 \\cdot 5\\) y \\(84 = 2^2 \\cdot 3 \\cdot 7\\), hallar MCD, mcm y cantidad de divisores de \\(120\\).",
            steps: [
              "MCD: comunes con menor exponente → \\(2^2 \\cdot 3 = 12\\).",
              "mcm: todos los primos con mayor exponente → \\(2^3 \\cdot 3 \\cdot 5 \\cdot 7 = 840\\).",
              "Control: \\(120 \\cdot 84 = 10080 = 12 \\cdot 840\\). ✓",
              "Divisores positivos de \\(120\\): \\((3+1)(1+1)(1+1) = 16\\), que coincide con la lista \\(\\text{div}(120)\\) del apunte."
            ],
            result: "\\((120 : 84) = 12\\), \\(\\text{mcm} = 840\\), \\(120\\) tiene \\(16\\) divisores positivos."
          },
          examTip:
            "No olvidar el exponente 1 implícito al contar divisores (\\(3 = 3^1\\) aporta un factor \\(1 + 1 = 2\\)). El teorema exige primos <strong>distintos</strong>: \\(2 \\cdot 2 \\cdot 3\\) se escribe \\(2^2 \\cdot 3\\).",
          sources: ["U3 apunte aritmetica entera.pdf", "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"],
          quiz: [
            {
              q: "¿Cuántos divisores positivos tiene \\(600 = 2^3 \\cdot 3 \\cdot 5^2\\)?",
              options: ["\\(6\\)", "\\(18\\)", "\\(24\\)", "\\(30\\)"],
              answer: 2,
              explain: "\\((3 + 1)(1 + 1)(2 + 1) = 4 \\cdot 2 \\cdot 3 = 24\\)."
            },
            {
              q: "¿Qué garantiza el Teorema Fundamental de la Aritmética?",
              options: [
                "Que existen infinitos primos",
                "Que todo entero \\(n > 1\\) se factoriza de forma única como producto de potencias de primos distintos",
                "Que todo número par es suma de dos primos",
                "Que \\(a^{p-1} \\equiv 1 \\pmod p\\)"
              ],
              answer: 1,
              explain: "Ese es el enunciado del teorema: existencia y unicidad de la factorización en primos para todo entero positivo mayor que 1."
            },
            {
              q: "Si \\(a = 2^2 \\cdot 3^2\\) y \\(b = 2 \\cdot 3 \\cdot 5\\), ¿cuál es \\(\\text{mcm}(a, b)\\)?",
              options: ["\\(6\\)", "\\(180\\)", "\\(1080\\)", "\\(90\\)"],
              answer: 1,
              explain: "Primos comunes y no comunes con mayor exponente: \\(2^2 \\cdot 3^2 \\cdot 5 = 180\\). Control: \\(36 \\cdot 30 = 1080 = 6 \\cdot 180\\)."
            }
          ]
        },
        {
          id: "u3-2-4a",
          code: "2.4 a",
          title: "Factorización por Tabla",
          summary:
            "Para factorizar un compuesto \\(n\\) se arma una tabla de divisiones sucesivas: se prueba si un primo \\(p_0 = 2\\) divide a \\(n\\), se anota el cociente debajo y se sigue probando con el mismo primo o con el siguiente, hasta que el cociente es 1.",
          keyPoints: [
            { term: "Arranque", text: "Primera fila: \\(n\\) y el primer primo \\(p_0\\) que lo divide (se empieza probando \\(p_0 = 2\\)), con \\(n = p_0 \\cdot q_0\\)." },
            { term: "Filas siguientes", text: "Se coloca \\(q_i\\) y se vuelve a probar el mismo primo; si no divide, se pasa al siguiente primo." },
            { term: "Fin", text: "El algoritmo termina cuando \\(q_i = 1\\). La factorización es el producto de la segunda columna, agrupado en potencias." },
            { term: "Cuándo conviene", text: "Busca factores desde \\(2\\) en adelante: es eficiente cuando \\(n\\) tiene factores primos pequeños." }
          ],
          table: {
            title: "Factorizar 437000 (modelo de parcial)",
            headers: ["\\(q_i\\)", "primo \\(p\\)", "comentario"],
            rows: [
              ["437000", "2", "par"],
              ["218500", "2", "par"],
              ["109250", "2", "par"],
              ["54625", "5", "no es par ni múltiplo de 3; termina en 5"],
              ["10925", "5", "termina en 5"],
              ["2185", "5", "termina en 5"],
              ["437", "19", "no lo dividen 2, 3, 5, 7, 11, 13, 17"],
              ["23", "23", "primo"],
              ["1", "", "fin"]
            ]
          },
          example: {
            title: "Factorizar 437000",
            steps: [
              "\\(437000 / 2 = 218500\\), \\(/2 = 109250\\), \\(/2 = 54625\\) (impar): tres factores \\(2\\).",
              "\\(54625\\): \\(r_3 = 1\\) (suma de cifras 22), no divide \\(3\\); \\(54625 / 5 = 10925\\), \\(/5 = 2185\\), \\(/5 = 437\\): tres factores \\(5\\).",
              "\\(437\\): no lo dividen \\(7\\) (\\(r = 3\\)), \\(11\\) (\\(r = 8\\)), \\(13\\) (\\(r = 8\\)), \\(17\\) (\\(r = 12\\)); sí \\(19\\): \\(437 = 19 \\cdot 23\\).",
              "\\(23 / 23 = 1\\) → fin.",
              "Producto de la segunda columna: \\(2^3 \\cdot 5^3 \\cdot 19 \\cdot 23\\)."
            ],
            result: "\\(437000 = 2^3 \\cdot 5^3 \\cdot 19 \\cdot 23\\)."
          },
          examTip:
            "Antes de pasar al siguiente primo hay que agotar el actual (seguir dividiendo por 2 mientras se pueda). Al final, agrupar los factores repetidos en potencias y verificar multiplicando.",
          sources: ["U3 apunte aritmetica entera.pdf", "Modelo parcial.pdf", "N° Primos y Compuestos. Factorización de números"],
          quiz: [
            {
              q: "¿Cuál es la factorización de \\(8400\\) (ejemplo del apunte)?",
              options: ["\\(2^4 \\cdot 3 \\cdot 5^2 \\cdot 7\\)", "\\(2^3 \\cdot 3 \\cdot 5^2 \\cdot 7\\)", "\\(2^4 \\cdot 3^2 \\cdot 5 \\cdot 7\\)", "\\(2^4 \\cdot 5^2 \\cdot 21\\)"],
              answer: 0,
              explain: "Tabla: \\(8400 \\to 4200 \\to 2100 \\to 1050 \\to 525\\) (cuatro 2), \\(525 \\to 175\\) (3), \\(175 \\to 35 \\to 7\\) (dos 5), \\(7 \\to 1\\) (7). \\(21\\) no es primo."
            },
            {
              q: "¿Cuándo termina el algoritmo de factorización por tabla?",
              options: ["Cuando el primo probado supera \\(n/2\\)", "Cuando el cociente \\(q_i = 1\\)", "Cuando aparece un cociente primo", "Cuando el resto es 1"],
              answer: 1,
              explain: "Se detiene cuando \\(q_i = 1\\); la factorización es el producto de la columna de primos."
            },
            {
              q: "¿Cuál es la factorización de \\(2541\\) (ejercicio de la guía)?",
              options: ["\\(3 \\cdot 7 \\cdot 11^2\\)", "\\(3 \\cdot 7^2 \\cdot 11\\)", "\\(3^2 \\cdot 7 \\cdot 11\\)", "\\(7 \\cdot 363\\)"],
              answer: 0,
              explain: "\\(2541 / 3 = 847\\), \\(847 / 7 = 121\\), \\(121 / 11 = 11\\), \\(11 / 11 = 1\\). Luego \\(2541 = 3 \\cdot 7 \\cdot 11^2\\)."
            }
          ]
        },
        {
          id: "u3-2-4b",
          code: "2.4 b",
          title: "Método de Fermat",
          summary:
            "Para un pseudoprimo grande \\(n = p \\cdot q\\) (parece primo pero es compuesto), Fermat busca \\(x\\) tal que \\(y^2 = x^2 - n\\) sea un cuadrado perfecto, empezando en \\(x_1 = \\lceil \\sqrt{n} \\rceil\\). Entonces \\(n = (x + y)(x - y)\\).",
          keyPoints: [
            { term: "Idea", text: "Si \\(y^2 = x^2 - n\\), entonces \\(n = x^2 - y^2 = (x + y)(x - y)\\), con \\(p = x + y\\), \\(q = x - y\\)." },
            { term: "Tabla", text: "Columnas \\(x_i\\), \\(x_i^2\\), \\(y_i^2 = x_i^2 - n\\). Se inicia con \\(x_1\\): el primer entero mayor que \\(\\sqrt{n}\\); luego \\(x_i = x_{i-1} + 1\\)." },
            { term: "Parada", text: "Se detiene cuando \\(y_i^2\\) es un cuadrado perfecto (su raíz \\(y\\) es entera)." },
            { term: "Nota", text: "\\(p\\) y \\(q\\) no son necesariamente primos: hay que factorizarlos (o probar su primalidad con la criba) para dar la factorización completa." },
            { term: "Elección del método", text: "La tabla busca factores desde \\(2\\); Fermat los busca cerca de \\(\\sqrt{n}\\). Elegir mal el método multiplica las cuentas." }
          ],
          formulas: [
            { label: "Diferencia de cuadrados", tex: "y^2 = x^2 - n \\;\\Rightarrow\\; n = (x + y)(x - y)" },
            { label: "Inicio", tex: "x_1 = \\lceil \\sqrt{n} \\,\\rceil, \\qquad x_i = x_{i-1} + 1" }
          ],
          table: {
            title: "Fermat para \\(n = 1339219\\) (modelo de parcial)",
            headers: ["\\(x_i\\)", "\\(x_i^2\\)", "\\(y_i^2 = x_i^2 - n\\)", "¿cuadrado perfecto?"],
            rows: [
              ["1158", "1340964", "1745", "No"],
              ["1159", "1343281", "4062", "No"],
              ["1160", "1345600", "6381", "No"],
              ["1161", "1347921", "8702", "No"],
              ["1162", "1350244", "11025", "Sí: \\(105^2\\)"]
            ]
          },
          example: {
            title: "Factorizar 1339219",
            steps: [
              "\\(\\sqrt{1339219} \\approx 1157{,}25\\) → \\(x_1 = 1158\\).",
              "Se completa la tabla hasta \\(x = 1162\\): \\(1162^2 - 1339219 = 11025 = 105^2\\) → \\(y = 105\\).",
              "\\(n = (1162 + 105)(1162 - 105) = 1267 \\cdot 1057\\).",
              "Los factores no son primos: \\(1267 = 7 \\cdot 181\\) y \\(1057 = 7 \\cdot 151\\).",
              "\\(181\\): ningún primo \\(\\le 13\\) lo divide → primo. \\(151\\): ningún primo \\(\\le 11\\) lo divide → primo."
            ],
            result: "\\(1339219 = 7^2 \\cdot 151 \\cdot 181\\)."
          },
          examTip:
            "Fermat entrega dos factores, no la factorización final: siempre verificar con la criba si \\(x + y\\) y \\(x - y\\) son primos. En el ejemplo del apunte, \\(188053 = 437^2 - 54^2 = 491 \\cdot 383\\), y ambos resultan primos.",
          sources: ["U3 apunte aritmetica entera.pdf", "Modelo parcial.pdf"],
          quiz: [
            {
              q: "Para \\(n = 188053\\), ¿con qué \\(x_1\\) se inicia la tabla de Fermat?",
              options: ["\\(433\\)", "\\(434\\)", "\\(437\\)", "\\(94027\\)"],
              answer: 1,
              explain: "\\(\\sqrt{188053} \\approx 433{,}65\\); el primer entero mayor es \\(434\\)."
            },
            {
              q: "Si en la tabla de Fermat se obtiene \\(x = 437\\), \\(y = 54\\), ¿qué factorización resulta?",
              options: ["\\(n = 437 \\cdot 54\\)", "\\(n = 491 \\cdot 383\\)", "\\(n = 437^2 + 54^2\\)", "\\(n = 383 \\cdot 54\\)"],
              answer: 1,
              explain: "\\(n = (x + y)(x - y) = (437 + 54)(437 - 54) = 491 \\cdot 383\\)."
            },
            {
              q: "¿Por qué Fermat es conveniente para pseudoprimos \\(n = p \\cdot q\\) con \\(p\\) y \\(q\\) parecidos?",
              options: [
                "Porque busca factores cerca de \\(\\sqrt{n}\\), donde están \\(p\\) y \\(q\\)",
                "Porque siempre entrega factores primos",
                "Porque prueba los primos desde \\(2\\)",
                "Porque no requiere calcular raíces"
              ],
              answer: 0,
              explain: "Si \\(p \\approx q\\), ambos están cerca de \\(\\sqrt{n}\\) y la tabla de Fermat los encuentra en pocas filas; la factorización por tabla tendría que probar todos los primos desde \\(2\\)."
            }
          ]
        }
      ]
    },
    {
      id: "u3-s3",
      number: "3",
      title: "Aritmética Modular y Zn",
      topics: [
        {
          id: "u3-3-1a",
          code: "3.1 a",
          title: "Grupos",
          summary:
            "Un grupo \\((G ; *)\\) es un conjunto no vacío con una operación que cumple ley de composición interna, asociatividad, existencia de neutro y existencia de simétrico. Si además es conmutativa, el grupo es abeliano.",
          keyPoints: [
            { term: "Axiomas", text: "Para todo \\(x, y, z \\in G\\): 1) LCI: \\(x * y \\in G\\); 2) asociativa; 3) \\(\\exists e \\in G / x * e = e * x = x\\); 4) \\(\\exists x' \\in G / x * x' = x' * x = e\\); 5) conmutativa." },
            { term: "Grupo y grupo abeliano", text: "Cumple 1 a 4 → grupo. Cumple 1 a 5 → grupo conmutativo o abeliano." },
            { term: "Ejemplos del apunte", text: "\\((\\mathbb{N} ; +)\\): no es grupo (falla neutro y simétrico). \\((\\mathbb{N}_0 ; +)\\): no es grupo (falla simétrico). \\((\\mathbb{Z} ; +)\\): grupo abeliano. \\((\\mathbb{Z} ; \\cdot)\\): no es grupo (falla simétrico)." },
            { term: "Propiedades", text: "El neutro es único; cada elemento tiene un único simétrico; todos los elementos son regulares." }
          ],
          table: {
            title: "Análisis de estructuras",
            headers: ["Estructura", "Neutro", "Simétrico", "¿Grupo?"],
            rows: [
              ["\\((\\mathbb{N} ; +)\\)", "No (\\(0 \\notin \\mathbb{N}\\))", "No", "No"],
              ["\\((\\mathbb{N}_0 ; +)\\)", "\\(0\\)", "No (\\(-3 \\notin \\mathbb{N}_0\\))", "No"],
              ["\\((\\mathbb{Z} ; +)\\)", "\\(0\\)", "\\(-x\\)", "Sí, abeliano"],
              ["\\((\\mathbb{Z} ; \\cdot)\\)", "\\(1\\)", "No (\\(\\tfrac{1}{2} \\notin \\mathbb{Z}\\))", "No"]
            ]
          },
          example: {
            title: "Verificar que \\((\\mathbb{Z}_6 ; +)\\) es grupo abeliano",
            statement: "\\(\\mathbb{Z}_6 = \\{0, 1, 2, 3, 4, 5\\}\\) con la suma módulo 6.",
            steps: [
              "LCI: \\(x + y \\pmod 6 = r_6(x + y) \\in \\{0, \\ldots, 5\\}\\). ✓",
              "Asociativa y conmutativa: se heredan de la suma en \\(\\mathbb{Z}\\) al tomar restos. ✓",
              "Neutro: \\(e = 0\\), pues \\(x + 0 \\pmod 6 = x\\). ✓",
              "Simétrico: el de \\(x\\) es \\(6 - x\\) (y el de \\(0\\) es \\(0\\)); ej.: \\(2 + 4 = 6 \\equiv 0 \\pmod 6\\). ✓"
            ],
            result: "\\((\\mathbb{Z}_6 ; +)\\) cumple los 5 axiomas: es grupo abeliano."
          },
          examTip:
            "Al justificar que algo <em>no</em> es grupo, alcanza con indicar un axioma que falla y dar un contraejemplo concreto (por ejemplo, \\(2 \\in \\mathbb{Z}\\) no tiene simétrico para el producto).",
          sources: ["U3 apunte aritmetica entera.pdf"],
          quiz: [
            {
              q: "¿Por qué \\((\\mathbb{N}_0 ; +)\\) no es grupo?",
              options: ["No tiene elemento neutro", "No cumple la ley de composición interna", "Los elementos no nulos no tienen simétrico", "No es asociativa"],
              answer: 2,
              explain: "\\(0\\) es el neutro, pero por ejemplo \\(3\\) necesitaría \\(-3 \\notin \\mathbb{N}_0\\)."
            },
            {
              q: "¿Cuál de estas estructuras es grupo abeliano?",
              options: ["\\((\\mathbb{N} ; +)\\)", "\\((\\mathbb{Z} ; \\cdot)\\)", "\\((\\mathbb{Z} ; +)\\)", "\\((\\mathbb{N}_0 ; +)\\)"],
              answer: 2,
              explain: "\\((\\mathbb{Z} ; +)\\) cumple LCI, asociativa, neutro \\(0\\), simétrico \\(-x\\) y conmutativa."
            },
            {
              q: "En \\((\\mathbb{Z}_9 ; +)\\), ¿cuál es el simétrico de \\(4\\)?",
              options: ["\\(-4\\), que no pertenece a \\(\\mathbb{Z}_9\\)", "\\(5\\)", "\\(4\\)", "\\(7\\)"],
              answer: 1,
              explain: "\\(4 + 5 = 9 \\equiv 0 \\pmod 9\\), y \\(0\\) es el neutro de la suma."
            }
          ]
        },
        {
          id: "u3-3-1b",
          code: "3.1 b",
          title: "Semigrupo, Anillo y Anillos de División",
          summary:
            "Un semigrupo solo exige ley de composición interna y asociatividad. Un anillo \\((A ; + ; \\cdot)\\) combina un grupo abeliano para la suma, un semigrupo para el producto y la distributividad. Los anillos sin divisores de cero se llaman, en el apunte, anillos de división.",
          keyPoints: [
            { term: "Semigrupo", text: "\\((S ; *)\\) con LCI y asociativa. Si además es conmutativa: semigrupo conmutativo; si además tiene neutro: semigrupo conmutativo con unidad. Ej.: \\((\\mathbb{N} ; +)\\) conmutativo sin unidad; \\((\\mathbb{N}_0 ; +)\\) conmutativo con unidad." },
            { term: "Anillo", text: "\\((A ; * ; \\circ)\\) es anillo si: 1) \\((A ; *)\\) es grupo abeliano; 2) \\((A ; \\circ)\\) es semigrupo; 3) \\(\\circ\\) es distributiva respecto de \\(*\\): \\((x * y) \\circ z = x \\circ z * y \\circ z\\)." },
            { term: "Variantes", text: "Producto conmutativo → anillo conmutativo. Con neutro del producto (\\(1\\)) → anillo con identidad. Ej.: \\((\\mathbb{Z} ; + ; \\cdot)\\) es anillo conmutativo con unidad; \\((\\mathbb{N} ; + ; \\cdot)\\) y \\((\\mathbb{N}_0 ; + ; \\cdot)\\) no son anillos." },
            { term: "Divisores de cero", text: "Un anillo tiene divisores de cero si existen \\(x \\ne 0\\), \\(y \\ne 0\\) con \\(x \\cdot y = 0\\). El apunte llama <strong>anillos de división</strong> a los anillos sin divisores de cero (también menciona la versión: anillo con identidad cuyos elementos no nulos son inversibles)." },
            { term: "Importancia", text: "En criptografía, operar en un anillo de división garantiza que ningún producto de elementos no nulos dé cero; con divisores de cero, la encripción puede fallar o exponer el secreto en claro." }
          ],
          formulas: [
            { label: "Distributiva", tex: "(x + y) \\cdot z = x \\cdot z + y \\cdot z" },
            { label: "Divisores de cero", tex: "\\exists x \\ne 0,\\ \\exists y \\ne 0 \\,/\\, x \\cdot y = 0" }
          ],
          example: {
            title: "Clasificar \\((\\mathbb{Z} ; + ; \\cdot)\\)",
            steps: [
              "\\((\\mathbb{Z} ; +)\\) es grupo abeliano (neutro \\(0\\), simétrico \\(-x\\)).",
              "\\((\\mathbb{Z} ; \\cdot)\\) es semigrupo: LCI y asociativa (aunque no sea grupo).",
              "El producto es distributivo respecto de la suma → \\((\\mathbb{Z} ; + ; \\cdot)\\) es anillo.",
              "El producto es conmutativo y tiene neutro \\(1\\) → anillo conmutativo con unidad.",
              "Si \\(x \\ne 0\\) y \\(y \\ne 0\\), entonces \\(x \\cdot y \\ne 0\\): no tiene divisores de cero."
            ],
            result: "\\((\\mathbb{Z} ; + ; \\cdot)\\) es anillo conmutativo con unidad y sin divisores de cero."
          },
          examTip:
            "Para el producto del anillo solo se pide semigrupo, no grupo: por eso \\((\\mathbb{Z} ; + ; \\cdot)\\) es anillo aunque \\((\\mathbb{Z} ; \\cdot)\\) no sea grupo. Para mostrar divisores de cero basta un par concreto, como \\(2 \\cdot 4 = 0\\) en \\(\\mathbb{Z}_8\\).",
          sources: ["U3 apunte aritmetica entera.pdf"],
          quiz: [
            {
              q: "¿Qué estructura es \\((\\mathbb{N} ; +)\\)?",
              options: ["Grupo abeliano", "Semigrupo conmutativo sin unidad", "Semigrupo conmutativo con unidad", "Anillo"],
              answer: 1,
              explain: "Cumple LCI, asociativa y conmutativa, pero \\(0 \\notin \\mathbb{N}\\): no hay neutro."
            },
            {
              q: "¿Qué condiciones definen un anillo \\((A ; + ; \\cdot)\\)?",
              options: [
                "\\((A ; +)\\) y \\((A ; \\cdot)\\) grupos abelianos",
                "\\((A ; +)\\) grupo abeliano, \\((A ; \\cdot)\\) semigrupo y distributiva del producto respecto de la suma",
                "\\((A ; +)\\) semigrupo y \\((A ; \\cdot)\\) grupo",
                "Solo LCI y asociatividad para ambas operaciones"
              ],
              answer: 1,
              explain: "Es la definición del apunte: grupo abeliano para la suma, semigrupo para el producto y distributividad."
            },
            {
              q: "Según el apunte, ¿qué caracteriza a un anillo de división?",
              options: [
                "Que todos sus elementos dividen a cero",
                "Que no tiene divisores de cero: el producto de no nulos nunca es cero",
                "Que la división entera tiene resto cero",
                "Que tiene exactamente un elemento inversible"
              ],
              answer: 1,
              explain: "El apunte llama anillos de división a los anillos sin divisores de cero, propiedad clave para la criptografía."
            }
          ]
        },
        {
          id: "u3-3-1c",
          code: "3.1 c",
          title: "El Anillo Zn",
          summary:
            "\\(\\mathbb{Z}_n = \\{0, 1, \\ldots, n-1\\}\\) con suma y producto módulo \\(n\\) es un anillo conmutativo con unidad. Si \\(n\\) es primo, es anillo de división; si \\(n\\) no es primo, tiene divisores de cero.",
          keyPoints: [
            { term: "Definición", text: "\\(\\mathbb{Z}_n = \\{0 ; 1 ; 2 ; \\ldots ; n-1\\}\\) con \\(+\\) y \\(\\cdot\\) modulares: \\((\\mathbb{Z}_n ; + ; \\cdot)\\) es anillo conmutativo con unidad." },
            { term: "n primo", text: "\\((\\mathbb{Z}_n ; + ; \\cdot)\\) es anillo de división. En la tabla de \\(\\mathbb{Z}_7\\), el \\(0\\) solo aparece en la fila y la columna del \\(0\\)." },
            { term: "n no primo", text: "No es anillo de división: tiene divisores de cero. En \\(\\mathbb{Z}_8\\): \\(2 \\cdot 4 = 0\\), \\(4 \\cdot 4 = 0\\), \\(4 \\cdot 6 = 0\\)." },
            { term: "Encontrarlos", text: "Si \\(n = a \\cdot b\\) con \\(1 < a, b < n\\), entonces \\(a \\cdot b \\equiv 0 \\pmod n\\). Ej.: en \\(\\mathbb{Z}_{15}\\), \\(3 \\cdot 5 = 15 \\equiv 0\\) y \\(6 \\cdot 10 = 60 \\equiv 0\\)." }
          ],
          table: {
            title: "Producto en \\(\\mathbb{Z}_8\\) (8 no es primo)",
            headers: ["\\(\\cdot\\)", "0", "1", "2", "3", "4", "5", "6", "7"],
            rows: [
              ["0", "0", "0", "0", "0", "0", "0", "0", "0"],
              ["1", "0", "1", "2", "3", "4", "5", "6", "7"],
              ["2", "0", "2", "4", "6", "<strong>0</strong>", "2", "4", "6"],
              ["3", "0", "3", "6", "1", "4", "7", "2", "5"],
              ["4", "0", "4", "<strong>0</strong>", "4", "<strong>0</strong>", "4", "<strong>0</strong>", "4"],
              ["5", "0", "5", "2", "7", "4", "1", "6", "3"],
              ["6", "0", "6", "4", "2", "<strong>0</strong>", "6", "4", "2"],
              ["7", "0", "7", "6", "5", "4", "3", "2", "1"]
            ]
          },
          example: {
            title: "Divisores de cero en \\(\\mathbb{Z}_8\\) y \\(\\mathbb{Z}_{15}\\)",
            statement: "Ejercicio de la guía: hallar los divisores de cero.",
            steps: [
              "\\(\\mathbb{Z}_8\\): en la tabla aparecen ceros fuera de la fila y columna del \\(0\\) en los productos \\(2 \\cdot 4\\), \\(4 \\cdot 2\\), \\(4 \\cdot 4\\), \\(4 \\cdot 6\\), \\(6 \\cdot 4\\).",
              "Divisores de cero de \\(\\mathbb{Z}_8\\): \\(\\{2, 4, 6\\}\\).",
              "\\(\\mathbb{Z}_{15}\\): \\(15 = 3 \\cdot 5\\) → \\(3 \\cdot 5 \\equiv 0\\); \\(6 \\cdot 5 = 30 \\equiv 0\\); \\(9 \\cdot 5 = 45 \\equiv 0\\); \\(12 \\cdot 5 = 60 \\equiv 0\\); \\(10 \\cdot 3 = 30 \\equiv 0\\).",
              "Divisores de cero de \\(\\mathbb{Z}_{15}\\): \\(\\{3, 5, 6, 9, 10, 12\\}\\).",
              "\\(\\mathbb{Z}_{11}\\): \\(11\\) es primo → no tiene divisores de cero."
            ],
            result: "\\(\\mathbb{Z}_8\\): \\(\\{2, 4, 6\\}\\); \\(\\mathbb{Z}_{15}\\): \\(\\{3, 5, 6, 9, 10, 12\\}\\); \\(\\mathbb{Z}_{11}\\): ninguno."
          },
          examTip:
            "La pregunta típica «¿qué característica tiene \\(\\mathbb{Z}_n\\) con \\(n\\) primo?» se responde: es anillo de división (sin divisores de cero), y por eso todo elemento no nulo tiene inverso multiplicativo.",
          sources: ["U3 apunte aritmetica entera.pdf", "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"],
          quiz: [
            {
              q: "¿Cuál de estos anillos \\(\\mathbb{Z}_n\\) es anillo de división?",
              options: ["\\(\\mathbb{Z}_9\\)", "\\(\\mathbb{Z}_{11}\\)", "\\(\\mathbb{Z}_{15}\\)", "\\(\\mathbb{Z}_{24}\\)"],
              answer: 1,
              explain: "\\(11\\) es primo. \\(9\\), \\(15\\) y \\(24\\) son compuestos y tienen divisores de cero (ej.: \\(3 \\cdot 3 \\equiv 0 \\pmod 9\\))."
            },
            {
              q: "¿Qué par muestra que \\(\\mathbb{Z}_{12}\\) tiene divisores de cero?",
              options: ["\\(5 \\cdot 7\\)", "\\(3 \\cdot 4\\)", "\\(1 \\cdot 12\\)", "\\(7 \\cdot 11\\)"],
              answer: 1,
              explain: "\\(3 \\cdot 4 = 12 \\equiv 0 \\pmod{12}\\) con \\(3 \\ne 0\\) y \\(4 \\ne 0\\). \\(5 \\cdot 7 = 35 \\equiv 11\\), \\(7 \\cdot 11 = 77 \\equiv 5\\), y \\(12 \\notin \\mathbb{Z}_{12}\\)."
            },
            {
              q: "En \\(\\mathbb{Z}_8\\), ¿cuánto vale \\(6 \\cdot 4\\)?",
              options: ["\\(24\\)", "\\(0\\)", "\\(2\\)", "\\(4\\)"],
              answer: 1,
              explain: "\\(6 \\cdot 4 = 24 = 3 \\cdot 8 + 0\\), así que \\(r_8(24) = 0\\): \\(6\\) y \\(4\\) son divisores de cero."
            }
          ]
        },
        {
          id: "u3-3-2a",
          code: "3.2 a",
          title: "Suma y Producto Modular",
          summary:
            "En \\(\\mathbb{Z}_n\\) se suma y se multiplica como en \\(\\mathbb{Z}\\) y luego se toma el resto de dividir por \\(n\\). El resto se obtiene con calculadora con el mismo procedimiento de las congruencias.",
          keyPoints: [
            { term: "Suma", text: "\\(x + y \\pmod n = r_n(x + y)\\). Ej.: \\(4 + 5 \\pmod 7 = r_7(9) = 2\\)." },
            { term: "Producto", text: "\\(x \\cdot y \\pmod n = r_n(x \\cdot y)\\). Ej.: \\(4 \\cdot 5 \\pmod 7 = r_7(20) = 6\\)." },
            { term: "Calculadora", text: "1) Dividir el número por el módulo; 2) restar la parte entera; 3) multiplicar el saldo por el módulo; 4) redondear si es necesario. Conviene guardar el módulo en memoria." },
            { term: "Reducir en el camino", text: "Se puede tomar el resto en pasos intermedios: el producto de factores ya reducidos da el mismo resto (así trabaja el apunte en el ejemplo \\(3^{90} \\pmod{23}\\) y en la potenciación binaria)." }
          ],
          formulas: [
            { label: "Suma modular", tex: "x + y \\pmod n = r_n(x + y)" },
            { label: "Producto modular", tex: "x \\cdot y \\pmod n = r_n(x \\cdot y)" }
          ],
          example: {
            title: "Operar en \\(\\mathbb{Z}_{13}\\)",
            statement: "Calcular \\(9 + 11\\) y \\(9 \\cdot 11\\) en \\(\\mathbb{Z}_{13}\\).",
            steps: [
              "Suma: \\(9 + 11 = 20\\); \\(20 / 13 = 1{,}538\\ldots\\); \\(0{,}538\\ldots \\cdot 13 = 7\\) → \\(r_{13}(20) = 7\\).",
              "Producto: \\(9 \\cdot 11 = 99\\); \\(99 / 13 = 7{,}615\\ldots\\); \\(0{,}615\\ldots \\cdot 13 = 8\\) → \\(r_{13}(99) = 8\\).",
              "Verificación: \\(20 = 1 \\cdot 13 + 7\\) y \\(99 = 7 \\cdot 13 + 8\\). ✓"
            ],
            result: "En \\(\\mathbb{Z}_{13}\\): \\(9 + 11 = 7\\) y \\(9 \\cdot 11 = 8\\)."
          },
          examTip:
            "El resultado siempre debe quedar en \\(\\{0, \\ldots, n-1\\}\\): responder \\(20\\) o \\(99\\) en \\(\\mathbb{Z}_{13}\\) es un error. Si la calculadora devuelve \\(7{,}9999\\ldots\\), se redondea a \\(8\\).",
          sources: ["U3 apunte aritmetica entera.pdf", "PRINCIPIOS de la ARITMÉTICA MODULAR | Pensando Numéricamente"],
          quiz: [
            {
              q: "¿Cuánto vale \\(7 \\cdot 8\\) en \\(\\mathbb{Z}_{11}\\)?",
              options: ["\\(56\\)", "\\(1\\)", "\\(4\\)", "\\(5\\)"],
              answer: 1,
              explain: "\\(56 = 5 \\cdot 11 + 1\\), luego \\(r_{11}(56) = 1\\). (Por eso \\(7\\) y \\(8\\) son inversos multiplicativos en \\(\\mathbb{Z}_{11}\\).)"
            },
            {
              q: "¿Cuánto vale \\(6 + 5\\) en \\(\\mathbb{Z}_7\\)?",
              options: ["\\(11\\)", "\\(4\\)", "\\(1\\)", "\\(0\\)"],
              answer: 1,
              explain: "\\(6 + 5 = 11 = 1 \\cdot 7 + 4\\), así que \\(r_7(11) = 4\\)."
            },
            {
              q: "Con calculadora, \\(250 / 17 = 14{,}70588\\ldots\\) ¿Cuánto vale \\(250 \\pmod{17}\\)?",
              options: ["\\(14\\)", "\\(7\\)", "\\(12\\)", "\\(70\\)"],
              answer: 2,
              explain: "\\(0{,}70588\\ldots \\cdot 17 = 12\\). Verificación: \\(14 \\cdot 17 = 238\\) y \\(250 - 238 = 12\\)."
            }
          ]
        },
        {
          id: "u3-3-2b",
          code: "3.2 b",
          title: "Inversos Aditivo y Multiplicativo",
          summary:
            "En \\(\\mathbb{Z}_n\\), el inverso aditivo de \\(x\\) es el \\(y\\) con \\(x + y \\equiv 0\\), y se calcula como \\(y = (-1)(x - n)\\). El inverso multiplicativo es el \\(y = x^{-1}\\) con \\(x \\cdot y \\equiv 1\\), y se obtiene iterando \\(y_k = \\frac{k \\cdot n + 1}{x}\\) hasta que dé entero.",
          keyPoints: [
            { term: "Inverso aditivo", text: "\\(y\\) es inverso aditivo de \\(x \\iff x + y \\pmod n = 0\\) (neutro de la suma). Cálculo: \\(y = (-1)(x - n) = n - x\\). Ej.: en \\(\\mathbb{Z}_7\\), el de \\(4\\) es \\(3\\)." },
            { term: "Inverso multiplicativo", text: "\\(y = x^{-1} \\iff x \\cdot y \\pmod n = 1\\) (neutro del producto)." },
            { term: "Por qué la sucesión", text: "\\(x \\cdot y \\equiv 1 \\pmod n\\) significa \\(x \\cdot y = k \\cdot n + 1\\) para algún \\(k \\in \\mathbb{Z}\\); despejando, \\(y = \\frac{k \\cdot n + 1}{x}\\). Se itera \\(k = 1, 2, 3, \\ldots\\) hasta que \\(y_k \\in \\mathbb{Z}\\)." },
            { term: "Existencia", text: "\\(x \\cdot y - k \\cdot n = 1\\) es una diofántica: tiene solución \\(\\iff (x : n) = 1\\). Si \\(n\\) es primo, todo \\(x \\ne 0\\) es invertible; si no, solo los coprimos con \\(n\\) (ej.: \\(2\\) no tiene inverso en \\(\\mathbb{Z}_6\\))." }
          ],
          formulas: [
            { label: "Inverso aditivo", tex: "y = (-1)(x - n) \\quad \\text{tal que} \\quad x + y \\equiv 0 \\pmod n" },
            { label: "Inverso multiplicativo", tex: "y_k = \\frac{k \\cdot n + 1}{x}, \\quad k = 1, 2, \\ldots \\text{ hasta } y_k \\in \\mathbb{Z}" }
          ],
          table: {
            title: "Iteración para los inversos de 4 y 5 en \\(\\mathbb{Z}_{17}\\)",
            headers: ["\\(k\\)", "\\(k \\cdot 17 + 1\\)", "\\(y_k\\) para \\(x = 4\\)", "\\(y_k\\) para \\(x = 5\\)"],
            rows: [
              ["1", "18", "\\(18/4 = 4{,}5\\) ✗", "\\(18/5 = 3{,}6\\) ✗"],
              ["2", "35", "\\(35/4 = 8{,}75\\) ✗", "\\(35/5 = 7\\) ✓"],
              ["3", "52", "\\(52/4 = 13\\) ✓", "—"]
            ]
          },
          example: {
            title: "En \\(\\mathbb{Z}_{17}\\), hallar los inversos de 4 y 5 (modelo de parcial)",
            steps: [
              "Inverso multiplicativo de \\(4\\): \\(y_k = \\frac{17k + 1}{4}\\). \\(k = 1\\): \\(4{,}5\\); \\(k = 2\\): \\(8{,}75\\); \\(k = 3\\): \\(13 \\in \\mathbb{Z}\\) → \\(4^{-1} = 13\\).",
              "Verificación: \\(4 \\cdot 13 = 52 = 3 \\cdot 17 + 1\\) → \\(52 \\pmod{17} = 1\\). ✓",
              "Inverso multiplicativo de \\(5\\): \\(y_k = \\frac{17k + 1}{5}\\). \\(k = 1\\): \\(3{,}6\\); \\(k = 2\\): \\(7 \\in \\mathbb{Z}\\) → \\(5^{-1} = 7\\).",
              "Verificación: \\(5 \\cdot 7 = 35 = 2 \\cdot 17 + 1\\). ✓",
              "Inversos aditivos: de \\(4\\): \\((-1)(4 - 17) = 13\\); de \\(5\\): \\((-1)(5 - 17) = 12\\). Verificación: \\(4 + 13 = 17 \\equiv 0\\), \\(5 + 12 = 17 \\equiv 0\\)."
            ],
            result: "En \\(\\mathbb{Z}_{17}\\): \\(4^{-1} = 13\\), \\(5^{-1} = 7\\); opuestos: \\(-4 = 13\\), \\(-5 = 12\\)."
          },
          examTip:
            "Si el enunciado dice solo «inversos», conviene dar ambos (aditivo y multiplicativo) y verificar cada uno. Que en \\(\\mathbb{Z}_{17}\\) el \\(13\\) sea a la vez opuesto e inverso de \\(4\\) es una coincidencia: no ocurre en general (ej.: \\(5\\) tiene opuesto \\(12\\) e inverso \\(7\\)).",
          sources: [
            "U3 apunte aritmetica entera.pdf",
            "Modelo parcial.pdf",
            "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"
          ],
          quiz: [
            {
              q: "¿Cuál es el inverso multiplicativo de \\(7\\) en \\(\\mathbb{Z}_{15}\\)?",
              options: ["\\(8\\)", "\\(13\\)", "\\(2\\)", "No existe"],
              answer: 1,
              explain: "\\(y_k = \\frac{15k + 1}{7}\\): para \\(k = 1, \\ldots, 5\\) no es entero; \\(k = 6\\): \\(91/7 = 13\\). Verificación: \\(7 \\cdot 13 = 91 = 6 \\cdot 15 + 1\\). (\\(8\\) es el inverso aditivo.)"
            },
            {
              q: "¿Cuál es el inverso aditivo de \\(9\\) en \\(\\mathbb{Z}_{13}\\)?",
              options: ["\\(3\\)", "\\(4\\)", "\\(-9\\)", "\\(22\\)"],
              answer: 1,
              explain: "\\(y = (-1)(9 - 13) = 4\\), y \\(9 + 4 = 13 \\equiv 0 \\pmod{13}\\)."
            },
            {
              q: "¿Por qué \\(2\\) no tiene inverso multiplicativo en \\(\\mathbb{Z}_6\\)?",
              options: [
                "Porque \\(6k + 1\\) es siempre impar y nunca es divisible por \\(2\\)",
                "Porque \\(2\\) es primo",
                "Porque el inverso sería \\(4\\) y \\(4 \\notin \\mathbb{Z}_6\\)",
                "Porque \\(\\mathbb{Z}_6\\) no tiene neutro del producto"
              ],
              answer: 0,
              explain: "\\(y_k = \\frac{6k + 1}{2}\\) nunca es entero. Equivalentemente, \\((2 : 6) = 2 \\ne 1\\), así que \\(2y - 6k = 1\\) no es resoluble."
            }
          ]
        },
        {
          id: "u3-3-2c",
          code: "3.2 c",
          title: "Potencias Modulares",
          summary:
            "La potenciación modular es la base de RSA, Diffie-Hellman y ElGamal. El Teorema de Fermat (\\(a^{p-1} \\equiv 1 \\pmod p\\) con \\(p\\) primo) simplifica exponentes, y el algoritmo binario con la tabla \\(a_i, k_i, c_i\\) calcula \\(a^k \\pmod n\\) para exponentes grandes.",
          keyPoints: [
            { term: "Teorema de Fermat", text: "Si \\(p\\) es primo y \\(a \\in \\mathbb{Z}_p\\), \\(a \\ne 0\\): \\(a^{p-1} \\pmod p = 1\\). Ej.: \\(3^{90} = (3^{22})^4 \\cdot 3^2 \\equiv 1 \\cdot 9 = 9 \\pmod{23}\\)." },
            { term: "Tabla binaria: inicio", text: "Para \\(a^k \\pmod n\\): fila \\(i = 0\\) con \\(a_0 = a\\), \\(k_0 = k\\), \\(c_0 = 1\\)." },
            { term: "Tabla binaria: filas", text: "\\(a_i = a_{i-1}^2 \\pmod n\\). Si \\(k_{i-1}\\) es par: \\(k_i = k_{i-1}/2\\), \\(c_i = c_{i-1}\\). Si es impar: \\(k_i = (k_{i-1} - 1)/2\\), \\(c_i = a_{i-1} \\cdot c_{i-1} \\pmod n\\)." },
            { term: "Tabla binaria: fin", text: "Cuando \\(k_i = 1\\): \\(a^k \\pmod n = a_i \\cdot c_i \\pmod n\\). Ej. del apunte: \\(3^{26} \\pmod{79} = 16 \\cdot 36 \\pmod{79} = 23\\)." }
          ],
          formulas: [
            { label: "Teorema de Fermat", tex: "p \\text{ primo},\\ a \\in \\mathbb{Z}_p,\\ a \\ne 0 \\;\\Rightarrow\\; a^{p-1} \\equiv 1 \\pmod p" },
            { label: "Paso de la tabla", tex: "a_i = a_{i-1}^2,\\quad k_i = \\left\\lfloor \\tfrac{k_{i-1}}{2} \\right\\rfloor,\\quad c_i = \\begin{cases} c_{i-1} & k_{i-1} \\text{ par} \\\\ a_{i-1} c_{i-1} & k_{i-1} \\text{ impar} \\end{cases} \\pmod n" }
          ],
          table: {
            title: "Potenciación binaria: \\(27^{19} \\pmod{253}\\) (modelo de parcial)",
            headers: ["\\(i\\)", "\\(a_i\\)", "\\(k_i\\)", "\\(c_i\\)", "origen"],
            rows: [
              ["0", "27", "19", "1", "condiciones iniciales"],
              ["1", "223", "9", "27", "\\(k_0\\) impar: \\(27^2 = 729 \\equiv 223\\); \\(c_1 = 27 \\cdot 1\\)"],
              ["2", "141", "4", "202", "\\(k_1\\) impar: \\(223^2 \\equiv 141\\); \\(c_2 = 223 \\cdot 27 = 6021 \\equiv 202\\)"],
              ["3", "147", "2", "202", "\\(k_2\\) par: \\(141^2 \\equiv 147\\); \\(c_3 = c_2\\)"],
              ["4", "104", "1", "202", "\\(k_3\\) par: \\(147^2 \\equiv 104\\); \\(c_4 = c_3\\)"]
            ]
          },
          example: {
            title: "Calcular \\(27^{19} \\pmod{253}\\)",
            steps: [
              "Fila 0: \\(a_0 = 27\\), \\(k_0 = 19\\), \\(c_0 = 1\\).",
              "\\(k_0 = 19\\) impar: \\(a_1 = 729 \\pmod{253} = 223\\), \\(k_1 = (19 - 1)/2 = 9\\), \\(c_1 = 27 \\cdot 1 = 27\\).",
              "\\(k_1 = 9\\) impar: \\(a_2 = 223^2 = 49729 \\pmod{253} = 141\\), \\(k_2 = 4\\), \\(c_2 = 223 \\cdot 27 = 6021 \\pmod{253} = 202\\).",
              "\\(k_2 = 4\\) par: \\(a_3 = 141^2 = 19881 \\pmod{253} = 147\\), \\(k_3 = 2\\), \\(c_3 = 202\\).",
              "\\(k_3 = 2\\) par: \\(a_4 = 147^2 = 21609 \\pmod{253} = 104\\), \\(k_4 = 1\\), \\(c_4 = 202\\) → fin.",
              "Resultado: \\(a_4 \\cdot c_4 = 104 \\cdot 202 = 21008 = 83 \\cdot 253 + 9\\)."
            ],
            result: "\\(27^{19} \\pmod{253} = 9\\)."
          },
          examTip:
            "La paridad que decide \\(k_i\\) y \\(c_i\\) es la de la fila <strong>anterior</strong> (\\(k_{i-1}\\)), y \\(c_i\\) se multiplica por \\(a_{i-1}\\), no por \\(a_i\\). No olvidar el último producto \\(a_i \\cdot c_i\\) al llegar a \\(k_i = 1\\). Fermat solo se aplica con módulo primo (\\(253 = 11 \\cdot 23\\) no lo es).",
          sources: ["U3 apunte aritmetica entera.pdf", "Modelo parcial.pdf"],
          quiz: [
            {
              q: "Por el Teorema de Fermat, ¿cuánto vale \\(2^{22} \\pmod{23}\\)?",
              options: ["\\(0\\)", "\\(1\\)", "\\(2\\)", "\\(22\\)"],
              answer: 1,
              explain: "\\(23\\) es primo y \\(2 \\ne 0\\) en \\(\\mathbb{Z}_{23}\\), luego \\(2^{23 - 1} \\equiv 1 \\pmod{23}\\)."
            },
            {
              q: "¿Cuánto vale \\(5^{100} \\pmod 7\\)?",
              options: ["\\(1\\)", "\\(2\\)", "\\(4\\)", "\\(5\\)"],
              answer: 1,
              explain: "Por Fermat \\(5^6 \\equiv 1 \\pmod 7\\). \\(100 = 6 \\cdot 16 + 4\\), así que \\(5^{100} \\equiv 5^4 = 625 = 89 \\cdot 7 + 2 \\equiv 2\\)."
            },
            {
              q: "En la tabla binaria de \\(3^{26} \\pmod{79}\\), la fila 1 es \\((a_1, k_1, c_1) = (9, 13, 1)\\). ¿Cuál es la fila 2?",
              options: ["\\((2, 6, 9)\\)", "\\((81, 6, 9)\\)", "\\((2, 6, 1)\\)", "\\((2, 7, 9)\\)"],
              answer: 0,
              explain: "\\(a_2 = 9^2 = 81 \\equiv 2 \\pmod{79}\\); \\(k_1 = 13\\) es impar → \\(k_2 = (13 - 1)/2 = 6\\) y \\(c_2 = a_1 \\cdot c_1 = 9 \\cdot 1 = 9\\)."
            }
          ]
        }
      ]
    }
  ]
});
