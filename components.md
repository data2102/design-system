# 컴포넌트 문서

`components.css`에 구현된 컴포넌트의 사용법. (로드 순서: `tokens.css` → `components.css`)
각 컴포넌트는 **해부 → variants → states → 접근성 → 마이크로카피** 틀로 문서화한다.

---

## Phase 1 — 폼 · 입력

### 공통: 폼 필드 레이아웃

모든 입력은 `.ds-field`로 감싼다. 라벨은 **위**, 도움말/에러는 **아래**.

```html
<div class="ds-field">
  <label class="ds-label" for="org">발주기관<span class="ds-req">*</span></label>
  <input class="ds-input" id="org" type="text" placeholder="예: 조달청">
  <span class="ds-help">공고에 표기된 기관명을 그대로 입력하세요.</span>
  <span class="ds-error">기관명을 입력해 주세요.</span>
</div>
```

- **해부**: `ds-label`(라벨) · `ds-req`(필수 표시 `*`) · 입력요소 · `ds-help`(도움말) · `ds-error`(에러).
- **에러 노출**: 필드에 `.is-error` 클래스를 붙이면 `ds-help`가 숨고 `ds-error`가 나타난다.
- **접근성**: `label[for]` ↔ `input[id]` 연결 필수. 에러 시 입력에 `aria-invalid="true"` 권장.

### TextInput / Textarea

```html
<input class="ds-input" type="text" placeholder="도로 유지관리 용역">
<textarea class="ds-textarea" placeholder="메모를 남겨보세요"></textarea>
```

- **states**: 기본 / hover(테두리 진해짐) / focus(파란 테두리 + 링) / disabled(회색, `disabled` 속성) / error(`.is-error` 필드 안에서 빨간 테두리·빨간 링).
- 높이 48px, radius 12 — 넉넉한 터치 영역(원칙 ⑤ 여백).

### Select

```html
<div class="ds-select">
  <select><option>전체</option><option>용역</option><option>공사</option></select>
</div>
```
- 반드시 `.ds-select` 래퍼로 감싼다 (chevron 아이콘이 래퍼에서 나옴).

### Search

```html
<div class="ds-search">
  <input class="ds-input" type="search" placeholder="공고명·기관 검색">
</div>
```
- 래퍼 `.ds-search`가 왼쪽 돋보기 아이콘을 넣는다.

### Checkbox / Radio

```html
<label class="ds-check"><input type="checkbox" checked><span class="box"></span> 마감 임박만</label>
<label class="ds-radio"><input type="radio" name="cat"><span class="box"></span> 용역</label>
```
- **해부**: 시각적으로 숨긴 진짜 `<input>`(키보드·스크린리더용) + `.box`(보이는 체크박스).
- **states**: hover / checked(파란 배경 + 체크) / focus-visible(포커스 링) / disabled.
- **접근성**: 진짜 input을 쓰므로 키보드·AT 기본 동작 보장. 라벨 텍스트가 곧 접근성 이름.

### Switch (토글)

```html
<label class="ds-switch"><input type="checkbox" checked><span class="track"></span> 실시간 알림</label>
```
- on일 때 액센트색 트랙 + 노브 이동. 즉시 적용되는 설정에 사용(저장 버튼 필요한 값엔 체크박스).

### 마이크로카피 (폼)

- 라벨: 명사, 짧게. "발주기관" (○) / "기관명을 입력하세요" (✕ — 그건 placeholder)
- placeholder: 실제 예시. "예: 조달청" · "도로 유지관리 용역"
- 에러: 무엇을 어떻게. "기관명을 입력해 주세요." — "필수 항목입니다"보다 구체적으로.
- 도움말: 왜/어떻게만 짧게. 당연한 말 반복 금지.

### DatePicker (날짜 입력)

```html
<input class="ds-input" type="date">
```
- 네이티브 date input을 그대로 쓰되 `.ds-input` 스타일 적용(높이·테두리·포커스 통일). 달력 아이콘만 톤 조정.

### 다크 모드

모든 폼 요소는 토큰을 쓰므로, 상위에 `.theme-dark`만 붙이면 그대로 다크로 전환된다.

---

## Phase 2 — 피드백 · 오버레이

### Banner / Alert (인라인 상태 메시지)

