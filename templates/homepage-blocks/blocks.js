// 홈페이지 블록 (R-053 채택 2026-12-15 · 번호와 후기 · 가격 R-063 · 로고 띠 R-065). 블록 하나 = 이름 + 정해진 칸 + 이미 있는 여백 부품.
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

  // 로고 띠 — 함께 일한 곳. 허락받은 곳만(agreed), 4~8개. 로고 그림이 없으면 이름 글자로. 회색 한 색, 누르지 않음
  logos: b => `<section class="ds-mkt-section hb-logos" id="${esc(b.id)}" aria-labelledby="${esc(b.id)}-h">
  <h2 id="${esc(b.id)}-h">${esc(b.title)}</h2>
  <ul class="hb-logo-row">${b.items.map(it => `<li>${it.img ? `<img src="${esc(it.img)}" alt="${esc(it.name)}">` : esc(it.name)}</li>`).join("")}</ul>
  ${b.note ? `<p class="hb-note">${esc(b.note)}</p>` : ""}</section>`,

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

  // 후기 — 실제로 받은 글만, 손님 허락을 받고. 별점 · 얼굴 사진 없음. 카드 2~6
  reviews: b => `<section class="ds-mkt-section" id="${esc(b.id)}" aria-labelledby="${esc(b.id)}-h">
  <h2 class="ds-mkt-h2" id="${esc(b.id)}-h">${esc(b.title)}</h2>${b.lead ? `<p class="ds-mkt-lead">${esc(b.lead)}</p>` : ""}
  <div class="ds-feature-grid">${b.items.map(it => `<figure class="ds-feature-card hb-quote"><blockquote><p>${esc(it.text)}</p></blockquote>
  <figcaption>${esc(it.who)}${it.what ? ` · ${esc(it.what)}` : ""}</figcaption></figure>`).join("")}</div></section>`,

  // 가격 ① 요금 카드 — 묶음이 2~4개로 정해진 일. 단추 없음(문의는 문의 띠에서)
  prices: b => `<section class="ds-mkt-section" id="${esc(b.id)}" aria-labelledby="${esc(b.id)}-h">
  <h2 class="ds-mkt-h2" id="${esc(b.id)}-h">${esc(b.title)}</h2>${b.lead ? `<p class="ds-mkt-lead">${esc(b.lead)}</p>` : ""}
  <div class="ds-feature-grid">${b.items.map(it => `<div class="ds-feature-card hb-price">
  <h3>${esc(it.name)}${it.tag ? ` <span class="ds-chip on">${esc(it.tag)}</span>` : ""}</h3><p class="amount">${esc(it.price)}<small>${esc(it.unit || "원")}</small></p>${it.text ? `<p>${esc(it.text)}</p>` : ""}
  ${(it.items || []).length ? `<ul>${it.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>`).join("")}</div>
  <p class="hb-note">${esc(b.note)}</p></section>`,

  // 가격 ② 항목표 — 일마다 값이 달라 「얼마부터」를 항목별로 알릴 때
  "price-list": b => `<section class="ds-mkt-section" id="${esc(b.id)}" aria-labelledby="${esc(b.id)}-h">
  <h2 class="ds-mkt-h2" id="${esc(b.id)}-h">${esc(b.title)}</h2>${b.lead ? `<p class="ds-mkt-lead">${esc(b.lead)}</p>` : ""}
  <div class="ds-feature-card hb-table"><table class="ds-table" aria-labelledby="${esc(b.id)}-h">
  <thead><tr><th scope="col">항목</th><th scope="col" class="num">가격</th></tr></thead>
  <tbody>${b.items.map(it => `<tr><th scope="row">${esc(it.item)}${it.note ? `<small>${esc(it.note)}</small>` : ""}</th><td class="num">${esc(it.price)}</td></tr>`).join("")}</tbody></table></div>
  <p class="hb-note">${esc(b.note)}</p></section>`,

  // 맨 아래 — 쪽마다 같다. 맨 끝에 하나
  foot: b => `<footer class="ds-site-foot"><div class="ds-site-foot-in">
  <div class="sf-about"><p class="sf-name">${esc(b.name)}</p><p>${esc(b.about)}</p></div>
  ${(b.cols || []).map(c => `<div><p class="sf-h">${esc(c.title)}</p><ul>${c.links.map(l => `<li><a href="#">${esc(l)}</a></li>`).join("")}</ul></div>`).join("")}
  </div><div class="sf-note"><p>${esc(b.note)}</p></div></footer>`,
};

// 블록 번호 — 손님과는 이 번호로 말한다(「작업 사례-1 대신 첫 화면-2로」). 역할-번호, 같은 역할의 변형은 다음 번호
// when: 쓰기 좋은 때. 모음(catalog)과 README 표가 이 목록을 따른다
const numbers = [
  ["위 메뉴-1", "nav", "쪽마다 같은 메뉴"],
  ["첫 화면-1", "hero", "사진이 없거나 적을 때 — 글로 말한다"],
  ["첫 화면-2", "hero-split", "결과가 사진인 일 — 대표 사진 한 장"],
  ["로고 띠-1", "logos", "허락받은 거래처 · 함께한 곳이 4곳 이상일 때 — 첫 화면 바로 아래"],
  ["하는 일-1", "services", "하는 일을 3~6개 카드로"],
  ["작업 사례-1", "works", "작업 사진이 6장 이상 있을 때"],
  ["숫자-1", "numbers", "잰 숫자가 2~4개 있을 때"],
  ["후기-1", "reviews", "허락받은 실제 후기가 2개 이상 있을 때"],
  ["가격-1", "prices", "묶음이 2~4개로 정해진 일(수업 · 구독 · 촬영 묶음)"],
  ["가격-2", "price-list", "일마다 값이 달라 항목별 「얼마부터」를 알릴 때"],
  ["진행 절차-1", "steps", "실제로 차례가 있는 일"],
  ["묻고 답하기-1", "faq", "같은 질문을 자주 받을 때"],
  ["문의 띠-1", "cta", "쪽 끝에 하나"],
  ["맨 아래-1", "foot", "쪽마다 같은 맨 아래"],
].map(([no, type, when]) => ({ no, type, when }));
const byNo = Object.fromEntries(numbers.map(n => [n.no, n.type]));
const noOf = Object.fromEntries(numbers.map(n => [n.type, n.no]));
// json의 type에는 이름(hero-split)과 번호(첫 화면-2) 둘 다 쓸 수 있다
const typeOf = b => byNo[b.type] || b.type;

// 쌓는 규칙 — 어기면 만들지 않고 이유를 알려 준다
function check(list) {
  const t = list.map(typeOf), err = [];
  t.forEach(x => { if (!blocks[x]) err.push(`없는 블록: ${x}`); });
  if (t[0] !== "nav") err.push("맨 위는 nav");
  if (t[t.length - 1] !== "foot") err.push("맨 끝은 foot");
  const heroes = t.filter(x => x === "hero" || x === "hero-split").length;
  if (heroes !== 1) err.push(`첫 화면(hero · hero-split)은 하나 — 지금 ${heroes}개`);
  if (t.indexOf("hero") > 1 || t.indexOf("hero-split") > 1) err.push("첫 화면은 nav 바로 다음");
  if (t.filter(x => x === "cta").length > 1) err.push("문의 띠(cta)는 하나");
  if (t.includes("prices") && t.includes("price-list")) err.push("가격은 한 쪽에 하나(가격-1 또는 가격-2)");
  if (t.filter(x => x === "logos").length > 1) err.push("로고 띠는 한 쪽에 하나");
  list.forEach((b, i) => {
    const x = t[i], n = (b.items || []).length, name = noOf[x] || x;
    if (x === "reviews" && (n < 2 || n > 6)) err.push(`${name}: 후기는 2~6개 — 지금 ${n}개`);
    if (x === "reviews" && b.items.some(it => !it.who)) err.push(`${name}: 후기마다 누가(who) — 지어낸 후기는 싣지 않는다`);
    if (x === "prices" && (n < 2 || n > 4)) err.push(`${name}: 요금 카드는 2~4개 — 지금 ${n}개`);
    if (x === "logos" && (n < 4 || n > 8)) err.push(`${name}: 로고는 4~8개 — 지금 ${n}개`);
    if (x === "logos" && b.items.some(it => it.agreed !== true)) err.push(`${name}: 로고마다 허락(agreed: true) — 허락받지 않은 곳은 싣지 않는다`);
    if ((x === "prices" || x === "price-list") && !b.note) err.push(`${name}: note 필요 — 부가세 포함 여부 · 달라질 수 있는 조건을 숨기지 않는다`);
  });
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
<style>body{margin:0}.ds-tile .pic>i{font-style:normal;font-size:var(--fs-caption)}
/* 후기 · 가격 블록의 작은 배치(hb- = homepage blocks). 값은 토큰으로만 */
.hb-quote,.hb-quote blockquote{margin:0}.hb-quote{display:flex;flex-direction:column;justify-content:space-between}
.ds-feature-card.hb-quote blockquote p{color:var(--text-primary)}
.hb-quote figcaption{margin-top:var(--sp-5);font-size:var(--fs-caption);color:var(--text-tertiary)}
.hb-price h3{display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-2)}.hb-price h3 .ds-chip{padding:var(--sp-1) var(--sp-3)}
.ds-feature-card.hb-price p.amount{margin:var(--sp-3) 0 var(--sp-2);font-size:var(--fs-title);font-weight:var(--fw-bold);color:var(--text-primary);font-variant-numeric:tabular-nums;line-height:var(--lh-tight)}
.hb-price .amount small{margin-left:var(--sp-1);font-size:var(--fs-body);font-weight:var(--fw-regular);color:var(--text-secondary)}
.hb-price ul{margin:var(--sp-4) 0 0;padding-left:var(--sp-5);font-size:var(--fs-body);line-height:var(--lh-body);color:var(--text-secondary)}
.hb-table{margin-top:var(--sp-10)}.hb-table .ds-table{font-size:var(--fs-body);word-break:keep-all}
.hb-table tbody th small{display:block;margin-top:var(--sp-1);font-size:var(--fs-caption);font-weight:var(--fw-regular);color:var(--text-tertiary)}.hb-table td.num{white-space:nowrap}
.hb-table .ds-table th,.hb-table .ds-table td{padding:var(--sp-4) var(--sp-3)}
.hb-table tbody th{text-align:left;font-weight:var(--fw-medium);color:var(--text-primary);border-bottom:1px solid var(--border)}
.hb-table tbody tr:last-child th{border-bottom:none}
.hb-note{margin-top:var(--sp-6);font-size:var(--fs-caption);color:var(--text-tertiary)}
.ds-mkt-section.hb-logos{padding-top:var(--sp-10);padding-bottom:var(--sp-10);text-align:center}
.hb-logos h2{margin:0;font-size:var(--fs-caption);font-weight:var(--fw-medium);color:var(--text-tertiary)}
.hb-logo-row{list-style:none;margin:var(--sp-5) 0 0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:var(--sp-4) var(--sp-10)}
.hb-logo-row li{font-size:var(--fs-subhead);font-weight:var(--fw-bold);letter-spacing:var(--ls-tight);color:var(--text-tertiary);white-space:nowrap}
.hb-logo-row img{display:block;height:var(--sp-8);width:auto;filter:grayscale(1)}
.hb-logos .hb-note{margin-top:var(--sp-5)}</style></head>
<body class="ds-page">
${data.blocks.map(b => { const x = typeOf(b); return blocks[x](b).replace(/^<(\w+)/, `<$1 data-block="${esc(noOf[x])}"`); }).join("\n")}
${data.point === false ? "" : `<script src="${esc(base)}point/point.js" defer></script>`}
</body></html>`;
}

module.exports = { blocks, numbers, check, page };
