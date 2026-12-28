import { chromium } from "playwright";
import { pathToFileURL } from "node:url";

const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const height of [630, 1200]) {
    const page = await browser.newPage({ viewport: { width: 1200, height } });
    await page.goto(pathToFileURL("README.md").href);
    await page.setContent(`
      <base href="${pathToFileURL(process.cwd() + "/")}">
      <style>
        @font-face {font-family:Geist;src:url(node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2)}
        body {margin:0;background:#050505;color:#eae9e5;font:500 46px Geist;letter-spacing:-2px}
        main {position:absolute;left:76px;top:144px}
        strong {display:block;font:650 158px/1.1 Geist;letter-spacing:-10px;margin-bottom:22px}
        span {color:#93efd0}
        img {position:absolute;width:760px;right:-75px;top:28px}
        footer {position:absolute;bottom:50px;left:80px;font-size:28px;letter-spacing:-1px;color:#aaa}
        @media(min-height:900px){
          body {text-align:center;font-size:54px}
          main,footer {left:0;width:100%}
          main {top:60px}
          img {top:340px;width:930px;right:135px}
        }
      </style>
      <img src="public/knot.webp">
      <main><strong>Kinet</strong>A visual editor for <span>Manim.</span></main>
      <footer>trykinet.com</footer>
    `);
    await page.evaluate(async () => {
      await document.images[0].decode();
      await document.fonts.ready;
      if (!document.fonts.check("500 46px Geist")) throw Error("Missing Geist");
    });
    await page.screenshot({
      path: height === 630 ? "public/share.jpg" : "public/share-square.jpg",
      quality: 96,
    });
  }
} finally {
  await browser.close();
}
