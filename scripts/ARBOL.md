# Árbol canónico — Matemática Discreta y Autómatas (apuntes Mg. Lic. Jorge Kamlofsky)

```
MATEMÁTICA DISCRETA Y AUTÓMATAS (Apuntes de Cátedra)
├── NODO 1: UNIDAD 1 — Grafos (Apunte U1)
├── NODO 2: UNIDAD 2 — Relaciones de Recurrencia (Apunte U2)
├── NODO 3: UNIDAD 3 — Aritmética Entera (Apunte U3)
├── NODO 4: UNIDAD 4 — Álgebra de Boole (Apunte U4)
└── NODO 5: UNIDAD 5 — Alfabetos, Lenguajes y Autómatas (Apunte U5)
```

## NODO 1: UNIDAD 1 — Grafos

* 1. Introducción a la Teoría de Grafos
   * 1.1. Grafos: Definición de un grafo \(G = (V; A)\) como representación discreta mediante pares no ordenados de vértices. Notación y representación gráfica.
   * 1.2. Digrafos: Definición de grafo dirigido con aristas asociadas a pares ordenados de vértices. Notación y diferencias.
   * 1.3. Incidencia y Adyacencia: Definición formal de arista incidente en vértices y vértices adyacentes entre sí.
   * 1.4. Vértices y Aristas Especiales: Definición de Lazo (arista incidente en un solo vértice), Vértice Aislado (sin aristas incidentes), Aristas Paralelas (asociadas al mismo par de vértices) y Grafo Simple (sin lazos ni aristas paralelas).
   * 1.5. Caminos y Ciclos: Definición de camino como sucesión alternante de vértices y aristas. Camino Simple (sin vértices repetidos), Ciclo (camino cerrado de longitud no nula) y Ciclo Simple (sin vértices repetidos salvo el inicial/final).
   * 1.6. Conexión: Grafo Conexo (existencia de camino entre cualquier par de vértices), Subgrafo y Componente de un grafo.
   * 1.7. Grado de un Vértice: Definición \(d(v)\) (un lazo aporta 2 al grado). Propiedad (la suma de los grados de todos los vértices es siempre par) y Corolario (en todo grafo existe un número par o nulo de vértices de grado impar). Ciclo de Euler (recorre todas las aristas 1 vez; existe \(\iff\) todos los vértices tienen grado par) y Camino de Euler (existe \(\iff\) todos tienen grado par salvo los 2 extremos).
   * 1.8. Grafos Completos (\(K_n\)): Grafo simple donde cada vértice tiene grado \(n-1\) y posee \(\frac{n(n-1)}{2}\) aristas.
   * 1.9. Grafos Hamiltonianos: El Problema del Viajero (recorrer ciudades sin repetir y volver al inicio; problema tipo NP-Completo). Camino y Ciclo Hamiltoniano, Grafo Hamiltoniano, Condiciones Necesarias (conexo, sin vértices de grado 1, análisis del subgrafo \(G-S\)) y Condiciones Suficientes (Teorema \(K_n\) es hamiltoniano, Corolario del Teorema de Ore-Dirac, Clausura de un grafo y Teorema de Bondy-Chvatal).
   * 1.10. Representación Matricial: Matriz de Adyacencia (entrada \(1\) si son adyacentes, \(0\) en otro caso) y Matriz de Incidencia (filas vértices, columnas aristas).
* 2. Árboles
   * 2.1 a 2.3. Conceptos: Definición de Árbol (grafo conexo y sin ciclos / acíclico), Bosque (grafo acíclico no conexo cuyas componentes son árboles) y Árbol con raíz.
   * 2.4. Clasificación de Vértices: Padre, hijo, hermanos, antecesores, descendientes, hoja (vértice sin hijos), vértices internos (con hijos) y subárbol.
   * 2.5. Árboles \(m\)-arios: Árbol \(m\)-ario (vértices internos con a lo sumo \(m\) hijos), Altura \(h\) y Árbol \(m\)-ario completo (vértices internos con exactamente \(m\) hijos). Propiedades algebraicas que relacionan vértices (\(n\)), internos (\(i\)), hojas (\(L\)) y altura (\(h \implies L \le m^h\)).
   * 2.6 y 2.7. Árboles Generadores o Recubridores: Subgrafo conexo con todos los vértices del grafo original. Algoritmos de obtención: Búsqueda en Profundidad (DFS) y Búsqueda en Anchura (BFS).
   * 2.8. Árboles Binarios de Búsqueda (ABB): Definición (hijo izquierdo menor, hijo derecho mayor) y algoritmo de inserción y ordenamiento.
