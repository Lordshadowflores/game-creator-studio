// Generadores de problemas para cada método numérico

export interface Problem {
  type: string;
  description: string[];
  data: string[];
  formula: string;
  answer: number;
}

// Funciones auxiliares
const randomRange = (min: number, max: number, decimals: number = 2) => {
  return Number((Math.random() * (max - min) + min).toFixed(decimals));
};

// INTERPOLACIÓN LINEAL
const generateLinearInterpolation = (): Problem => {
  const x0 = randomRange(1, 5);
  const x1 = x0 + randomRange(1, 3);
  const x = Number((x0 + (x1 - x0) * Math.random()).toFixed(2));
  
  const fx0 = randomRange(0.1, 1, 4);
  const fx1 = randomRange(0.3, 1.5, 4);
  
  const answer = fx0 + ((fx1 - fx0) / (x1 - x0)) * (x - x0);
  
  return {
    type: "Interpolación Lineal",
    description: [
      `Estimar el valor de f(${x}) usando interpolación lineal`
    ],
    data: [
      `x₀ = ${x0}, f(x₀) = ${fx0}`,
      `x₁ = ${x1}, f(x₁) = ${fx1}`,
      `x = ${x}`
    ],
    formula: "f(x) = f(x₀) + [(f(x₁) - f(x₀)) / (x₁ - x₀)] × (x - x₀)",
    answer: Number(answer.toFixed(9))
  };
};

// NEWTON-RAPHSON
const generateNewtonRaphson = (): Problem => {
  const functions = [
    { desc: "f(x) = x² - 4", derivative: "f'(x) = 2x", x0: 3, iterations: 2 },
    { desc: "f(x) = x³ - 6x² + 11x - 6", derivative: "f'(x) = 3x² - 12x + 11", x0: 2.5, iterations: 2 },
    { desc: "f(x) = x² - 2", derivative: "f'(x) = 2x", x0: 1.5, iterations: 2 }
  ];
  
  const selected = functions[Math.floor(Math.random() * functions.length)];
  
  // Simulación simplificada (en producción calcularías las iteraciones)
  const answer = randomRange(1, 3, 9);
  
  return {
    type: "Newton-Raphson",
    description: [
      `Encontrar la raíz de la función usando el método de Newton-Raphson`,
      `Realizar ${selected.iterations} iteraciones`
    ],
    data: [
      `Función: ${selected.desc}`,
      `Derivada: ${selected.derivative}`,
      `Valor inicial: x₀ = ${selected.x0}`
    ],
    formula: "xₙ₊₁ = xₙ - f(xₙ) / f'(xₙ)",
    answer
  };
};

// MÉTODO DE LA SECANTE
const generateSecant = (): Problem => {
  const x0 = randomRange(0, 2, 1);
  const x1 = x0 + randomRange(0.5, 1.5, 1);
  
  const answer = randomRange(1, 3, 9);
  
  return {
    type: "Método de la Secante",
    description: [
      `Encontrar la raíz de f(x) = x³ - 2x - 5`,
      `Realizar 2 iteraciones`
    ],
    data: [
      `x₀ = ${x0}`,
      `x₁ = ${x1}`,
      `f(x₀) = ${randomRange(-5, 0, 9)}`,
      `f(x₁) = ${randomRange(-3, 2, 9)}`
    ],
    formula: "xₙ₊₁ = xₙ - f(xₙ) × [(xₙ - xₙ₋₁) / (f(xₙ) - f(xₙ₋₁))]",
    answer
  };
};

// BISECCIÓN
const generateBisection = (): Problem => {
  const a = randomRange(0, 2, 1);
  const b = a + randomRange(2, 4, 1);
  
  const answer = randomRange(a, b, 9);
  
  return {
    type: "Método de Bisección",
    description: [
      `Encontrar la raíz de f(x) = x² - 5 en el intervalo [${a}, ${b}]`,
      `Realizar 3 iteraciones`
    ],
    data: [
      `a = ${a}, f(a) = ${(a*a - 5).toFixed(9)}`,
      `b = ${b}, f(b) = ${(b*b - 5).toFixed(9)}`
    ],
    formula: "c = (a + b) / 2, luego analizar el signo de f(c)",
    answer
  };
};

// FALSA POSICIÓN
const generateFalsePosition = (): Problem => {
  const a = randomRange(1, 2, 1);
  const b = a + randomRange(1, 3, 1);
  
  const answer = randomRange(a, b, 9);
  
  return {
    type: "Método de Falsa Posición",
    description: [
      `Encontrar la raíz de f(x) = x³ - x - 1`,
      `Realizar 2 iteraciones`
    ],
    data: [
      `a = ${a}, f(a) = ${randomRange(-2, 0, 9)}`,
      `b = ${b}, f(b) = ${randomRange(0, 3, 9)}`
    ],
    formula: "c = [a×f(b) - b×f(a)] / [f(b) - f(a)]",
    answer
  };
};

