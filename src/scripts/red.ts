export {};
// La señal recorre una ruta de la red cada vez que aparece la portada.
const root = document.querySelector<HTMLElement>("[data-red]");
if (root) {
  const nodes = [...root.querySelectorAll<SVGGElement>(".n[data-x]")];
  const ruta = root.querySelector<SVGPolylineElement>("#ruta")!;
  const byId = new Map(nodes.map((n) => [n.dataset.id!, n]));
  const capas = nodes.map(n => n.dataset.x);
  const grupos = [...new Set(capas)].map(x => nodes.filter(n => n.dataset.x === x));
  const reducirMovimiento = matchMedia("(prefers-reduced-motion: reduce)");
  const xy = (id: string) => (id === "out" ? "880,350" : `${byId.get(id)!.dataset.x},${byId.get(id)!.dataset.y}`);
  let timers: number[] = [];

  const trace = () => {
    const ids = grupos.map(grupo => grupo[Math.floor(Math.random() * grupo.length)].dataset.id!);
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

  trace();
  if (!reducirMovimiento.matches) {
    setInterval(() => { if (!reducirMovimiento.matches && !root.closest("[hidden]")) trace(); }, 2800);
  }
}
