export {};
// Red interactiva: hover ilumina conexiones, clic traza una señal hasta la respuesta y el "?" se verifica.
const root = document.querySelector<HTMLElement>("[data-red]");
if (root) {
  const nodes = [...root.querySelectorAll<SVGGElement>(".n[data-x]")];
  const edges = [...root.querySelectorAll<SVGLineElement>(".edge")];
  const ruta = root.querySelector<SVGPolylineElement>("#ruta")!;
  const byId = new Map(nodes.map((n) => [n.dataset.id!, n]));
  const layerSize = [4, 6, 6, 4];
  const pick = (n: number) => Math.floor(Math.random() * n);
  const reducirMovimiento = matchMedia("(prefers-reduced-motion: reduce)");
  const xy = (id: string) => (id === "out" ? "880,350" : `${byId.get(id)!.dataset.x},${byId.get(id)!.dataset.y}`);
  let timers: number[] = [];
  let touched = 0;

  const trace = (c: number, i: number) => {
    const ids: string[] = [];
    for (let l = 0; l < c; l++) ids.push(`${l}-${pick(layerSize[l])}`);
    ids.push(`${c}-${i}`);
    for (let l = c + 1; l < layerSize.length; l++) ids.push(`${l}-${pick(layerSize[l])}`);
    timers.forEach(clearTimeout);
    timers = [];
    nodes.forEach((n) => n.classList.remove("on"));
    if (reducirMovimiento.matches) {
      ids.forEach((id) => byId.get(id)!.classList.add("on"));
      ruta.setAttribute("points", [...ids, "out"].map(xy).join(" "));
      return;
    }
    ruta.setAttribute("points", "");
    ids.forEach((id, k) => timers.push(window.setTimeout(() => {
      byId.get(id)!.classList.add("on");
      ruta.setAttribute("points", ids.slice(0, k + 1).map(xy).join(" "));
    }, k * 170)));
    timers.push(window.setTimeout(() => {
      ruta.setAttribute("points", [...ids, "out"].map(xy).join(" "));
      const pulse = root.querySelector<SVGElement>("#out-pulse")!;
      pulse.style.animation = "none"; void pulse.getBoundingClientRect(); pulse.style.animation = "";
    }, ids.length * 170));
  };

  const hot = (id: string, on: boolean) =>
    edges.forEach((e) => { if (e.dataset.a === id || e.dataset.b === id) e.classList.toggle("hot", on); });

  nodes.forEach((n) => {
    const id = n.dataset.id!;
    n.addEventListener("pointerenter", () => hot(id, true));
    n.addEventListener("pointerleave", () => hot(id, false));
    n.addEventListener("focus", () => hot(id, true));
    n.addEventListener("blur", () => hot(id, false));
    const act = () => { touched = Date.now(); const [c, i] = id.split("-").map(Number); trace(c, i); };
    n.addEventListener("click", act);
    n.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); act(); } });
  });

  // Respuesta: alterna entre "¿justificada?" y "verificada"
  const out = root.querySelector<SVGGElement>("#out")!;
  const q = (s: string) => root.querySelector<SVGElement>(s)!;
  let verified = false;
  const toggle = () => {
    touched = Date.now();
    verified = !verified;
    const color = verified ? "#8ff0c6" : "#ffc94d";
    q("#out-mark").textContent = verified ? "✓" : "?";
    out.setAttribute("aria-pressed", String(verified));
    q("#out-label").setAttribute("fill", color);
    q("#out-dot").setAttribute("fill", color);
    q("#out-halo").setAttribute("fill", color);
    q("#out-pulse").setAttribute("stroke", color);
  };
  out.addEventListener("click", toggle);
  out.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); toggle(); } });

  trace(0, pick(4));
  // Se anima sola; si alguien toca la red, espera unos segundos antes de seguir.
  if (!reducirMovimiento.matches) {
    setInterval(() => { if (!reducirMovimiento.matches && !root.closest("[hidden]") && Date.now() - touched > 6000) trace(0, pick(4)); }, 2800);
  }
}
