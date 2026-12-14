// Bloques del footer, uno por capítulo de la monografía. La suma es el total de diapositivas (PLAN.md).
// `cap` es el número de capítulo en la monografía; los bloques sin `cap` no van al índice.
export const bloques = [
  { nombre: "Portada", n: 1 },
  { nombre: "Índice", n: 1 },
  { nombre: "Introducción", n: 1, cap: "1" },
  { nombre: "Origen científico", n: 3, cap: "2", titulo: "Origen científico y evolución de la IA" },
  { nombre: "Problema y necesidad", n: 1, cap: "3", titulo: "Problema que soluciona y necesidad que satisface" },
  { nombre: "La IA como tecnología", n: 2, cap: "4" },
  { nombre: "Transformación del conocimiento", n: 4, cap: "5", titulo: "Transformación de la realidad y cambios culturales" },
  { nombre: "Regulación en el Perú", n: 2, cap: "6", titulo: "Regulación para un uso responsable en el Perú" },
  { nombre: "Conclusiones", n: 1, cap: "" },
];
export const total = bloques.reduce((a, b) => a + b.n, 0);

// Cada expositor expone hasta la diapositiva `hasta`, en orden. El color lo usan el footer y el índice.
export const expositores = [
  { nombre: "Rodrigo", carrera: "Ingeniería de Software", color: "#ffc94d", hasta: 6 },
  { nombre: "Adriana", carrera: "Administración", color: "#5ee0ff", hasta: 11 },
  { nombre: "Alisson", carrera: "Derecho", color: "#e5484d", hasta: 16 },
];
export const expositor = (i: number) => expositores.find((e) => i <= e.hasta)!;

// Primera diapositiva de cada bloque (1-based).
export const inicios = bloques.reduce<number[]>((a, _, k) => [...a, k ? a[k - 1] + bloques[k - 1].n : 1], []);
