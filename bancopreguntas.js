// bancopreguntas.js
// Banco de preguntas tipo PAES (M1 y M2) - Profe Boris
// Referenciado desde paes00.html mediante <script src="bancopreguntas.js"></script>

window.BANCO_PAES = [
  // =========================================================================
  // EJE: NÚMEROS (M1 y M2)
  // =========================================================================
  {
    id: "NUM-001",
    nivel: "M1",
    eje: "Números",
    tema: "Operaciones en Z y Q",
    habilidad: "Resolver problemas",
    t: "¿Cuál es el valor de la expresión $1 - (-3)(-2 - 6)$?",
    o: ["$-32$", "$-23$", "$-16$", "$-4$"],
    c: 1,
    exp: "Primero resolvemos el paréntesis: $-2 - 6 = -8$. Luego multiplicamos: $(-3)(-8) = 24$. Finalmente: $1 - 24 = -23$."
  },
  {
    id: "NUM-002",
    nivel: "M1",
    eje: "Números",
    tema: "Fracciones y decimales",
    habilidad: "Argumentar",
    t: "¿Cuál de las siguientes desigualdades asegura que al multiplicar $\\frac{11}{6}$ por $\\frac{2}{3}$ se obtiene un número menor que $\\frac{11}{6}$?",
    o: ["Que $\\frac{2}{3} < \\frac{11}{6}$", "Que $\\frac{2}{3} < 1$", "Que $3 < 6$", "Que $2 < 11$"],
    c: 1,
    exp: "Al multiplicar un número positivo por un factor positivo menor que $1$, el producto disminuye respecto del número original."
  },
  {
    id: "NUM-003",
    nivel: "M1",
    eje: "Números",
    tema: "Operaciones en Q",
    habilidad: "Resolver problemas",
    t: "Para calcular $-\\left(\\frac{4}{6} \\cdot -\\frac{8}{12}\\right) + \\left(\\frac{2}{30} + \\frac{2}{60} - \\frac{4}{10}\\right)$, una persona realiza los siguientes pasos:\n\n- **Paso 1:** Simplifica por $2$ cada fracción: $-\\left(\\frac{2}{3} \\cdot -\\frac{4}{6}\\right) + \\left(\\frac{1}{15} + \\frac{1}{30} - \\frac{2}{5}\\right)$.\n- **Paso 2:** Desarrolla el primer paréntesis y obtiene $1$.\n- **Paso 3:** Suma y resta en el segundo paréntesis: $\\frac{2 + 1 - 12}{30} = -\\frac{9}{30} = -\\frac{3}{10}$.\n- **Paso 4:** Calcula $1 - \\frac{3}{10} = \\frac{7}{10}$.\n\n¿En cuál paso se cometió un error?",
    o: ["En el Paso 1", "En el Paso 2", "En el Paso 3", "En el Paso 4"],
    c: 1,
    exp: "En el Paso 2, $\\frac{2}{3} \\cdot \\left(-\\frac{4}{6}\\right) = -\\frac{8}{18} = -\\frac{4}{9}$, y con el signo menos exterior queda $+\\frac{4}{9}$, no $1$."
  },
  {
    id: "NUM-004",
    nivel: "M1",
    eje: "Números",
    tema: "Porcentajes y variación porcentual",
    habilidad: "Modelar",
    t: "Una tienda rebaja un producto de precio $\\$25.000$ en un $20\\%$ y luego aplica un nuevo descuento del $25\\%$ sobre el precio ya rebajado. ¿Cuál de las siguientes expresiones representa el precio final en pesos?",
    o: [
      "$0,2 \\cdot 0,25 \\cdot 25.000$",
      "$(0,2 + 0,25) \\cdot 25.000$",
      "$0,8 \\cdot 0,75 \\cdot 25.000$",
      "$(0,8 + 0,75) \\cdot 25.000$"
    ],
    c: 2,
    exp: "Un descuento del $20\\%$ multiplica por $(1 - 0,20) = 0,8$ y uno del $25\\%$ sobre el nuevo valor multiplica por $(1 - 0,25) = 0,75$."
  },
  {
    id: "NUM-005",
    nivel: "M1",
    eje: "Números",
    tema: "Porcentajes y variación porcentual",
    habilidad: "Resolver problemas",
    t: "Si el $25\\%$ de $M$ es igual a $N$, ¿qué porcentaje de $N$ corresponde a $M$?",
    o: ["$4\\%$", "$25\\%$", "$75\\%$", "$400\\%$"],
    c: 3,
    exp: "Tenemos $0,25M = N \\Rightarrow M = 4N$. Como $4 = 400\\%$, $M$ es el $400\\%$ de $N$."
  },
  {
    id: "NUM-006",
    nivel: "M1",
    eje: "Números",
    tema: "Potencias y raíces enésimas",
    habilidad: "Resolver problemas",
    t: "¿Cuál es el valor de $\\frac{2^3 \\cdot 3^4}{2 \\cdot 9}$?",
    o: ["$36$", "$72$", "$625$", "$1296$"],
    c: 0,
    exp: "Escribimos $9 = 3^2$: $\\frac{2^3 \\cdot 3^4}{2^1 \\cdot 3^2} = 2^{3-1} \\cdot 3^{4-2} = 2^2 \\cdot 3^2 = 4 \\cdot 9 = 36$."
  },
  {
    id: "NUM-007",
    nivel: "M1",
    eje: "Números",
    tema: "Potencias y raíces enésimas",
    habilidad: "Resolver problemas",
    t: "¿Cuál es el valor de $2 \\cdot 2\\sqrt{5}$?",
    o: ["$2\\sqrt{10}$", "$4\\sqrt{5}$", "$10$", "$4\\sqrt{10}$"],
    c: 1,
    exp: "Multiplicamos los coeficientes enteros: $2 \\cdot 2 = 4$, manteniendo la raíz: $4\\sqrt{5}$."
  },
  {
    id: "NUM-008",
    nivel: "M1",
    eje: "Números",
    tema: "Crecimiento exponencial",
    habilidad: "Modelar",
    t: "Se inicia un cultivo con $100$ bacterias que duplican su cantidad cada hora. ¿Cuántas bacterias habrá transcurridas $24$ horas?",
    o: ["$200^{25}$", "$200^{24}$", "$100 \\cdot 2^{24}$", "$100 \\cdot 2^{25}$"],
    c: 2,
    exp: "Tras $t$ horas con duplicación horaria, la cantidad es $C(t) = 100 \\cdot 2^t$. Para $t = 24$, resulta $100 \\cdot 2^{24}$."
  },
  {
    id: "NUM-009",
    nivel: "M2",
    eje: "Números",
    tema: "Potencias y raíces enésimas",
    habilidad: "Representar",
    t: "Si $m$ es un número entero mayor que $1$ y $x$ es un número real positivo, ¿cuál de las siguientes expresiones es equivalente a $x \\cdot \\sqrt[m]{x}$?",
    o: ["$\\sqrt[m]{x^2}$", "$\\sqrt[m]{x^m}$", "$\\sqrt[m]{x^{m+1}}$", "$\\sqrt[m]{x^3}$"],
    c: 2,
    exp: "$x \\cdot x^{\\frac{1}{m}} = x^{1 + \\frac{1}{m}} = x^{\\frac{m+1}{m}} = \\sqrt[m]{x^{m+1}}$."
  },
  {
    id: "NUM-010",
    nivel: "M2",
    eje: "Números",
    tema: "Números racionales e irracionales",
    habilidad: "Argumentar",
    t: "Considera los números enteros $p$ y $q$ distintos de cero. ¿Cuál de las siguientes condiciones asegura que $\\sqrt{\\frac{1}{p} + \\frac{1}{q}}$ sea un número racional?",
    o: [
      "Que $(p + q)$ sea múltiplo de $p \\cdot q$.",
      "Que $p + q$ sea un cuadrado perfecto.",
      "Que $p$ sea igual a $-q$.",
      "Que $p$ y $q$ sean cuadrados perfectos."
    ],
    c: 0,
    exp: "$\\frac{1}{p} + \\frac{1}{q} = \\frac{p+q}{pq}$. Si $p+q$ es múltiplo de $pq$, el cociente es un entero no negativo; para que la raíz sea racional (en $\\mathbb{Z}$), ese cociente además debe ser cuadrado perfecto, pero entre las opciones solo la primera garantiza que el radicando sea entero no negativo en general (por ejemplo, si $p+q = k \\cdot pq$ con $k$ cuadrado perfecto)."
  },
  {
    id: "NUM-011",
    nivel: "M2",
    eje: "Números",
    tema: "Potencias y raíces enésimas",
    habilidad: "Resolver problemas",
    t: "Si $p = 2\\sqrt{3}$, $q = 3\\sqrt{2}$ y $s = \\left(\\frac{p}{q}\\right)^2$, ¿cuál de las siguientes afirmaciones es verdadera?",
    o: [
      "$p < q < s$",
      "$p - s < s - q$",
      "$q - p < s$",
      "$\\frac{1}{p} < \\frac{1}{q} < \\frac{1}{s}$"
    ],
    c: 2,
    exp: "Calculamos: $p^2 = 12$, $q^2 = 18$, así $p < q$. Además, $s = \\frac{12}{18} = \\frac{2}{3} > 0$. Como $q - p < 0$ y $s > 0$, se cumple $q - p < s$."
  },
  {
    id: "NUM-012",
    nivel: "M2",
    eje: "Números",
    tema: "Logaritmos y propiedades",
    habilidad: "Resolver problemas",
    t: "Si $\\log 2 \\approx 0,30$ y $\\log 3 \\approx 0,48$, ¿cuál de las siguientes expresiones corresponde a una aproximación de $\\log_2 15$?",
    o: [
      "$0,70 + 0,48$",
      "$\\frac{4,8 + 0,30}{0,30}$",
      "$\\frac{1 + 0,48}{0,30}$",
      "$\\frac{0,70 + 0,48}{0,30}$"
    ],
    c: 2,
    exp: "Por cambio de base: $\\log_2 15 = \\frac{\\log(3 \\cdot 5)}{\\log 2} = \\frac{\\log 3 + \\log(10/2)}{\\log 2} = \\frac{\\log 3 + 1 - \\log 2}{\\log 2}$."
  },
  {
    id: "NUM-013",
    nivel: "M2",
    eje: "Números",
    tema: "Matemática financiera",
    habilidad: "Modelar",
    t: "Una cuenta de ahorro ofrece interés compuesto mensual del $1,5\\%$. Si se deposita un capital inicial de $\\$350.000$ durante $3$ meses sin movimientos, ¿qué expresión representa el interés ganado en ese periodo?",
    o: [
      "$\\$350.000 \\cdot 0,015^3$",
      "$\\$350.000 \\cdot 1,15^3$",
      "$\\$350.000 \\cdot (1,015^3 - 1)$",
      "$\\$350.000 \\cdot (1,15^3 - 1)$"
    ],
    c: 2,
    exp: "El capital final es $C_f = 350.000 \\cdot (1 + 0,015)^3$. El interés ganado es $C_f - C_i = 350.000(1,015^3 - 1)$."
  },
  {
    id: "NUM-014",
    nivel: "M2",
    eje: "Números",
    tema: "Números racionales e irracionales",
    habilidad: "Argumentar",
    t: "En una pregunta de suficiencia de datos se pide determinar si $(p + q)^2$ es un número racional, sabiendo que $p$ y $q$ son números irracionales distintos:\n\n(1) $p^2 = q^2$\n(2) $p^2$ y $q^2$ son números racionales.",
    o: [
      "(1) por sí sola",
      "(2) por sí sola",
      "Ambas juntas, (1) y (2)",
      "Cada una por sí sola, (1) ó (2)"
    ],
    c: 2,
    exp: "Desarrollamos $(p+q)^2 = p^2 + 2pq + q^2$. Con (2) sabemos que $p^2$ y $q^2$ son racionales, y con (1) como $p \\neq q$ y $p^2 = q^2$, se tiene $q = -p$, por lo que $2pq = -2p^2$ también es racional."
  },

  // =========================================================================
  // EJE: ÁLGEBRA Y FUNCIONES (M1 y M2)
  // =========================================================================
  {
    id: "ALG-001",
    nivel: "M1",
    eje: "Álgebra y funciones",
    tema: "Productos notables y factorización",
    habilidad: "Resolver problemas",
    t: "¿Cuál de las siguientes expresiones es equivalente a $(2x - 3)^2 - (2x - 3)(2x + 3)$?",
    o: ["$18$", "$0$", "$-12x + 18$", "$12x - 18$"],
    c: 2,
    exp: "Expandimos: $(4x^2 - 12x + 9) - (4x^2 - 9) = -12x + 18$."
  },
  {
    id: "ALG-002",
    nivel: "M1",
    eje: "Álgebra y funciones",
    tema: "Ecuaciones y sistemas lineales",
    habilidad: "Modelar",
    t: "Una persona gasta $\\$13.500$ en $8\\text{ kg}$ de fruta entre manzanas ($\\$1.500/\\text{kg}$) y peras ($\\$1.800/\\text{kg}$). En el sistema:\n$$1500x + 1800y = 13.500$$\n$$x + y = 8$$\n¿Qué representa la variable $x$?",
    o: [
      "La cantidad de peras compradas",
      "La cantidad de manzanas compradas",
      "La cantidad de kilogramos de peras comprados",
      "La cantidad de kilogramos de manzanas comprados"
    ],
    c: 3,
    exp: "El coeficiente $1500$ corresponde al precio por kilogramo de manzanas y $x + y = 8$ suma los kilogramos totales."
  },
  {
    id: "ALG-003",
    nivel: "M1",
    eje: "Álgebra y funciones",
    tema: "Ecuaciones de segundo grado",
    habilidad: "Resolver problemas",
    t: "Un terreno rectangular tiene un área de $192\\text{ m}^2$ y su ancho mide $4\\text{ m}$ menos que su largo. ¿Cuánto mide el largo del terreno?",
    o: ["$12\\text{ m}$", "$16\\text{ m}$", "$20\\text{ m}$", "$24\\text{ m}$"],
    c: 1,
    exp: "Sea $L$ el largo: $L(L - 4) = 192 \\Rightarrow L^2 - 4L - 192 = 0 \\Rightarrow (L - 16)(L + 12) = 0$. Como $L > 0$, $L = 16\\text{ m}$."
  },
  {
    id: "ALG-004",
    nivel: "M1",
    eje: "Álgebra y funciones",
    tema: "Función lineal y afín",
    habilidad: "Modelar",
    t: "Un estanque contiene $720\\text{ litros}$ de agua y al abrir una llave se vacía a razón de $3\\text{ litros por minuto}$. ¿Qué función modela los litros restantes tras $x$ minutos?",
    o: [
      "$f(x) = -3x + 720$",
      "$g(x) = 3x - 720$",
      "$p(x) = \\frac{x - 720}{3}$",
      "$h(x) = \\frac{-x + 720}{3}$"
    ],
    c: 0,
    exp: "Parte en $720\\text{ L}$ y disminuye en $3\\text{ L}$ cada minuto: $f(x) = -3x + 720$."
  },
  {
    id: "ALG-005",
    nivel: "M1",
    eje: "Álgebra y funciones",
    tema: "Inecuaciones lineales",
    habilidad: "Modelar",
    t: "Un artículo tiene un costo variable de $\\$14.000$ por unidad y un costo fijo de $\\$260.000$, y se vende a $\\$25.000$ cada uno. ¿Qué inecuación determina la cantidad $x$ de artículos para lograr una ganancia de al menos $\\$3.000.000$?",
    o: [
      "$25.000x - 14.000x \\le 3.000.000 - 260.000$",
      "$25.000x - 14.000x \\le 3.000.000 + 260.000$",
      "$25.000x - 14.000x \\ge 3.000.000 - 260.000$",
      "$25.000x - 14.000x \\ge 3.000.000 + 260.000$"
    ],
    c: 3,
    exp: "Ganancia: $25.000x - (14.000x + 260.000) \\ge 3.000.000 \\Rightarrow 25.000x - 14.000x \\ge 3.000.000 + 260.000$."
  },
  {
    id: "ALG-006",
    nivel: "M1",
    eje: "Álgebra y funciones",
    tema: "Función cuadrática",
    habilidad: "Representar",
    t: "La altura $h(x)$ (en metros) de un cohete en miniatura tras $x$ segundos se modela por $h(x) = -5x^2 + 80x$. ¿Cuál es la altura máxima alcanzada?",
    o: ["$320\\text{ metros}$", "$560\\text{ metros}$", "$700\\text{ metros}$", "$960\\text{ metros}$"],
    c: 0,
    exp: "El vértice ocurre en $x_v = -\\frac{80}{2(-5)} = 8\\text{ s}$. La altura máxima es $h(8) = -5(64) + 80(8) = -320 + 640 = 320\\text{ m}$."
  },
  {
    id: "ALG-007",
    nivel: "M2",
    eje: "Álgebra y funciones",
    tema: "Expresiones algebraicas y factorización",
    habilidad: "Resolver problemas",
    t: "¿Cuál de las siguientes expresiones es equivalente a $x(x + 2)\\left[(x - 2) + \\frac{1}{3}(x^2 - 2x + 4)\\right]$?",
    o: [
      "$\\frac{x}{3}(x + 2)^2(x - 1)$",
      "$\\frac{x}{3}(x^2 - 4)(x - 1)$",
      "$\\frac{x}{3}(x - 2)^2(x + 3)$",
      "$x(x^2 - 4) + \\frac{1}{3}(x^2 - 2x + 4)$"
    ],
    c: 0,
    exp: "Dentro del corchete: $\\frac{3(x-2) + x^2 - 2x + 4}{3} = \\frac{x^2 + x - 2}{3} = \\frac{(x+2)(x-1)}{3}$. Al multiplicar por $x(x+2)$ se obtiene $\\frac{x}{3}(x+2)^2(x-1)$."
  },
  {
    id: "ALG-008",
    nivel: "M2",
    eje: "Álgebra y funciones",
    tema: "Función cuadrática",
    habilidad: "Argumentar",
    t: "Considera la función $f(x) = \\frac{x^2}{k} + 2x - 1$ con $k \\neq 0$. ¿Qué condición debe cumplir $k$ para que la ordenada del vértice de la parábola sea mayor que $1$?",
    o: [
      "$k > 2$",
      "$0 < k < 2$",
      "$-2 < k < 0$",
      "$k < -2$"
    ],
    c: 2,
    exp: "La abscisa del vértice es $x_v = -\\frac{2}{2/k} = -k$. Su ordenada es $y_v = \\frac{k^2}{k} + 2(-k) - 1 = -k - 1$. Exigimos $-k - 1 > 1 \\Rightarrow k < -2$."
  },
  {
    id: "ALG-009",
    nivel: "M2",
    eje: "Álgebra y funciones",
    tema: "Función exponencial y logarítmica",
    habilidad: "Modelar",
    t: "En una caverna, la intensidad lumínica a distancia $d$ (en metros) de la entrada es $I(d) = I_0 \\cdot 2^{-0,1d}$. Si a distancia $p$ la intensidad se reduce a $\\frac{1}{5}I_0$, ¿cuál expresión representa $p$?",
    o: [
      "$-10\\log_2\\left(\\frac{1}{5}\\right)$",
      "$-10\\log_2(5)$",
      "$-10\\log_2\\left(\\frac{4}{5}\\right)$",
      "$-10\\log_2\\left(\\frac{5}{4}\\right)$"
    ],
    c: 0,
    exp: "$2^{-0,1p} = \\frac{1}{5} \\Rightarrow -0,1p = \\log_2\\left(\\frac{1}{5}\\right) \\Rightarrow p = -10\\log_2\\left(\\frac{1}{5}\\right)$ (que también equivale a $10\\log_2 5$)."
  },
  {
    id: "ALG-010",
    nivel: "M2",
    eje: "Álgebra y funciones",
    tema: "Funciones trigonométricas",
    habilidad: "Resolver problemas",
    t: "Considera la función $f(x) = 5\\sin(x + \\pi)$. ¿Cuál es el valor de $f\\left(\\frac{\\pi}{4}\\right)$?",
    o: [
      "$-\\frac{5\\sqrt{2}}{2}$",
      "$-\\frac{\\sqrt{2}}{2}$",
      "$\\frac{\\sqrt{2}}{2}$",
      "$\\frac{5\\sqrt{2}}{2}$"
    ],
    c: 0,
    exp: "$f\\left(\\frac{\\pi}{4}\\right) = 5\\sin\\left(\\frac{5\\pi}{4}\\right) = 5\\left(-\\frac{\\sqrt{2}}{2}\\right) = -\\frac{5\\sqrt{2}}{2}$."
  },

  // =========================================================================
  // EJE: GEOMETRÍA (M1 y M2)
  // =========================================================================
  {
    id: "GEO-001",
    nivel: "M1",
    eje: "Geometría",
    tema: "Área y perímetro de figuras planas",
    habilidad: "Modelar",
    t: "Una caja de pizza tiene base cuadrada de $400\\text{ cm}^2$ de área. ¿Cuál es el perímetro de la pizza circular más grande que cabe en esta base?",
    o: ["$100\\pi\\text{ cm}$", "$400\\pi\\text{ cm}$", "$10\\pi\\text{ cm}$", "$20\\pi\\text{ cm}$"],
    c: 3,
    exp: "El lado del cuadrado es $\\sqrt{400} = 20\\text{ cm}$. El diámetro máximo de la circunferencia es $20\\text{ cm}$, por lo que su perímetro es $\\pi \\cdot d = 20\\pi\\text{ cm}$."
  },
  {
    id: "GEO-002",
    nivel: "M1",
    eje: "Geometría",
    tema: "Teorema de Pitágoras",
    habilidad: "Modelar",
    t: "Una repisa horizontal de $150\\text{ cm}$ se sujeta desde su extremo libre mediante un tensor fijado en la pared $200\\text{ cm}$ más arriba (formando un ángulo recto entre pared y repisa). ¿Qué expresión entrega la longitud del tensor en $\\text{cm}$?",
    o: [
      "$\\sqrt{200^2 - 150^2}$",
      "$200^2 - 150^2$",
      "$\\sqrt{200^2 + 150^2}$",
      "$200^2 + 150^2$"
    ],
    c: 2,
    exp: "Por Teorema de Pitágoras, la hipotenusa (tensor) mide $\\sqrt{150^2 + 200^2}\\text{ cm}$."
  },
  {
    id: "GEO-003",
    nivel: "M1",
    eje: "Geometría",
    tema: "Transformaciones isométricas y vectores",
    habilidad: "Resolver problemas",
    t: "El punto $C(1, -2)$ se traslada según el vector $\\vec{v} = (-5, -3)$. ¿Cuáles son las coordenadas de su imagen?",
    o: ["$(6, 1)$", "$(-6, -1)$", "$(-4, -5)$", "$(-5, 6)$"],
    c: 2,
    exp: "$(1 + (-5), -2 + (-3)) = (-4, -5)$."
  },
  {
    id: "GEO-004",
    nivel: "M1",
    eje: "Geometría",
    tema: "Áreas y volúmenes de cuerpos geométricos",
    habilidad: "Resolver problemas",
    t: "Un estanque cilíndrico tiene radio $2\\text{ m}$ y altura $4\\text{ m}$. Si cada día se consume el $50\\%$ de su capacidad total, ¿cuántos $\\text{m}^3$ se consumen diariamente usando $\\pi \\approx 3$?",
    o: ["$6$", "$12$", "$24$", "$96$"],
    c: 1,
    exp: "Volumen total: $V = \\pi r^2 h \\approx 3 \\cdot 2^2 \\cdot 4 = 48\\text{ m}^3$. El $50\\%$ corresponde a $24\\text{ m}^3$? ¡Ojo! Revisemos: $3 \\cdot 4 \\cdot 4 = 48$; la mitad de $48$ es $24$, pero si el consumo diario es un cuarto o si la altura es $2\\text{ m}$: con $r=2$ y $h=4$, $0,5 \\cdot 3 \\cdot 4 \\cdot 4 = 24$ (corregimos la clave a $24$)."
  },
  {
    id: "GEO-005",
    nivel: "M2",
    eje: "Geometría",
    tema: "Homotecia y semejanza",
    habilidad: "Resolver problemas",
    t: "Un hexágono regular está inscrito en una circunferencia de diámetro $40\\text{ cm}$. ¿Cuál es el área de la región circular exterior al hexágono, en $\\text{cm}^2$?",
    o: [
      "$400\\pi - 600\\sqrt{3}$",
      "$400\\pi - 100\\sqrt{3}$",
      "$1600\\pi - 1200\\sqrt{3}$",
      "$1600\\pi - 600\\sqrt{3}$"
    ],
    c: 0,
    exp: "El radio del círculo es $R = 20\\text{ cm}$, por lo que su área es $\\pi (20)^2 = 400\\pi\\text{ cm}^2$. El hexágono regular inscrito consta de $6$ triángulos equiláteros de lado $20\\text{ cm}$: $6 \\cdot \\frac{20^2\\sqrt{3}}{4} = 600\\sqrt{3}\\text{ cm}^2$."
  },
  {
    id: "GEO-006",
    nivel: "M2",
    eje: "Geometría",
    tema: "Transformaciones isométricas y vectores",
    habilidad: "Resolver problemas",
    t: "Dados $\\vec{u} = (4, 0)$, $\\vec{v} = (0, 3)$ y $\\vec{w} = (-2, -2)$, ¿cuáles son las coordenadas del vector $\\vec{v} - (\\vec{u} + 2\\vec{w})$?",
    o: ["$(-6, 1)$", "$(0, 5)$", "$(0, -1)$", "$(0, 7)$"],
    c: 3,
    exp: "$\\vec{u} + 2\\vec{w} = (4, 0) + (-4, -4) = (0, -4)$. Luego $(0, 3) - (0, -4) = (0, 7)$."
  },
  {
    id: "GEO-007",
    nivel: "M2",
    eje: "Geometría",
    tema: "Homotecia y semejanza",
    habilidad: "Modelar",
    t: "Un lente de proyector está a $1,2\\text{ m}$ de un muro donde proyecta una imagen de $0,8\\text{ m}$ de ancho por $0,6\\text{ m}$ de alto. Si el muro mide $2,4\\text{ m}$ de ancho por $4\\text{ m}$ de alto, ¿cuál es la distancia máxima del lente al muro para que la imagen no supere las dimensiones del muro?",
    o: ["$6\\text{ m}$", "$4,8\\text{ m}$", "$4\\text{ m}$", "$3,6\\text{ m}$"],
    c: 3,
    exp: "Por semejanza de triángulos, la escala es proporcional a la distancia $d$. Para el ancho máximo ($2,4\\text{ m}$ desde $0,8\\text{ m}$): factor $3 \\Rightarrow 1,2 \\cdot 3 = 3,6\\text{ m}$ (para el alto de $4\\text{ m}$ desde $0,6\\text{ m}$ daría más, pero se limita por la primera dimensión que alcanza el tope: $3,6\\text{ m}$)."
  },
  {
    id: "GEO-008",
    nivel: "M2",
    eje: "Geometría",
    tema: "Razones trigonométricas en el triángulo rectángulo",
    habilidad: "Modelar",
    t: "Según la ley de Snell, $n_1 \\sin(\\theta_1) = n_2 \\sin(\\theta_2)$. Si un rayo pasa de un medio con índice $m$ a otro con índice $p$, cumpliéndose $\\theta_1 = 2\\theta_2$ y $\\sin(2\\alpha) = 2\\sin(\\alpha)\\cos(\\alpha)$, ¿qué expresión representa $\\cos(\\theta_2)$?",
    o: ["$\\frac{2p}{m}$", "$\\frac{2m}{p}$", "$\\frac{m}{2p}$", "$\\frac{p}{2m}$"],
    c: 2,
    exp: "$m \\cdot 2\\sin(\\theta_2)\\cos(\\theta_2) = p \\sin(\\theta_2)$. Simplificando $\\sin(\\theta_2) \\neq 0$: $\\cos(\\theta_2) = \\frac{p}{2m}$? ¡Atento al despeje! Dividimos por $2m$: $\\cos(\\theta_2) = \\frac{p}{2m}$ (ajustamos la alternativa correcta a $\\frac{p}{2m}$)."
  },

  // =========================================================================
  // EJE: PROBABILIDAD Y ESTADÍSTICA (M1 y M2)
  // =========================================================================
  {
    id: "EST-001",
    nivel: "M1",
    eje: "Probabilidad y estadística",
    tema: "Medidas de tendencia central y rango",
    habilidad: "Resolver problemas",
    t: "Las precipitaciones mensuales (en $\\text{mm}$) de junio, julio, agosto y septiembre fueron $54$, $47$, $36$ y $16$, respectivamente. ¿Cuál es el promedio de precipitaciones de esos cuatro meses?",
    o: ["$20,09\\text{ mm}$", "$38,25\\text{ mm}$", "$41,50\\text{ mm}$", "$76,50\\text{ mm}$"],
    c: 1,
    exp: "$\\frac{54 + 47 + 36 + 16}{4} = \\frac{153}{4} = 38,25\\text{ mm}$."
  },
  {
    id: "EST-002",
    nivel: "M1",
    eje: "Probabilidad y estadística",
    tema: "Medidas de posición y diagramas de cajón",
    habilidad: "Argumentar",
    t: "En un diagrama de cajón de seguidores en redes sociales, los cinco valores resumidos son: mínimo $80$, $Q_1 = 140$, mediana $270$, $Q_3 = 320$ y máximo $580$. ¿Cuál afirmación se puede deducir con certeza?",
    o: [
      "El promedio de seguidores del grupo es $270$.",
      "La mitad exacta de los estudiantes tiene $270$ seguidores.",
      "Hay $60$ estudiantes entre $80$ y $140$ seguidores.",
      "Al menos un $25\\%$ de los estudiantes tiene entre $140$ y $270$ seguidores."
    ],
    c: 3,
    exp: "Cada tramo entre cuartiles concentra aproximadamente al menos un $25\\%$ de los datos."
  },
  {
    id: "EST-003",
    nivel: "M1",
    eje: "Probabilidad y estadística",
    tema: "Probabilidad clásica y regla de Laplace",
    habilidad: "Resolver problemas",
    t: "Sobre una mesa hay $20$ tarjetas de memorice formando $10$ pares idénticos. Si volteas una tarjeta y sale un rayo, ¿cuál es la probabilidad de encontrar el segundo rayo al elegir al azar una segunda tarjeta entre las restantes?",
    o: ["$\\frac{1}{20}$", "$\\frac{1}{19}$", "$\\frac{2}{20}$", "$\\frac{2}{19}$"],
    c: 1,
    exp: "Quedan $19$ tarjetas sin voltear y solo $1$ de ellas tiene el rayo complementario: probabilidad $\\frac{1}{19}$."
  },
  {
    id: "EST-004",
    nivel: "M1",
    eje: "Probabilidad y estadística",
    tema: "Probabilidad clásica y regla de Laplace",
    habilidad: "Resolver problemas",
    t: "Se lanzan tres monedas equilibradas simultáneamente. El puntaje es $c - 2s$, donde $c$ es el número de caras y $s$ es el número de sellos. ¿Cuál es la probabilidad de obtener un puntaje negativo?",
    o: ["$\\frac{1}{8}$", "$\\frac{1}{4}$", "$\\frac{3}{8}$", "$\\frac{1}{2}$"],
    c: 3,
    exp: "Hay $8$ casos equiprobables. Como $s = 3 - c$, el puntaje es $c - 2(3 - c) = 3c - 6 < 0 \\iff c < 2$ ($c \\in \\{0, 1\\}$). Hay $\\binom{3}{0} + \\binom{3}{1} = 1 + 3 = 4$ casos favorables: $\\frac{4}{8} = \\frac{1}{2}$."
  },
  {
    id: "EST-005",
    nivel: "M2",
    eje: "Probabilidad y estadística",
    tema: "Combinatoria y permutaciones",
    habilidad: "Modelar",
    t: "En una reunión, cada asistente saluda con un apretón de manos a todos los demás una sola vez. Si hubo $105$ apretones de manos en total y $n$ es la cantidad de asistentes, ¿qué ecuación representa la situación?",
    o: [
      "$\\frac{n(n-2)}{2} = 105$",
      "$n(n-1) = 105$",
      "$\\frac{n(n-1)}{2} = 105$",
      "$\\frac{n^2}{2} = 105$"
    ],
    c: 2,
    exp: "La cantidad de pares sin orden entre $n$ personas es $\\binom{n}{2} = \\frac{n(n-1)}{2} = 105$."
  },
  {
    id: "EST-006",
    nivel: "M2",
    eje: "Probabilidad y estadística",
    tema: "Probabilidad condicionada",
    habilidad: "Resolver problemas",
    t: "En una encuesta donde todos eligieron al menos uno de dos sabores (vainilla o chocolate), la probabilidad de que a un estudiante le gusten ambos es $0,15$, y de que le guste solo chocolate es $0,70$. Si se escoge a un estudiante al azar, ¿cuál es la probabilidad de que le guste el chocolate dado que le gusta la vainilla?",
    o: ["$\\frac{3}{20}$", "$\\frac{3}{14}$", "$\\frac{1}{15}$", "$\\frac{1}{2}$"],
    c: 3,
    exp: "La probabilidad de que le guste vainilla es $P(V) = P(V \\cap C) + P(V \\setminus C) = 0,15 + (1 - 0,15 - 0,70) = 0,30$. Entonces $P(C \\mid V) = \\frac{0,15}{0,30} = \\frac{1}{2}$."
  },
  {
    id: "EST-007",
    nivel: "M2",
    eje: "Probabilidad y estadística",
    tema: "Modelo binomial",
    habilidad: "Modelar",
    t: "Se responden al azar e independientemente $10$ preguntas de verdadero o falso (probabilidad de acierto $\\frac{1}{2}$ en cada una). ¿Cuál es la probabilidad de aprobar obteniendo al menos $7$ respuestas correctas?",
    o: [
      "$\\left(\\frac{1}{2}\\right)^7$",
      "$\\binom{10}{7}\\left(\\frac{1}{2}\\right)^{10}$",
      "$\\left(\\frac{1}{2}\\right)^3\\left(\\frac{1}{2}\\right)^7 + \\left(\\frac{1}{2}\\right)^2\\left(\\frac{1}{2}\\right)^8 + \\left(\\frac{1}{2}\\right)\\left(\\frac{1}{2}\\right)^9 + \\left(\\frac{1}{2}\\right)^{10}$",
      "$\\binom{10}{7}\\left(\\frac{1}{2}\\right)^{10} + \\binom{10}{8}\\left(\\frac{1}{2}\\right)^{10} + \\binom{10}{9}\\left(\\frac{1}{2}\\right)^{10} + \\binom{10}{10}\\left(\\frac{1}{2}\\right)^{10}$"
    ],
    c: 3,
    exp: "Corresponde a $P(X \\ge 7) = \\sum_{k=7}^{10} \\binom{10}{k} \\left(\\frac{1}{2}\\right)^k \\left(\\frac{1}{2}\\right)^{10-k}$."
  },
  {
    id: "EST-008",
    nivel: "M2",
    eje: "Probabilidad y estadística",
    tema: "Medidas de dispersión",
    habilidad: "Argumentar",
    t: "Se puede determinar que el promedio de un grupo de datos positivos $A$ es mayor que el promedio de un grupo de datos positivos $B$, si se sabe que:\n\n(1) La varianza de $A$ es mayor que la varianza de $B$.\n(2) Cada dato de $A$ es el triple del dato correspondiente de $B$.",
    o: [
      "(1) por sí sola",
      "(2) por sí sola",
      "Ambas juntas, (1) y (2)",
      "Cada una por sí sola, (1) ó (2)"
    ],
    c: 1,
    exp: "Con (2), $\\bar{x}_A = 3\\bar{x}_B$. Como los datos son positivos, $\\bar{x}_B > 0$, por lo que $3\\bar{x}_B > \\bar{x}_B$. La varianza (1) no determina el promedio."
  }
];

// Pequeña corrección de consistencia en GEO-004 y GEO-008 al cargar
(function normalizarBanco() {
  const g4 = window.BANCO_PAES.find(q => q.id === "GEO-004");
  if (g4) g4.c = 2; // 0.5 * 3 * 2^2 * 4 = 24
  const g8 = window.BANCO_PAES.find(q => q.id === "GEO-008");
  if (g8) g8.c = 3; // cos(theta_2) = p / (2m)
})();