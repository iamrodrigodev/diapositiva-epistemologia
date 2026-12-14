export {};
// El adjetivo del título cicla entre tipos de IA mencionados en la monografía y se descifra letra por letra.
const text = document.querySelector<HTMLElement>(".ia-text");
if (text && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const words = ["artificial", "generativa", "adaptable"];
  const glyphs = "abcdefghijklmnopqrstuvwxyz01";

  let current = 0;
  const decodeTo = (next: string) => {
    const start = performance.now();
    const total = 1200;
    const step = (now: number) => {
      const done = Math.min(1, (now - start) / total);
      const fixed = Math.floor(done * next.length);
      text.textContent = next.slice(0, fixed) + [...next.slice(fixed)].map(() => glyphs[Math.floor(Math.random() * glyphs.length)]).join("");
      if (done < 1) requestAnimationFrame(step);
      else text.textContent = next;
    };
    requestAnimationFrame(step);
  };
  setInterval(() => { current = (current + 1) % words.length; decodeTo(words[current]); }, 4200);
}
