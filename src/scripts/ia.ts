export {};
// El adjetivo del título cicla entre tipos de IA mencionados en la monografía y se descifra letra por letra.
const word = document.querySelector<HTMLElement>(".ia-word");
const text = word?.querySelector<HTMLElement>(".ia-text");
if (word && text && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const words = ["artificial", "generativa", "adaptable"];
  const glyphs = "abcdefghijklmnopqrstuvwxyz01";
  // Reserva el ancho de la palabra más larga para que nada se mueva mientras cambia.
  let widest = 0;
  for (const w of words) { text.textContent = w; widest = Math.max(widest, word.getBoundingClientRect().width); }
  text.textContent = words[0];
  word.style.width = `${widest}px`;
  word.style.textAlign = "left";

  let current = 0;
  const decodeTo = (next: string) => {
    const start = performance.now();
    const total = 1200;
    const step = (now: number) => {
      const done = Math.min(1, (now - start) / total);
      const fixed = Math.floor(done * next.length);
      text.textContent = next.slice(0, fixed) + [...next.slice(fixed)].map(() => glyphs[Math.floor(Math.random() * glyphs.length)]).join("");
      if (done < 1) requestAnimationFrame(step);
      else { text.textContent = next; word.setAttribute("aria-label", next); }
    };
    requestAnimationFrame(step);
  };
  setInterval(() => { current = (current + 1) % words.length; decodeTo(words[current]); }, 4200);
}