// PUNTO FIJO
const generateFixedPoint = (): Problem => {
  const x0 = randomRange(0, 2, 1);
  const answer = randomRange(0.5, 1.5, 9);
  
  return {
    type: "Método de Punto Fijo",
    description: [
      `Encontrar el punto fijo de g(x) = (x + 2) / 3`,
      `Realizar 3 iteraciones`
    ],
    data: [
      `Valor inicial: x₀ = ${x0}`,
      `Función iterativa: g(x) = (x + 2) / 3`
    ],
    formula: "xₙ₊₁ = g(xₙ)",
    answer
  };
};

// REGLA TRAPEZOIDAL
const generateTrapezoidal = (): Problem => {
  const a = randomRange(0, 2, 1);
  const b = a + randomRange(2, 4, 1);
  const n = Math.floor(Math.random() * 3) + 2; // 2 a 4 intervalos
  
  const answer = randomRange(5, 20, 9);
  
  return {
    type: "Regla Trapezoidal",
    description: [
      `Calcular la integral de f(x) = x² en [${a}, ${b}]`,
      `Usar n = ${n} subintervalos`
    ],
    data: [
      `a = ${a}, b = ${b}`,
      `h = (b - a) / n = ${((b - a) / n).toFixed(9)}`,
      `n = ${n}`
    ],
    formula: "I ≈ (h/2) × [f(a) + 2∑f(xᵢ) + f(b)]",
    answer
  };
};

// REGLA DE SIMPSON
const generateSimpson = (): Problem => {
  const a = randomRange(0, 1, 1);
  const b = a + 2; // Simpson requiere número par de intervalos
  
  const answer = randomRange(3, 15, 9);
  
  return {
    type: "Regla de Simpson 1/3",
    description: [
      `Calcular la integral de f(x) = √x en [${a}, ${b}]`,
      `Usar n = 4 subintervalos`
    ],
    data: [
      `a = ${a}, b = ${b}`,
      `h = (b - a) / 4 = ${((b - a) / 4).toFixed(9)}`,
      `n = 4 (par)`
    ],
    formula: "I ≈ (h/3) × [f(a) + 4∑f(x₂ᵢ₋₁) + 2∑f(x₂ᵢ) + f(b)]",
    answer
  };
};

// EULER
const generateEuler = (): Problem => {
  const x0 = 0;
  const y0 = randomRange(1, 2, 1);
  const h = 0.1;
  const steps = Math.floor(Math.random() * 3) + 2; // 2 a 4 pasos
  
  const answer = randomRange(y0, y0 + 2, 9);
  
  return {
    type: "Método de Euler",
    description: [
      `Resolver y' = x + y con y(${x0}) = ${y0}`,
      `Calcular y(${(x0 + h * steps).toFixed(1)})`
    ],
    data: [
      `Ecuación diferencial: y' = x + y`,
      `Condición inicial: y(${x0}) = ${y0}`,
      `Tamaño de paso: h = ${h}`,
      `Número de pasos: ${steps}`
    ],
    formula: "yₙ₊₁ = yₙ + h × f(xₙ, yₙ)",
    answer
  };
};

// RUNGE-KUTTA
const generateRungeKutta = (): Problem => {
  const x0 = 0;
  const y0 = randomRange(1, 2, 1);
  const h = 0.1;
  
  const answer = randomRange(y0, y0 + 1, 9);
  
  return {
    type: "Runge-Kutta (RK4)",
    description: [
      `Resolver y' = -2ty con y(${x0}) = ${y0}`,
      `Calcular y(${(x0 + h).toFixed(1)}) usando RK4`
    ],
    data: [
      `Ecuación diferencial: y' = -2ty`,
      `Condición inicial: y(${x0}) = ${y0}`,
      `t = 0`,
      `Tamaño de paso: h = ${h}`
    ],
    formula: "yₙ₊₁ = yₙ + (h/6) × (k₁ + 2k₂ + 2k₃ + k₄)",
    answer
  };
};

// LAGRANGE
const generateLagrange = (): Problem => {
  const points = [
    { x: randomRange(0, 2, 1), y: randomRange(1, 3, 2) },
    { x: randomRange(3, 5, 1), y: randomRange(4, 7, 2) },
    { x: randomRange(6, 8, 1), y: randomRange(2, 5, 2) }
  ];
  
  const xTarget = randomRange(points[0].x + 0.5, points[1].x - 0.5, 1);
  const answer = randomRange(2, 6, 9);
  
  return {
    type: "Interpolación de Lagrange",
    description: [
      `Estimar f(${xTarget}) usando el polinomio de Lagrange`
    ],
    data: [
      `Puntos: (${points[0].x}, ${points[0].y}), (${points[1].x}, ${points[1].y}), (${points[2].x}, ${points[2].y})`,
      `x = ${xTarget}`
    ],
    formula: "P(x) = ∑[yᵢ × ∏((x - xⱼ)/(xᵢ - xⱼ))] para j≠i",
    answer
  };
};