* 3. Grafos con Pesos o Ponderados
   * 3.1. Conceptos: Grafo con pesos/ponderado, longitud de un camino (suma de pesos) y peso de un grafo.
   * 3.2. Camino Más Corto: Algoritmo de Dijkstra (etiquetado de nodos con distancias tentativas y permanentes al origen).
   * 3.3. Camino Crítico / Administración de Proyectos: Método PERT (nodos con Fecha Temprana, Fecha Tardía y Fecha Estimada). Cálculo de la holgura \(h = F_{\text{tardía}} - F_{\text{temprana}}\), nodos críticos (aquellos con \(h = 0\)) y método PERT-Cost.
   * 3.4. Árbol Recubridor Minimal: Definición y Algoritmo de Prim (algoritmo voraz que incorpora \(n-1\) aristas incidentes de peso mínimo sin formar ciclos).

## NODO 2: UNIDAD 2 — Relaciones de Recurrencia

* 1. Presentación y Clasificación
   * 1.1. Definición: Igualdad que relaciona un término \(a_n\) con términos anteriores \(a_n = f(a_{n-1}, a_{n-2}, \dots, a_{n-k})\).
   * 1.2. Orden: Cantidad \(k\) de términos anteriores que intervienen.
   * 1.3 a 1.4. Solución y Condiciones Iniciales (CI): La solución es única especificando los primeros \(k\) términos (CI).
   * 1.5. Tipos de RR: Lineales homogéneas (\(g(n) = 0\)), Lineales no homogéneas (\(g(n) \neq 0\)) y No lineales.
* 2. Resolución de Relaciones de Recurrencia
   * 2.1. Orden 1 Lineal Homogénea (\(a_n = c a_{n-1}\)): Solución general de la forma \(a_n = \alpha c^n\), donde \(\alpha = a_0\).
   * 2.2. Orden 2 Lineal Homogénea (\(a_n = c_1 a_{n-1} + c_2 a_{n-2}\)):
      * Caso Raíces Distintas: Polinomio característico \(P(r): r^2 - c_1 r - c_2 = 0\) resuelto por Bhaskara. Solución \(a_n = \alpha_1 r_1^n + \alpha_2 r_2^n\).
      * Caso Raíces Iguales (Raíz doble \(r\)): Solución \(a_n = \alpha_1 r^n + n \alpha_2 r^n\).
   * 2.3. Orden Superior Lineal Homogénea (\(k > 2\)): Factorización de \(P(r) = r^k - c_1 r^{k-1} - \dots - c_k = 0\) mediante el Método de Ruffini y resolución del sistema de ecuaciones mediante Gauss-Jordan, Regla de Cramer o Matriz Inversa.
   * 2.4. RR Lineales No Homogéneas: Estructura de la solución \(a_n = a_n^{(h)} + a_n^{(p)}\) (suma de la solución homogénea asociada y la particular propuesta según la forma funcional de \(g(n)\)).
* 3. Aplicaciones de Interés
   * 3.1. Modelos de Crecimiento e Interés Compuesto: Recurrencia de cuotas e interés anual \(c_n = (1+i) c_{n-1} \implies c_n = c_0 (1+i)^n\).
   * 3.2. Geometría Fractal (Triángulo de Sierpinski): Proceso iterativo y autosimilitud. Recurrencia del número de triángulos (\(N_n = 3 N_{n-1} \implies N_n = 3^n\)) y del área restante (\(A_n = \frac{3}{4} A_{n-1} \implies A_n = A (\frac{3}{4})^n\)).

## NODO 3: UNIDAD 3 — Aritmética Entera