```html
<div class="ds-banner ds-banner-warning">
  <svg class="ico">…경고 아이콘…</svg>
  <div>마감이 2일 남았어요. 서류를 확인하세요.</div>
</div>
```
- variants: `-info` `-success` `-warning` `-danger`. 배경은 은은한 틴트, 본문은 기본색, 아이콘만 역할색.
- 페이지에 붙박이로 뜨는 상태 안내에. (일시적 알림은 Toast)

### Toast (자동 사라짐 알림)

```html
<div class="ds-toast-wrap">
  <div class="ds-toast"><span class="dot"></span>저장했어요</div>
</div>
```
- 어두운 pill(역전색), 화면 하단 중앙. variants: 기본(성공) / `.is-warning` / `.is-danger`.
- **접근성**: 컨테이너에 `role="status" aria-live="polite"`. 3~4초 후 JS로 제거.
- 작업 결과 피드백에("저장했어요", "등록했어요"). 되돌리기 버튼을 함께 두면 좋음.

### Modal / Dialog

```html
<div class="ds-overlay">
  <div class="ds-modal" role="dialog" aria-modal="true" aria-labelledby="m-t">
    <h3 id="m-t">이 공고를 삭제할까요?</h3>
    <p>삭제하면 되돌릴 수 없어요.</p>
    <div class="ds-modal-actions">
      <button class="ds-btn ds-btn-secondary">취소</button>
      <button class="ds-btn ds-btn-primary">삭제하기</button>
    </div>
  </div>
</div>
```
- **접근성**: `role="dialog" aria-modal`, ESC 닫기, 포커스 트랩, 닫으면 열기 전 요소로 포커스 복귀.
- 중요한 확인/검토에만. 남발하면 흐름을 끊음.

### Tooltip

```html
<button class="ds-tip" data-tip="나라장터 기준 D-day">마감 ⓘ</button>
```
- hover·focus 시 위쪽에 표시. 짧은 보조 설명만(중요 정보는 툴팁에 숨기지 말 것).

### Loading — spinner / skeleton / progress

```html
<span class="ds-spinner"></span>
<div class="ds-skeleton" style="height:16px; width:70%"></div>
<div class="ds-progress"><div class="bar" style="width:60%"></div></div>
```
- 짧은 대기 = spinner, 콘텐츠 로딩 = skeleton(레이아웃 유지), 진행률 = progress.
- 모두 `prefers-reduced-motion`에서 멈춤.

### EmptyState (빈 화면)

```html
<div class="ds-empty">
  <svg class="ico">…</svg>
  <h3>아직 등록한 공고가 없어요</h3>
  <p>관심 있는 공고를 등록하면 마감 전에 알려드릴게요.</p>
  <button class="ds-btn ds-btn-primary">공고 등록하기</button>
</div>
```
- 사과 말고 초대. 제목은 공간을 명명, 본문 한 줄, CTA는 동사. "데이터 없음" 금지.

---

## Phase 3 — 데이터 · 탐색

### Table

```html
<table class="ds-table hover">
  <thead><tr><th>공고명</th><th class="num sortable">기초금액 <span class="sort-ind">▾</span></th><th class="num">마감</th></tr></thead>
  <tbody>
    <tr><td>도로 유지관리 용역</td><td class="num">4.2억</td><td class="num">D-2</td></tr>
  </tbody>
</table>
```
- `.hover`(행 hover), `.sticky`(헤더 고정) 옵션. 숫자 열엔 `.num`(우측 정렬+tabular).
- 정렬 헤더엔 `.sortable` + `.sort-ind`(방향 표시). 정렬 로직은 JS.
- 열이 많으면 래퍼에 `overflow-x:auto`.

### Tabs

```html
<div class="ds-tabs" role="tablist">
  <button class="ds-tab on" role="tab" aria-selected="true">전체</button>
  <button class="ds-tab" role="tab">진행중</button>
</div>
```
- 밑줄 스타일, 활성 탭만 액센트. `role="tablist"/"tab"`, 패널은 `role="tabpanel"`.

### Pagination

```html
<div class="ds-pagination">
  <button class="ds-page-btn" disabled>‹</button>
  <button class="ds-page-btn on">1</button><button class="ds-page-btn">2</button>
  <button class="ds-page-btn">›</button>
</div>
```

### Breadcrumb

