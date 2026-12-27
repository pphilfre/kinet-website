import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
for (const width of [1440, 390, 360, 768, 1920]) {
  const p = await browser.newPage({
    viewport: { width, height: width < 800 ? 844 : 960 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  p.on("pageerror", console.error);
  p.on("response", (r) => {
    if (r.status() >= 400) console.error(r.url());
  });
  await p.goto("http://localhost:4321");
  await p.evaluate(() => document.fonts.ready);
  console.log(width, await p.evaluate(() => document.body.scrollWidth));
  assert.equal(await p.evaluate(() => document.body.scrollWidth), width);
  await p.locator("img.shot").evaluateAll((imgs) =>
    Promise.all(
      imgs
        .filter((i) => i.offsetWidth)
        .map((i) => {
          i.loading = "eager";
          return i.decode();
        }),
    ),
  );
  await p.screenshot({ path: "tests/" + width + ".png", fullPage: true });
  await p.locator(".terms button").last().tap();
  await p.locator(".desktop").tap({timeout:3000});
  assert(await p.locator("dialog").isVisible());
  await p.keyboard.press("Escape");
  const range = p.locator("input");
  assert.equal(Number(await range.inputValue()), 168);
  await range.tap();
  await range.press("ArrowRight");
  assert.equal(Number(await range.inputValue()), 121);
  assert(await p.locator("output").isVisible());
  await p.locator("#play").tap();
  await p.waitForTimeout(150);
  await range.press("ArrowLeft");
  assert.equal(await p.locator("#play").getAttribute("aria-label"), "Play");
  await p.locator("#tab0").press("ArrowRight");
  assert(await p.locator("#panel1").isVisible());
  await p.locator(".chapters button").last().tap();
  await p.waitForFunction(
    () => document.querySelector("video").currentTime === 21,
  );
  await p.locator("#tab2").tap();
  await p.locator("#panel2 button").tap();
  await p.keyboard.press("Escape");
  await p.locator("#run").tap();
  await p.close();
}
const fallback = await browser.newPage({ javaScriptEnabled: false });
await fallback.goto("http://localhost:4321");
assert(await fallback.locator(".sum").last().isVisible());
assert(await fallback.locator(".cta").first().isVisible());
assert(await fallback.locator(".controls").isHidden());
await browser.close();