* 1. Divisibilidad Entera
   * 1.1. Definición: \(a \mid b \iff \exists c \in \mathbb{Z} / b = c \cdot a\).
   * 1.2. Algoritmo de la División Entera: \(b = q \cdot a + r_a(b)\) con resto \(0 \le r_a(b) < a\).
   * 1.3. Teorema: \(a \mid b \iff r_a(b) = 0\).
   * 1.4. Congruencias: Definición \(x \equiv y \pmod n \iff r_n(x) = r_n(y)\) y método de obtención de restos con calculadora.
   * 1.5. Máximo Común Divisor (MCD): Definición \((a : b)\). Métodos de cálculo: 1) Fuerza Bruta, 2) Factorización (primos comunes con menor exponente), y 3) Algoritmo de Euclides (divisiones sucesivas hasta \(r_n = 0\)). Caso especial: \(a \mid b \iff (a : b) = a\).
   * 1.6. Ecuaciones Diofánticas Lineales: Combinación Lineal Entera \(m = ax + by\). Condición de resolubilidad (\(c = ax + by\) es resoluble \(\iff (a : b) \mid c\)). Algoritmo de resolución mediante tabla extendida para obtener la Solución Particular \(S_p = (x_0, y_0)\) y la Solución General \(S = {(x_0 + \frac{b}{d} t, y_0 - \frac{a}{d} t) : t \in \mathbb{Z}}\).
* 2. Primaridad
   * 2.1. Coprimos: Dos números son primos entre sí \(\iff (a : b) = 1\).
   * 2.2. Números Primos y Compuestos: Definición de Primo (admite exactamente 4 divisores: \(\pm 1, \pm p\)). Observaciones (0, 1, -1 no son primos; 2 es el único primo par). Criba de Eratóstenes (si \(n\) es compuesto \(\implies n\) es divisible por algún primo \(p \le \sqrt{n}\)).
   * 2.3. Teorema Fundamental de la Aritmética: Factorización unívoca de todo entero positivo \(>1\) como producto de potencias de primos distintos.
   * 2.4. Métodos de Factorización:
      * Factorización por Tabla: Divisiones sucesivas probando primos desde \(p_0 = 2\) en adelante.
      * Método de Factorización de Fermat: Para pseudoprimos grandes \(n = p \cdot q\); busca \(x, y\) tales que \(y^2 = x^2 - n\) sea un cuadrado perfecto para armar la diferencia de cuadrados \(n = (x+y)(x-y)\), iniciando en \(x_1 = \lceil \sqrt{n} \rceil\).
* 3. Aritmética Modular y la Estructura de \(\mathbb{Z}_n\)
   * 3.1. Estructuras Algebraicas y el Anillo \(\mathbb{Z}_n\):
      * Definición de Grupo (LCI, Asociativa, Neutro, Simétrico, Conmutativa).
      * Definición de Semigrupo y Anillo \((A; +; \cdot)\).
      * Anillos de División (sin divisores de cero).
      * El Anillo \((\mathbb{Z}_n; +; \cdot)\): Si \(n\) es primo \(\implies (\mathbb{Z}_n; +; \cdot)\) es un anillo de división; si \(n\) no es primo \(\implies\) posee divisores de cero.
   * 3.2. Operaciones en \(\mathbb{Z}_n\):
      * Suma y Producto modular.
      * Inverso Aditivo: \(y = (-1)(x - n)\) tal que \(x + y \equiv 0 \pmod n\).
      * Inverso Multiplicativo (\(y = x^{-1}\)): Iteración de la sucesión \(y_k = \frac{k \cdot n + 1}{x}\) hasta obtener un resultado entero.
      * Potencias Modulares: Teorema de Fermat (si \(p\) es primo \(\implies a^{p-1} \equiv 1 \pmod p\)) y Algoritmo de potenciación modular binaria mediante tabla (columnas \(a_i, k_i, c_i\)).

## NODO 4: UNIDAD 4 — Álgebra de Boole

* 1. Introducción y Operaciones Básicas
   * 1.1. Definición: Conjunto \(B = {0; 1}\) con suma (\(+\)), producto (\(\cdot\)) y complemento (\(-\)).
   * 1.2. Operaciones: Suma booleana (da 0 \(\iff\) todas las entradas son 0), Producto booleano (da 1 \(\iff\) todas las entradas son 1) y Complemento.
   * 1.3. Tabla de Propiedades: Doble complemento, Idempotencia, Elemento neutro, Acotación, Conmutativa, Asociativa, Distributiva, Leyes de De Morgan, Absorción e Inversos/Opuestos.
