export {};
// Navegación: una diapositiva visible a la vez, hash #n, flechas, y sincroniza cabecera y footer.
const slides = [...document.querySelectorAll<HTMLElement>("[data-slide]")];
const segs = [...document.querySelectorAll<HTMLButtonElement>("[data-seg]")];
const prev = document.getElementById("prev") as HTMLButtonElement;
const next = document.getElementById("next") as HTMLButtonElement;
const selector = document.getElementById("diapositiva") as HTMLSelectElement;
const contenido = document.getElementById("contenido")!;
const cuenta = document.getElementById("cuenta")!;
const KEY = "epistemologia:inicio";
const pad = (n: number) => String(n).padStart(2, "0");
let actual = -1;

function ir(i: number) {
  i = Math.max(0, Math.min(slides.length - 1, i));
  const hash = `#${i + 1}`;
  if (location.hash !== hash) history.replaceState(null, "", hash);
  if (i === actual) return;
  const foco = document.activeElement;
  const focoEnDiapositiva = slides[actual]?.contains(foco);
  actual = i;
  slides.forEach((s, k) => (s.hidden = k !== i));
  const bloque = slides[i].dataset.bloque!;
  document.getElementById("bloque-texto")!.textContent = bloque;
  segs.forEach((s, k) => {
    s.toggleAttribute("data-actual", k === i);
    s.toggleAttribute("data-hecho", k < i);
    if (k === i) s.setAttribute("aria-current", "step");
    else s.removeAttribute("aria-current");
  });
  cuenta.textContent = `${pad(i + 1)} / ${pad(slides.length)}`;
  document.getElementById("bloque-anunciado")!.textContent = `, ${bloque}`;
  selector.value = String(i + 1);
  prev.disabled = i === 0;
  next.disabled = i === slides.length - 1;
  contenido.scrollTop = 0;
  if (focoEnDiapositiva) contenido.focus({ preventScroll: true });
  if (foco === prev && prev.disabled) next.focus();
  if (foco === next && next.disabled) prev.focus();
  // El cronómetro corre desde que se sale de la portada; volver a ella lo reinicia.
  if (i === 0) localStorage.removeItem(KEY);
  else if (!localStorage.getItem(KEY)) localStorage.setItem(KEY, String(Date.now()));
}

segs.forEach((s, k) => (s.onclick = () => ir(k)));
selector.onchange = () => ir(Number(selector.value) - 1);

const desdeHash = () => {
  if (location.hash === "#contenido" && actual >= 0) return;
  const destino = Number(location.hash.slice(1));
  ir(Number.isSafeInteger(destino) ? destino - 1 : 0);
};
document.querySelector<HTMLAnchorElement>('a[href="#contenido"]')!.onclick = (e) => {
  e.preventDefault();
  contenido.focus();
};
prev.onclick = () => ir(actual - 1);
next.onclick = () => ir(actual + 1);
addEventListener("hashchange", desdeHash);
addEventListener("keydown", (e) => {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  const k = e.key;
  const destino = e.target instanceof Element ? e.target : null;
  if (destino?.closest("select, input, textarea, [contenteditable]")) return;
  if (k === " " && destino?.closest('a, button, [role="button"]')) return;
  if ([" ", "PageDown", "PageUp"].includes(k) && contenido.contains(destino) && contenido.scrollHeight > contenido.clientHeight) return;
  if (["ArrowRight", "PageDown", " "].includes(k)) ir(actual + 1);
  else if (["ArrowLeft", "PageUp"].includes(k)) ir(actual - 1);
  else if (k === "Home") ir(0);
  else if (k === "End") ir(slides.length - 1);
  else return;
  e.preventDefault();
});
desdeHash();
