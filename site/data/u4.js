window.COURSE_UNITS = window.COURSE_UNITS || [];
window.COURSE_UNITS.push({
  id: "u4",
  number: 4,
  title: "Álgebra de Boole",
  source: "U4 apunte Boole.pdf",
  sections: [
    {
      id: "u4-s1",
      number: "1",
      title: "Introducción y Operaciones Básicas",
      topics: [
        {
          id: "u4-1-1",
          code: "1.1",
          title: "Definición de álgebra de Boole",
          summary:
            "Un álgebra de Boole es el conjunto \\(B = \\{0;1\\}\\) junto con dos operaciones binarias, la suma \\((+)\\) y el producto \\((\\cdot)\\), y una operación unaria, el complemento \\((\\overline{\\phantom{x}})\\), de modo que se cumplen las propiedades del álgebra de Boole para cualquier elemento de \\(B\\).",
          keyPoints: [
            { term: "Conjunto soporte", text: "Solo hay dos valores posibles: \\(0\\) y \\(1\\). Toda operación devuelve otra vez \\(0\\) o \\(1\\)." },
            { term: "Operaciones binarias", text: "Suma booleana \\(x + y\\) y producto booleano \\(x \\cdot y\\) (también escrito \\(xy\\))." },
            { term: "Operación unaria", text: "El complemento \\(\\overline{x}\\) invierte el valor: \\(\\overline{0} = 1\\), \\(\\overline{1} = 0\\)." },
            { term: "Otra notación", text: "Las mismas operaciones se simbolizan también con \\(\\vee\\) (suma), \\(\\wedge\\) (producto) y \\(\\neg\\) (complemento)." },
            { term: "Interpretación", text: "Cada entrada de un dispositivo digital se modela como un \\(1\\) o un \\(0\\); por eso el álgebra de Boole sirve para modelar circuitos." }
          ],
          formulas: [
            { label: "Estructura", tex: "\\left(B = \\{0;1\\},\\; +,\\; \\cdot,\\; \\overline{\\phantom{x}}\\right)" }
          ],
          table: {
            title: "Notaciones equivalentes",
            headers: ["Operación", "Notación del apunte", "Notación lógica", "Aridad"],
            rows: [
              ["Suma booleana", "\\(x + y\\)", "\\(x \\vee y\\)", "binaria"],
              ["Producto booleano", "\\(x \\cdot y\\)", "\\(x \\wedge y\\)", "binaria"],
              ["Complemento", "\\(\\overline{x}\\)", "\\(\\neg x\\)", "unaria"]
            ]
          },
          example: {
            title: "Evaluar una expresión booleana",
            statement: "Calcular \\(\\overline{1 + 0} + \\overline{0} \\cdot 1\\).",
            steps: [
              "Primero se resuelven las operaciones dentro del complemento: \\(1 + 0 = 1\\).",
              "Complemento: \\(\\overline{1} = 0\\) y \\(\\overline{0} = 1\\).",
              "Producto: \\(\\overline{0} \\cdot 1 = 1 \\cdot 1 = 1\\).",
              "Suma final: \\(0 + 1 = 1\\)."
            ],
            result: "\\(\\overline{1 + 0} + \\overline{0} \\cdot 1 = 1\\)"
          },
          examTip:
            "Si piden «definir álgebra de Boole», hay que nombrar los tres elementos: el conjunto \\(B=\\{0;1\\}\\), las dos operaciones binarias (\\(+\\), \\(\\cdot\\)) y la unaria (complemento), y aclarar que deben verificarse las propiedades.",
          sources: ["U4 apunte Boole.pdf", "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"],
          quiz: [
            {
              q: "¿Qué estructura define el apunte como álgebra de Boole?",
              options: [
                "\\(B = \\{0;1\\}\\) con suma, producto y complemento que verifican las propiedades booleanas",
                "\\(\\mathbb{Z}\\) con la suma y el producto usuales",
                "\\(B = \\{0;1\\}\\) solo con suma y producto, sin operación unaria",
                "\\(B = \\{0;1;2\\}\\) con suma y producto módulo 3"
              ],
              answer: 0,
              explain: "La definición exige el conjunto \\(\\{0;1\\}\\), dos operaciones binarias y el complemento como operación unaria."
            },
            {
              q: "¿Cuál es el valor de \\(\\overline{1 + 0} + 1 \\cdot 0\\)?",
              options: ["\\(0\\)", "\\(1\\)", "\\(2\\)", "No está definido"],
              answer: 0,
              explain: "\\(1+0 = 1\\), su complemento es \\(0\\); además \\(1 \\cdot 0 = 0\\). Entonces \\(0 + 0 = 0\\)."
            },
            {
              q: "En notación lógica, los símbolos \\(\\vee\\), \\(\\wedge\\) y \\(\\neg\\) corresponden respectivamente a:",
              options: [
                "producto, suma y complemento",
                "suma, producto y complemento",
                "complemento, suma y producto",
                "suma, complemento y producto"
              ],
              answer: 1,
              explain: "El apunte aclara que \\(+\\), \\(\\cdot\\) y el complemento también se simbolizan \\(\\vee\\), \\(\\wedge\\) y \\(\\neg\\)."
            }
          ]
        },
        {
          id: "u4-1-2",
          code: "1.2",
          title: "Operaciones básicas",
          summary:
            "Las operaciones se definen por tablas con todos los resultados posibles. La suma booleana vale \\(0\\) solo si todas las entradas son \\(0\\); el producto booleano vale \\(1\\) solo si todas las entradas son \\(1\\); el complemento invierte el valor.",
          keyPoints: [
            { term: "Suma booleana", text: "Resulta \\(0\\) si y solo si todos los elementos de entrada son \\(0\\); en cualquier otro caso resulta \\(1\\)." },
            { term: "Producto booleano", text: "Resulta \\(1\\) si y solo si todos los elementos de entrada son \\(1\\); en cualquier otro caso resulta \\(0\\)." },
            { term: "Complemento", text: "Resulta \\(1\\) si la entrada es \\(0\\) y viceversa." },
            { term: "Más de dos entradas", text: "Las dos reglas anteriores valen para \\(n\\) elementos: basta un \\(1\\) para que la suma dé \\(1\\) y basta un \\(0\\) para que el producto dé \\(0\\)." },
            { term: "Ojo con la aritmética", text: "En \\(B\\) se cumple \\(1 + 1 = 1\\): no es la suma de enteros ni la suma módulo 2." }
          ],
          formulas: [
            { label: "Suma de n elementos", tex: "\\sum_{i=1}^{n} x_i = 0 \\iff \\forall i \\in [1,n]:\\; x_i = 0" },
            { label: "Producto de n elementos", tex: "\\prod_{i=1}^{n} x_i = 1 \\iff \\forall i \\in [1,n]:\\; x_i = 1" }
          ],
          table: {
            title: "Tablas de las operaciones básicas",
            headers: ["\\(x\\)", "\\(y\\)", "\\(x + y\\)", "\\(x \\cdot y\\)", "\\(\\overline{x}\\)"],
            rows: [
              ["0", "0", "0", "0", "1"],
              ["0", "1", "1", "0", "1"],
              ["1", "0", "1", "0", "0"],
              ["1", "1", "1", "1", "0"]
            ]
          },
          example: {
            title: "Operaciones con varias entradas",
            statement: "Calcular \\(A = 0 + 0 + 1 + 0\\), \\(P = 1 \\cdot 1 \\cdot 0 \\cdot 1\\) y \\(C = \\overline{A} + \\overline{P}\\).",
            steps: [
              "\\(A\\): hay al menos una entrada igual a \\(1\\), entonces la suma no puede ser \\(0\\): \\(A = 1\\).",
              "\\(P\\): hay una entrada igual a \\(0\\), entonces el producto no puede ser \\(1\\): \\(P = 0\\).",
              "\\(\\overline{A} = \\overline{1} = 0\\) y \\(\\overline{P} = \\overline{0} = 1\\).",
              "\\(C = 0 + 1 = 1\\)."
            ],
            result: "\\(A = 1\\), \\(P = 0\\), \\(C = 1\\)"
          },
          examTip:
            "El error más común es escribir \\(1 + 1 = 0\\) o \\(1 + 1 = 2\\). Recordar la regla del apunte: la suma solo da \\(0\\) cuando todas las entradas son \\(0\\).",
          sources: [
            "U4 apunte Boole.pdf",
            "✅ Compuertas Lógicas; AND, OR, NOT, NAND, NOR, XOR, XNOR (FUNCIONAMIENTO) | Electrónica Digital 😊"
          ],
          quiz: [
            {
              q: "En el álgebra de Boole, \\(1 + 1\\) es igual a:",
              options: ["\\(0\\)", "\\(1\\)", "\\(2\\)", "\\(10\\)"],
              answer: 1,
              explain: "La suma booleana vale \\(0\\) solo si todas las entradas son \\(0\\); en cualquier otro caso vale \\(1\\)."
            },
            {
              q: "\\(x_1 + x_2 + x_3 + x_4 = 0\\) ocurre exactamente cuando:",
              options: [
                "al menos una variable vale \\(0\\)",
                "exactamente una variable vale \\(0\\)",
                "todas las variables valen \\(0\\)",
                "hay una cantidad par de unos"
              ],
              answer: 2,
              explain: "Por definición, \\(\\sum x_i = 0 \\iff x_i = 0\\) para todo \\(i\\)."
            },
            {
              q: "¿Cuánto vale \\((1 \\cdot 1 \\cdot 0) + \\overline{0} \\cdot 1\\)?",
              options: ["\\(0\\)", "\\(1\\)", "\\(2\\)", "Depende del orden de las operaciones"],
              answer: 1,
              explain: "\\(1 \\cdot 1 \\cdot 0 = 0\\) y \\(\\overline{0} \\cdot 1 = 1 \\cdot 1 = 1\\); luego \\(0 + 1 = 1\\)."
            }
          ]
        },
        {
          id: "u4-1-3",
          code: "1.3",
          title: "Propiedades del álgebra de Boole",
          summary:
            "Las propiedades (doble complemento, idempotencia, neutros, acotación, conmutativa, asociativa, distributiva, De Morgan, absorción e inversos) aparecen de a pares: cada ley de la suma tiene su versión dual para el producto. Son las herramientas para transformar y simplificar expresiones.",
          keyPoints: [
            { term: "Distributiva doble", text: "A diferencia de los números, también distribuye la suma sobre el producto: \\(x + yz = (x+y)(x+z)\\)." },
            { term: "Neutros y acotación", text: "\\(0\\) es neutro de la suma y \\(1\\) del producto; \\(1\\) «absorbe» en la suma (\\(x+1=1\\)) y \\(0\\) en el producto (\\(x \\cdot 0 = 0\\))." },
            { term: "Inversos u opuestos", text: "\\(x + \\overline{x} = 1\\) (suma de opuestos) y \\(x \\cdot \\overline{x} = 0\\) (producto de opuestos). Se usan para completar variables en las formas normales." },
            { term: "De Morgan", text: "El complemento de una suma es el producto de los complementos, y el complemento de un producto es la suma de los complementos." },
            { term: "Pares duales", text: "Cada fila de la tabla de propiedades se obtiene de la otra intercambiando \\(+\\) con \\(\\cdot\\) y \\(0\\) con \\(1\\)." }
          ],
          formulas: [
            { label: "De Morgan", tex: "\\overline{x + y} = \\overline{x}\\,\\overline{y} \\qquad \\overline{x\\,y} = \\overline{x} + \\overline{y}" },
            { label: "Absorción", tex: "x + x\\,y = x \\qquad x\\,(x + y) = x" },
            { label: "Distributiva", tex: "x\\,(y + z) = x\\,y + x\\,z \\qquad x + y\\,z = (x + y)(x + z)" }
          ],
          table: {
            title: "Tabla de propiedades (versión suma y versión producto)",
            headers: ["Propiedad", "Suma", "Producto"],
            rows: [
              ["Doble complemento", "\\(\\overline{\\overline{x}} = x\\)", "\\(\\overline{\\overline{x}} = x\\)"],
              ["Idempotencia", "\\(x + x = x\\)", "\\(x \\cdot x = x\\)"],
              ["Elemento neutro", "\\(x + 0 = x\\)", "\\(x \\cdot 1 = x\\)"],
              ["Acotación", "\\(x + 1 = 1\\)", "\\(x \\cdot 0 = 0\\)"],
              ["Conmutativa", "\\(x + y = y + x\\)", "\\(x\\,y = y\\,x\\)"],
              ["Asociativa", "\\((x + y) + z = x + (y + z)\\)", "\\((x\\,y)\\,z = x\\,(y\\,z)\\)"],
              ["Distributiva", "\\(x + y\\,z = (x + y)(x + z)\\)", "\\(x\\,(y + z) = x\\,y + x\\,z\\)"],
              ["De Morgan", "\\(\\overline{x + y} = \\overline{x}\\,\\overline{y}\\)", "\\(\\overline{x\\,y} = \\overline{x} + \\overline{y}\\)"],
              ["Absorción", "\\(x + x\\,y = x\\)", "\\(x\\,(x + y) = x\\)"],
              ["Inversos / opuestos", "\\(x + \\overline{x} = 1\\)", "\\(x \\cdot \\overline{x} = 0\\)"]
            ]
          },
          example: {
            title: "Demostrar dos identidades con propiedades",
            statement: "Probar (a) \\(x + x\\,y = x\\) y (b) \\(x + \\overline{x}\\,y = x + y\\), indicando la propiedad usada en cada paso.",
            steps: [
              "(a) \\(x + x\\,y = x \\cdot 1 + x\\,y\\) (elemento neutro del producto).",
              "\\(= x\\,(1 + y)\\) (distributiva, se extrae \\(x\\)).",
              "\\(= x \\cdot 1\\) (acotación: \\(1 + y = 1\\)) \\(= x\\) (neutro del producto).",
              "(b) \\(x + \\overline{x}\\,y = (x + \\overline{x})(x + y)\\) (distributiva de la suma respecto del producto).",
              "\\(= 1 \\cdot (x + y)\\) (suma de opuestos) \\(= x + y\\) (neutro del producto).",
              "Control con tabla: para \\((x,y) = (0,0),(0,1),(1,0),(1,1)\\) ambos lados de (b) valen \\(0,1,1,1\\)."
            ],
            result: "Ambas identidades quedan demostradas; (a) es la ley de absorción."
          },
          examTip:
            "En los ejercicios de «simplificar indicando qué leyes se aplican» se evalúa nombrar la propiedad en cada paso. La distributiva de la suma sobre el producto, \\(x + yz = (x+y)(x+z)\\), es la que más se olvida.",
          sources: [
            "U4 apunte Boole.pdf",
            "Propiedades del Álgebra de Boole",
            "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"
          ],
          quiz: [
            {
              q: "Por De Morgan, \\(\\overline{x + y}\\) es igual a:",
              options: [
                "\\(\\overline{x} + \\overline{y}\\)",
                "\\(\\overline{x}\\,\\overline{y}\\)",
                "\\(x\\,y\\)",
                "\\(\\overline{x} + y\\)"
              ],
              answer: 1,
              explain: "El complemento de una suma es el producto de los complementos: \\(\\overline{x+y} = \\overline{x}\\,\\overline{y}\\)."
            },
            {
              q: "Simplificar \\(x + x\\,y + \\overline{x}\\).",
              options: ["\\(x\\)", "\\(x + y\\)", "\\(1\\)", "\\(0\\)"],
              answer: 2,
              explain: "Por absorción \\(x + x\\,y = x\\); luego \\(x + \\overline{x} = 1\\) (suma de opuestos)."
            },
            {
              q: "La igualdad \\(x + 1 = 1\\) corresponde a la propiedad de:",
              options: ["elemento neutro", "idempotencia", "acotación", "absorción"],
              answer: 2,
              explain: "El neutro de la suma es \\(0\\) (\\(x + 0 = x\\)); \\(x + 1 = 1\\) es la acotación."
            }
          ]
        }
      ]
    },
    {
      id: "u4-s2",
      number: "2",
      title: "Funciones Booleanas y Dualidad",
      topics: [
        {
          id: "u4-2-1",
          code: "2.1 a 2.2",
          title: "Funciones booleanas",
          summary:
            "Una función booleana de grado \\(n\\) es una función \\(F: B^n \\to B\\): recibe una \\(n\\)-upla de ceros y unos y devuelve \\(0\\) o \\(1\\). Se representa con una tabla booleana que lista el valor de \\(F\\) para cada una de las \\(2^n\\) combinaciones de entrada.",
          keyPoints: [
            { term: "Variable booleana", text: "Es una variable que toma valores en \\(B = \\{0;1\\}\\)." },
            { term: "Dominio", text: "\\(B^n\\) es el conjunto de todas las \\(n\\)-uplas \\((x_1, x_2, \\dots, x_n)\\) de ceros y unos; tiene \\(2^n\\) elementos." },
            { term: "Tipo de función", text: "Las funciones booleanas son funciones del tipo «campo escalar»: varias entradas, una única salida." },
            { term: "Tabla booleana", text: "Grado 2: 4 filas; grado 3: 8 filas. Las filas se ordenan contando en binario: \\(000, 001, \\dots, 111\\)." },
            { term: "Columnas auxiliares", text: "Para tabular una expresión conviene agregar columnas intermedias (por ejemplo \\(x\\,y\\) antes de \\(x\\,y + z\\))." }
          ],
          formulas: [
            { label: "Función booleana de grado n", tex: "F: B^n \\to B, \\qquad B^n = \\{(x_1, \\dots, x_n) : x_i \\in B\\}" },
            { label: "Cantidad de filas de la tabla", tex: "|B^n| = 2^n" }
          ],
          table: {
            title: "Tabla booleana de \\(F(x;y;z) = x\\,y + z\\) (grado 3)",
            headers: ["\\(x\\)", "\\(y\\)", "\\(z\\)", "\\(x\\,y\\)", "\\(F = x\\,y + z\\)"],
            rows: [
              ["0", "0", "0", "0", "0"],
              ["0", "0", "1", "0", "1"],
              ["0", "1", "0", "0", "0"],
              ["0", "1", "1", "0", "1"],
              ["1", "0", "0", "0", "0"],
              ["1", "0", "1", "0", "1"],
              ["1", "1", "0", "1", "1"],
              ["1", "1", "1", "1", "1"]
            ]
          },
          example: {
            title: "Tabular una función de grado 3",
            statement: "Presentar en una tabla booleana todos los valores de \\(F(x;y;z) = x\\,(\\overline{y} + z)\\).",
            steps: [
              "Grado 3 \\(\\Rightarrow 2^3 = 8\\) filas, de \\(000\\) a \\(111\\).",
              "Columna auxiliar \\(\\overline{y}\\): vale \\(1\\) en las filas con \\(y = 0\\).",
              "Columna \\(\\overline{y} + z\\): vale \\(0\\) solo cuando \\(y = 1\\) y \\(z = 0\\) (filas \\(010\\) y \\(110\\)).",
              "\\(F = x \\cdot (\\overline{y} + z)\\): en las cuatro filas con \\(x = 0\\) da \\(0\\); con \\(x = 1\\) copia la columna anterior.",
              "Filas con \\(x=1\\): \\(100 \\to 1\\), \\(101 \\to 1\\), \\(110 \\to 0\\), \\(111 \\to 1\\)."
            ],
            result: "\\(F = 1\\) exactamente en \\((1,0,0)\\), \\((1,0,1)\\) y \\((1,1,1)\\); vale \\(0\\) en las otras cinco filas."
          },
          examTip:
            "Antes de tabular, contar las filas (\\(2^n\\)) y escribirlas en orden binario; así no se pierde ninguna combinación y la tabla queda lista para leer la FND o la FNC.",
          sources: ["U4 apunte Boole.pdf", "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"],
          quiz: [
            {
              q: "¿Cuántas filas tiene la tabla booleana de una función de grado 4?",
              options: ["\\(8\\)", "\\(16\\)", "\\(4\\)", "\\(32\\)"],
              answer: 1,
              explain: "La tabla tiene una fila por elemento de \\(B^4\\), es decir \\(2^4 = 16\\) filas."
            },
            {
              q: "Si \\(F(x;y;z) = x\\,y + z\\), ¿cuánto vale \\(F(1;0;0)\\)?",
              options: ["\\(0\\)", "\\(1\\)", "\\(2\\)", "No se puede determinar"],
              answer: 0,
              explain: "\\(x\\,y = 1 \\cdot 0 = 0\\) y \\(z = 0\\); entonces \\(F = 0 + 0 = 0\\)."
            },
            {
              q: "¿En cuántas ternas \\((x,y,z)\\) vale \\(1\\) la función \\(F = x\\,(\\overline{y} + z)\\)?",
              options: ["\\(2\\)", "\\(3\\)", "\\(4\\)", "\\(5\\)"],
              answer: 1,
              explain: "Necesita \\(x = 1\\) y \\((y,z) \\neq (1,0)\\): quedan \\(100\\), \\(101\\) y \\(111\\)."
            }
          ]
        },
        {
          id: "u4-2-3",
          code: "2.3",
          title: "Principio de dualidad",
          summary:
            "El dual \\(F^d\\) de una expresión booleana se obtiene intercambiando suma por producto y \\(1\\) por \\(0\\), sin tocar las variables ni sus complementos. Principio de dualidad: si una igualdad entre funciones booleanas es válida, también lo es la igualdad entre sus duales.",
          keyPoints: [
            { term: "Cómo se dualiza", text: "\\(+ \\leftrightarrow \\cdot\\) y \\(0 \\leftrightarrow 1\\). Las variables (directas o negadas) quedan igual. Conviene poner paréntesis para respetar el orden de las operaciones." },
            { term: "Lo que SÍ vale", text: "Si \\(F = G\\), entonces \\(F^d = G^d\\)." },
            { term: "Lo que NO vale", text: "En general \\(F \\neq F^d\\): una función no es igual a su dual." },
            { term: "Consecuencia práctica", text: "Cada propiedad del álgebra de Boole tiene su dual; demostrada una, la otra queda probada. También la FND y la FNC son duales entre sí." }
          ],
          formulas: [
            { label: "Ejemplo del apunte", tex: "F(x;y) = x\\,(y + 0) \\;\\Rightarrow\\; F^d(x;y) = x + (y \\cdot 1)" },
            { label: "Principio de dualidad", tex: "F = G \\;\\Rightarrow\\; F^d = G^d" }
          ],
          table: {
            title: "Contraejemplo del apunte: \\(F = G\\) pero \\(F \\neq F^d\\)",
            headers: ["Función", "Valor", "Dual", "Valor del dual"],
            rows: [
              ["\\(F(x) = x + 1\\)", "\\(1\\)", "\\(F^d(x) = x \\cdot 0\\)", "\\(0\\)"],
              ["\\(G(x) = x + \\overline{x}\\)", "\\(1\\)", "\\(G^d(x) = x \\cdot \\overline{x}\\)", "\\(0\\)"],
              ["Conclusión", "\\(F = G\\)", "Conclusión", "\\(F^d = G^d\\), pero \\(F \\neq F^d\\)"]
            ]
          },
          example: {
            title: "Obtener identidades nuevas por dualidad",
            statement: "Sabiendo que \\(x + x\\,y = x\\) y que \\(x + \\overline{x}\\,y = x + y\\), escribir las igualdades duales y verificar la segunda.",
            steps: [
              "Dual de \\(x + x\\,y = x\\): se cambia \\(+\\) por \\(\\cdot\\) y viceversa: \\(x\\,(x + y) = x\\) (absorción, versión producto).",
              "Dual de \\(x + \\overline{x}\\,y = x + y\\): \\(x\\,(\\overline{x} + y) = x\\,y\\). El complemento de \\(x\\) se conserva.",
              "Verificación: \\(x\\,(\\overline{x} + y) = x\\,\\overline{x} + x\\,y\\) (distributiva).",
              "\\(= 0 + x\\,y\\) (producto de opuestos) \\(= x\\,y\\) (neutro de la suma)."
            ],
            result: "\\(x\\,(x + y) = x\\) y \\(x\\,(\\overline{x} + y) = x\\,y\\), válidas por el principio de dualidad."
          },
          examTip:
            "Trampa clásica: afirmar que \\(F = F^d\\). El principio solo garantiza que las igualdades se conservan al dualizar ambos lados. Al dualizar, no se complementan las variables.",
          sources: ["U4 apunte Boole.pdf", "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"],
          quiz: [
            {
              q: "¿Cuál es el dual de \\(x + \\overline{y} \\cdot 0\\)?",
              options: [
                "\\(x \\cdot (\\overline{y} + 1)\\)",
                "\\(\\overline{x} \\cdot (y + 1)\\)",
                "\\(x + \\overline{y} \\cdot 1\\)",
                "\\(\\overline{x} + y \\cdot 0\\)"
              ],
              answer: 0,
              explain: "Se intercambian \\(+\\) y \\(\\cdot\\), y \\(0\\) por \\(1\\); las variables y sus complementos no cambian."
            },
            {
              q: "Si se sabe que \\(F = G\\), el principio de dualidad garantiza que:",
              options: ["\\(F = F^d\\)", "\\(F^d = G^d\\)", "\\(F = G^d\\)", "\\(F^d = 0\\)"],
              answer: 1,
              explain: "La igualdad se conserva al tomar duales en ambos lados; \\(F = F^d\\) es justamente el error que señala el apunte."
            },
            {
              q: "A partir de \\(x + \\overline{x}\\,y = x + y\\), la igualdad dual es:",
              options: [
                "\\(\\overline{x} + x\\,\\overline{y} = \\overline{x} + \\overline{y}\\)",
                "\\(x\\,(\\overline{x} + y) = x\\,y\\)",
                "\\(x\\,(\\overline{x} + y) = x + y\\)",
                "\\(x + \\overline{x}\\,y = x\\,y\\)"
              ],
              answer: 1,
              explain: "Se cambian sumas por productos en ambos lados: \\(x\\,(\\overline{x}+y) = x\\,y\\), que se comprueba con distributiva y producto de opuestos."
            }
          ]
        }
      ]
    },
    {
      id: "u4-s3",
      number: "3",
      title: "Circuitos Lógicos",
      topics: [
        {
          id: "u4-3-1",
          code: "3.1",
          title: "Compuertas básicas",
          summary:
            "Cada elemento básico de un circuito lógico es una compuerta, que implementa una operación booleana: la compuerta OR realiza la suma, la AND el producto y la NOT (inversor) el complemento.",
          keyPoints: [
            { term: "OR", text: "Recibe varias variables y entrega su suma booleana: la salida es \\(1\\) si al menos una entrada es \\(1\\)." },
            { term: "AND", text: "Recibe varias variables y entrega su producto booleano: la salida es \\(1\\) solo si todas las entradas son \\(1\\)." },
            { term: "NOT", text: "Recibe una sola variable y entrega su complemento; también se la llama inversor." },
            { term: "Señales digitales", text: "Cada entrada se interpreta como \\(1\\) (presencia de señal, estado alto) o \\(0\\) (ausencia de señal, estado bajo)." },
            { term: "Otras compuertas", text: "En electrónica digital también se usan NAND, NOR, XOR y XNOR; el apunte trabaja solo con OR, AND y NOT, que alcanzan para construir cualquier función." }
          ],
          formulas: [
            { label: "Salidas", tex: "\\text{OR}: x + y \\qquad \\text{AND}: x \\cdot y \\qquad \\text{NOT}: \\overline{x}" }
          ],
          table: {
            title: "Compuertas básicas",
            headers: ["Compuerta", "Operación", "Entradas", "Salida = 1 cuando", "Salida = 0 cuando"],
            rows: [
              ["OR", "suma \\(x + y\\)", "2 o más", "alguna entrada vale 1", "todas las entradas valen 0"],
              ["AND", "producto \\(x \\cdot y\\)", "2 o más", "todas las entradas valen 1", "alguna entrada vale 0"],
              ["NOT (inversor)", "complemento \\(\\overline{x}\\)", "1", "la entrada vale 0", "la entrada vale 1"]
            ]
          },
          example: {
            title: "Seguir una señal por compuertas",
            statement: "La variable \\(y\\) entra a una NOT; su salida y la variable \\(x\\) entran a una AND; la salida de la AND y \\(z\\) entran a una OR. Calcular la salida para \\(x = 1, y = 0, z = 0\\).",
            steps: [
              "NOT: \\(\\overline{y} = \\overline{0} = 1\\).",
              "AND: \\(x \\cdot \\overline{y} = 1 \\cdot 1 = 1\\).",
              "OR: \\(x\\,\\overline{y} + z = 1 + 0 = 1\\).",
              "La función que implementa el circuito es \\(F(x;y;z) = x\\,\\overline{y} + z\\)."
            ],
            result: "Salida \\(= 1\\)."
          },
          examTip:
            "Asociar siempre OR con suma y AND con producto (no al revés). Si un enunciado pide «construir el circuito», alcanza con describir qué entra a cada compuerta y en qué orden.",
          sources: [
            "U4 apunte Boole.pdf",
            "✅ Compuertas Lógicas; AND, OR, NOT, NAND, NOR, XOR, XNOR (FUNCIONAMIENTO) | Electrónica Digital 😊"
          ],
          quiz: [
            {
              q: "Una compuerta OR recibe las entradas \\(0, 0, 1\\). ¿Cuál es su salida?",
              options: ["\\(0\\)", "\\(1\\)", "\\(3\\)", "Indefinida, la OR solo admite dos entradas"],
              answer: 1,
              explain: "La OR implementa la suma booleana: basta una entrada en \\(1\\) para que la salida sea \\(1\\)."
            },
            {
              q: "¿Qué compuerta básica tiene una sola entrada?",
              options: ["AND", "OR", "NOT", "Ninguna"],
              answer: 2,
              explain: "La NOT implementa el complemento, que es una operación unaria."
            },
            {
              q: "En el circuito AND\\((x, \\text{NOT}(y))\\), ¿cuál es la salida para \\(x = 1, y = 1\\)?",
              options: ["\\(0\\)", "\\(1\\)", "\\(2\\)", "Depende de \\(z\\)"],
              answer: 0,
              explain: "\\(\\overline{y} = 0\\), y \\(1 \\cdot 0 = 0\\)."
            }
          ]
        },
        {
          id: "u4-3-2",
          code: "3.2",
          title: "Circuitos combinacionales",
          summary:
            "Un circuito combinacional combina compuertas OR, AND y NOT para implementar en hardware una función booleana. La estructura del circuito copia la de la expresión: cada producto es una AND, cada suma una OR y cada complemento una NOT.",
          keyPoints: [
            { term: "Construcción", text: "Se parte de la expresión y se respeta el orden de las operaciones: primero complementos, luego productos y por último sumas." },
            { term: "Ejemplo del apunte", text: "\\(F(x;y;z) = x\\,y + z\\): una AND recibe \\(x\\) e \\(y\\); su salida \\(x\\,y\\) y la variable \\(z\\) entran a una OR, cuya salida es \\(F\\)." },
            { term: "Lectura inversa", text: "Dado un circuito, se escribe la salida de cada compuerta de izquierda a derecha hasta obtener la expresión final." },
            { term: "Costo", text: "Cuantas más compuertas, mayor costo de materiales y consumo; por eso interesa simplificar antes de implementar (unidad 5)." }
          ],
          table: {
            title: "Circuito de \\(F(x;y;z) = \\overline{x}\\,y + x\\,\\overline{z}\\), compuerta por compuerta",
            headers: ["Nivel", "Compuerta", "Entradas", "Salida"],
            rows: [
              ["0", "NOT", "\\(x\\)", "\\(\\overline{x}\\)"],
              ["0", "NOT", "\\(z\\)", "\\(\\overline{z}\\)"],
              ["1", "AND", "\\(\\overline{x}\\), \\(y\\)", "\\(\\overline{x}\\,y\\)"],
              ["1", "AND", "\\(x\\), \\(\\overline{z}\\)", "\\(x\\,\\overline{z}\\)"],
              ["2", "OR", "\\(\\overline{x}\\,y\\), \\(x\\,\\overline{z}\\)", "\\(F = \\overline{x}\\,y + x\\,\\overline{z}\\)"]
            ]
          },
          example: {
            title: "Diseñar y probar un circuito combinacional",
            statement: "Describir el circuito lógico de \\(F(x;y;z) = \\overline{x}\\,y + x\\,\\overline{z}\\) y calcular su salida para \\((x,y,z) = (1,1,0)\\) y \\((0,0,1)\\).",
            steps: [
              "Complementos: una NOT sobre \\(x\\) y otra sobre \\(z\\).",
              "Productos: una AND con entradas \\(\\overline{x}, y\\) y otra AND con entradas \\(x, \\overline{z}\\).",
              "Suma: una OR que recibe las salidas de ambas AND. Total: 2 NOT, 2 AND y 1 OR.",
              "Para \\((1,1,0)\\): \\(\\overline{x}\\,y = 0 \\cdot 1 = 0\\); \\(x\\,\\overline{z} = 1 \\cdot 1 = 1\\); OR: \\(0 + 1 = 1\\).",
              "Para \\((0,0,1)\\): \\(\\overline{x}\\,y = 1 \\cdot 0 = 0\\); \\(x\\,\\overline{z} = 0 \\cdot 0 = 0\\); OR: \\(0 + 0 = 0\\)."
            ],
            result: "\\(F(1,1,0) = 1\\) y \\(F(0,0,1) = 0\\), con un circuito de 5 compuertas."
          },
          examTip:
            "Al dibujar o describir el circuito, verificarlo con una o dos combinaciones de entrada contra la tabla booleana: es la forma más rápida de detectar una compuerta mal elegida.",
          sources: [
            "U4 apunte Boole.pdf",
            "Propiedades del Álgebra de Boole",
            "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"
          ],
          quiz: [
            {
              q: "Una AND recibe \\(x\\) e \\(y\\); su salida y la variable \\(z\\) entran a una OR. ¿Qué función implementa el circuito?",
              options: [
                "\\((x + y)\\,z\\)",
                "\\(x\\,y + z\\)",
                "\\(x + y\\,z\\)",
                "\\(x\\,y\\,z\\)"
              ],
              answer: 1,
              explain: "La AND produce \\(x\\,y\\) y la OR suma ese resultado con \\(z\\): es el ejemplo del apunte."
            },
            {
              q: "Un circuito implementa \\(x\\,\\overline{z} + y\\). ¿Cuál es la salida para \\(x = 1, y = 0, z = 1\\)?",
              options: ["\\(0\\)", "\\(1\\)", "\\(2\\)", "Depende del orden de las compuertas"],
              answer: 0,
              explain: "\\(\\overline{z} = 0\\), entonces \\(x\\,\\overline{z} = 0\\); sumado con \\(y = 0\\) da \\(0\\)."
            },
            {
              q: "¿Cuántas compuertas (contando las NOT) requiere implementar directamente \\(\\overline{x}\\,y + x\\,\\overline{z}\\)?",
              options: ["\\(3\\)", "\\(4\\)", "\\(5\\)", "\\(6\\)"],
              answer: 2,
              explain: "Dos NOT (para \\(\\overline{x}\\) y \\(\\overline{z}\\)), dos AND (una por producto) y una OR."
            }
          ]
        }
      ]
    },
    {
      id: "u4-s4",
      number: "4",
      title: "Formas Normales (FND y FNC)",
      topics: [
        {
          id: "u4-4-2",
          code: "4.2",
          title: "Forma Normal Disyuntiva (FND)",
          summary:
            "Un minitérmino en \\(x_1, \\dots, x_n\\) es un producto de las \\(n\\) variables, cada una directa o negada; vale \\(1\\) en una única combinación de entradas. Una función está en Forma Normal Disyuntiva cuando se expresa como suma de minitérminos.",
          keyPoints: [
            { term: "Minitérmino", text: "Producto que contiene todas las variables, directas o negadas. Ejemplo en \\(x, y, z\\): \\(x\\,\\overline{y}\\,z\\)." },
            { term: "Vale 1 una sola vez", text: "Un producto da \\(1\\) solo si todos sus factores son \\(1\\); por eso \\(x\\,\\overline{y}\\,z\\) vale \\(1\\) únicamente en \\((1,0,1)\\)." },
            { term: "FND", text: "Suma de minitérminos. La función vale \\(1\\) exactamente en las combinaciones de sus minitérminos." },
            { term: "Circuito de 2 niveles", text: "Primer nivel: una compuerta AND por minitérmino. Segundo nivel: una compuerta OR que suma sus salidas." },
            { term: "Notación por índice", text: "Es habitual numerar los minitérminos con el número binario de su fila: \\(m_1 = \\overline{x}\\,\\overline{y}\\,z\\) (fila \\(001\\)), \\(m_4 = x\\,\\overline{y}\\,\\overline{z}\\) (fila \\(100\\))." }
          ],
          formulas: [
            { label: "Ejemplo de FND (apunte)", tex: "F(x;y;z) = \\overline{x}\\,\\overline{y}\\,z + x\\,\\overline{y}\\,\\overline{z} + x\\,y\\,\\overline{z} + x\\,y\\,z" }
          ],
          table: {
            title: "Los 8 minitérminos en \\(x, y, z\\)",
            headers: ["Fila \\((x,y,z)\\)", "Índice", "Minitérmino (vale 1 solo en esa fila)"],
            rows: [
              ["000", "\\(m_0\\)", "\\(\\overline{x}\\,\\overline{y}\\,\\overline{z}\\)"],
              ["001", "\\(m_1\\)", "\\(\\overline{x}\\,\\overline{y}\\,z\\)"],
              ["010", "\\(m_2\\)", "\\(\\overline{x}\\,y\\,\\overline{z}\\)"],
              ["011", "\\(m_3\\)", "\\(\\overline{x}\\,y\\,z\\)"],
              ["100", "\\(m_4\\)", "\\(x\\,\\overline{y}\\,\\overline{z}\\)"],
              ["101", "\\(m_5\\)", "\\(x\\,\\overline{y}\\,z\\)"],
              ["110", "\\(m_6\\)", "\\(x\\,y\\,\\overline{z}\\)"],
              ["111", "\\(m_7\\)", "\\(x\\,y\\,z\\)"]
            ]
          },
          example: {
            title: "Modelar una condición con FND",
            statement: "Hallar la FND de la función de 3 variables que vale \\(1\\) únicamente si \\(x\\) e \\(y\\) tienen el mismo valor y \\(z\\) tiene un valor distinto (guía TP 4), y describir su circuito.",
            steps: [
              "Combinaciones que cumplen: \\(x = y = 0, z = 1\\) \\(\\to (0,0,1)\\); \\(x = y = 1, z = 0\\) \\(\\to (1,1,0)\\).",
              "Minitérmino de \\((0,0,1)\\): se niegan las variables que valen \\(0\\): \\(\\overline{x}\\,\\overline{y}\\,z\\).",
              "Minitérmino de \\((1,1,0)\\): \\(x\\,y\\,\\overline{z}\\).",
              "FND: \\(F = \\overline{x}\\,\\overline{y}\\,z + x\\,y\\,\\overline{z}\\) (\\(= m_1 + m_6\\)).",
              "Circuito: NOT sobre \\(x\\), \\(y\\) y \\(z\\); primer nivel con dos AND de tres entradas (\\(\\overline{x}, \\overline{y}, z\\) y \\(x, y, \\overline{z}\\)); segundo nivel con una OR."
            ],
            result: "\\(F(x;y;z) = \\overline{x}\\,\\overline{y}\\,z + x\\,y\\,\\overline{z}\\)"
          },
          examTip:
            "Un término al que le falta alguna variable (por ejemplo \\(x\\,y\\) en tres variables) NO es un minitérmino: hay que completarlo antes de decir que la expresión está en FND.",
          sources: [
            "U4 apunte Boole.pdf",
            "Obtener las Formas Normales a través de la tabla - Algebra de Boole",
            "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"
          ],
          quiz: [
            {
              q: "¿Qué minitérmino vale \\(1\\) solo en \\((x,y,z) = (1,0,1)\\)?",
              options: [
                "\\(\\overline{x}\\,y\\,\\overline{z}\\)",
                "\\(x\\,\\overline{y}\\,z\\)",
                "\\(x + \\overline{y} + z\\)",
                "\\(\\overline{x} + y + \\overline{z}\\)"
              ],
              answer: 1,
              explain: "Se deja directa cada variable que vale \\(1\\) y se niega la que vale \\(0\\), para que el producto sea \\(1\\)."
            },
            {
              q: "¿Cuál de estas expresiones es un minitérmino en las variables \\(x, y, z\\)?",
              options: [
                "\\(x\\,y\\)",
                "\\(\\overline{x}\\,y\\,\\overline{z}\\)",
                "\\(x + y + z\\)",
                "\\(\\overline{x}\\,y + z\\)"
              ],
              answer: 1,
              explain: "Un minitérmino es un producto de las tres variables, directas o negadas. \\(x\\,y\\) no incluye a \\(z\\); \\(x+y+z\\) es una suma."
            },
            {
              q: "El circuito de una FND con 3 minitérminos tiene:",
              options: [
                "3 compuertas OR en el primer nivel y 1 AND en el segundo",
                "3 compuertas AND en el primer nivel y 1 OR en el segundo",
                "1 compuerta AND y 3 OR en el mismo nivel",
                "3 compuertas AND y ninguna OR"
              ],
              answer: 1,
              explain: "Una AND por minitérmino en el primer nivel y una OR que los suma en el segundo."
            }
          ]
        },
        {
          id: "u4-4-3",
          code: "4.3",
          title: "Forma Normal Conjuntiva (FNC)",
          summary:
            "Un maxitérmino en \\(x_1, \\dots, x_n\\) es una suma de las \\(n\\) variables, cada una directa o negada; vale \\(0\\) en una única combinación de entradas. Una función está en Forma Normal Conjuntiva cuando se expresa como producto de maxitérminos. Es la forma dual de la FND.",
          keyPoints: [
            { term: "Maxitérmino", text: "Suma que contiene todas las variables, directas o negadas. Ejemplo en \\(x, y, z\\): \\(\\overline{x} + y + \\overline{z}\\)." },
            { term: "Vale 0 una sola vez", text: "Una suma da \\(0\\) solo si todos sus sumandos son \\(0\\); por eso \\(\\overline{x} + y + \\overline{z}\\) vale \\(0\\) únicamente en \\((1,0,1)\\)." },
            { term: "FNC", text: "Producto de maxitérminos. La función vale \\(0\\) exactamente en las combinaciones de sus maxitérminos." },
            { term: "Circuito de 2 niveles", text: "Primer nivel: una compuerta OR por maxitérmino. Segundo nivel: una compuerta AND que multiplica sus salidas." },
            { term: "Dualidad", text: "Entre FND y FNC vale el principio de dualidad: minitérmino \\(\\leftrightarrow\\) maxitérmino, unos \\(\\leftrightarrow\\) ceros, AND \\(\\leftrightarrow\\) OR." }
          ],
          formulas: [
            { label: "Ejemplo de FNC (apunte)", tex: "F(x;y;z) = (x + y + z)(x + \\overline{y} + z)(x + \\overline{y} + \\overline{z})(\\overline{x} + y + \\overline{z})" }
          ],
          table: {
            title: "FND frente a FNC",
            headers: ["Aspecto", "FND", "FNC"],
            rows: [
              ["Término básico", "minitérmino (producto de todas las variables)", "maxitérmino (suma de todas las variables)"],
              ["El término vale…", "1 en una sola combinación", "0 en una sola combinación"],
              ["Expresión", "suma de minitérminos", "producto de maxitérminos"],
              ["Filas de la tabla que se usan", "las de salida 1", "las de salida 0"],
              ["Circuito: 1er nivel", "compuertas AND", "compuertas OR"],
              ["Circuito: 2do nivel", "una compuerta OR", "una compuerta AND"]
            ]
          },
          example: {
            title: "Cuándo conviene la FNC",
            statement: "Hallar la FNC y la FND de la función de 3 variables que vale \\(1\\) si \\(x\\) o \\(y\\) o \\(z\\) es \\(1\\), y vale \\(0\\) en otro caso (guía TP 4).",
            steps: [
              "La función vale \\(0\\) solo en \\((0,0,0)\\): hay un único maxitérmino.",
              "Maxitérmino de \\((0,0,0)\\): las variables que valen \\(0\\) quedan directas para que la suma sea \\(0\\): \\(x + y + z\\).",
              "FNC: \\(F = (x + y + z)\\). Circuito: una sola OR (el producto de un único factor no necesita AND).",
              "La FND, en cambio, necesita los 7 minitérminos de las filas con salida \\(1\\) (\\(m_1\\) a \\(m_7\\)).",
              "Control: minitérminos de la FND + maxitérminos de la FNC \\(= 7 + 1 = 8 = 2^3\\)."
            ],
            result: "FNC: \\(F = x + y + z\\); FND: suma de 7 minitérminos."
          },
          examTip:
            "Si la tabla tiene muchos unos y pocos ceros, la FNC es más corta; si tiene pocos unos, la FND. En todo caso, la cantidad de minitérminos más la de maxitérminos siempre suma \\(2^n\\).",
          sources: [
            "U4 apunte Boole.pdf",
            "Obtener las Formas Normales a través de la tabla - Algebra de Boole",
            "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"
          ],
          quiz: [
            {
              q: "¿Qué maxitérmino vale \\(0\\) solo en \\((x,y,z) = (1,0,1)\\)?",
              options: [
                "\\(x + \\overline{y} + z\\)",
                "\\(\\overline{x} + y + \\overline{z}\\)",
                "\\(x\\,\\overline{y}\\,z\\)",
                "\\(\\overline{x}\\,y\\,\\overline{z}\\)"
              ],
              answer: 1,
              explain: "Para que la suma valga \\(0\\), cada sumando debe ser \\(0\\): se niegan las variables que valen \\(1\\) (\\(x\\), \\(z\\)) y queda directa la que vale \\(0\\) (\\(y\\))."
            },
            {
              q: "El circuito de una función en FNC tiene:",
              options: [
                "compuertas OR en el primer nivel y una AND en el segundo",
                "compuertas AND en el primer nivel y una OR en el segundo",
                "solo compuertas NOT",
                "una AND por cada fila de salida 1"
              ],
              answer: 0,
              explain: "Una OR por maxitérmino y una AND final que las multiplica: es el dual del circuito de la FND."
            },
            {
              q: "Si \\(F(x;y;z) = (x + \\overline{y} + z)(\\overline{x} + \\overline{y} + \\overline{z})\\) está en FNC, ¿en cuántas ternas vale \\(1\\)?",
              options: ["\\(2\\)", "\\(6\\)", "\\(5\\)", "\\(8\\)"],
              answer: 1,
              explain: "Cada maxitérmino anula una sola fila (\\(010\\) y \\(111\\)); en las otras \\(8 - 2 = 6\\) filas la función vale \\(1\\)."
            }
          ]
        },
        {
          id: "u4-4-4",
          code: "4.4",
          title: "FND y FNC desde la tabla",
          summary:
            "Dada la tabla booleana de un dispositivo cuya expresión se desconoce, la FND se arma sumando los minitérminos de las filas con salida \\(1\\), y la FNC multiplicando los maxitérminos de las filas con salida \\(0\\).",
          keyPoints: [
            { term: "Regla FND (filas con 1)", text: "En cada fila con \\(F = 1\\): si \\(x_i = 0\\) va negada \\(\\overline{x_i}\\), si \\(x_i = 1\\) va directa. Así el producto vale \\(1\\) en esa fila." },
            { term: "Regla FNC (filas con 0)", text: "En cada fila con \\(F = 0\\): si \\(x_i = 1\\) va negada \\(\\overline{x_i}\\), si \\(x_i = 0\\) va directa. Así la suma vale \\(0\\) en esa fila." },
            { term: "Reglas opuestas", text: "En la FND se niegan los ceros; en la FNC se niegan los unos. Confundirlas es el error más frecuente." },
            { term: "Control de cantidad", text: "(Nº de minitérminos) + (Nº de maxitérminos) \\(= 2^n\\)." },
            { term: "Uso", text: "Permite modelar una «caja negra» de la que solo se conocen las respuestas a cada entrada." }
          ],
          table: {
            title: "Función \\(f\\) de la guía TP 4: lectura de minitérminos y maxitérminos",
            headers: ["\\(x\\)", "\\(y\\)", "\\(z\\)", "\\(f\\)", "Aporta"],
            rows: [
              ["0", "0", "0", "0", "maxitérmino \\(x + y + z\\)"],
              ["0", "0", "1", "0", "maxitérmino \\(x + y + \\overline{z}\\)"],
              ["0", "1", "0", "1", "minitérmino \\(\\overline{x}\\,y\\,\\overline{z}\\)"],
              ["0", "1", "1", "1", "minitérmino \\(\\overline{x}\\,y\\,z\\)"],
              ["1", "0", "0", "0", "maxitérmino \\(\\overline{x} + y + z\\)"],
              ["1", "0", "1", "1", "minitérmino \\(x\\,\\overline{y}\\,z\\)"],
              ["1", "1", "0", "0", "maxitérmino \\(\\overline{x} + \\overline{y} + z\\)"],
              ["1", "1", "1", "0", "maxitérmino \\(\\overline{x} + \\overline{y} + \\overline{z}\\)"]
            ]
          },
          example: {
            title: "FND y FNC a partir de una tabla",
            statement: "Determinar la FND y la FNC de la función \\(f\\) de la tabla (columna \\(f\\) del ejercicio de la guía TP 4).",
            steps: [
              "Filas con \\(f = 1\\): \\(010\\), \\(011\\), \\(101\\) (3 minitérminos).",
              "FND: \\(f = \\overline{x}\\,y\\,\\overline{z} + \\overline{x}\\,y\\,z + x\\,\\overline{y}\\,z\\) (\\(= m_2 + m_3 + m_5\\)).",
              "Filas con \\(f = 0\\): \\(000\\), \\(001\\), \\(100\\), \\(110\\), \\(111\\) (5 maxitérminos).",
              "FNC: \\(f = (x + y + z)(x + y + \\overline{z})(\\overline{x} + y + z)(\\overline{x} + \\overline{y} + z)(\\overline{x} + \\overline{y} + \\overline{z})\\).",
              "Control: \\(3 + 5 = 8 = 2^3\\). Además, reemplazando \\((0,1,0)\\) en la FND, solo el primer minitérmino vale \\(1\\)."
            ],
            result: "FND con 3 minitérminos; FNC con 5 maxitérminos."
          },
          examTip:
            "Verificar al menos una fila: un minitérmino debe dar \\(1\\) en su fila y un maxitérmino debe dar \\(0\\) en la suya. Si no ocurre, se aplicó la regla de negación al revés.",
          sources: [
            "U4 apunte Boole.pdf",
            "Obtener las Formas Normales a través de la tabla - Algebra de Boole",
            "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"
          ],
          quiz: [
            {
              q: "Una función de \\(x, y, z\\) vale \\(1\\) solo en \\((0,0,0)\\) y \\((1,1,1)\\). Su FND es:",
              options: [
                "\\(x\\,y\\,z + \\overline{x}\\,\\overline{y}\\,\\overline{z}\\)",
                "\\((x + y + z)(\\overline{x} + \\overline{y} + \\overline{z})\\)",
                "\\(x + y + z\\)",
                "\\(\\overline{x}\\,\\overline{y}\\,\\overline{z}\\)"
              ],
              answer: 0,
              explain: "Fila \\(000\\): \\(\\overline{x}\\,\\overline{y}\\,\\overline{z}\\); fila \\(111\\): \\(x\\,y\\,z\\). La FND es su suma (el orden de los sumandos no importa)."
            },
            {
              q: "Una tabla de 3 variables tiene exactamente 3 filas con salida \\(1\\). ¿Cuántos maxitérminos tiene su FNC?",
              options: ["\\(3\\)", "\\(5\\)", "\\(8\\)", "\\(6\\)"],
              answer: 1,
              explain: "Hay un maxitérmino por cada fila con salida \\(0\\): \\(2^3 - 3 = 5\\)."
            },
            {
              q: "En la fila \\((x,y,z) = (0,1,1)\\) la función vale \\(0\\). ¿Qué maxitérmino aporta a la FNC?",
              options: [
                "\\(\\overline{x}\\,y\\,z\\)",
                "\\(\\overline{x} + y + z\\)",
                "\\(x + \\overline{y} + \\overline{z}\\)",
                "\\(x\\,\\overline{y}\\,\\overline{z}\\)"
              ],
              answer: 2,
              explain: "En la FNC se niegan las variables que valen \\(1\\) (\\(y\\), \\(z\\)) y queda directa la que vale \\(0\\) (\\(x\\)): \\(0 + 0 + 0 = 0\\)."
            }
          ]
        },
        {
          id: "u4-4-5",
          code: "4.5",
          title: "Normalización analítica",
          summary:
            "Una expresión no normalizada se lleva a FND o FNC con propiedades: hacia la FND se completan las variables faltantes multiplicando por \\(1 = z + \\overline{z}\\); hacia la FNC se completan sumando \\(0 = z\\,\\overline{z}\\). Luego se distribuye y se eliminan repetidos por idempotencia.",
          keyPoints: [
            { term: "Hacia FND", text: "Distribuir hasta tener suma de productos; a cada producto incompleto se lo multiplica por \\(1\\) (neutro) y se reemplaza \\(1 = v + \\overline{v}\\) con la variable faltante \\(v\\)." },
            { term: "Hacia FNC", text: "Tener producto de sumas; a cada suma incompleta se le suma \\(0\\) (neutro) y se reemplaza \\(0 = v\\,\\overline{v}\\); luego distributiva de la suma sobre el producto." },
            { term: "Idempotencia final", text: "Al expandir suelen aparecer términos repetidos: \\(t + t = t\\) en la FND y \\(t \\cdot t = t\\) en la FNC." },
            { term: "Dualidad", text: "Ambos procedimientos son duales paso por paso (neutro del producto \\(\\leftrightarrow\\) neutro de la suma, suma de opuestos \\(\\leftrightarrow\\) producto de opuestos)." }
          ],
          formulas: [
            { label: "Completar hacia FND", tex: "t = t \\cdot 1 = t\\,(v + \\overline{v}) = t\\,v + t\\,\\overline{v}" },
            { label: "Completar hacia FNC", tex: "s = s + 0 = s + v\\,\\overline{v} = (s + v)(s + \\overline{v})" }
          ],
          table: {
            title: "Normalización de \\(F(x;y;z) = x\\,(\\overline{y} + z)\\) hacia FNC (apunte)",
            headers: ["Paso", "Expresión", "Propiedad"],
            rows: [
              ["1", "\\((x + 0 + 0)(0 + \\overline{y} + z)\\)", "elemento neutro de la suma"],
              ["2", "\\((x + y\\,\\overline{y} + z\\,\\overline{z})(x\\,\\overline{x} + \\overline{y} + z)\\)", "producto de opuestos"],
              ["3", "\\((x+y+z)(x+y+\\overline{z})(x+\\overline{y}+z)(x+\\overline{y}+\\overline{z})(x+\\overline{y}+z)(\\overline{x}+\\overline{y}+z)\\)", "distributiva"],
              ["4", "\\((x+y+z)(x+y+\\overline{z})(x+\\overline{y}+z)(x+\\overline{y}+\\overline{z})(\\overline{x}+\\overline{y}+z)\\)", "idempotencia"]
            ]
          },
          example: {
            title: "Normalización hacia FND (ejemplo del apunte)",
            statement: "Llevar \\(F(x;y;z) = x\\,(\\overline{y} + z)\\) a su FND.",
            steps: [
              "\\(F = x\\,\\overline{y} + x\\,z\\) (distributiva).",
              "\\(F = x\\,\\overline{y} \\cdot 1 + x \\cdot 1 \\cdot z\\) (elemento neutro del producto): a \\(x\\,\\overline{y}\\) le falta \\(z\\) y a \\(x\\,z\\) le falta \\(y\\).",
              "\\(F = x\\,\\overline{y}\\,(z + \\overline{z}) + x\\,(y + \\overline{y})\\,z\\) (suma de opuestos).",
              "\\(F = x\\,\\overline{y}\\,z + x\\,\\overline{y}\\,\\overline{z} + x\\,y\\,z + x\\,\\overline{y}\\,z\\) (distributiva).",
              "\\(F = x\\,\\overline{y}\\,z + x\\,\\overline{y}\\,\\overline{z} + x\\,y\\,z\\) (idempotencia: \\(x\\,\\overline{y}\\,z\\) aparecía dos veces).",
              "Control con la tabla: \\(F = 1\\) en \\(101\\), \\(100\\) y \\(111\\); son 3 minitérminos y la FNC (tabla) tiene 5 maxitérminos: \\(3 + 5 = 8\\)."
            ],
            result: "FND: \\(F = x\\,\\overline{y}\\,z + x\\,\\overline{y}\\,\\overline{z} + x\\,y\\,z\\)"
          },
          examTip:
            "No olvidar el paso de idempotencia: al expandir aparecen minitérminos o maxitérminos repetidos, y una forma normal no lleva términos repetidos. Indicar la propiedad en cada renglón.",
          sources: ["U4 apunte Boole.pdf", "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"],
          quiz: [
            {
              q: "Para completar el producto \\(x\\,y\\) con la variable \\(z\\) al normalizar hacia FND, se lo multiplica por:",
              options: [
                "\\(z\\,\\overline{z}\\)",
                "\\(z + \\overline{z}\\)",
                "\\(z\\)",
                "\\(\\overline{z}\\)"
              ],
              answer: 1,
              explain: "\\(z + \\overline{z} = 1\\) es neutro del producto, así que \\(x\\,y = x\\,y\\,(z + \\overline{z}) = x\\,y\\,z + x\\,y\\,\\overline{z}\\)."
            },
            {
              q: "Para completar la suma \\(x + y\\) con la variable \\(z\\) al normalizar hacia FNC, se le suma:",
              options: [
                "\\(z + \\overline{z}\\)",
                "\\(1\\)",
                "\\(z\\,\\overline{z}\\)",
                "\\(z\\)"
              ],
              answer: 2,
              explain: "\\(z\\,\\overline{z} = 0\\) es neutro de la suma: \\(x + y + z\\,\\overline{z} = (x + y + z)(x + y + \\overline{z})\\)."
            },
            {
              q: "¿Cuál es la FND de \\(F(x;y) = x + y\\)?",
              options: [
                "\\(x\\,y\\)",
                "\\(x\\,y + x\\,\\overline{y} + \\overline{x}\\,y\\)",
                "\\(x\\,\\overline{y} + \\overline{x}\\,y\\)",
                "\\(x\\,y + \\overline{x}\\,\\overline{y}\\)"
              ],
              answer: 1,
              explain: "\\(x = x\\,(y + \\overline{y})\\) e \\(y = (x + \\overline{x})\\,y\\); al sumar aparece \\(x\\,y\\) dos veces y por idempotencia queda una."
            }
          ]
        }
      ]
    },
    {
      id: "u4-s5",
      number: "5",
      title: "Simplificación de Expresiones Booleanas",
      topics: [
        {
          id: "u4-5-1",
          code: "5.1 a 5.2",
          title: "Simplificación analítica",
          summary:
            "Las formas normales resuelven el problema pero son muy redundantes, lo que implica mayor costo de materiales y de energía. Simplificar es obtener una función equivalente (mismas salidas para las mismas entradas) más corta, aplicando propiedades del álgebra de Boole.",
          keyPoints: [
            { term: "Motivación", text: "Una FND o FNC implementada tal cual usa muchas compuertas: alta redundancia, más costo y más consumo." },
            { term: "Funciones equivalentes", text: "Dos funciones booleanas son equivalentes si, ante un mismo conjunto de valores de entrada, presentan las mismas salidas." },
            { term: "Técnica básica", text: "Agrupar minitérminos que difieren en una sola variable y extraer factor común: \\(t\\,v + t\\,\\overline{v} = t\\,(v + \\overline{v}) = t\\)." },
            { term: "Truco de idempotencia", text: "Un minitérmino puede sumarse otra vez (\\(t = t + t\\)) para usarlo en dos agrupamientos distintos." },
            { term: "FNC", text: "La simplificación desde la FNC es dual: se agrupan maxitérminos que difieren en una variable usando \\((s + v)(s + \\overline{v}) = s\\)." }
          ],
          formulas: [
            { label: "Regla de agrupamiento (FND)", tex: "t\\,v + t\\,\\overline{v} = t\\,(v + \\overline{v}) = t \\cdot 1 = t" },
            { label: "Regla dual (FNC)", tex: "(s + v)(s + \\overline{v}) = s + v\\,\\overline{v} = s + 0 = s" }
          ],
          table: {
            title: "Simplificación del apunte, paso a paso",
            headers: ["Paso", "Expresión", "Propiedad"],
            rows: [
              ["0", "\\(\\overline{x}\\,\\overline{y}\\,z + x\\,\\overline{y}\\,\\overline{z} + x\\,y\\,\\overline{z} + x\\,y\\,z\\)", "FND dada"],
              ["1", "\\(\\overline{x}\\,\\overline{y}\\,z + x\\,\\overline{y}\\,\\overline{z} + x\\,y\\,\\overline{z} + x\\,y\\,\\overline{z} + x\\,y\\,z\\)", "idempotencia (se suma otra vez \\(x\\,y\\,\\overline{z}\\))"],
              ["2", "\\(\\overline{x}\\,\\overline{y}\\,z + x\\,\\overline{z}\\,(y + \\overline{y}) + x\\,y\\,(z + \\overline{z})\\)", "distributiva (se extraen \\(x\\,\\overline{z}\\) y \\(x\\,y\\))"],
              ["3", "\\(\\overline{x}\\,\\overline{y}\\,z + x\\,\\overline{z} \\cdot 1 + x\\,y \\cdot 1\\)", "suma de opuestos"],
              ["4", "\\(\\overline{x}\\,\\overline{y}\\,z + x\\,\\overline{z} + x\\,y\\)", "elemento neutro del producto"]
            ]
          },
          example: {
            title: "Simplificar una FND obtenida de tabla",
            statement: "Simplificar \\(f = \\overline{x}\\,y\\,\\overline{z} + \\overline{x}\\,y\\,z + x\\,\\overline{y}\\,z\\) (la FND de la función \\(f\\) de la guía TP 4).",
            steps: [
              "\\(\\overline{x}\\,y\\,\\overline{z}\\) y \\(\\overline{x}\\,y\\,z\\) tienen en común \\(\\overline{x}\\,y\\) y difieren solo en \\(z\\).",
              "\\(\\overline{x}\\,y\\,\\overline{z} + \\overline{x}\\,y\\,z = \\overline{x}\\,y\\,(\\overline{z} + z)\\) (distributiva).",
              "\\(= \\overline{x}\\,y \\cdot 1 = \\overline{x}\\,y\\) (suma de opuestos y neutro del producto).",
              "\\(x\\,\\overline{y}\\,z\\) difiere de los otros dos en más de una variable: queda igual.",
              "Control: \\(\\overline{x}\\,y + x\\,\\overline{y}\\,z\\) vale \\(1\\) en \\(010\\), \\(011\\) y \\(101\\), igual que la tabla."
            ],
            result: "\\(f = \\overline{x}\\,y + x\\,\\overline{y}\\,z\\) (de 3 AND de 3 entradas a 2 AND)."
          },
          examTip:
            "Solo se pueden agrupar dos términos que difieren en exactamente una variable. Si conviene usar un minitérmino en dos grupos, primero se lo duplica por idempotencia y se lo justifica así.",
          sources: [
            "U4 apunte Boole.pdf",
            "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx",
            "Propiedades del Álgebra de Boole"
          ],
          quiz: [
            {
              q: "Según el apunte, ¿por qué se simplifican las expresiones en forma normal?",
              options: [
                "Porque las formas normales no son equivalentes a la función original",
                "Porque su alta redundancia implica mayor costo de materiales y consumo de energía",
                "Porque las formas normales no pueden implementarse con compuertas",
                "Porque la FND no existe para funciones de 3 variables"
              ],
              answer: 1,
              explain: "Las formas normales funcionan, pero son redundantes; simplificar da una función equivalente más barata de implementar."
            },
            {
              q: "Simplificar \\(x\\,y\\,z + x\\,y\\,\\overline{z}\\).",
              options: ["\\(x\\,y\\)", "\\(z\\)", "\\(x\\,y\\,z\\)", "\\(1\\)"],
              answer: 0,
              explain: "\\(x\\,y\\,(z + \\overline{z}) = x\\,y \\cdot 1 = x\\,y\\)."
            },
            {
              q: "¿Cuál es una simplificación correcta de \\(\\overline{x}\\,\\overline{y}\\,z + \\overline{x}\\,y\\,z + x\\,y\\,z\\)?",
              options: [
                "\\(\\overline{x}\\,z + y\\,z\\)",
                "\\(z\\)",
                "\\(\\overline{x}\\,\\overline{y} + x\\,y\\)",
                "\\(\\overline{x} + y\\,z\\)"
              ],
              answer: 0,
              explain: "Se duplica \\(\\overline{x}\\,y\\,z\\): \\(\\overline{x}\\,z\\,(\\overline{y} + y) + y\\,z\\,(\\overline{x} + x) = \\overline{x}\\,z + y\\,z\\). \\(z\\) solo no sirve porque \\(x\\,\\overline{y}\\,z\\) no está."
            }
          ]
        },
        {
          id: "u4-5-3",
          code: "5.3",
          title: "Diagramas de Karnaugh",
          summary:
            "El diagrama de Karnaugh es un método gráfico para simplificar una expresión desde su FND. Para 3 variables se usa una grilla de \\(2^3 = 8\\) celdas (2 filas \\(\\times\\) 4 columnas) ordenadas de modo que celdas vecinas difieran en una sola variable; se agrupan los unos vecinos y se elimina la variable que cambia dentro de cada grupo.",
          keyPoints: [
            { term: "Armado", text: "Filas: \\(\\overline{x}\\) (\\(x=0\\)) y \\(x\\) (\\(x=1\\)). Columnas para \\(y\\,z\\) en código Gray: \\(00, 01, 11, 10\\); entre columnas contiguas cambia una sola variable." },
            { term: "Ubicación", text: "Se coloca un \\(1\\) en la celda de cada minitérmino de la FND y nada en el resto." },
            { term: "Vecinos", text: "Son vecinas las celdas de arriba/abajo y de los costados. La primera y la última columna también son vecinas: el mapa se cierra como un cilindro." },
            { term: "Agrupamiento", text: "Se agrupan unos vecinos en bloques de \\(1, 2, 4\\) u \\(8\\) celdas (potencias de 2), buscando los grupos más grandes; una celda puede pertenecer a más de un grupo." },
            { term: "Simplificación", text: "De cada grupo queda lo que sus celdas tienen en común; la variable en que difieren se elimina. Un par elimina 1 variable; un grupo de 4 elimina 2." },
            { term: "Alcance", text: "El método sirve para 2, 3 y 4 variables; el apunte lo presenta para 3." }
          ],
          formulas: [
            { label: "Lo que hace un par de vecinos", tex: "x\\,y\\,\\overline{z} + x\\,y\\,z = x\\,y\\,(z + \\overline{z}) = x\\,y" },
            { label: "Resultado del ejemplo del apunte", tex: "F(x;y;z) = x\\,y + x\\,\\overline{z} + \\overline{x}\\,\\overline{y}\\,z" }
          ],
          table: {
            title: "Mapa K de \\(F = \\overline{x}\\,\\overline{y}\\,z + x\\,\\overline{y}\\,\\overline{z} + x\\,y\\,\\overline{z} + x\\,y\\,z\\) (columnas \\(yz\\) en código Gray)",
            headers: ["\\(x \\backslash yz\\)", "00 \\((\\overline{y}\\,\\overline{z})\\)", "01 \\((\\overline{y}\\,z)\\)", "11 \\((y\\,z)\\)", "10 \\((y\\,\\overline{z})\\)"],
            rows: [
              ["0 \\((\\overline{x})\\)", "", "1", "", ""],
              ["1 \\((x)\\)", "1", "", "1", "1"]
            ]
          },
          example: {
            title: "Simplificar con mapa de Karnaugh",
            statement: "Simplificar por Karnaugh la función \\(h\\) de la guía TP 4, cuya FND es \\(h = \\overline{x}\\,\\overline{y}\\,z + \\overline{x}\\,y\\,z + x\\,y\\,\\overline{z} + x\\,y\\,z\\).",
            steps: [
              "Mapa (columnas \\(yz\\) = 00, 01, 11, 10): fila \\(x = 0\\): \\([\\,0,\\ 1,\\ 1,\\ 0\\,]\\); fila \\(x = 1\\): \\([\\,0,\\ 0,\\ 1,\\ 1\\,]\\).",
              "Grupo A: fila \\(x = 0\\), columnas 01 y 11 (\\(\\overline{x}\\,\\overline{y}\\,z\\) y \\(\\overline{x}\\,y\\,z\\)). Tienen en común \\(\\overline{x}\\) y \\(z\\); difieren en \\(y\\) \\(\\Rightarrow \\overline{x}\\,z\\).",
              "Grupo B: fila \\(x = 1\\), columnas 11 y 10 (\\(x\\,y\\,z\\) y \\(x\\,y\\,\\overline{z}\\)). Tienen en común \\(x\\) e \\(y\\); difieren en \\(z\\) \\(\\Rightarrow x\\,y\\).",
              "El par vertical de la columna 11 (\\(y\\,z\\)) también es un grupo válido, pero sus dos unos ya están cubiertos por A y B: no hace falta agregarlo.",
              "Todos los unos quedaron cubiertos. Control: \\(\\overline{x}\\,z + x\\,y\\) vale \\(1\\) en \\(001, 011, 110, 111\\), igual que \\(h\\)."
            ],
            result: "\\(h(x;y;z) = \\overline{x}\\,z + x\\,y\\)"
          },
          examTip:
            "Los errores típicos son ordenar las columnas \\(00, 01, 10, 11\\) (no es código Gray), olvidar que la primera y la última columna son vecinas, y formar grupos de 3. En el ejemplo del apunte, \\(x\\,\\overline{z}\\) sale justamente del par que «da la vuelta» (columnas 00 y 10).",
          sources: [
            "U4 apunte Boole.pdf",
            "✅ Mapas de Karnaugh para Simplificar Circuitos",
            "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx"
          ],
          quiz: [
            {
              q: "En un mapa de Karnaugh de 3 variables con columnas \\(yz = 00, 01, 11, 10\\), ¿cuáles columnas son vecinas además de las contiguas?",
              options: [
                "\\(00\\) y \\(11\\)",
                "\\(01\\) y \\(10\\)",
                "\\(00\\) y \\(10\\)",
                "Ninguna: solo son vecinas las contiguas"
              ],
              answer: 2,
              explain: "La primera y la última columna difieren en una sola variable (\\(y\\)); el mapa se piensa como un cilindro."
            },
            {
              q: "Una función vale \\(1\\) en \\(011, 100, 101, 110, 111\\). ¿Cuál es su expresión simplificada por Karnaugh?",
              options: [
                "\\(x + y\\,z\\)",
                "\\(x\\,y + z\\)",
                "\\(x + \\overline{y}\\,z\\)",
                "\\(x\\,y\\,z + x\\)"
              ],
              answer: 0,
              explain: "La fila \\(x = 1\\) completa es un grupo de 4 \\(\\Rightarrow x\\). La celda \\(011\\) se agrupa con \\(111\\) (columna 11) \\(\\Rightarrow y\\,z\\)."
            },
            {
              q: "¿Qué tamaño de grupo NO está permitido en un mapa de Karnaugh?",
              options: ["\\(2\\) celdas", "\\(3\\) celdas", "\\(4\\) celdas", "\\(1\\) celda"],
              answer: 1,
              explain: "Los grupos deben tener una cantidad de celdas que sea potencia de 2 (\\(1, 2, 4, 8\\)); 3 no lo es."
            }
          ]
        }
      ]
    }
  ]
});