* 2. Funciones Booleanas y Dualidad
   * 2.1 a 2.2. Funciones Booleanas: \(F: B^n \to B\) y tablas booleanas de grado 2 y 3.
   * 2.3. Principio de Dualidad: Intercambio de \(+\) por \(\cdot\) y \(0\) por \(1\) (manteniendo variables intactas). Conservación de igualdades entre duales.
* 3. Circuitos Lógicos
   * 3.1. Compuertas Básicas: OR (suma), AND (producto) y NOT (inversor).
   * 3.2. Circuitos Combinacionales: Implementación en hardware de funciones booleanas.
* 4. Formas Normales (FND y FNC)
   * 4.2. Forma Normal Disyuntiva (FND): Minitérmino (producto de todas las variables; vale 1 en una sola combinación). La FND es la suma de minitérminos. Circuito de 2 niveles: 1er nivel compuertas AND, 2do nivel compuerta OR.
   * 4.3. Forma Normal Conjuntiva (FNC): Maxitérmino (suma de todas las variables; vale 0 en una sola combinación). La FNC es el producto de maxitérminos. Circuito de 2 niveles: 1er nivel compuertas OR, 2do nivel compuerta AND.
   * 4.4. Obtención desde Tabla Booleana: FND sumando minitérminos de las filas con salida \(1\); FNC multiplicando maxitérminos de las filas con salida \(0\).
   * 4.5. Normalización Analítica: Expansión hacia FND multiplicando por el neutro \(1 = (z + \bar{z})\); expansión hacia FNC sumando el neutro \(0 = z\bar{z}\).
* 5. Simplificación de Expresiones Booleanas
   * 5.1 a 5.2. Enfoque Analítico: Simplificación mediante aplicación reiterada de propiedades booleanas (idempotencia, distributiva, inversos).
   * 5.3. Diagramas de Karnaugh (Mapas K): Método gráfico para 3 variables (grilla de \(2^3 = 8\) celdas en Código Gray). Ubicación de minitérminos (\(1\)s), agrupamiento de vecinos en potencias de 2 (incluyendo bordes cilindricos) y eliminación de variables que difieren.

## NODO 5: UNIDAD 5 — Alfabetos, Lenguajes y Autómatas

* 1. Alfabetos y Lenguajes
   * 1.2. Alfabetos (\(\Sigma\)): Conjunto finito de símbolos. Potencias \(\Sigma^n\) (propiedad \(#(\Sigma^n) = #(\Sigma)^n\)), Cadena vacía (\(\lambda = \Sigma^0\)), Clausura Positiva (\(\Sigma^+\)) y Clausura de Kleene (\(\Sigma^* = \lambda \cup \Sigma^+\)).
   * 1.3. Cadenas y Palabras: Definición de cadena y palabra (cadena con sentido), Longitud (\(|w|\)), Concatenación (\(xy\)) y sus propiedades, Potencias de cadenas (\(x^n\)), Prefijos, Sufijos y Subcadenas.
   * 1.4. Lenguajes y Expresiones Regulares: Lenguaje formal \(L \subseteq \Sigma^*\). Lenguajes Regulares (finitos, uniones, concatenaciones o clausuras) y Expresiones Regulares (ER) como notación compacta de patrones.
* 2. Autómatas
   * 2.1. Definición: Máquinas de estados finitos que procesan cadenas codificadas.
   * 2.2. Autómatas Finitos Deterministas (AFD): 5-tupla \((S, Q, \delta, q_0, QA)\). Funcionamiento determinista (un único estado por símbolo) y representación gráfica mediante grafo dirigido (flecha desde el vacío para estado inicial, doble círculo para estados de aceptación).
   * 2.3. Autómatas Finitos No Deterministas (AFND): Múltiples opciones de transición para un mismo símbolo o transiciones espontáneas de cadena vacía (\(\delta(q; \lambda)\)). Diagrama de caminos de ejecución y aceptación si al menos una rama finaliza en estado de aceptación.
   * 2.4. Autómatas Finitos con Salida (AFS): Definición con dos alfabetos: entrada \(S_e\) y salida \(S_s\). Función de transición \(\delta(q; a; r)\) que produce una acción o respuesta física. Aplicación práctica a automatismos industriales y máquinas expendedoras con saldo y control de eventos.
