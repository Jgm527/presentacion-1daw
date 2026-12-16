import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1920, height: 1080 },
  colorScheme: "light",
});

await page.goto("http://localhost:4321/slides/1");
await page.waitForTimeout(900);
const total = await page.evaluate(
  () => Number(document.querySelector(".as-deck")?.dataset.total ?? 0),
);

console.log("n | layout | clases | h1 | px | textos | desbordes | cristal | degradado");
for (let n = 1; n <= total; n++) {
  await page.goto(`http://localhost:4321/slides/${n}`);
  await page.waitForTimeout(900);
  const info = await page.evaluate(() => {
    const slides = [...document.querySelectorAll(".as-slide")];
    const cur =
      slides.find((s) => s.classList.contains("present")) ||
      slides.find((s) => !s.classList.contains("past") && !s.classList.contains("future"));
    const layout = cur?.querySelector(".slide-layout");
    const h1 = cur?.querySelector("h1");
    const texts = cur ? cur.querySelectorAll("h1,h2,h3,p,li,td,th").length : 0;
    let overflow = 0;
    let maxBottom = 0;
    if (layout) {
      const lr = layout.getBoundingClientRect();
      for (const el of layout.querySelectorAll("*")) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;
        if (r.bottom > lr.bottom + 1 || r.right > lr.right + 1 || r.left < lr.left - 1) {
          overflow++;
          maxBottom = Math.max(maxBottom, Math.round(r.bottom - lr.bottom));
        }
      }
    }
    const cls = cur ? [...cur.classList] : [];
    return {
      layout: cur?.dataset.layout,
      cls: cls.filter((c) => c.startsWith("g-")).join(","),
      h1: h1?.textContent?.trim().slice(0, 40) ?? "",
      px: h1 ? Math.round(parseFloat(getComputedStyle(h1).fontSize)) : 0,
      texts,
      overflow,
      maxBottom,
      glass: cur?.querySelectorAll(".glass,.b-glass").length ?? 0,
      grad: cur?.querySelectorAll(".g-dreamy,.g-warm,.g-fresh,.g-deep,.b-grad,.card--accent").length ?? 0,
    };
  });
  console.log(
    `${n} | ${info.layout} | ${info.cls || "-"} | ${info.h1} | ${info.px} | ${info.texts} | ${info.overflow}${info.overflow ? ` (${info.maxBottom}px)` : ""} | ${info.glass} | ${info.grad}`,
  );
}

await browser.close();
