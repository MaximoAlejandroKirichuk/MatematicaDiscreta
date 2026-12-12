window.COURSE_UNITS = window.COURSE_UNITS || [];
window.COURSE_UNITS.push({
  id: "u5",
  number: 5,
  title: "Alfabetos, Lenguajes y Autómatas",
  source: "U5 apunte Lenguajes_y_Automatas(1).pdf",
  sections: [
    {
      id: "u5-s1",
      number: "1",
      title: "Alfabetos y Lenguajes",
      topics: [
        {
          id: "u5-1-2",
          code: "1.2",
          title: "Alfabetos",
          summary:
            "Un alfabeto \\(\\Sigma\\) es un conjunto finito y no vacío de símbolos. A partir de él se construyen sus potencias \\(\\Sigma^n\\) (todas las cadenas de longitud \\(n\\)), la cadena vacía \\(\\lambda = \\Sigma^0\\) y las clausuras \\(\\Sigma^+\\) y \\(\\Sigma^*\\), que reúnen cadenas de cualquier longitud.",
          keyPoints: [
            { term: "Alfabeto", text: "Conjunto <strong>finito</strong> de símbolos, no vacío. Se denota \\(\\Sigma\\). Ejemplo: \\(\\Sigma = \\{a ; b ; c ; d\\}\\)." },
            { term: "Potencias de Σ", text: "Se definen recursivamente: \\(\\Sigma^1 = \\Sigma\\) y \\(\\Sigma^{n+1}\\) se obtiene yuxtaponiendo (colocando uno al lado del otro) un símbolo de \\(\\Sigma\\) con una cadena de \\(\\Sigma^n\\). \\(\\Sigma^n\\) es el conjunto de todas las cadenas de longitud \\(n\\)." },
            { term: "Cardinal", text: "\\(\\#(\\Sigma^n) = \\#(\\Sigma)^n\\). Para \\(\\Sigma = \\{0 ; 1\\}\\): \\(\\#(\\Sigma^2) = 2^2 = 4\\) y \\(\\#(\\Sigma^3) = 2^3 = 8\\)." },
            { term: "Cadena vacía", text: "\\(\\lambda = \\Sigma^0\\): la cadena que no consta de ningún carácter. Existe para cualquier alfabeto y no es un símbolo de \\(\\Sigma\\)." },
            { term: "Clausura positiva", text: "\\(\\Sigma^+ = \\Sigma^1 \\cup \\Sigma^2 \\cup \\dots\\): todas las cadenas de longitud mayor o igual a 1 (no contiene a \\(\\lambda\\))." },
            { term: "Clausura de Kleene", text: "\\(\\Sigma^* = \\Sigma^0 \\cup \\Sigma^1 \\cup \\Sigma^2 \\cup \\dots\\), es decir, \\(\\lambda\\) junto con \\(\\Sigma^+\\). Ambas clausuras son conjuntos infinitos, pero cada una de sus cadenas tiene longitud finita." }
          ],
          formulas: [
            { label: "Potencias (definición recursiva)", tex: "\\Sigma^1 = \\Sigma, \\qquad \\Sigma^{n+1} = \\{\\, xy \\;/\\; x \\in \\Sigma^1 \\,\\wedge\\, y \\in \\Sigma^n \\,\\}" },
            { label: "Cardinal de una potencia", tex: "\\#(\\Sigma^n) = \\#(\\Sigma)^n" },
            { label: "Clausura positiva", tex: "\\Sigma^+ = \\bigcup_{n=1}^{\\infty} \\Sigma^n = \\Sigma^1 \\cup \\Sigma^2 \\cup \\dots" },
            { label: "Clausura de Kleene", tex: "\\Sigma^* = \\bigcup_{n=0}^{\\infty} \\Sigma^n = \\{\\lambda\\} \\cup \\Sigma^+" }
          ],
          table: {
            title: "Potencias de Σ = {0 ; 1}",
            headers: ["n", "Σⁿ", "#(Σⁿ) = 2ⁿ"],
            rows: [
              ["0", "{λ}", "1"],
              ["1", "{0 ; 1}", "2"],
              ["2", "{00 ; 01 ; 10 ; 11}", "4"],
              ["3", "{000 ; 001 ; 010 ; 011 ; 100 ; 101 ; 110 ; 111}", "8"]
            ]
          },
          example: {
            title: "Potencias y clausuras de un alfabeto de 3 símbolos",
            statement:
              "Sea \\(\\Sigma = \\{a ; b ; c\\}\\). a) Listar \\(\\Sigma^2\\). b) Calcular \\(\\#(\\Sigma^3)\\). c) ¿Cuántas cadenas de \\(\\Sigma^*\\) tienen longitud menor o igual a 3? ¿Y de \\(\\Sigma^+\\)?",
            steps: [
              "a) \\(\\Sigma^2\\) yuxtapone cada símbolo con cada cadena de \\(\\Sigma^1\\): \\(\\Sigma^2 = \\{aa ; ab ; ac ; ba ; bb ; bc ; ca ; cb ; cc\\}\\). Control: \\(\\#(\\Sigma^2) = 3^2 = 9\\).",
              "b) Por la propiedad del cardinal: \\(\\#(\\Sigma^3) = \\#(\\Sigma)^3 = 3^3 = 27\\).",
              "c) Las cadenas de \\(\\Sigma^*\\) de longitud a lo sumo 3 son las de \\(\\Sigma^0 \\cup \\Sigma^1 \\cup \\Sigma^2 \\cup \\Sigma^3\\) (conjuntos disjuntos): \\(1 + 3 + 9 + 27 = 40\\).",
              "En \\(\\Sigma^+\\) falta \\(\\Sigma^0 = \\{\\lambda\\}\\): \\(3 + 9 + 27 = 39\\)."
            ],
            result: "\\(\\#(\\Sigma^2) = 9\\), \\(\\#(\\Sigma^3) = 27\\); 40 cadenas en \\(\\Sigma^*\\) y 39 en \\(\\Sigma^+\\) con longitud \\(\\le 3\\)."
          },
          examTip:
            "La diferencia entre \\(\\Sigma^*\\) y \\(\\Sigma^+\\) es solo \\(\\lambda\\). Recordar que \\(\\#(\\Sigma^0) = 1\\) (contiene a \\(\\lambda\\)), no 0, y que el alfabeto es finito aunque sus clausuras sean infinitas.",
          sources: ["U5 apunte Lenguajes_y_Automatas(1).pdf", "matematicadiscreta.pdf"],
          quiz: [
            {
              q: "Si \\(\\Sigma = \\{x ; y ; z ; w\\}\\), ¿cuánto vale \\(\\#(\\Sigma^3)\\)?",
              options: ["12", "64", "81", "7"],
              answer: 1,
              explain: "\\(\\#(\\Sigma^3) = \\#(\\Sigma)^3 = 4^3 = 64\\). El valor 12 corresponde erróneamente a \\(4 \\cdot 3\\)."
            },
            {
              q: "¿Cuál de las siguientes afirmaciones es correcta?",
              options: [
                "\\(\\lambda \\in \\Sigma^+\\)",
                "\\(\\Sigma^* = \\{\\lambda\\} \\cup \\Sigma^+\\)",
                "\\(\\Sigma^*\\) contiene cadenas de longitud infinita",
                "\\(\\Sigma^0 = \\varnothing\\)"
              ],
              answer: 1,
              explain: "La clausura de Kleene agrega \\(\\Sigma^0 = \\{\\lambda\\}\\) a la clausura positiva. \\(\\lambda \\notin \\Sigma^+\\), \\(\\Sigma^0\\) no es vacío (contiene a \\(\\lambda\\)) y toda cadena de \\(\\Sigma^*\\) tiene longitud finita."
            },
            {
              q: "Para \\(\\Sigma = \\{0 ; 1\\}\\), ¿cuántas cadenas de \\(\\Sigma^+\\) tienen longitud a lo sumo 3?",
              options: ["8", "15", "14", "6"],
              answer: 2,
              explain: "\\(\\Sigma^1 \\cup \\Sigma^2 \\cup \\Sigma^3\\): \\(2 + 4 + 8 = 14\\). Con \\(\\lambda\\) (es decir, en \\(\\Sigma^*\\)) serían 15."
            },
            {
              q: "Un alfabeto \\(\\Sigma\\) cumple \\(\\#(\\Sigma^2) = 25\\). ¿Cuántos símbolos tiene \\(\\Sigma\\) y cuántas cadenas tiene \\(\\Sigma^3\\)?",
              options: ["5 símbolos; 125 cadenas", "5 símbolos; 75 cadenas", "25 símbolos; 625 cadenas", "12 símbolos; 36 cadenas"],
              answer: 0,
              explain: "\\(\\#(\\Sigma)^2 = 25 \\Rightarrow \\#(\\Sigma) = 5\\), y entonces \\(\\#(\\Sigma^3) = 5^3 = 125\\)."
            }
          ]
        },
        {
          id: "u5-1-3",
          code: "1.3",
          title: "Cadenas y palabras",
          summary:
            "Una cadena es una secuencia finita \\(w = x_1 x_2 \\dots x_n\\) de símbolos de \\(\\Sigma\\); si además tiene sentido se la llama palabra. Sobre las cadenas se definen la longitud, la concatenación, las potencias y las nociones de prefijo, sufijo y subcadena.",
          keyPoints: [
            { term: "Cadena y palabra", text: "\\(w = x_1 x_2 \\dots x_n\\) con cada \\(x_i \\in \\Sigma\\) es una cadena. Si \\(w\\) “tiene sentido” (por ejemplo, \\((3+5)*(8-4)\\) frente a \\(+)-760*/(\\)), es una <strong>palabra</strong>." },
            { term: "Igualdad y longitud", text: "Dos cadenas son iguales si tienen la misma longitud (\\(m = n\\)) y coinciden símbolo a símbolo (\\(x_i = y_i\\) para todo \\(i\\)). La longitud \\(|w|\\) es la cantidad \\(n\\) de símbolos; \\(|\\lambda| = 0\\)." },
            { term: "Concatenación", text: "Si \\(x = x_1 \\dots x_m\\) e \\(y = y_1 \\dots y_n\\), entonces \\(xy = x_1 \\dots x_m y_1 \\dots y_n\\). Es ley de composición interna, es <strong>asociativa</strong>, <strong>no es conmutativa</strong> y \\(\\lambda\\) es su elemento neutro. Además \\(|xy| = |x| + |y|\\)." },
            { term: "Potencias de una cadena", text: "\\(x^0 = \\lambda\\), \\(x^1 = x\\) y \\(x^n = x\\,x^{n-1}\\) para \\(n \\in \\mathbb{N}\\). Por ejemplo, si \\(x = ab\\): \\(x^3 = ababab\\)." },
            { term: "Prefijo y sufijo", text: "Si \\(w = xy\\) con \\(x, y \\in \\Sigma^*\\), entonces \\(x\\) es prefijo de \\(w\\) e \\(y\\) es sufijo de \\(w\\)." },
            { term: "Subcadena", text: "Si \\(w = xyz\\) con \\(x, y, z \\in \\Sigma^*\\), entonces \\(y\\) es subcadena de \\(w\\) (con \\(x\\) prefijo y \\(z\\) sufijo de \\(w\\))." }
          ],
          formulas: [
            { label: "Longitud de una concatenación", tex: "|xy| = |x| + |y|, \\qquad x, y \\in \\Sigma^*" },
            { label: "Potencias de una cadena", tex: "x^0 = \\lambda, \\qquad x^n = x\\,x^{n-1} \\;\\; (n \\in \\mathbb{N})" },
            { label: "Neutro de la concatenación", tex: "\\lambda x = x \\lambda = x" }
          ],
          table: {
            title: "Prefijos y sufijos no vacíos de w = abbac (Σ = {a ; b ; c})",
            headers: ["Longitud", "Prefijo", "Sufijo"],
            rows: [
              ["1", "a", "c"],
              ["2", "ab", "ac"],
              ["3", "abb", "bac"],
              ["4", "abba", "bbac"],
              ["5", "abbac", "abbac"]
            ]
          },
          example: {
            title: "Operaciones con cadenas",
            statement:
              "Sobre \\(\\Sigma = \\{a ; b ; c\\}\\) sean \\(x = ab\\) e \\(y = bca\\). a) Calcular \\(xy\\), \\(yx\\) y \\(|xy|\\). b) Calcular \\(x^3\\) y \\(|x^3|\\). c) Sobre \\(\\Sigma = \\{0 ; 1\\}\\), justificar que \\(1011\\) es subcadena de \\(w = 00101110\\).",
            steps: [
              "a) \\(xy = ab\\,bca = abbca\\) y \\(yx = bca\\,ab = bcaab\\). Como \\(xy \\ne yx\\), se confirma que la concatenación no es conmutativa.",
              "\\(|xy| = |x| + |y| = 2 + 3 = 5\\), que coincide con contar los símbolos de \\(abbca\\).",
              "b) \\(x^2 = x\\,x^1 = abab\\); \\(x^3 = x\\,x^2 = ababab\\). Por lo tanto \\(|x^3| = 6 = 3 \\cdot |x|\\).",
              "c) Se busca \\(w = xyz\\) con \\(y = 1011\\): tomando \\(x = 00\\) y \\(z = 10\\) se obtiene \\(00 \\cdot 1011 \\cdot 10 = 00101110 = w\\).",
              "Entonces \\(1011\\) es subcadena de \\(w\\), con \\(00\\) prefijo y \\(10\\) sufijo de \\(w\\)."
            ],
            result: "\\(xy = abbca\\), \\(yx = bcaab\\), \\(|xy| = 5\\), \\(x^3 = ababab\\), \\(|x^3| = 6\\); \\(1011\\) es subcadena de \\(00101110\\)."
          },
          examTip:
            "El apunte lista los prefijos y sufijos no vacíos, incluida la propia \\(w\\). Por la definición (con \\(x, y \\in \\Sigma^*\\)), tomando \\(x = \\lambda\\) también \\(\\lambda\\) es prefijo y sufijo. Cuidado con la conmutatividad: \\(xy\\) y \\(yx\\) suelen ser distintas, aunque siempre tienen la misma longitud.",
          sources: ["U5 apunte Lenguajes_y_Automatas(1).pdf", "matematicadiscreta.pdf"],
          quiz: [
            {
              q: "Si \\(|x| = 3\\) e \\(|y| = 4\\), ¿cuánto vale \\(|x^2 y|\\)?",
              options: ["7", "10", "24", "11"],
              answer: 1,
              explain: "\\(|x^2 y| = |x^2| + |y| = 2 \\cdot 3 + 4 = 10\\)."
            },
            {
              q: "¿Qué propiedad <strong>no</strong> cumple la concatenación de cadenas?",
              options: ["Asociatividad", "Existencia de neutro (\\(\\lambda\\))", "Conmutatividad", "Ley de composición interna en \\(\\Sigma^*\\)"],
              answer: 2,
              explain: "En general \\(xy \\ne yx\\): por ejemplo, con \\(x = ab\\), \\(y = bca\\) se tiene \\(abbca \\ne bcaab\\). Las otras tres propiedades sí se cumplen."
            },
            {
              q: "Sea \\(w = 0110\\). ¿Cuál de las siguientes cadenas es sufijo de \\(w\\)?",
              options: ["011", "01", "110", "11"],
              answer: 2,
              explain: "\\(w = 0 \\cdot 110\\), así que \\(110\\) es sufijo. \\(011\\) y \\(01\\) son prefijos; \\(11\\) es subcadena (\\(w = 0 \\cdot 11 \\cdot 0\\)) pero no sufijo."
            },
            {
              q: "Si \\(x = ba\\), ¿cuál es \\(x^0 x^2\\)?",
              options: ["\\(\\lambda\\)", "\\(baba\\)", "\\(ba\\)", "\\(bababa\\)"],
              answer: 1,
              explain: "\\(x^0 = \\lambda\\) es el neutro de la concatenación, así que \\(x^0 x^2 = x^2 = baba\\)."
            }
          ]
        },
        {
          id: "u5-1-4",
          code: "1.4",
          title: "Lenguajes y expresiones regulares",
          summary:
            "Un lenguaje sobre \\(\\Sigma\\) es cualquier subconjunto \\(L \\subseteq \\Sigma^*\\). Los lenguajes regulares son los finitos y los que se obtienen por unión, concatenación o clausura de regulares; las expresiones regulares (ER) los describen en forma compacta mediante un patrón.",
          keyPoints: [
            { term: "Lenguaje", text: "Cualquier \\(L \\subseteq \\Sigma^*\\); puede verse como un conjunto de palabras. Ejemplo: para \\(\\Sigma = \\{0 ; 1\\}\\), \\(A = \\{0 ; 01 ; 011 ; 0111 ; \\dots\\}\\)." },
            { term: "Construcción de lenguajes", text: "Como son conjuntos, se forman nuevos lenguajes por unión, intersección, diferencia simétrica y concatenación: \\(L_1 L_2 = \\{xy \\,/\\, x \\in L_1,\\ y \\in L_2\\}\\)." },
            { term: "Lenguaje regular", text: "\\(L\\) es regular si es finito, o es unión o concatenación de lenguajes regulares, o es clausura de un lenguaje regular. Ej.: \\(\\{01 ; 10\\}\\) y \\(\\{0\\}\\) son finitos; \\(\\{0 ; 00 ; 000 ; \\dots\\}\\) es clausura de \\(\\{0\\}\\)." },
            { term: "Expresión regular", text: "Notación compacta que explicita el patrón de un lenguaje regular (que suele tener infinitas cadenas). Se define constructivamente: \\(+\\) denota unión, la yuxtaposición denota concatenación y \\(^*\\) denota clausura." },
            { term: "Precedencia", text: "Primero se aplica la clausura, luego la concatenación y por último la unión. Así, \\(10^*\\) denota \\(\\{1 ; 10 ; 100 ; \\dots\\}\\), mientras que \\((10)^*\\) denota \\(\\{\\lambda ; 10 ; 1010 ; \\dots\\}\\)." }
          ],
          formulas: [
            { label: "Lenguaje sobre Σ", tex: "L \\subseteq \\Sigma^*" },
            { label: "Concatenación de lenguajes", tex: "L_1 L_2 = \\{\\, xy \\;/\\; x \\in L_1 \\,\\wedge\\, y \\in L_2 \\,\\}" },
            { label: "Cadenas de 0 y 1 que contienen la subcadena 10", tex: "L = (1+0)^*\\,10\\,(1+0)^*" }
          ],
          table: {
            title: "Expresiones regulares del apunte",
            headers: ["ER", "Lenguaje que denota", "Cadenas de ejemplo"],
            rows: [
              ["(x+y)*yy(x+y)*", "Cadenas de x e y que contienen la subcadena yy", "yy ; xyyx ; xxyyx"],
              ["(10)*", "Repeticiones de 10 (incluye λ)", "λ ; 10 ; 1010 ; 101010"],
              ["(1+0)*10(1+0)*", "Cadenas de 0 y 1 que contienen 10", "10 ; 0110 ; 11010"],
              ["A(A+B+C)*B", "Cadenas de A, B, C que empiezan con A y terminan con B", "AB ; ACB ; ABCBB"]
            ]
          },
          example: {
            title: "Pertenencia a lenguajes dados por ER (Guía TP 5)",
            statement:
              "Sobre \\(\\Sigma = \\{0 ; 1\\}\\), determinar si la cadena \\(010001\\) pertenece a los lenguajes: a) \\(01^*(00)^*1\\); b) \\((01)^+0^*1\\); c) \\((01)^+0^*(01)\\); d) \\((010001)^+\\).",
            steps: [
              "a) \\(01^*(00)^*1\\): tras el \\(0\\) inicial, \\(1^*\\) puede tomar \\(\\lambda\\) o \\(1\\). Con \\(1^* = 1\\) resta \\(0001\\) para \\((00)^*1\\): antes del \\(1\\) final quedan tres ceros, cantidad impar, imposible con bloques \\(00\\). Con \\(1^* = \\lambda\\) resta \\(10001\\), que empieza con 1 y luego tiene ceros, imposible. <strong>No pertenece.</strong>",
              "b) \\((01)^+0^*1\\): \\(010001 = (01)\\cdot 000 \\cdot 1\\), con una repetición de \\(01\\) y \\(0^* = 000\\). <strong>Pertenece.</strong>",
              "c) \\((01)^+0^*(01)\\): \\(010001 = (01)\\cdot 00 \\cdot (01)\\). <strong>Pertenece.</strong>",
              "d) \\((010001)^+\\): basta una repetición del bloque, que es la propia cadena. <strong>Pertenece.</strong>"
            ],
            result: "Pertenece a b), c) y d); no pertenece a a)."
          },
          examTip:
            "En la concatenación de lenguajes finitos puede haber cadenas repetidas, por lo que \\(\\#(L_1 L_2) \\le \\#(L_1)\\cdot\\#(L_2)\\). Además, \\((a+b)^*\\) no equivale a \\(a^* + b^*\\): la primera admite mezclas como \\(ab\\); la segunda, solo cadenas de un único símbolo repetido.",
          sources: [
            "U5 apunte Lenguajes_y_Automatas(1).pdf",
            "T12330 GUIAS Matemática Discreta y Autómatas (Bergamini 2023).docx",
            "matematicadiscreta.pdf"
          ],
          quiz: [
            {
              q: "Sobre \\(\\Sigma = \\{x ; y\\}\\), ¿cuál de estas cadenas <strong>no</strong> pertenece a \\((x+y)^*yy(x+y)^*\\)?",
              options: ["yy", "xyyx", "xyxy", "xxyyx"],
              answer: 2,
              explain: "El lenguaje exige la subcadena \\(yy\\). En \\(xyxy\\) las dos \\(y\\) nunca quedan contiguas."
            },
            {
              q: "Sean \\(L_1 = \\{ala ; c ; ca\\}\\) y \\(L_2 = \\{ana ; ada ; da\\}\\) (Guía TP 5). ¿Cuántas cadenas tiene \\(L_1 L_2\\)?",
              options: ["9", "6", "8", "3"],
              answer: 2,
              explain: "Hay \\(3 \\cdot 3 = 9\\) concatenaciones, pero \\(c \\cdot ada = cada = ca \\cdot da\\) se repite, así que \\(L_1 L_2\\) tiene 8 cadenas. \\(L_1 \\cup L_2\\) tiene 6."
            },
            {
              q: "¿Qué lenguaje denota la ER \\(10^*\\)?",
              options: [
                "\\(\\{\\lambda ; 10 ; 1010 ; \\dots\\}\\)",
                "\\(\\{1 ; 10 ; 100 ; 1000 ; \\dots\\}\\)",
                "\\(\\{10 ; 100 ; 1000 ; \\dots\\}\\) solamente",
                "\\(\\{\\lambda ; 1 ; 0 ; 10\\}\\)"
              ],
              answer: 1,
              explain: "La clausura tiene precedencia sobre la concatenación: \\(10^* = 1(0^*)\\), un 1 seguido de cualquier cantidad de ceros (incluso ninguno). \\(\\{\\lambda ; 10 ; 1010 ; \\dots\\}\\) es \\((10)^*\\)."
            },
            {
              q: "¿Cuál de los siguientes lenguajes sobre \\(\\{0 ; 1\\}\\) es regular según la definición del apunte?",
              options: [
                "Ninguno de los infinitos lo es",
                "\\(\\{0 ; 00 ; 000 ; \\dots\\}\\), por ser clausura de \\(\\{0\\}\\)",
                "Solo los lenguajes finitos",
                "Solo los que contienen a \\(\\lambda\\)"
              ],
              answer: 1,
              explain: "Un lenguaje es regular si es finito, o unión o concatenación de regulares, o clausura de un regular. \\(\\{0 ; 00 ; \\dots\\}\\) es infinito y regular por ser clausura del lenguaje finito \\(\\{0\\}\\)."
            }
          ]
        }
      ]
    },
    {
      id: "u5-s2",
      number: "2",
      title: "Autómatas",
      topics: [
        {
          id: "u5-2-1",
          code: "2.1",
          title: "Definición de autómata",
          summary:
            "Un autómata es un dispositivo que recibe información codificada con cierto alfabeto y entrega una salida referida a ella. También se lo llama máquina de estados finitos: en cada momento está en uno de un número finito de estados y cambia de estado al leer cada símbolo.",
          keyPoints: [
            { term: "Idea", text: "Recibe una cadena de entrada (sobre un alfabeto) y, según los estados por los que pasa, responde: acepta o rechaza la cadena, o entrega una cadena de salida." },
            { term: "Máquina de estados finitos", text: "El autómata “recuerda” solo lo necesario mediante su estado actual. Ejemplo del apunte: la máquina expendedora recuerda el saldo ingresado." },
            { term: "Entrada / salida", text: "En la máquina expendedora, la gaseosa solo se expide si la entrada es la <strong>cadena correcta</strong> de un cierto alfabeto (monedas y botones en el orden adecuado)." },
            { term: "Tipos estudiados", text: "AFD (deterministas), AFND (no deterministas) y AFS (con salida). Los dos primeros aceptan o rechazan cadenas; el AFS además produce una cadena de salida." },
            { term: "Aplicaciones", text: "Reconocimiento de lenguajes (decidir si una cadena pertenece a un lenguaje), analizadores léxicos de compiladores, búsqueda de patrones en texto y verificación de circuitos digitales." }
          ],
          table: {
            title: "Comparación de los tres tipos de autómatas",
            headers: ["Tipo", "Alfabetos", "Transición", "Resultado"],
            rows: [
              ["AFD", "Uno (S)", "δ(q ; a): un único estado siguiente", "Acepta / rechaza"],
              ["AFND", "Uno (S)", "δ(q ; a) puede dar varios estados o ninguno; admite δ(q ; λ)", "Acepta si alguna rama termina en aceptación"],
              ["AFS", "Entrada Se y salida Ss", "δ(q ; a ; r): cambia de estado y emite r", "Cadena de salida (acciones)"]
            ]
          },
          example: {
            title: "El interruptor como autómata",
            statement:
              "Un interruptor tiene dos estados, apagado (inicial) y encendido, y entiende una única entrada: pulsar el botón (P). Modelarlo como autómata que acepte las secuencias de pulsaciones que lo dejan encendido.",
            steps: [
              "Alfabeto: \\(S = \\{P\\}\\). Estados: \\(Q = \\{\\text{off} ; \\text{on}\\}\\).",
              "Transiciones: \\(\\delta(\\text{off} ; P) = \\text{on}\\) y \\(\\delta(\\text{on} ; P) = \\text{off}\\).",
              "Estado inicial: off. Estado de aceptación: \\(QA = \\{\\text{on}\\}\\).",
              "Entrada \\(PPP\\): off \\(\\to\\) on \\(\\to\\) off \\(\\to\\) on. Termina en on: se acepta.",
              "Entrada \\(PP\\): off \\(\\to\\) on \\(\\to\\) off. Termina en off: se rechaza.",
              "Se aceptan exactamente las cadenas con cantidad impar de pulsaciones: \\(L = P(PP)^*\\)."
            ],
            result: "El autómata acepta \\(P, PPP, PPPPP, \\dots\\), es decir, el lenguaje \\(P(PP)^*\\)."
          },
          examTip:
            "Para definir cualquier autómata en un final, enumerar siempre: alfabeto(s), conjunto de estados, función de transición (tabla), estado inicial y estados de aceptación. Omitir alguno de estos elementos deja la definición incompleta.",
          sources: ["U5 apunte Lenguajes_y_Automatas(1).pdf", "matematicadiscreta.pdf"],
          quiz: [
            {
              q: "¿Qué nombre alternativo recibe un autómata finito según el apunte?",
              options: ["Gramática regular", "Máquina de estados finitos", "Expresión regular", "Árbol de derivación"],
              answer: 1,
              explain: "El apunte define a los autómatas como dispositivos que reciben información codificada y dan una salida, y los llama también máquinas de estados finitos."
            },
            {
              q: "En el interruptor (off inicial, on de aceptación), ¿cuál de las siguientes entradas se acepta?",
              options: ["\\(\\lambda\\)", "\\(PP\\)", "\\(PPPP\\)", "\\(PPPPP\\)"],
              answer: 3,
              explain: "Cada pulsación alterna el estado; tras 5 pulsaciones (impar) queda en on. Con \\(\\lambda\\) permanece en off, y con 2 o 4 pulsaciones vuelve a off."
            },
            {
              q: "¿Qué tipo de autómata modela mejor una máquina que, además de aceptar o rechazar, muestra mensajes en un display según la entrada?",
              options: ["AFD", "AFND", "AFS", "Ninguno: un autómata no puede producir salidas"],
              answer: 2,
              explain: "El AFS tiene un alfabeto de salida y emite un carácter en cada transición, lo que permite representar mensajes o acciones físicas."
            },
            {
              q: "¿Qué información guarda el estado de un autómata finito?",
              options: [
                "Toda la cadena leída hasta el momento",
                "Solo lo necesario de lo leído para decidir cómo seguir (por ejemplo, el saldo)",
                "Únicamente el último símbolo leído, siempre",
                "Nada: el autómata no tiene memoria"
              ],
              answer: 1,
              explain: "Con finitos estados no puede almacenar cadenas arbitrarias; el estado resume lo relevante de la historia, como el saldo de la máquina expendedora."
            }
          ]
        },
        {
          id: "u5-2-2",
          code: "2.2",
          title: "Autómatas Finitos Deterministas (AFD)",
          summary:
            "Un AFD es una 5-tupla \\((S, Q, \\delta, q_0, QA)\\). Lee la cadena símbolo a símbolo y, para cada estado y cada carácter, la función de transición determina un <strong>único</strong> estado siguiente. Acepta la cadena si, al terminar de leerla, está en un estado de aceptación.",
          keyPoints: [
            { term: "5-tupla", text: "\\(S\\): alfabeto; \\(Q\\): conjunto finito de estados; \\(\\delta\\): función de transición; \\(q_0\\): estado inicial; \\(QA\\): uno o más estados de aceptación." },
            { term: "Función de transición", text: "Para cada \\(q \\in Q\\) y cada \\(a \\in S\\), \\(\\delta(q ; a)\\) indica a qué estado pasa el autómata si, estando en \\(q\\), lee \\(a\\). Se presenta como tabla: filas = estados, columnas = símbolos." },
            { term: "Determinista", text: "Para cada carácter de entrada existe un <strong>único</strong> estado al que puede pasar desde el estado actual: no hay elección ni transiciones con \\(\\lambda\\)." },
            { term: "Aceptación", text: "Se parte de \\(q_0\\), se aplica \\(\\delta\\) por cada carácter y se observa el estado final: si pertenece a \\(QA\\), la cadena se acepta; si no, se rechaza." },
            { term: "Representación gráfica", text: "Grafo dirigido: cada estado es un nodo encerrado en un círculo; las transiciones son aristas dirigidas rotuladas con el símbolo; una flecha desde el vacío marca el estado inicial y el doble círculo, los estados de aceptación." }
          ],
          formulas: [
            { label: "Definición", tex: "AFD = (S,\\, Q,\\, \\delta,\\, q_0,\\, QA), \\qquad \\delta : Q \\times S \\to Q" },
            { label: "Lenguaje del ejemplo", tex: "L = (1+0)^*\\,10\\,(1+0)^*" }
          ],
          table: {
            title: "Tabla de transición del AFD que acepta cadenas con la subcadena 10 (→ inicial, * aceptación)",
            headers: ["Q \\ S", "0", "1"],
            rows: [
              ["→ q0", "q0", "q1"],
              ["q1", "q2", "q1"],
              ["* q2", "q2", "q2"]
            ]
          },
          example: {
            title: "AFD para las cadenas que contienen “10” (ejemplo del apunte)",
            statement:
              "Sea \\(L\\) el lenguaje sobre \\(S = \\{0 ; 1\\}\\) de las cadenas que contienen la subcadena \\(10\\). Dar la ER, el AFD y verificar si \\(x = 00111\\) e \\(y = 11010\\) son aceptadas.",
            steps: [
              "ER: \\(L = (1+0)^*10(1+0)^*\\).",
              "Estados con su significado: \\(q_0\\) = hasta ahora solo se leyeron ceros (o nada); \\(q_1\\) = el último símbolo leído es 1 (se espera un 0); \\(q_2\\) = ya apareció \\(10\\).",
              "AFD: \\(S = \\{0 ; 1\\}\\), \\(Q = \\{q_0 ; q_1 ; q_2\\}\\), \\(\\delta\\) según la tabla, estado inicial \\(q_0\\), \\(QA = \\{q_2\\}\\). En el grafo: lazo 0 en \\(q_0\\), arista 1 de \\(q_0\\) a \\(q_1\\), lazo 1 en \\(q_1\\), arista 0 de \\(q_1\\) a \\(q_2\\) y lazo 0,1 en \\(q_2\\) (doble círculo).",
              "Cadena \\(x = 00111\\): \\(q_0 \\xrightarrow{0} q_0 \\xrightarrow{0} q_0 \\xrightarrow{1} q_1 \\xrightarrow{1} q_1 \\xrightarrow{1} q_1\\). Termina en \\(q_1 \\notin QA\\): <strong>rechaza</strong>.",
              "Cadena \\(y = 11010\\): \\(q_0 \\xrightarrow{1} q_1 \\xrightarrow{1} q_1 \\xrightarrow{0} q_2 \\xrightarrow{1} q_2 \\xrightarrow{0} q_2\\). Termina en \\(q_2 \\in QA\\): <strong>acepta</strong>."
            ],
            result: "\\(x = 00111\\) es rechazada (estado final \\(q_1\\)); \\(y = 11010\\) es aceptada (estado final \\(q_2\\))."
          },
          examTip:
            "En un AFD la tabla debe estar completa: exactamente un estado en cada celda (\\(|Q| \\cdot |S|\\) transiciones). Al verificar cadenas, escribir la traza completa estado por estado; lo que decide es el estado final, no los estados intermedios.",
          sources: ["U5 apunte Lenguajes_y_Automatas(1).pdf", "matematicadiscreta.pdf"],
          quiz: [
            {
              q: "Con el AFD de la tabla (subcadena 10), ¿en qué estado termina la cadena \\(0110\\)?",
              options: ["\\(q_0\\)", "\\(q_1\\)", "\\(q_2\\), y se acepta", "Se bloquea en el tercer símbolo"],
              answer: 2,
              explain: "\\(q_0 \\xrightarrow{0} q_0 \\xrightarrow{1} q_1 \\xrightarrow{1} q_1 \\xrightarrow{0} q_2\\). Como \\(q_2 \\in QA\\), se acepta (contiene 10)."
            },
            {
              q: "¿Cuál de las siguientes cadenas es <strong>rechazada</strong> por ese AFD?",
              options: ["111000", "1001", "0101", "0001111"],
              answer: 3,
              explain: "\\(0001111\\): \\(q_0, q_0, q_0, q_0, q_1, q_1, q_1, q_1\\); termina en \\(q_1 \\notin QA\\). Las demás contienen \\(10\\) y terminan en \\(q_2\\)."
            },
            {
              q: "Un AFD tiene 4 estados y su alfabeto tiene 3 símbolos. ¿Cuántas transiciones (celdas) tiene su tabla?",
              options: ["7", "12", "64", "81"],
              answer: 1,
              explain: "Hay una transición por cada par (estado, símbolo): \\(4 \\cdot 3 = 12\\), cada una con un único estado destino."
            },
            {
              q: "En el grafo de un AFD, ¿cómo se indica un estado de aceptación?",
              options: [
                "Con una flecha desde el vacío",
                "Con un doble círculo",
                "Con un lazo sobre sí mismo",
                "Con una arista rotulada λ"
              ],
              answer: 1,
              explain: "El doble círculo marca los estados de aceptación; la flecha desde el vacío marca el inicial. Un lazo es solo una transición al mismo estado, y un AFD no tiene transiciones λ."
            }
          ]
        },
        {
          id: "u5-2-3",
          code: "2.3",
          title: "Autómatas Finitos No Deterministas (AFND)",
          summary:
            "Un AFND puede tener varias transiciones (o ninguna) para un mismo símbolo desde un estado, e incluso transiciones espontáneas \\(\\delta(q ; \\lambda)\\) que no consumen caracteres. Acepta una cadena si existe al menos una secuencia de transiciones que termine en un estado de aceptación al agotar la entrada.",
          keyPoints: [
            { term: "Componentes", text: "Alfabeto de entrada \\(S\\), conjunto finito de estados \\(Q\\), función de transición \\(\\delta\\), estado inicial \\(q_0 \\in Q\\) y uno o más estados de aceptación." },
            { term: "No determinismo", text: "\\(\\delta(q ; a)\\) puede indicar <strong>varios</strong> estados (el autómata puede seguir por cualquiera) o <strong>ninguno</strong> (esa rama se bloquea y se descarta)." },
            { term: "Transición λ", text: "\\(\\delta(q ; \\lambda)\\) indica que el autómata puede cambiar de estado sin consumir un carácter. Por eso en un momento dado puede haber más de un estado posible." },
            { term: "Criterio de aceptación", text: "Se acepta si <strong>alguna</strong> rama del diagrama de caminos de ejecución termina, tras leer toda la cadena, en un estado de aceptación. Las ramas que se bloquean o terminan fuera de \\(QA\\) no invalidan la aceptación." },
            { term: "Relación con el AFD", text: "Todo AFD es un caso particular de AFND (uno con exactamente una opción por celda y sin transiciones λ)." }
          ],
          formulas: [
            { label: "Lenguaje del ejemplo", tex: "L = A\\,(A+B+C)^*\\,B" },
            { label: "Transición no determinista del ejemplo", tex: "\\delta(q_1 ; B) = \\{q_1 ; q_2\\}" }
          ],
          table: {
            title: "Tabla de transición del AFND para A(A+B+C)*B (→ inicial, * aceptación, — sin transición)",
            headers: ["Q \\ S", "A", "B", "C"],
            rows: [
              ["→ q0", "q1", "—", "—"],
              ["q1", "q1", "q1 / q2", "q1"],
              ["* q2", "—", "—", "—"]
            ]
          },
          example: {
            title: "Caminos de ejecución del AFND con la cadena ABCBB (ejemplo del apunte)",
            statement:
              "\\(L\\) = cadenas de A, B, C que comienzan con A y terminan con B. Con el AFND de la tabla (\\(S = \\{A, B, C\\}\\), \\(Q = \\{q_0, q_1, q_2\\}\\), inicial \\(q_0\\), aceptación \\(q_2\\)), analizar todos los caminos posibles para \\(ABCBB\\).",
            steps: [
              "ER: \\(L = A(A+B+C)^*B\\). Grafo: \\(q_0 \\xrightarrow{A} q_1\\), lazo A, B, C en \\(q_1\\), \\(q_1 \\xrightarrow{B} q_2\\) (doble círculo).",
              "Lee A: desde \\(q_0\\) solo puede ir a \\(q_1\\). Estados posibles: \\(\\{q_1\\}\\).",
              "Lee B: \\(\\delta(q_1 ; B) = \\{q_1 ; q_2\\}\\), la ejecución se bifurca. Estados posibles: \\(\\{q_1 ; q_2\\}\\).",
              "Lee C: desde \\(q_1\\) va a \\(q_1\\); desde \\(q_2\\) no hay transición, así que la rama \\(q_0 q_1 q_2\\) se bloquea. Estados posibles: \\(\\{q_1\\}\\).",
              "Lee B: nueva bifurcación, \\(\\{q_1 ; q_2\\}\\). Lee B (último): desde \\(q_1\\) a \\(q_1\\) o \\(q_2\\); la rama que estaba en \\(q_2\\) se bloquea. Estados finales: \\(\\{q_1 ; q_2\\}\\).",
              "Caminos que consumen toda la cadena: \\(q_0 q_1 q_1 q_1 q_1 q_2\\) (termina en aceptación) y \\(q_0 q_1 q_1 q_1 q_1 q_1\\) (no). Caminos bloqueados: \\(q_0 q_1 q_2\\) (al leer C) y \\(q_0 q_1 q_1 q_1 q_2\\) (al leer la última B)."
            ],
            result: "Existe un camino que termina en \\(q_2\\): la cadena \\(ABCBB\\) es <strong>aceptada</strong>."
          },
          examTip:
            "No confundir “alguna rama rechaza” con “la cadena se rechaza”: basta una rama que termine en aceptación tras leer toda la entrada. Una rama que llega a \\(q_2\\) antes de terminar y luego se bloquea no cuenta.",
          sources: ["U5 apunte Lenguajes_y_Automatas(1).pdf", "matematicadiscreta.pdf"],
          quiz: [
            {
              q: "Con el AFND de la tabla, ¿qué conjunto de estados posibles se obtiene tras leer \\(ABCA\\), y qué ocurre con la cadena?",
              options: [
                "\\(\\{q_1 ; q_2\\}\\); se acepta",
                "\\(\\{q_1\\}\\); se rechaza",
                "\\(\\{q_2\\}\\); se acepta",
                "\\(\\varnothing\\); se rechaza"
              ],
              answer: 1,
              explain: "\\(\\{q_0\\} \\xrightarrow{A} \\{q_1\\} \\xrightarrow{B} \\{q_1 ; q_2\\} \\xrightarrow{C} \\{q_1\\} \\xrightarrow{A} \\{q_1\\}\\). Ningún estado final es de aceptación (la cadena no termina con B)."
            },
            {
              q: "¿Qué ocurre al procesar \\(BA\\) en ese AFND?",
              options: [
                "Se acepta porque contiene A y B",
                "Se bloquea en el primer símbolo: \\(\\delta(q_0 ; B)\\) no está definida; se rechaza",
                "Pasa a \\(q_2\\) y se acepta",
                "Usa una transición λ y vuelve a \\(q_0\\)"
              ],
              answer: 1,
              explain: "Desde \\(q_0\\) solo hay transición con A. Con B no hay ningún estado siguiente, todas las ramas mueren y la cadena se rechaza."
            },
            {
              q: "¿Cuál es la menor cadena aceptada por ese AFND?",
              options: ["\\(A\\)", "\\(AB\\)", "\\(B\\)", "\\(ABB\\)"],
              answer: 1,
              explain: "\\(q_0 \\xrightarrow{A} q_1 \\xrightarrow{B} q_2\\): \\(AB\\) es aceptada. \\(A\\) termina en \\(q_1\\) y \\(B\\) se bloquea; \\(ABB\\) también se acepta, pero es más larga."
            },
            {
              q: "¿Qué indica una transición \\(\\delta(q ; \\lambda)\\) en un AFND?",
              options: [
                "Que el autómata se detiene",
                "Que puede cambiar de estado sin consumir ningún carácter",
                "Que lee la cadena vacía como un símbolo más del alfabeto",
                "Que el estado \\(q\\) es de aceptación"
              ],
              answer: 1,
              explain: "Es una transición espontánea: el autómata puede pasar de estado sin leer un carácter. Por eso puede haber varios estados posibles a la vez."
            }
          ]
        },
        {
          id: "u5-2-4",
          code: "2.4",
          title: "Autómatas Finitos con Salida (AFS)",
          summary:
            "Un AFS tiene un alfabeto de entrada \\(S_e\\) y uno de salida \\(S_s\\). En cada transición \\(\\delta(q ; a ; r)\\) lee un carácter \\(a\\), cambia de estado y presenta un carácter \\(r\\), que puede representar una acción física. Así se modelan automatismos básicos, como una máquina expendedora.",
          keyPoints: [
            { term: "Componentes", text: "Alfabeto de entrada \\(S_e\\) y de salida \\(S_s\\), conjunto finito de estados \\(Q\\), función de transición \\(\\delta\\), estado inicial y uno o más estados de aceptación." },
            { term: "Transición con salida", text: "Para \\(q \\in Q\\), \\(a \\in S_e\\) y \\(r \\in S_s\\), \\(\\delta(q ; a ; r)\\) indica a qué estado pasa el autómata si, estando en \\(q\\), lee \\(a\\) y presenta \\(r\\). En el grafo, las aristas se rotulan \\(a / r\\)." },
            { term: "Funcionamiento", text: "Igual que un AFD, pero cada carácter leído produce un carácter de salida: al leer una cadena de entrada, el AFS entrega una cadena de salida de la misma longitud." },
            { term: "Tabla de transición", text: "Debe incluir, para cada estado y cada símbolo de entrada, el estado siguiente <strong>y</strong> la salida. Los estados suelen codificar una memoria, como el saldo acumulado." },
            { term: "Mealy", text: "En la bibliografía de apoyo, un autómata cuya salida depende de la transición (no solo del estado) se denomina máquina de Mealy; el AFS del apunte sigue ese modelo." }
          ],
          formulas: [
            { label: "Definición", tex: "AFS = (S_e,\\, S_s,\\, Q,\\, \\delta,\\, q_0,\\, QA)" },
            { label: "Transición con salida", tex: "\\delta(q ; a ; r), \\qquad q \\in Q,\\; a \\in S_e,\\; r \\in S_s" }
          ],
          table: {
            title: "Máquina expendedora (gaseosa $20): estado siguiente / salida (→ inicial, * aceptación)",
            headers: ["Q \\ Se", "10", "V", "R"],
            rows: [
              ["→* q0 (saldo $0)", "q10 / S10", "q0 / Im", "q0 / Im"],
              ["q10 (saldo $10)", "q20 / S20", "q10 / S10", "q0 / Rm"],
              ["q20 (saldo $20)", "q0 / Rm", "q0 / Ga", "q0 / Rm"]
            ]
          },
          example: {
            title: "Máquina expendedora con saldo (ejemplo del apunte)",
            statement:
              "La gaseosa cuesta $20; solo se aceptan monedas de $10 (10). Botón rojo (R): cancela; botón verde (V): valida. Si se presiona R o el saldo excede el precio, se devuelven las monedas; solo con el importe correcto y V se expende la gaseosa. Mensajes: Im = “Ingrese monedas de $10”, S10 = “Saldo: $10”, S20 = “Saldo $20”, Rm = “Recoja las monedas”, Ga = “Retire la gaseosa”. Procesar las entradas: a) 10, 10, V; b) 10, 10, 10; c) 10, V.",
            steps: [
              "Definición: \\(S_e = \\{10 ; V ; R\\}\\), \\(S_s = \\{Im ; S10 ; S20 ; Rm ; Ga\\}\\), \\(Q = \\{q_0 ; q_{10} ; q_{20}\\}\\) (el subíndice es el saldo), inicial \\(q_0\\), \\(QA = \\{q_0\\}\\), \\(\\delta\\) según la tabla.",
              "a) \\(q_0 \\xrightarrow{10 / S10} q_{10} \\xrightarrow{10 / S20} q_{20} \\xrightarrow{V / Ga} q_0\\). Salida: S10 S20 Ga. Se expende la gaseosa y la máquina vuelve a \\(q_0\\) (aceptación).",
              "b) \\(q_0 \\xrightarrow{10 / S10} q_{10} \\xrightarrow{10 / S20} q_{20} \\xrightarrow{10 / Rm} q_0\\). Salida: S10 S20 Rm. El saldo excedería $20, por lo que se devuelven las monedas.",
              "c) \\(q_0 \\xrightarrow{10 / S10} q_{10} \\xrightarrow{V / S10} q_{10}\\). Salida: S10 S10. El saldo es insuficiente: V no expende y la máquina sigue esperando en \\(q_{10}\\), que no es de aceptación.",
              "Observación: desde cualquier estado, R lleva a \\(q_0\\); con saldo distinto de cero emite Rm (devuelve monedas) y desde \\(q_0\\) emite Im."
            ],
            result: "a) S10 S20 Ga (venta, termina en \\(q_0\\)); b) S10 S20 Rm (devolución, termina en \\(q_0\\)); c) S10 S10 (sin venta, queda en \\(q_{10}\\))."
          },
          examTip:
            "En las tablas de un AFS hay que dar dos datos por celda: estado siguiente y salida. Un error frecuente es olvidar las transiciones “que no hacen nada” (por ejemplo, V con saldo insuficiente), que igual deben definirse con su mensaje.",
          sources: ["U5 apunte Lenguajes_y_Automatas(1).pdf", "matematicadiscreta.pdf"],
          quiz: [
            {
              q: "En la máquina expendedora, ¿qué cadena de salida produce la entrada 10, R?",
              options: ["S10 Im", "S10 Rm", "S10 Ga", "Im Rm"],
              answer: 1,
              explain: "\\(q_0 \\xrightarrow{10 / S10} q_{10} \\xrightarrow{R / Rm} q_0\\): se cancela con saldo $10 y se devuelven las monedas."
            },
            {
              q: "¿En qué estado termina y qué salida produce la entrada 10, V, 10, V?",
              options: [
                "\\(q_0\\); S10 S10 S20 Ga",
                "\\(q_{20}\\); S10 Ga S20 Ga",
                "\\(q_0\\); S10 Rm S10 Rm",
                "\\(q_{10}\\); S10 S10 S10 S10"
              ],
              answer: 0,
              explain: "\\(q_0 \\xrightarrow{10/S10} q_{10} \\xrightarrow{V/S10} q_{10} \\xrightarrow{10/S20} q_{20} \\xrightarrow{V/Ga} q_0\\). La primera V no expende (saldo insuficiente); la segunda sí."
            },
            {
              q: "¿Cuál es la diferencia esencial entre un AFS y un AFD?",
              options: [
                "El AFS no tiene estado inicial",
                "El AFS tiene un alfabeto de salida y emite un carácter en cada transición",
                "El AFS es siempre no determinista",
                "El AFS no puede tener estados de aceptación"
              ],
              answer: 1,
              explain: "El AFS funciona como un AFD, pero cada transición \\(\\delta(q ; a ; r)\\) incluye un carácter de salida \\(r \\in S_s\\). Conserva estado inicial y estados de aceptación."
            },
            {
              q: "Si una entrada de 5 caracteres se procesa completa en un AFS, ¿qué longitud tiene la cadena de salida?",
              options: ["1", "4", "5", "Depende solo del estado final"],
              answer: 2,
              explain: "Cada carácter leído produce exactamente un carácter de salida, así que la salida tiene la misma longitud que la entrada: 5."
            }
          ]
        }
      ]
    }
  ]
});