```html
<nav class="ds-breadcrumb" aria-label="위치">
  <a href="#">홈</a><span class="sep">/</span><a href="#">입찰</a><span class="sep">/</span><span class="cur">상세</span>
</nav>
```

### Nav (사이드바)

```html
<nav class="ds-nav">
  <a class="ds-nav-item on"><svg class="ico">…</svg> 대시보드</a>
  <a class="ds-nav-item"><svg class="ico">…</svg> 공고 목록</a>
</nav>
```
- 활성 항목만 `.on`(연한 액센트 배경). 아이콘+라벨.

### Chip / Filter

```html
<button class="ds-chip on">전체</button>
<button class="ds-chip">용역</button>
```
- 선택형 필터. 활성만 액센트 배경. (배지 `ds-badge`는 상태 표시용 — 클릭 X, chip은 클릭 O)

### Accordion

```html
<div class="ds-accordion">
  <details open><summary>입찰 자격이 어떻게 되나요?</summary><div class="body">…</div></details>
  <details><summary>마감은 언제인가요?</summary><div class="body">…</div></details>
</div>
```
- 네이티브 `details/summary` 기반 → 키보드·스크린리더 기본 지원. chevron은 열림 시 회전.

### Avatar

```html
<span class="ds-avatar">소</span>
<span class="ds-avatar lg"><img src="…" alt="소농민"></span>
```
- 이니셜 또는 이미지. 크기 `.sm`(28) / 기본(40) / `.lg`(56).

### Stepper

```html
<div class="ds-stepper">
  <div class="ds-step done"><span class="dot">✓</span> 공고 확인</div>
  <div class="ds-step-line done"></div>
  <div class="ds-step cur"><span class="dot">2</span> 서류 준비</div>
  <div class="ds-step-line"></div>
  <div class="ds-step"><span class="dot">3</span> 제출</div>
</div>
```
- states: `.done`(완료·액센트) / `.cur`(현재) / 기본(예정). 연결선도 `.done`으로 채움.

### Popover

```html
<div class="ds-popover">기초금액은 발주기관이 산정한 예정가격이에요.</div>
```
- 위치 지정은 소비 측/JS. 툴팁보다 긴 내용·상호작용 가능할 때.

---

## Phase 4 — 데이터 시각화

색은 `--viz-1~6`(카테고리) + 상태색. 원칙: 색은 의미에 매핑, 무지개 금지, 강조점만 진하게. (foundations.md 참고)

### Stat tile (확장 KPI) + Delta

```html
<div class="ds-stat">
  <div class="label">이번 달 참여 예정 <span class="ds-delta pos">▲ 12%<span class="vs">지난달보다</span></span></div>
  <div class="value">47.2<small>억</small></div>
  <svg class="spark" viewBox="0 0 120 36" preserveAspectRatio="none">…</svg>
</div>
```
- `.ds-delta`: `.pos`(좋음·초록) / `.neg`(나쁨·빨강) / `.neutral`. 색은 방향이 아니라 **의미**에 맞춰 선택.
- **증감에는 무엇과 비교했는지 함께 적어요** (R-062). 「▲ 12%」만 있으면 어제와 견준 건지 작년과 견준 건지 알 수 없어요. 기준 말은 `.vs`(흐린 글자 · 보통 굵기)로 낮춰 숫자가 먼저 읽히게 해요. 대시보드 키트는 `.yb-delta .vs`.
  - **기본** — 증감 바로 뒤에 짧게: `▲ 12% 지난주보다` · `▼ 3%p 지난달보다` · `— 0% 어제와 같아요`.
  - **전 값까지** — 숫자가 작거나 들쭉날쭉해서 %만으로 오해가 생길 때(3건 → 6건도 100%), 카드 아래에 전 값을 적어요.
    ```html
    <div class="foot"><span class="ds-delta pos">▲ 12%<span class="vs">지난주 42.1억</span></span></div>
    ```
  - **줄 위에 한 번** — 한 줄의 카드가 모두 같은 기준이면 줄 위에 `<p class="ds-help">지난주와 비교</p>`를 한 번 적고 카드에는 「▲ 12%」만 둬요. 같은 말이 카드마다 반복되지 않게.
  - 비율(%)이 바뀐 값은 `%p`로 적어요(68% → 65%는 「▼ 3%p」).

### 가로 막대 차트

