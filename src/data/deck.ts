// Bloques del footer, uno por capítulo de la monografía. La suma es el total de diapositivas del plan (PLAN.md).
export const bloques = [
  { nombre: "Portada", n: 1 },
  { nombre: "Introducción", n: 1 },
  { nombre: "Origen científico", n: 3 },
  { nombre: "Problema y necesidad", n: 1 },
  { nombre: "La IA como tecnología", n: 2 },
  { nombre: "Transformación del conocimiento", n: 4 },
  { nombre: "Regulación en el Perú", n: 2 },
  { nombre: "Conclusiones", n: 1 },
];
export const total = bloques.reduce((a, b) => a + b.n, 0);
