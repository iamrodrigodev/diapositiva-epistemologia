// Regenerar con npm run pdf después de editar las diapositivas. Requiere Chrome.
import { dev } from "astro";
import { chromium } from "playwright-core";

const browser = await chromium.launch({ channel: "chrome" });
let server;
try {
  server = await dev({ server: { host: "127.0.0.1", port: 4390 } });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 810 },
    reducedMotion: "reduce",
  });
  await page.goto(`http://127.0.0.1:${server.address.port}/`);
  await page.waitForSelector("[data-actual]");
  await page.emulateMedia({ media: "screen" });
  await page.addStyleTag({ content: `
    @page { size: 1440px 810px; margin: 0 }
    html, body { display: block; height: auto; overflow: visible; print-color-adjust: exact }
    .pagina { height: 810px; display: flex; flex-direction: column; break-after: page }
    .pagina > header { flex: none }
    .pagina > main { flex: 1; min-height: 0 }
    * { animation: none !important; transition: none !important }
  ` });
  await page.evaluate(async () => {
    const header = document.querySelector("header");
    const main = document.querySelector("main");
    const pages = [...main.querySelectorAll("[data-slide]")].map(slide => {
      const sheet = document.createElement("div");
      sheet.className = "pagina";
      const top = header.cloneNode(true);
      top.querySelector("#bloque-texto").textContent = slide.dataset.bloque;
      const content = main.cloneNode(false);
      slide.hidden = false;
      content.append(slide);
      sheet.append(top, content);
      return sheet;
    });
    document.body.replaceChildren(...pages);
    await Promise.all([...document.images].map(image => image.decode()));
    await document.fonts.ready;
    pages.forEach(({ lastElementChild: content }, i) => {
      if (content.scrollHeight > content.clientHeight + 1)
        throw new Error(`La diapositiva ${i + 1} excede la altura de página`);
    });
  });
  await page.pdf({ path: "public/exposicion-ia.pdf", width: "1440px", height: "810px", printBackground: true, preferCSSPageSize: true });
} finally {
  await browser.close();
  await server?.stop();
}
