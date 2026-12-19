// 가리키기 — 용어를 몰라도 「여기」를 눌러 고칠 곳을 알려 주는 도구.
// 쪽 끝에 <script src="(DS 위치)/point/point.js" defer></script> 한 줄. 쓰는 법은 point/README.md
// 값은 토큰으로만. 클래스는 pt- 로 시작(본체와 겹치지 않게).
(() => {
  if (window.__ybPoint) return;
  window.__ybPoint = true;

  // 이름표 — 클래스 → 부르는 이름. ui-dictionary.md · templates/homepage-blocks 의 말을 쓴다
  const NAMES = [
    ["hb-logos", "로고 띠", "로고 띠 Logo cloud"], ["hb-logo-row", "로고 줄", "로고 띠 Logo cloud"], ["hb-quote", "후기 카드", "후기 카드 Testimonial"], ["hb-price", "요금 카드", "가격 카드 Pricing card"], ["amount", "가격", "가격"], ["hb-table", "가격표", "가격표 Pricing table"], ["hb-note", "작은 안내", "각주 Caption"],
    ["ds-site-nav", "위 메뉴", "내비게이션 바 · GNB"], ["ds-site-nav-cta", "메뉴 문의 단추", "CTA 버튼"], ["brand", "로고", "로고"], ["mark", "로고 표시", "로고 마크"],
    ["ds-hero-wrap", "첫 화면", "히어로 Hero"], ["ds-hero", "첫 화면 글", "히어로 글"], ["ds-hub-split", "첫 화면(글 + 사진)", "스플릿 히어로"], ["ds-hub-head", "머리 글", "헤더"],
    ["eyebrow", "머리말", "아이브로 Eyebrow"], ["ds-hub-eyebrow", "머리말", "아이브로 Eyebrow"], ["lead", "소개 글", "리드 문단 Lead"], ["ds-mkt-lead", "소개 글", "리드 문단 Lead"], ["ds-hero-cta", "단추 묶음", "CTA 버튼 묶음"],
    ["ds-btn-pill", "알약 단추", "필 버튼 Pill"], ["ds-btn-primary", "채운 단추", "주 버튼 Primary"], ["ds-btn-secondary", "보조 단추", "보조 버튼 Secondary"], ["ds-btn", "단추", "버튼"],
    ["ds-mkt-h2", "구역 제목", "섹션 제목"], ["ds-mkt-section", "구역", "섹션"],
    ["ds-feature-grid", "카드 격자", "카드 그리드"], ["ds-feature-card", "카드", "카드 Card"], ["ds-tiles", "타일 격자", "벤토 그리드"], ["ds-tile", "타일", "타일 Tile"], ["pic", "사진 칸", "썸네일"], ["txt", "타일 글", "캡션"],
    ["ds-stat", "숫자 카드", "통계 카드 KPI"], ["value", "숫자", "수치"], ["label", "숫자 이름", "라벨"], ["ds-steps", "진행 단계", "프로세스 단계 Steps"], ["ds-accordion", "접는 목록", "아코디언 Accordion"],
    ["ds-cta-band", "문의 띠", "CTA 띠"], ["ds-site-foot", "맨 아래", "푸터 Footer"], ["sf-about", "회사 소개", "푸터 소개"], ["sf-note", "맨 아래 작은 글", "푸터 각주"],
    ["ds-chip", "꼬리표", "칩 · 태그 Chip"], ["ds-hub-chips", "거르개 줄", "필터 칩 묶음"], ["ds-hub-chip", "거르개 칩", "필터 칩"], ["ds-hub-search", "찾기 칸", "검색창 Search"], ["ds-tiles-empty", "찾은 것 없음 안내", "빈 상태 Empty state"],
    ["ds-table", "표", "데이터 테이블"], ["ds-banner", "알림 띠", "배너 Banner"], ["ds-field", "입력 칸 묶음", "폼 필드"], ["ds-input", "입력 칸", "텍스트 필드"], ["ds-switch", "스위치", "스위치 Switch"],
    ["ds-tabs", "탭", "탭 Tabs"], ["ds-tab", "탭 하나", "탭"], ["ds-empty", "빈 화면", "빈 상태 Empty state"], ["ds-stepper", "단계 표시", "스테퍼 Stepper"], ["ds-toast", "잠깐 뜨는 알림", "토스트 Toast"],
    ["ds-modal", "대화 상자", "모달 Modal"], ["ds-pagination", "쪽 넘김", "페이지네이션"], ["ds-breadcrumb", "경로 표시", "브레드크럼"], ["ds-avatar", "얼굴 동그라미", "아바타 Avatar"], ["ds-progress", "진행 막대", "프로그레스 바"],
    ["ds-bars", "가로 막대 차트", "막대 차트 Bar chart"], ["ds-donut", "도넛 차트", "도넛 차트 Donut"], ["ds-chart", "차트", "차트"], ["ds-dots", "점 차트", "단위 점 차트 Unit chart"], ["ds-spark", "작은 선 차트", "스파크라인 Sparkline"],
  ];
  const TAGS = { H1: "큰 제목", H2: "구역 제목", H3: "작은 제목", H4: "작은 제목", P: "글", A: "링크", BUTTON: "단추", IMG: "사진", FIGURE: "그림 묶음", FIGCAPTION: "그림 설명",
    BLOCKQUOTE: "인용 글", UL: "목록", OL: "번호 목록", LI: "목록 한 줄", TABLE: "표", TR: "표 한 줄", TH: "표 머리 칸", TD: "표 칸", INPUT: "입력 칸", TEXTAREA: "긴 입력 칸",
    SELECT: "고르기 칸", LABEL: "칸 이름", NAV: "메뉴", HEADER: "머리", FOOTER: "맨 아래", SECTION: "구역", DETAILS: "질문 하나", SUMMARY: "질문", SMALL: "작은 글", B: "굵은 글", SPAN: "글 조각", SVG: "그림" };
  const TAG_TERMS = { H1: "제목 H1", H2: "섹션 제목 H2", H3: "소제목 H3", H4: "소제목 H4", P: "본문", A: "링크", BUTTON: "버튼", IMG: "이미지", FIGURE: "피겨", FIGCAPTION: "캡션",
    BLOCKQUOTE: "인용 Quote", UL: "리스트", OL: "번호 리스트", LI: "리스트 항목", TABLE: "테이블", TH: "헤더 셀", TD: "셀", INPUT: "인풋", TEXTAREA: "텍스트 영역", SELECT: "셀렉트",
    LABEL: "라벨", NAV: "내비게이션", HEADER: "헤더", FOOTER: "푸터", SECTION: "섹션", DETAILS: "아코디언 항목", SUMMARY: "아코디언 제목", SMALL: "캡션", SVG: "아이콘 · 그래픽" };
  const VARIANT = { primary: "채운", ghost: "테두리" };

  const nameOf = el => {
    const cls = el.classList ? [...el.classList] : [];
    for (const [c, n] of NAMES) if (cls.includes(c)) {
      const v = cls.map(x => VARIANT[x]).find(Boolean);
      return v && /단추|꼬리표|칩/.test(n) ? `${v} ${n}` : n;
    }
    return null;
  };
  const termOf = el => {
    const cls = el.classList ? [...el.classList] : [];
    for (const [c, , t] of NAMES) if (cls.includes(c)) return t || "";
    return TAG_TERMS[el.tagName] || "";
  };
  const text = el => (el.innerText || el.alt || el.value || el.getAttribute?.("aria-label") || "").replace(/\s+/g, " ").trim();
  const short = t => (t.length > 28 ? t.slice(0, 28) + "…" : t);
  const nth = el => { const p = el.parentElement; if (!p) return 0; const sib = [...p.children].filter(x => x.tagName === el.tagName && x.className === el.className); return sib.length > 1 ? sib.indexOf(el) + 1 : 0; };
  const area = el => {
    const b = el.closest("[data-block]"); if (b) return b.dataset.block;
    const s = el.closest("section, header, footer, main"); if (!s) return "";
    const h = s.querySelector("h1, h2"); return h ? `「${short(text(h))}」 구역` : TAGS[s.tagName] || "";
  };
  const path = el => {
    const parts = [];
    for (let e = el; e && e !== document.body && parts.length < 3; e = e.parentElement) {
      if (e.hasAttribute?.("data-block")) break;
      const n = nameOf(e) || (e === el ? TAGS[e.tagName] || "부분" : null);
      if (!n) continue;
      const i = /구역|격자|첫 화면/.test(n) ? 0 : nth(e);
      parts.unshift(i ? `${n}(${i}번째)` : n);
    }
    return parts;
  };
  const css = el => {
    const out = [];
    for (let e = el; e && e !== document.body && out.length < 5; e = e.parentElement) {
      if (e.dataset?.block) { out.unshift(`[data-block="${e.dataset.block}"]`); break; }
      if (e.id) { out.unshift("#" + e.id); break; }
      let s = e.tagName.toLowerCase(); const c = [...(e.classList || [])].filter(x => !x.startsWith("pt-"))[0]; if (c) s += "." + c;
      const p = e.parentElement; if (p) { const same = [...p.children].filter(x => x.tagName === e.tagName); if (same.length > 1) s += `:nth-of-type(${same.indexOf(e) + 1})`; }
      out.unshift(s);
    }
    return out.join(" > ");
  };
  const describe = el => {
    const a = area(el), p = path(el), t = short(text(el));
    return { where: [a, ...p].filter(Boolean).join(" › "), term: termOf(el), text: t, css: css(el) };
  };

  // 화면 — 모양은 토큰으로만
  const style = document.createElement("style");
  style.textContent = `
.pt-ui{position:fixed;z-index:2147483000;font-family:var(--font-sans,system-ui,sans-serif);color:var(--text-primary);box-sizing:border-box}
.pt-ui *{box-sizing:border-box}
.pt-toggle{right:var(--sp-4);bottom:var(--sp-4);min-height:44px;padding:0 var(--sp-5);border-radius:var(--radius-pill);border:1px solid var(--border-strong);background:var(--surface);color:var(--text-primary);font:inherit;font-size:var(--fs-caption);font-weight:var(--fw-bold);box-shadow:var(--shadow-popover);cursor:pointer}
.pt-toggle[aria-pressed=true]{background:var(--accent-strong);border-color:var(--accent-strong);color:var(--surface)}
.pt-ui button:focus-visible,.pt-ui textarea:focus-visible{outline:none;box-shadow:var(--shadow-focus)}
.pt-box{pointer-events:none;border:2px solid var(--accent-strong);border-radius:var(--radius-sm);background:color-mix(in srgb,var(--accent) 10%,transparent);display:none}
.pt-box.hover{border-style:dashed;background:transparent}
.pt-tag{pointer-events:none;display:none;padding:var(--sp-1) var(--sp-2);border-radius:var(--radius-sm);background:var(--accent-strong);color:var(--surface);font-size:var(--fs-footnote);font-weight:var(--fw-bold);white-space:nowrap;max-width:90vw;overflow:hidden;text-overflow:ellipsis}
.pt-panel{right:var(--sp-4);bottom:calc(var(--sp-4) + var(--sp-12) + var(--sp-2));width:min(calc(var(--sp-12) * 8),calc(100vw - 2 * var(--sp-4)));max-height:70vh;overflow:auto;padding:var(--sp-4);border-radius:var(--radius-lg);border:1px solid var(--border);background:var(--surface);box-shadow:var(--shadow-popover);display:none}
.pt-panel.on{display:block}
.pt-panel h2{margin:0 0 var(--sp-1);font-size:var(--fs-body);font-weight:var(--fw-bold)}
.pt-panel p{margin:0 0 var(--sp-3);font-size:var(--fs-caption);color:var(--text-secondary);line-height:var(--lh-body)}
.pt-where{font-size:var(--fs-body);font-weight:var(--fw-bold);color:var(--text-primary);margin:var(--sp-2) 0 var(--sp-1);word-break:keep-all}
.pt-row{display:flex;flex-wrap:wrap;gap:var(--sp-2);margin:var(--sp-2) 0}
.pt-row button{min-height:44px;padding:0 var(--sp-3);border-radius:var(--radius-md);border:1px solid var(--border);background:var(--surface);color:var(--text-primary);font:inherit;font-size:var(--fs-caption);cursor:pointer}
.pt-row button.pt-main{background:var(--accent-strong);border-color:var(--accent-strong);color:var(--surface);font-weight:var(--fw-bold)}
.pt-row button:disabled{opacity:.45;cursor:default}
.pt-panel textarea{width:100%;min-height:calc(var(--sp-12) + var(--sp-6));padding:var(--sp-2) var(--sp-3);border-radius:var(--radius-md);border:1px solid var(--border);background:var(--bg);color:var(--text-primary);font:inherit;font-size:var(--fs-body);resize:vertical}
.pt-list{margin:var(--sp-2) 0 0;padding:0;list-style:none;font-size:var(--fs-caption);color:var(--text-secondary)}
.pt-list li{display:flex;gap:var(--sp-2);align-items:flex-start;justify-content:space-between;padding:var(--sp-2) 0;border-top:1px solid var(--border)}
.pt-list li button{flex:none;min-height:var(--sp-8);min-width:44px;border-radius:var(--radius-sm);border:1px solid var(--border);background:var(--surface);color:var(--text-secondary);font:inherit;font-size:var(--fs-footnote);cursor:pointer}
.pt-done{font-size:var(--fs-caption);color:var(--text-secondary);min-height:1.4em}
body.pt-on, body.pt-on *{cursor:crosshair !important}
body.pt-on .pt-ui, body.pt-on .pt-ui *{cursor:auto !important}`;
  document.head.appendChild(style);

  const mk = (tag, cls, html) => { const e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e; };
  const toggle = mk("button", "pt-ui pt-toggle"); toggle.type = "button"; toggle.textContent = "가리키기"; toggle.setAttribute("aria-pressed", "false");
  const hoverBox = mk("div", "pt-ui pt-box hover"), selBox = mk("div", "pt-ui pt-box"), tag = mk("div", "pt-ui pt-tag");
  const panel = mk("div", "pt-ui pt-panel", `
<h2>고칠 곳 가리키기</h2>
<p>화면에서 고칠 곳을 누르세요. 이름은 몰라도 돼요.</p>
<div class="pt-where" aria-live="polite">아직 고른 곳이 없어요.</div>
<p class="pt-term"></p>
<p class="pt-text"></p>
<div class="pt-row"><button type="button" class="pt-up" disabled>더 넓게</button><button type="button" class="pt-down" disabled>더 좁게</button></div>
<textarea class="pt-note" aria-label="무엇을 바꿀까요?" placeholder="무엇을 바꿀까요? (예: 더 크게, 색을 연하게, 빼 주세요)"></textarea>
<div class="pt-row"><button type="button" class="pt-add" disabled>목록에 넣기</button><button type="button" class="pt-main pt-copy" disabled>요청 복사</button></div>
<div class="pt-done" aria-live="polite"></div>
<ul class="pt-list"></ul>`);
  document.body.append(hoverBox, selBox, tag, panel, toggle);
  const q = s => panel.querySelector(s);

  let on = false, sel = null, trail = [], list = [];
  const inUI = el => el.closest && el.closest(".pt-ui");
  const place = (box, el, withTag) => {
    if (!el) { box.style.display = "none"; if (withTag) tag.style.display = "none"; return; }
    const r = el.getBoundingClientRect();
    Object.assign(box.style, { display: "block", top: r.top - 3 + "px", left: r.left - 3 + "px", width: r.width + 6 + "px", height: r.height + 6 + "px" });
    if (withTag) { { const d = describe(el); tag.textContent = d.term ? `${d.where}  ·  ${d.term}` : d.where; } Object.assign(tag.style, { display: "block", left: Math.max(4, r.left) + "px", top: (r.top > 30 ? r.top - 28 : r.bottom + 6) + "px" }); }
  };
  const refresh = () => { place(selBox, sel, true); };
  const show = () => {
    const has = !!sel;
    q(".pt-up").disabled = !has || !sel.parentElement || sel.parentElement === document.body;
    q(".pt-down").disabled = !trail.length;
    q(".pt-add").disabled = q(".pt-copy").disabled = !has && !list.length;
    if (!has) return;
    const d = describe(sel);
    q(".pt-where").textContent = d.where;
    q(".pt-term").textContent = d.term ? `이름: ${d.term} — AI나 디자이너에게는 이 이름이 통해요` : "";
    q(".pt-text").textContent = d.text ? `들어 있는 글: 「${d.text}」` : "";
    refresh();
  };
  const entry = () => { const d = describe(sel); const note = q(".pt-note").value.trim(); return `[고칠 곳] ${d.where}${d.text ? ` — 「${d.text}」` : ""}${d.term ? `\n[이름] ${d.term}` : ""}\n[바꿀 것] ${note || "(적지 않음)"}\n[찾기] ${d.css}`; };
  const head = () => `[가리키기] 쪽: ${document.title}${location.pathname.endsWith(".html") ? ` (${location.pathname.split("/").pop()})` : ""}`;
  const drawList = () => { q(".pt-list").innerHTML = ""; list.forEach((t, i) => { const li = document.createElement("li"); const s = document.createElement("span"); s.textContent = t.split("\n")[0].replace("[고칠 곳] ", "") + " — " + (t.split("\n").find(x => x.startsWith("[바꿀 것]")) || "").replace("[바꿀 것] ", ""); const b = document.createElement("button"); b.type = "button"; b.textContent = "빼기"; b.onclick = () => { list.splice(i, 1); drawList(); show(); }; li.append(s, b); q(".pt-list").append(li); }); };

  const setOn = v => {
    on = v; toggle.setAttribute("aria-pressed", String(v)); toggle.textContent = v ? "가리키기 끄기" : "가리키기";
    document.body.classList.toggle("pt-on", v); panel.classList.toggle("on", v);
    if (!v) { place(hoverBox, null); place(selBox, null, true); }
    else { show(); }
  };
  toggle.addEventListener("click", () => setOn(!on));
  document.addEventListener("keydown", e => { if (on && e.key === "Escape") setOn(false); });

  document.addEventListener("pointermove", e => { if (!on || inUI(e.target)) return place(hoverBox, null); place(hoverBox, e.target); }, true);
  const block = e => { if (on && !inUI(e.target)) { e.preventDefault(); e.stopPropagation(); } };
  ["pointerdown", "mousedown", "mouseup"].forEach(t => document.addEventListener(t, block, { capture: true, passive: false }));
  document.addEventListener("click", e => {
    if (!on || inUI(e.target)) return;
    e.preventDefault(); e.stopPropagation();
    sel = e.target.closest("svg") || e.target; trail = []; q(".pt-done").textContent = ""; show();
  }, true);
  q(".pt-up").onclick = () => { if (sel?.parentElement && sel.parentElement !== document.body) { trail.push(sel); sel = sel.parentElement; show(); } };
  q(".pt-down").onclick = () => { if (trail.length) { sel = trail.pop(); show(); } };
  q(".pt-add").onclick = () => { if (!sel) return; list.push(entry()); q(".pt-note").value = ""; drawList(); q(".pt-done").textContent = `목록에 넣었어요. 지금 ${list.length}개예요.`; };
  q(".pt-copy").onclick = async () => {
    const items = sel && q(".pt-note").value.trim() ? [...list, entry()] : list.length ? list : sel ? [entry()] : [];
    if (!items.length) return;
    const all = head() + "\n\n" + items.map((t, i) => `${i + 1}. ${t}`).join("\n\n");
    try { await navigator.clipboard.writeText(all); q(".pt-done").textContent = `${items.length}개를 복사했어요. Claude 대화에 붙여 넣어 주세요.`; }
    catch (_) { const ta = q(".pt-note"); ta.value = all; ta.select(); q(".pt-done").textContent = "자동 복사가 막혔어요. 칸에 넣어 둔 글을 복사해 주세요."; }
  };
  addEventListener("scroll", refresh, { passive: true }); addEventListener("resize", refresh);
})();
