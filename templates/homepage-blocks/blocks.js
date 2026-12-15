// 홈페이지 블록 (R-053 채택 2026-12-15). 블록 하나 = 이름 + 정해진 칸 + 이미 있는 여백 부품.
// 쓰는 법: templates/homepage-blocks/README.md
// 새 CSS 없음 — tokens.css · components.css · marketing.css 클래스만 쓴다.
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const lines = t => esc(t).replace(/\n/g, "<br>");
const pic = (src, alt, label) => src
  ? `<img src="${esc(src)}" alt="${esc(alt || "")}">`
  : `<i aria-hidden="true">${esc(label || "사진")}</i>`;

const blocks = {
  // 위 메뉴 — 쪽마다 같다. 맨 위에 하나
  nav: b => `<header><div class="ds-site-nav">
  <a class="brand" href="#"><span class="mark" aria-hidden="true">${esc(b.mark)}</span>${esc(b.name)}</a>
  <nav aria-label="주 메뉴">${(b.links || []).map((l, i) => `<a href="#${esc(l.to)}"${i === 0 ? ' aria-current="page"' : ""}>${esc(l.text)}</a>`).join("")}</nav>
  <a class="ds-site-nav-cta" href="#${esc(b.cta.to)}">${esc(b.cta.text)}</a></div></header>`,

  // 첫 화면 ① 가운데 글 — 사진이 없거나 적을 때. 채운 단추는 여기 하나
  hero: b => `<section class="ds-hero-wrap" aria-labelledby="hero-h"><div class="ds-hero">
  ${b.eyebrow ? `<span class="eyebrow">${esc(b.eyebrow)}</span>` : ""}
  <h1 id="hero-h">${lines(b.title)}</h1><p class="lead">${esc(b.lead)}</p>
  <div class="ds-hero-cta"><a class="ds-btn-pill primary" href="#${esc(b.cta.to)}">${esc(b.cta.text)}</a>
  ${b.second ? `<a class="ds-btn-pill ghost" href="#${esc(b.second.to)}">${esc(b.second.text)}</a>` : ""}</div></div></section>`,

  // 첫 화면 ② 글 + 사진 한 장 — 결과가 사진인 손님
  "hero-split": b => `<section class="ds-hub" aria-labelledby="hero-h"><div class="ds-hub-split">
  <div class="ds-hub-head">${b.eyebrow ? `<span class="ds-hub-eyebrow">${esc(b.eyebrow)}</span>` : ""}
  <h1 id="hero-h">${lines(b.title)}</h1><p>${esc(b.lead)}</p>
  <div class="ds-hero-cta ds-hub-cta"><a class="ds-btn-pill primary" href="#${esc(b.cta.to)}">${esc(b.cta.text)}</a></div></div>
  <div class="ds-tile"><div class="pic plain">${pic(b.img, b.alt, "대표 사진")}</div></div></div></section>`,

  // 하는 일 — 카드 3~6개. 아이콘 상자 없음
  services: b => `<section class="ds-mkt-section" id="${esc(b.id)}" aria-labelledby="${esc(b.id)}-h">
  <h2 class="ds-mkt-h2" id="${esc(b.id)}-h">${esc(b.title)}</h2>${b.lead ? `<p class="ds-mkt-lead">${esc(b.lead)}</p>` : ""}
  <div class="ds-feature-grid">${b.items.map(it => `<div class="ds-feature-card"><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></div>`).join("")}</div></section>`,

  // 작업 사례 — 사진 격자 3열(휴대폰 2열), 누르면 사례 쪽
  works: b => `<section class="ds-mkt-section" id="${esc(b.id)}" aria-labelledby="${esc(b.id)}-h">
  <h2 class="ds-mkt-h2" id="${esc(b.id)}-h">${esc(b.title)}</h2>${b.lead ? `<p class="ds-mkt-lead">${esc(b.lead)}</p>` : ""}
  <div class="ds-tiles">${b.items.map(it => `<a class="ds-tile" href="#"><div class="pic plain">${pic(it.img, it.alt, "작업 사진")}</div>
  <div class="txt"><b>${esc(it.title)}</b><span>${esc(it.meta)}</span></div></a>`).join("")}</div></section>`,

  // 숫자 — 잰 숫자만, 2~4개
  numbers: b => `<section class="ds-mkt-section" id="${esc(b.id)}" aria-labelledby="${esc(b.id)}-h">
  <h2 class="ds-mkt-h2" id="${esc(b.id)}-h">${esc(b.title)}</h2>
  <div class="ds-feature-grid">${b.items.map(it => `<div class="ds-stat"><div class="label">${esc(it.label)}</div>
  <div class="value">${esc(it.value)}<small>${esc(it.unit)}</small></div></div>`).join("")}</div></section>`,

  // 진행 절차 — 실제로 차례가 있을 때만
  steps: b => `<section class="ds-mkt-section" id="${esc(b.id)}" aria-labelledby="${esc(b.id)}-h">
  <h2 class="ds-mkt-h2" id="${esc(b.id)}-h">${esc(b.title)}</h2>
  <ol class="ds-steps">${b.items.map(it => `<li><b>${esc(it.title)}</b>${esc(it.text)}</li>`).join("")}</ol></section>`,

  // 자주 묻는 질문 — 접었다 펴기
  faq: b => `<section class="ds-mkt-section" id="${esc(b.id)}" aria-labelledby="${esc(b.id)}-h">
  <h2 class="ds-mkt-h2" id="${esc(b.id)}-h">${esc(b.title)}</h2>
  <div class="ds-accordion" style="margin-top:var(--sp-10)">${b.items.map(it => `<details><summary>${esc(it.q)}</summary><div class="body">${esc(it.a)}</div></details>`).join("")}</div></section>`,

  // 문의 띠 — 쪽 끝에 하나. 채운 단추는 첫 화면에만 두므로 여기는 테두리 단추
  cta: b => `<section class="ds-cta-band" id="${esc(b.id)}" aria-labelledby="${esc(b.id)}-h">
  <h2 id="${esc(b.id)}-h">${lines(b.title)}</h2>${b.lead ? `<p class="ds-mkt-lead">${esc(b.lead)}</p>` : ""}
  <div class="ds-hero-cta"><a class="ds-btn-pill ghost" href="${esc(b.href)}">${esc(b.button)}</a></div></section>`,

  // 맨 아래 — 쪽마다 같다. 맨 끝에 하나
  foot: b => `<footer class="ds-site-foot"><div class="ds-site-foot-in">
  <div class="sf-about"><p class="sf-name">${esc(b.name)}</p><p>${esc(b.about)}</p></div>
  ${(b.cols || []).map(c => `<div><p class="sf-h">${esc(c.title)}</p><ul>${c.links.map(l => `<li><a href="#">${esc(l)}</a></li>`).join("")}</ul></div>`).join("")}
  </div><div class="sf-note"><p>${esc(b.note)}</p></div></footer>`,
};