// DIFERENCIAS DIVIDIDAS
const generateDividedDifferences = (): Problem => {
  const points = [
    { x: randomRange(1, 2, 1), y: randomRange(2, 4, 2) },
    { x: randomRange(3, 4, 1), y: randomRange(5, 8, 2) },
    { x: randomRange(5, 6, 1), y: randomRange(3, 6, 2) }
  ];
  
  const xTarget = randomRange(points[0].x + 0.5, points[1].x - 0.5, 1);
  const answer = randomRange(3, 7, 9);
  
  return {
    type: "Diferencias Divididas de Newton",
    description: [
      `Construir el polinomio usando diferencias divididas`,
      `Estimar f(${xTarget})`
    ],
    data: [
      `Puntos: (${points[0].x}, ${points[0].y}), (${points[1].x}, ${points[1].y}), (${points[2].x}, ${points[2].y})`,
      `x = ${xTarget}`
    ],
    formula: "f[x₀,x₁,...,xₙ] = [f[x₁,...,xₙ] - f[x₀,...,xₙ₋₁]] / (xₙ - x₀)",
    answer
  };
};

// NEWTON HACIA ADELANTE
const generateNewtonForward = (): Problem => {
  const h = 0.1;
  const x0 = randomRange(0, 1, 1);
  const values = [
    randomRange(1, 2, 4),
    randomRange(1.5, 2.5, 4),
    randomRange(2, 3, 4),
    randomRange(2.5, 3.5, 4)
  ];
  
  const xTarget = Number((x0 + h * 1.5).toFixed(2));
  const answer = randomRange(1.5, 3, 9);
  
  return {
    type: "Newton Hacia Adelante",
    description: [
      `Estimar f(${xTarget}) usando diferencias hacia adelante`
    ],
    data: [
      `x₀ = ${x0}, h = ${h}`,
      `Valores: f(x₀) = ${values[0]}, f(x₁) = ${values[1]}, f(x₂) = ${values[2]}, f(x₃) = ${values[3]}`
    ],
    formula: "f(x₀ + sh) = f(x₀) + s∆f(x₀) + [s(s-1)/2!]∆²f(x₀) + ...",
    answer
  };
};

// NEWTON HACIA ATRÁS
const generateNewtonBackward = (): Problem => {
  const h = 0.1;
  const xn = randomRange(1, 2, 1);
  const values = [
    randomRange(2, 3, 4),
    randomRange(2.5, 3.5, 4),
    randomRange(3, 4, 4),
    randomRange(3.5, 4.5, 4)
  ];
  
  const xTarget = Number((xn - h * 0.5).toFixed(2));
  const answer = randomRange(3, 4, 9);
  
  return {
    type: "Newton Hacia Atrás",
    description: [
      `Estimar f(${xTarget}) usando diferencias hacia atrás`
    ],
    data: [
      `xₙ = ${xn}, h = ${h}`,
      `Valores: f(xₙ₋₃) = ${values[0]}, f(xₙ₋₂) = ${values[1]}, f(xₙ₋₁) = ${values[2]}, f(xₙ) = ${values[3]}`
    ],
    formula: "f(xₙ + sh) = f(xₙ) + s∇f(xₙ) + [s(s+1)/2!]∇²f(xₙ) + ...",
    answer
  };
};

// Mapa de generadores
const generators: { [key: string]: () => Problem } = {
  "Interpolación Lineal": generateLinearInterpolation,
  "Newton Hacia Adelante": generateNewtonForward,
  "Newton Hacia Atrás": generateNewtonBackward,
  "Diferencias Divididas": generateDividedDifferences,
  "Lagrange": generateLagrange,
  "Método de la Secante": generateSecant,
  "Newton-Raphson": generateNewtonRaphson,
  "Punto Fijo": generateFixedPoint,
  "Falsa Posición": generateFalsePosition,
  "Bisectriz": generateBisection,
  "Regla Trapezoidal": generateTrapezoidal,
  "Regla de Simpson": generateSimpson,
  "Euler": generateEuler,
  "Runge-Kutta": generateRungeKutta
};

export const generateProblem = (methodType: string): Problem => {
  const generator = generators[methodType];
  if (!generator) {
    throw new Error(`No hay generador para el método: ${methodType}`);
  }
  return generator();
};

export const problemTypes = Object.keys(generators);