```html
<div class="ds-bars">
  <div class="ds-bar-row"><span class="k">용역</span><span class="ds-bar-track"><span class="ds-bar-fill" style="width:57%"></span></span><span class="v">3</span></div>
  <div class="ds-bar-row"><span class="k">공사</span><span class="ds-bar-track"><span class="ds-bar-fill" style="width:38%; background:var(--viz-2)"></span></span><span class="v">2</span></div>
</div>
```

### 범례

```html
<div class="ds-legend">
  <span class="item"><span class="swatch" style="background:var(--viz-1)"></span>용역</span>
  <span class="item"><span class="swatch" style="background:var(--viz-2)"></span>공사</span>
</div>
```

### 도넛 / 링

```html
<div class="ds-donut" style="--val:68%"><span class="center">68%</span></div>
```
- 단일 비율. 여러 조각이면 `background`에 conic-gradient 여러 stop(`--viz-1` 0 40%, `--viz-2` 40% 70% …).

### Sparkline (SVG 레시피)

```html
<svg class="ds-spark" viewBox="0 0 120 36" preserveAspectRatio="none" style="height:36px">
  <polyline fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
    points="0,28 20,24 40,26 60,16 80,18 100,8 120,10"/>
  <circle cx="120" cy="10" r="3" fill="var(--accent)"/>   <!-- 끝점 강조 -->
</svg>
```

### 라인 / 영역 차트 (SVG 레시피)

```html
<svg class="ds-chart" viewBox="0 0 320 120">
  <line x1="0" y1="100" x2="320" y2="100" stroke="var(--border)"/>      <!-- 바닥 격자 -->
  <path d="M0,80 L60,70 L120,84 L180,50 L240,58 L320,30 L320,100 L0,100 Z" fill="var(--accent-bg)"/>  <!-- 영역 -->
  <polyline fill="none" stroke="var(--accent)" stroke-width="2" points="0,80 60,70 120,84 180,50 240,58 320,30"/>
  <circle cx="320" cy="30" r="3.5" fill="var(--accent)"/>
</svg>
```
- 격자 `--border`(옅게), 선 `--accent`, 영역 `--accent-bg`, 끝점 `--accent` 강조. 축 라벨은 `--text-tertiary` 12px.
- 여러 계열이면 선마다 `--viz-N` + 범례. **색만으로 구분 금지** — 필요 시 점선/마커 병행.

### 단위 점 그래프 (R-044)

「얼마나 되나」를 셀 수 있는 개수로 보여 준다. 축·눈금 없이 큰 숫자 하나와 결론 하나. 예: 목표 중 모은 돈, 예산 중 쓴 돈, 목표 건수 중 처리한 건수.

```html
<div class="ds-card ds-dots-card">
  <div class="k">여행 통장</div>
  <div class="value">184만 원<small>/ 500만</small></div>
  <div class="sub">목표까지 316만 원</div>
  <div id="saved"></div>
</div>
<script>
  YB.dots("#saved", { value: 184, unit: 10, total: 50, label: "목표 500만 원 중 184만 원", unitLabel: "10만 원", restLabel: "남은 목표" });
  YB.grow("#saved");   // 선택: 처음 보일 때 채운 점이 차례로 켜짐
</script>
```
- 채운 점(`--viz-1`) = 값, 빈 테두리(`--text-disabled`) = 남은 기준. 채움과 빈 테두리로 **모양이 달라** 색을 못 봐도 구분된다.
- **점 하나의 값은 딱 떨어지게**(1 · 10 · 100 …). 점은 **내림**으로 센다(184 → 18개). 반만 찬 점은 쓰지 않는다.
- **정확한 값과 전체 값은 반드시 글자로**(`.value`, `<small>`). 점은 보조다 — 그래서 빈 테두리가 옅어도 정보가 빠지지 않는다.
- 점은 100개(10×10)까지. 넘으면 단위를 키운다. 한 줄 점 수는 `cols`(기본 10).
- 스크린리더: 격자는 `role="img"` + 문장 한 줄(`YB.dots` 가 `label` 로 만든다). 범례는 `aria-hidden`.
- JS 없이 쓸 때: `<div class="ds-dots" role="img" aria-label="…" style="--cols:10">` 안에 `<i class="on"></i>` × 채운 수, `<i></i>` × 나머지. 범례는 `.ds-dots-legend`.

