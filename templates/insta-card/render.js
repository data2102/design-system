// 인스타 카드 찍기: node templates/insta-card/render.js <카드.json> [내보낼 폴더]
// 카드.json의 그림 경로는 json 파일이 있는 폴더 기준. 내보낼 폴더를 안 주면 json 옆에 card-1.png …
const path = require("path"), fs = require("fs"), { pathToFileURL } = require("url");
const { chromium } = require("playwright");

(async () => {
  const src = process.argv[2];
  if (!src) { console.error("쓰는 법: node templates/insta-card/render.js <카드.json> [내보낼 폴더]"); process.exit(1); }
  const json = path.resolve(src), base = path.dirname(json);
  const data = JSON.parse(fs.readFileSync(json, "utf8"));
  const out = path.resolve(process.argv[3] || base);
  fs.mkdirSync(out, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const total = data.cards.length;
  for (let i = 0; i < total; i++) {
    const c = Object.assign({}, data.cards[i]);
    if (c.img) c.img = pathToFileURL(path.resolve(base, c.img)).href;
    await page.goto(pathToFileURL(path.join(__dirname, "card.html")).href);
    await page.evaluate(([c, opt]) => window.renderCard(c, opt), [c, { theme: data.theme, handle: data.handle, n: i + 1, total }]);
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => document.fonts.ready);
    const file = path.join(out, "card-" + (i + 1) + ".png");
    await page.screenshot({ path: file });
    console.log("찍음", file);
  }
  await browser.close();
})();
