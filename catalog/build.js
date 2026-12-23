// 「고를 수 있는 것」 모음 만들기: node catalog/build.js
// 1) items.json 의 견본(snippet) · 쪽 일부(shot)를 찍어 catalog/img/ 에 둔다
// 2) 저장소 맨 위에 catalog.html 을 만든다
// 항목 더하는 법은 catalog/README.md
const fs = require("fs"), path = require("path"), os = require("os"), { pathToFileURL } = require("url");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const GH = "https://github.com/data2102/design-system/blob/main/";
const KINDS = ["부품", "블록", "화면", "틀", "참고"];
const KIND_NOTE = {
  "부품": "화면을 이루는 작은 조각",
  "블록": "홈페이지 한 구역",
  "화면": "실제로 쓰이는 화면과 얼굴",
  "틀": "결과물을 찍어 내는 도구",
  "참고": "분석해 둔 레퍼런스 — 검토 전",
};
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const file = p => pathToFileURL(path.join(ROOT, p)).href;

function frame(body) {
  return `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8">
<link rel="stylesheet" href="${file("tokens.css")}"><link rel="stylesheet" href="${file("themes/reflo.css")}">
<link rel="stylesheet" href="${file("components.css")}"><link rel="stylesheet" href="${file("marketing.css")}">
<script src="${file("charts.js")}"></script>
<style>body{margin:0;background:var(--bg)}#stage{width:calc(var(--sp-12) * 11);box-sizing:border-box;padding:var(--sp-8);background:var(--bg);font-family:var(--font-sans)}</style>
</head><body class="ds-page"><div id="stage">${body}</div></body></html>`;
}

async function shoot(items) {
  const out = path.join(__dirname, "img");
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "catalog-"));
  for (const it of items) {
    if (!it.snippet && !it.shot) continue;
    const dst = path.join(out, it.id + ".jpg");
    const w = it.shot?.width || 1280, h = it.shot?.height || 900;
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    if (it.snippet) {
      const f = path.join(tmp, it.id + ".html");
      fs.writeFileSync(f, frame(fs.readFileSync(path.join(__dirname, "snippets", it.snippet), "utf8")));
      await page.goto(pathToFileURL(f).href);
      await page.waitForLoadState("networkidle");
      await page.evaluate(() => document.fonts.ready);
      await page.locator("#stage").screenshot({ path: dst, type: "jpeg", quality: 82 });
    } else {
      await page.goto(file(it.shot.page) + (it.shot.query || ""));   // query: 예) ?f=280 멈춘 프레임
      await page.waitForLoadState("networkidle");
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(400);
      if (it.shot.selector === "body") await page.screenshot({ path: dst, type: "jpeg", quality: 82 });
      else await page.locator(it.shot.selector).first().screenshot({ path: dst, type: "jpeg", quality: 82 });
    }
    await page.close();
    console.log("찍음", it.id);
  }
  await browser.close();
}

function pic(it) {
  if (it.snippet || it.shot) return `catalog/img/${it.id}.jpg`;
  return it.img || "";
}

function href(it) {
  if (it.link) return it.link;
  if (it.doc) return GH + it.doc;
  return "#" + it.id;
}

