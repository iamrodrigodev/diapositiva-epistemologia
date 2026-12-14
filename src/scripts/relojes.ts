export {};
// Hora de Lima + cronómetro de exposición (arranca al salir de la portada, persiste en localStorage).
const hora = new Intl.DateTimeFormat("es-PE", { timeZone: "America/Lima", hour: "numeric", minute: "2-digit", hour12: true });
const fecha = new Intl.DateTimeFormat("es-PE", { timeZone: "America/Lima", day: "2-digit", month: "2-digit", year: "numeric" });
const hoy = document.getElementById("hoy")!;
const clock = document.getElementById("clock")!;
const timer = document.getElementById("timer")!;
const text = document.getElementById("timer-text")!;
const KEY = "epistemologia:inicio";
const pad = (n: number) => String(n).padStart(2, "0");

function tick() {
  clock.textContent = hora.format(new Date());
  hoy.textContent = fecha.format(new Date());
  const inicio = Number(localStorage.getItem(KEY));
  if (!inicio) { timer.hidden = true; return; }
  const s = Math.floor((Date.now() - inicio) / 1000);
  timer.hidden = false;
  timer.classList.add("flex");
  text.textContent = `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
}
tick();
setInterval(tick, 1000);