### 차트 등장 움직임 (R-045)

막대·선·점이 **처음 보일 때 한 번** 0에서 자란다. 「값이 이만큼」을 보여 주는 움직임이라 장식이 아니다.

```html
<div class="ds-bars" id="spend">…</div>
<script>YB.grow("#spend");</script>
```
- 시간 `--dur-slow`(320ms) · `--ease-out`. 막대는 왼쪽에서 자라고(`.ds-bars` · `.yb-bar`), 선은 왼쪽→오른쪽으로 그려지고(`YB.line` 의 선), 점 그래프는 채운 점이 차례로 켜진다.
- 한 번만. 스크롤로 다시 들어와도, 탭을 바꿔도 다시 하지 않는다. 값이 바뀔 때(필터 등)는 지금처럼 `--dur-base` 전환.
- **값 글자는 처음부터 문서에 있다.** 움직이는 것은 막대·선·점뿐.
- `prefers-reduced-motion` 이면 `YB.grow` 가 아무것도 하지 않는다(바로 마지막 모양). JS 가 없어도 다 보인다(`.is-wait` 는 JS 가 붙인다).
- 하지 않는 것: 숫자 세어 올라가기(count-up), 막대마다 시간차 바운스, 그라디언트 막대·빛 번짐.

---

## 마케팅 · 사이트 틀 (`marketing.css`)

랜딩·사업자 사이트용. `tokens.css` 다음에 불러온다. refloworks.com에서 먼저 써 본 것이다.

### 허브 — 찾기 + 갈래 칩 + 타일

```html
<div class="ds-hub">
  <div class="ds-hub-head"><h1>이런 순간, 있으셨죠</h1><p>누르면 바로 쓸 수 있는 것으로 가요.</p></div>
  <label class="ds-hub-search"><i class="ti ti-search"></i><input type="search" placeholder="찾기 (예: 인수인계)"></label>
  <div class="ds-hub-chips">
    <button class="ds-hub-chip" aria-pressed="true">전체</button>
    <button class="ds-hub-chip" aria-pressed="false">양식</button>
    <span class="count">9개</span>
  </div>
  <div class="ds-tiles">
    <a class="ds-tile" href="#"><div class="pic"><img src="…" alt=""></div>
      <div class="txt"><b>직원이 갑자기 그만뒀는데 관리자 계정을 아무도 몰라요</b><span>업무 인수인계서 · 엑셀</span></div></a>
  </div>
</div>
```
- 큰 히어로 대신 「바로 찾게」 하는 첫 화면. 칩의 선택 상태는 `aria-pressed`.
- 폼의 `.ds-search` · 필터 `.ds-chip`(components.css)과는 다른 부품이다 — 이름을 섞지 않는다.
- 타일 그림은 **실제 화면**을 넣는다. 없을 때의 모양은 아직 정하지 않았다(R-036).

### 사이트 공통 틀

```html
<header class="ds-site-nav">
  <a class="brand" href="/"><span class="mark">R</span> 리플로</a>
  <nav><a href="/tools/" aria-current="page">무료 도구</a><a href="/works/">만든 것</a></nav>
  <a class="ds-site-nav-cta" href="/#contact">맡기기 문의</a>
</header>
<footer class="ds-site-foot"><div class="ds-site-foot-in">…</div></footer>
```
- 모든 쪽에 같은 메뉴·같은 맨 아래. 지금 있는 쪽은 `aria-current="page"`.

### 머리 옆 화면 · 진행 절차

```html
<div class="ds-hub-split"><div>…제목·버튼…</div>
  <a class="ds-hub-shot" href="#"><img src="…" alt="팀 업무 화면"><span>예시 데이터 · 눌러서 써 보기</span></a></div>

<ol class="ds-steps"><li><b>하는 일을 한두 줄 적어 보내요</b>파일은 없어도 돼요.</li><li>…</li></ol>
```
- `ol.ds-steps`는 **실제로 차례가 있는 것**에만. 진행 상태를 보여 주는 `.ds-stepper`와는 다르다.

### 바뀐 규칙

- 히어로·CTA 밴드는 단색. 알약 버튼에 색 그림자 없음. 제목 한 구절만 색칠하지 않는다(`.accent`는 색이 없다).

