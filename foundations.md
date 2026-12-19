# Foundations (토대 규칙)

컴포넌트가 딛고 서는 공통 규칙. 값은 [`tokens.css`](tokens.css)/[`tokens.py`](tokens.py)에, 여기엔 "언제·어떻게".

## 상호작용 상태 (모든 컴포넌트 공통)

어떤 컴포넌트든 아래 상태를 이 규칙으로 표현한다. (일관성의 핵심)

| 상태 | 표현 |
|---|---|
| **default** | 기본 |
| **hover** | 테두리/배경 한 단계 진하게 (`--text-tertiary` 테두리, `--surface-sunken` 배경) |
| **focus** | `--shadow-focus` 파란 링. **절대 지우지 않는다**(접근성). 에러 시 `--shadow-focus-danger` |
| **active** | `transform: scale(.98)` 살짝 눌림 |
| **disabled** | `--surface-sunken` 배경 + `--text-disabled` + `cursor:not-allowed`. 남용 금지(가능하면 활성 유지) |
| **error** | `--danger` 테두리 + 아래 에러 메시지. 필드에 `.is-error`, 입력에 `aria-invalid` |
| **loading** | 스피너/스켈레톤. 버튼은 텍스트를 로딩 문구로 바꾸고 비활성 |

## 모션

- **duration**: `--dur-fast`(120ms, hover·툴팁) · `--dur-base`(200ms, 대부분) · `--dur-slow`(320ms, 큰 전환)
- **easing**: `--ease-standard`(대부분) · `--ease-out`(등장)
- **`prefers-reduced-motion`**: 애니메이션은 항상 이 미디어쿼리로 끌 수 있게. (components.css에 반영됨)
- 원칙: 움직임은 **의미 전달용**(등장·상태변화)만. 장식용 애니메이션은 AI스러워 보이니 자제.
- **차트 등장**(R-045): 처음 보일 때 한 번, `--dur-slow` · `--ease-out` 으로 0에서 값까지. 값 글자는 처음부터 보이고, 숫자 세어 올라가기·바운스·다시 재생은 하지 않는다. `YB.grow()` — [components.md](components.md#차트-등장-움직임-r-045)

## 아이콘

- **하나의 아웃라인 세트로 통일**한다. 권장: **Tabler** 또는 **Lucide**(둘 다 무료·아웃라인·한 벌).
- 채운(filled) 아이콘·이모지와 **혼용 금지**.
- 크기: 인라인 16~20px, 장식 최대 24px. 색은 부모 `color` 상속.
- 웹: Tabler 웹폰트(`<i class="ti ti-bell">`) 또는 인라인 SVG. Python GUI: 같은 세트의 PNG/SVG 에셋.

## 접근성 기준 (최소선)

- **대비**: 본문 텍스트 4.5:1 이상, 큰 텍스트 3:1 이상.
- **포커스**: 키보드 포커스 링 필수(`--shadow-focus`). 마우스에만 의존 금지.
- **터치 타겟**: 최소 44×44px (버튼·체크박스 등).
- **폼**: `label[for]`↔`input[id]` 연결, 에러 시 `aria-invalid`, 도움말은 `aria-describedby`.
- **오버레이**: 모달은 `role="dialog" aria-modal="true"`, ESC 닫기, 포커스 트랩, 열기 전 요소로 포커스 복귀.
- **색만으로 정보 전달 금지**: 상태는 색 + 아이콘/텍스트 함께.

## 줄바꿈 · 링크 (tokens.css 기본값)

- 제목(`h1`~`h3`)은 `text-wrap: balance`, 본문(`p` · `li`)은 `text-wrap: pretty`. 둘 다 `word-break: keep-all` — 한글은 낱말 중간에서 끊지 않는다.
- `body`는 `overflow-wrap: break-word` — 긴 주소가 화면 밖으로 넘치지 않게.
- 새 창으로 열리는 글 링크(`target="_blank"`)에는 ↗가 저절로 붙는다. 버튼·타일은 빠지고, 따로 빼려면 `class="no-ext"`.
- 버튼·링크 글 끝에 「→」를 붙이지 않는다(메뉴 경로 안내 「설정 → 기능」은 괜찮다).

## z-index 스케일

`--z-dropdown:1000` · `--z-sticky:1100` · `--z-overlay:1200` · `--z-modal:1300` · `--z-toast:1400` · `--z-tooltip:1500`.
임의의 큰 숫자(9999) 쓰지 말고 이 스케일만 사용.

## Breakpoints

| 이름 | 폭 | 용도 |
|---|---|---|
| sm | ~640px | 모바일 |
| md | 641–1024px | 태블릿 |
| lg | 1025px~ | 데스크톱 |

- 모바일 우선. 좁은 화면에서 다단 → 1단으로 접기.

## 밀도 (density)

- 기본은 편안한(comfortable) 여백. **데이터 밀집 화면**(표 많은 운영 대시보드)은 상위에 `class="yb-compact"` 를 붙여 촘촘하게.
- compact 는 padding·글자만 줄이고 색·구조는 그대로 → 같은 시스템, 다른 밀도.

## 접근성 — 자동 점검 (`a11y_check.py`)

- `python a11y_check.py` 로 tokens.css 의 색 대비를 **라이트/다크 둘 다** WCAG 검사(본문 4.5:1, UI 3:1). DS 수정 후 돌려 회귀 방지.
- **진한 텍스트 토큰**: 연한 틴트 위 글자·채운 버튼은 `--accent-strong`·`--success-strong`·`--warning-strong`·`--danger-strong` 사용(밝은 원색은 흰 배경/연틴트에서 AA 미달). 배지·기본버튼은 이미 이 토큰을 씀.
- 브랜드 액센트 `--accent`(#3182f6)는 **경계·아이콘·비텍스트 UI**에, 텍스트를 얹는 채운 버튼/링크는 `--accent-strong`.
- **색 비율 60-30-10**(R-068): 바탕(`--bg` · `--surface`) 약 60 · 글자와 선(`--text-*` · `--border`) 약 30 · 강조(`--accent` 계열) 10 이하. 「강조색은 하나, 누를 수 있는 것과 꼭 봐야 할 것에만」을 손님 · AI에게 비율로 설명하는 말이다. 화면을 흐리게 줄여 봤을 때 파랑이 한눈에 몇 군데 이상 보이면 넘친 것.

## 데이터 시각화 팔레트

- 카테고리 색: `--viz-1`(파랑) `--viz-2`(초록) `--viz-3`(앰버) `--viz-4`(테라코타) `--viz-5`(보라) `--viz-6`(핑크). 라이트/다크 공통으로 무난.
- 색은 **의미에 매핑**(카테고리별 고정), 무지개처럼 순서대로 돌리지 않기.
- 단일 지표 추이는 액센트색 하나 + 영역 채움. 강조점(끝점)만 진하게.
- 상태색(성공/경고/위험)은 데이터 색과 분리해서 쓴다.
- **단위 점 그래프**(R-044): 채운 점 `--viz-1` · 빈 테두리 `--text-disabled`. 점 단위는 딱 떨어지게, 내림으로 세고, 정확한 값·전체 값은 글자로 함께. [components.md](components.md#단위-점-그래프-r-044)
