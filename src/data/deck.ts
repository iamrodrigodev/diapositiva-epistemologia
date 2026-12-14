// Bloques del footer, uno por capítulo de la monografía. La suma es el total de diapositivas (PLAN.md).
export const bloques = [
  { nombre: "Portada", n: 1 },
  { nombre: "Índice", n: 1 },
  { nombre: "Introducción", n: 1 },
  { nombre: "Origen científico", n: 3 },
  { nombre: "Aplicaciones de la IA", n: 1 },
  { nombre: "La IA como tecnología", n: 2 },
  { nombre: "Transformación del conocimiento", n: 4 },
  { nombre: "Regulación en el Perú", n: 2 },
  { nombre: "Conclusiones", n: 1 },
];
export const total = bloques.reduce((a, b) => a + b.n, 0);

// Cada expositor expone hasta la diapositiva `hasta`, en orden. El color lo usan el footer y el índice.
export const expositores = [
  { nombre: "Rodrigo", color: "#ffc94d", hasta: 6 },
  { nombre: "Adriana", color: "#5ee0ff", hasta: 11 },
  { nombre: "Alisson", color: "#ff9397", hasta: 16 },
];
export const expositor = (i: number) => expositores.find((e) => i <= e.hasta)!;