// 쌓는 규칙 — 어기면 만들지 않고 이유를 알려 준다
function check(list) {
  const t = list.map(b => b.type), err = [];
  t.forEach(x => { if (!blocks[x]) err.push(`없는 블록: ${x}`); });
  if (t[0] !== "nav") err.push("맨 위는 nav");
  if (t[t.length - 1] !== "foot") err.push("맨 끝은 foot");
  const heroes = t.filter(x => x === "hero" || x === "hero-split").length;
  if (heroes !== 1) err.push(`첫 화면(hero · hero-split)은 하나 — 지금 ${heroes}개`);
  if (t.indexOf("hero") > 1 || t.indexOf("hero-split") > 1) err.push("첫 화면은 nav 바로 다음");
  if (t.filter(x => x === "cta").length > 1) err.push("문의 띠(cta)는 하나");
  return err;
}

function page(data) {
  const err = check(data.blocks);
  if (err.length) throw new Error("쌓는 규칙: " + err.join(" / "));
  // css: DS 파일이 있는 곳(만든 html 기준). 기본은 이 저장소 안 templates/homepage-blocks/ 에서 만든 경우
  const base = (data.css ?? "../../").replace(/\/?$/, "/");
  const css = [base + "tokens.css", data.theme && `${base}themes/${data.theme}.css`, base + "components.css", base + "marketing.css"].filter(Boolean);
  return `<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(data.title)}</title>
${css.map(h => `<link rel="stylesheet" href="${esc(h)}">`).join("\n")}
<style>body{margin:0}.ds-tile .pic>i{font-style:normal;font-size:var(--fs-caption)}</style></head>
<body class="ds-page">
${data.blocks.map(b => blocks[b.type](b)).join("\n")}
</body></html>`;
}

module.exports = { blocks, check, page };