function render(items) {
  const count = k => items.filter(i => i.kind === k).length;
  const chips = [`<button class="ds-hub-chip" type="button" data-k="" aria-pressed="true">전체 ${items.length}</button>`]
    .concat(KINDS.map(k => `<button class="ds-hub-chip" type="button" data-k="${esc(k)}" aria-pressed="false">${esc(k)} ${count(k)}</button>`)).join("");
  const tiles = items.map(it => {
    const src = pic(it);
    const p = src
      ? `<div class="pic plain"><img${it.fit === "cover" ? ' class="cover"' : ""}${it.pos ? ` style="object-position:${esc(it.pos)}"` : ""} src="${esc(src)}" alt="" loading="lazy"><span class="kind">${esc(it.kind)}</span></div>`
      : `<div class="pic plain"><b class="cg-ref">${esc(it.ref || it.kind)}</b><span class="kind">${esc(it.kind)}</span></div>`;
    const words = [it.name, it.desc, it.when, it.kind, it.ref].join(" ").toLowerCase();
    return `<a class="ds-tile" id="${esc(it.id)}" href="${esc(href(it))}" data-k="${esc(it.kind)}" data-w="${esc(words)}">${p}
<div class="txt"><b>${esc(it.name)}</b><span>${esc(it.desc)}</span><span class="cg-when">${esc(it.when)} · ${esc(it.status)}</span></div></a>`;
  }).join("\n");
  const legend = KINDS.map(k => `<li><b>${esc(k)}</b> ${esc(KIND_NOTE[k])}</li>`).join("");
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>고를 수 있는 것 — 여백</title>
<meta name="description" content="여백 디자인 시스템의 부품 · 홈페이지 블록 · 화면 · 틀 · 참고 모음. 마음에 드는 것을 골라 이름을 알려 주시면 그대로 맞춰 드려요.">
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="themes/reflo.css">
<link rel="stylesheet" href="components.css">
<link rel="stylesheet" href="marketing.css">
<style>
  /* 이 쪽에서만 쓰는 배치. 값은 토큰으로만. catalog/build.js 가 만든 파일 — 직접 고치지 말 것 */
  body { margin: 0; }
  .cg-legend { display: flex; flex-wrap: wrap; gap: var(--sp-2) var(--sp-5); margin: var(--sp-4) 0 0; padding: 0; list-style: none; font-size: var(--fs-caption); color: var(--text-secondary); }
  .cg-legend b { color: var(--text-primary); font-weight: var(--fw-bold); }
  .ds-tile .pic.plain img { object-fit: contain; object-position: center; }
  .ds-tile .pic.plain img.cover { object-fit: cover; object-position: top; }
  .ds-tile .txt span.cg-when { margin-top: var(--sp-2); color: var(--text-secondary); }
  .cg-ref { font-size: var(--fs-title); color: var(--text-tertiary); font-family: var(--font-mono); }
  .cg-foot { margin: var(--sp-10) 0 var(--sp-12); font-size: var(--fs-caption); color: var(--text-tertiary); line-height: var(--lh-body); }
</style>
</head>
<body class="ds-page">
<header><div class="ds-site-nav">
  <a class="brand" href="work.html"><span class="mark" aria-hidden="true">여</span>여백</a>
  <nav aria-label="주 메뉴"><a href="work.html">만든 것</a><a href="catalog.html" aria-current="page">고를 수 있는 것</a></nav>
  <a class="ds-site-nav-cta" href="https://refloworks.com/#contact">문의하기</a>
</div></header>
<main class="ds-hub">
  <div class="ds-hub-head">
    <span class="ds-hub-eyebrow">여백 디자인 시스템</span>
    <h1>고를 수 있는 것</h1>
    <p>마음에 드는 것을 골라 이름을 알려 주시면 손님 사이트의 색과 글꼴로 맞춰 드려요.</p>
    <ul class="cg-legend">${legend}</ul>
  </div>
  <label class="ds-hub-search"><input id="q" type="search" placeholder="찾기 (예: 표, 문의, 첫 화면)" aria-label="찾기"></label>
  <div class="ds-hub-chips" role="group" aria-label="종류로 걸러 보기">${chips}<span class="count" id="n" aria-live="polite">${items.length}개</span></div>
  <div class="ds-tiles" id="tiles">
${tiles}
  </div>
  <p class="ds-tiles-empty" id="none" hidden>찾는 말과 맞는 것이 없어요. 다른 말로 찾아보거나 문의로 알려 주세요.</p>
  <p class="cg-foot">부품 그림은 견본을 그대로 찍은 것이고, 예시 공방은 가상 회사예요. 참고는 분석해 둔 레퍼런스라 아직 여백 규칙이 아니에요 — 누르면 원본으로 가요.</p>
</main>
<script>
{
  const chips = [...document.querySelectorAll(".ds-hub-chip")], tiles = [...document.querySelectorAll("#tiles .ds-tile")];
  const q = document.getElementById("q"), n = document.getElementById("n"), none = document.getElementById("none");
  let kind = "";
  const apply = () => {
    const w = q.value.trim().toLowerCase(); let shown = 0;
    for (const t of tiles) { const ok = (!kind || t.dataset.k === kind) && (!w || t.dataset.w.includes(w)); t.hidden = !ok; if (ok) shown++; }
    n.textContent = shown + "개"; none.hidden = shown > 0;
  };
  for (const c of chips) c.addEventListener("click", () => { kind = c.dataset.k; chips.forEach(x => x.setAttribute("aria-pressed", String(x === c))); apply(); });
  q.addEventListener("input", apply);
}
</script>
<script src="point/point.js" defer></script>
</body>
</html>
`;
}

(async () => {
  const { items } = JSON.parse(fs.readFileSync(path.join(__dirname, "items.json"), "utf8"));
  const ids = new Set();
  for (const it of items) {
    if (ids.has(it.id)) throw new Error("id가 겹쳐요: " + it.id);
    ids.add(it.id);
    if (!KINDS.includes(it.kind)) throw new Error("없는 종류: " + it.kind + " (" + it.id + ")");
    if (it.img && !fs.existsSync(path.join(ROOT, it.img))) throw new Error("그림이 없어요: " + it.img);
  }
  if (!process.argv.includes("--no-shots")) await shoot(items);
  fs.writeFileSync(path.join(ROOT, "catalog.html"), render(items));
  console.log("만듦 catalog.html ·", items.length, "개");
})();
