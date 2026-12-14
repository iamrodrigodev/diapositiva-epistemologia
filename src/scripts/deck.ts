export {};
// Navegación: una diapositiva visible a la vez, hash #n, flechas, y sincroniza cabecera y footer.
const slides = [...document.querySelectorAll<HTMLElement>("[data-slide]")];
const segs = [...document.querySelectorAll<HTMLButtonElement>("[data-seg]")];
const prev = document.getElementById("prev") as HTMLButtonElement;
const next = document.getElementById("next") as HTMLButtonElement;
const KEY = "epistemologia:inicio";
const pad = (n: number) => String(n).padStart(2, "0");
let actual = -1;

function ir(i: number) {
  i = Math.max(0, Math.min(slides.length - 1, i));
  if (i === actual) return;
  actual = i;
  slides.forEach((s, k) => (s.hidden = k !== i));
  document.getElementById("bloque-texto")!.textContent = slides[i].dataset.bloque!;
  segs.forEach((s, k) => {
    s.toggleAttribute("data-actual", k === i);
    s.toggleAttribute("data-hecho", k < i);
    if (k === i) s.setAttribute("aria-current", "step");
    else s.removeAttribute("aria-current");
  });
  document.getElementById("cuenta")!.textContent = `${pad(i + 1)} / ${pad(segs.length)}`;
  prev.disabled = i === 0;
  next.disabled = i === slides.length - 1;
  history.replaceState(null, "", `#${i + 1}`);
  // El cronómetro corre desde que se sale de la portada; volver a ella lo reinicia.
  if (i === 0) localStorage.removeItem(KEY);
  else if (!localStorage.getItem(KEY)) localStorage.setItem(KEY, String(Date.now()));
}

segs.forEach((s, k) => {
  (s as HTMLButtonElement).disabled = k >= slides.length;
  s.onclick = () => ir(k);
});

const desdeHash = () => ir((parseInt(location.hash.slice(1)) || 1) - 1);
prev.onclick = () => ir(actual - 1);
next.onclick = () => ir(actual + 1);
addEventListener("hashchange", desdeHash);
addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key;
  if (["ArrowRight", "PageDown", " "].includes(k)) ir(actual + 1);
  else if (["ArrowLeft", "PageUp"].includes(k)) ir(actual - 1);
  else if (k === "Home") ir(0);
  else if (k === "End") ir(slides.length - 1);
  else return;
  e.preventDefault();
});
desdeHash();
