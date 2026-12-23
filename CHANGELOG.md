# CHANGELOG

여백(Yeobaek) 디자인 시스템 변경 기록. 최신이 위로.

## [Unreleased]

### Added — 움직임 셋 릴스 (2026-12-23)
- [`templates/reel-motion/patterns.html`](templates/reel-motion/patterns.html) · `patterns.mp4` — 끌려오는 단추 · 쌓이는 카드 · 이어지는 전환을 25초 세로 영상으로. 계산은 `patterns.js`(+ 시험)로 꺼내 쓴다
- `ui-dictionary.md` §7: 쌓이는 카드 Sticky stack 줄, 공유 요소 전환에 View Transition 이름. 근거: 자료함 `DhRmhE-hxGb`
- `catalog/build.js` 찍을 때 주소 뒤 `query`(멈출 프레임) 지원, 모음 43개

### Added — 움직임 이름 · 차트 상호작용 이름 · 색 비율 (2026-12-19, 채택 R-066 ~ R-069)
- `ui-dictionary.md` §7: 움직임 이름 12줄 추가(차례로 나타나기 · 나온 자리에서 열리기 · 바뀐 곳 알리기 · 마그네틱 버튼 등)와 칸마다 여백 판정. 원칙에 판정 질문 「이 움직임이 무엇을 알려 주나?」 (R-066)
- `research/ai-tells.md` V10을 「이유 없는 움직임」으로 다듬고, 새 신호 V10-1 변화 맹시 (R-067)
- [`foundations.md`](foundations.md) 색: 60-30-10 비율 한 줄 — 값 · 토큰 변경 없음 (R-068)
- `ui-dictionary.md` §11: 기준선 Crosshair ✅, 범례 켜고 끄기 · 구간 끌어 확대 · 파고들기 ⬜ 이름만 (R-069)
- 근거: 실험실 조사 `research/insta-ux_superplanning-2026-12-17.md`(PR #8)
### Added — 섹션 이름 맞춤표 · 로고 띠 블록 (2026-12-19, 채택 R-064 · R-065)
- `ui-dictionary.md` §12-1: 홈페이지 섹션 이름 20개(손님 · AI가 쓰는 말)를 묶음별로 정리하고 우리 블록 번호와 맞췄다. 공지 띠는 블록 없이 규칙만, §14에 「벤토 메뉴 vs 벤토 격자」 짝.
- 홈페이지 블록 「로고 띠-1」(`logos`): 함께 일한 곳 4~8개, 곳마다 허락(`agreed`)이 없으면 만들지 않는다. 회색 한 색, 로고 그림이 없으면 이름 글자. 모음(catalog)에도 더했다.
- 근거: 실험실 조사(인스타 _choosit 섹션 이름 20개).

### Added — 여백 자료함 (2026-12-17)
- `collect/`: 인스타·블로그에서 본 디자인 정보를 모으는 자료함 화면이다. 링크를 넣으면 「새로 옴」으로 쌓이고, 상태(정리함·검토 후보·반영함·넘김), 갈래, 계정별로 본다. "자료함 정리해 줘"라고 하면 Claude가 읽고 채운다. 그동안 조사 문서에 흩어져 있던 인스타 자료 13건을 옮겨 담았다.

### Added — UI 이름 사전 보강 (2026-12-17)
- `ui-dictionary.md`에 §0 쉬운 말 ↔ 이름 맞춤표, §11 차트, §12 쪽 부품, §13 배치와 글자, §14 헷갈리는 짝을 더했다. 입력 폼과 움직임 표에도 몇 줄 더했다. 참고: Name That UI, component.gallery, UX Design Institute 용어 100개. 기록은 `research/ui-names-compare-2026-12-17.md`.
- 가리키기 이름표에 업계 이름을 함께 보여 주고(「꼬리표 · 칩 · 태그 Chip」), 복사하는 글에 `[이름]` 줄을 넣었다.
- 알게 된 것: 화면 너비 기준이 640·720·860px 세 곳으로 흩어져 있고 토큰이 없다(백로그).

### Added — 가리키기 (2026-12-17)
- [`point/point.js`](point/point.js) — 화면에서 고칠 곳을 눌러 이름표(「가격-1 › 요금 카드(2번째) › 꼬리표」)를 보고, 바꿀 것을 적어 요청 글로 복사한다. 용어를 몰라도 부분별로 고쳐 달라고 할 수 있게. `work.html` · `catalog.html` · 홈페이지 블록 쪽에 붙음(블록 쪽은 `"point": false`로 뺄 수 있음). 값은 토큰으로만, 본체 CSS는 그대로
### Added — 블록 번호와 후기 · 가격 블록 (2026-12-16, 채택 R-063)
- [`templates/homepage-blocks/`](templates/homepage-blocks/) — 블록마다 번호(「역할-번호」: 위 메뉴-1 · 첫 화면-1/2 · 하는 일-1 · 작업 사례-1 · 숫자-1 · 후기-1 · 가격-1/2 · 진행 절차-1 · 묻고 답하기-1 · 문의 띠-1 · 맨 아래-1). json의 `type`에 번호를 써도 되고, 만든 쪽의 블록마다 `data-block="번호"`가 붙는다
- 새 블록 셋: `reviews`(후기-1) · `prices`(가격-1 요금 카드) · `price-list`(가격-2 항목표). 쌓는 규칙에 후기 2~6개 · 누가 꼭, 요금 카드 2~4개, 가격 `note`(부가세 · 조건) 꼭, 가격은 한 쪽에 하나를 더함. 본체 CSS는 그대로 — 작은 배치는 블록 틀 안에 토큰으로만
- 예시 둘: `example.json`(공방 · 항목표 · 후기) · 새 `example-2.json`(사진관 · ledger · 첫 화면-1 · 숫자-1 · 요금 카드 · 후기)
- [`catalog.html`](catalog.html) 블록 8 → 13, 이름에 번호. 근거 [`research/ds-portfolio-refs-2026-12-15.md`](research/ds-portfolio-refs-2026-12-15.md)
### Added — 「고를 수 있는 것」 모음 (2026-12-15)
- [`catalog.html`](catalog.html) ← [`catalog/`](catalog/) — 부품 12 · 홈페이지 블록 8 · 화면 6 · 틀 3 · 참고 7을 한 쪽에. 종류로 걸러 보기 · 찾기, 항목마다 주소(`catalog.html#id`). 부품 그림은 견본(`catalog/snippets/`)을 찍어 만든다. `items.json` 한 줄로 항목을 더한다
- `work.html`에서 모음으로 이어지는 링크. [`roadmap.md`](roadmap.md)에 장기 방향(보여 주기 · 고르기 · 쌓기)
### Added — 증감 표시에 비교 기준 (2026-12-18, 채택 R-062)
- `components.css` `.ds-delta .vs` · `dashboard.css` `.yb-delta .vs` — 증감 뒤에 붙는 비교 기준 말(「지난주보다」)을 흐린 글자 · 보통 굵기로. 새 토큰 없음
- [`components.md`](components.md) Stat tile + Delta — 「증감에는 무엇과 비교했는지 함께 적어요」: 기본은 바로 뒤에 짧게, 숫자가 작으면 카드 아래 전 값까지, 줄 전체가 같은 기준이면 줄 위에 한 번. 비율 변화는 `%p`
- `showcase.html` · `examples.html` 예시를 새 꼴로. 근거: ux_superplanning 그래프 용어 조사(PR #8), 시안 [`research/lab/2026-12-18-delta/`](research/lab/2026-12-18-delta/)
### Added — 「여백으로 만든 것」 쪽 (2026-12-15)
- [`work.html`](work.html) + `work/` 그림 — 외주 손님에게 보여 주는 결과물 쪽. 리플로 사이트 · 가계부 체험판 실제 화면, 같은 예시 홈페이지를 테마만 바꾼 세 얼굴(리플로 · 가계부 · 어두운 화면), 블록 홈페이지와 인스타 카드, 대비 자동 검사 등 지키는 것, 일하는 순서. 새 CSS 없이 본체 클래스 + 토큰만
### Added — 홈페이지 블록 (2026-12-15, 채택 R-053)
- [`templates/homepage-blocks/`](templates/homepage-blocks/) — 쪽을 블록 이름 목록(json)으로 적고 `build.js`로 만든다. 블록 10개(`nav` · `hero` · `hero-split` · `services` · `works` · `numbers` · `steps` · `faq` · `cta` · `foot`)는 이미 있는 부품만 조립 — 새 CSS 없음. 쌓는 규칙(메뉴 맨 위 · 첫 화면 하나 · 문의 띠 하나 · 맨 아래 끝)을 어기면 만들지 않는다. 근거 [`research/homepage-blocks-2026-12-15.md`](research/homepage-blocks-2026-12-15.md)
### Fixed
- `marketing.css` `.ds-btn-pill`에 `text-decoration:none` — `<a>`로 쓴 알약 단추에 밑줄이 생기던 것(R-053에서 찾음)
### Added — 영상에서 장면을 잇는 움직임 (2026-12-13, 채택 R-052)
- [`effects.md`](effects.md) §5 — 이어지는 확대 · 겹쳐 쌓기. 뜻이 맞을 때만, 한 영상에 하나. 웹·앱 화면에는 쓰지 않는다
- [`templates/reel-motion/`](templates/reel-motion/) — 확대 계산 `zoom.js`, 견본 `example.html`, 확인 `zoom.test.js`. 근거: [`research/reel-motion-2026-12-13.md`](research/reel-motion-2026-12-13.md)
- 기존 화면과 본체 CSS · 토큰은 바뀌지 않는다
### Added — 홈페이지 외주 키트 사본 (2026-12-13, 후보 R-051)
- [`templates/homepage-kit/`](templates/homepage-kit/) — 원본 claudesetting `docs/외주/_홈페이지-키트/` 의 사본. 실제 외주 일에 적용하며 [`research/homepage-kit-test.md`](research/homepage-kit-test.md) 에 시험 기록. 본체는 바뀌지 않음
### Added — 인스타 카드 틀 (2026-12-09)
- [`templates/insta-card/`](templates/insta-card/) — `card.html`(1080 × 1350, 토큰만) · `render.js`(json → PNG) · `example.json`(가계부 소개 4장). 테마를 골라 쓴다. 쓰는 법은 [`image-style.md`](image-style.md) §7, 시안은 [`research/image-bundle-2026-12-09/`](research/image-bundle-2026-12-09/)
- [`handoff/README.md`](handoff/README.md) 공통 규칙 7 — 카드는 이 틀로
### Added — 이미지 스타일 가이드 (2026-12-09, 채택 R-050)
- [`image-style.md`](image-style.md) — AI로 그림을 만들 때 늘 붙이는 스타일 문장(평면 · 먹색 + 강조색 하나 · 그라데이션 · 빛 번짐 · 얼굴 · 그림 속 글자 없음), 크기, 쓰는 곳 / 쓰지 않는 곳, 고르는 법. Canva · 피그마 시험 결과: [`research/image-test-2026-12-09/`](research/image-test-2026-12-09/)
### Changed — 다크 테마 `--warm` (2026-12-09, 채택 R-048) — **major 후보**: 다크 화면의 포인트 색이 바뀐다
- `tokens.css` 다크에 `--warm #e0a58a` · `--warm-bg #2a1c14` 추가. 그동안 라이트 값을 물려받아 어두운 카드 위 3.2 : 1 이었다 → 8.1 : 1. `tokens.py` · `examples.html` 에는 이미 이 값이 있었고 `tokens.css` 만 빠져 있었다
- 실제로 고쳐지는 곳: `marketing.css` 「새로 나옴」 딱지(`.ds-tile .kind.new`) 다크 3.2 → 8.1 : 1, `--warm-bg` 딱지가 어두운 카드에 밝게 뜨던 것
- `a11y_check.py`: 다크가 다시 정하지 않은 토큰을 라이트에서 물려받아 잰다(전에는 「토큰 없음」으로 건너뜀). `surface/warm` · `warm/warm-bg` 쌍 추가. 라이트 · 다크 · 테마 전부 통과
- 미리보기: [`research/preview-r048/`](research/preview-r048/)
### Added — 바깥 디자인 도구 2차 판단 (2026-12-08)
- [`references.md`](references.md) 「AI 디자인 도구 — 쓸지 말지」에 무료 레포 10개 · Juice-1 판단 추가. 새로 설치할 것 없음
- [`handoff/README.md`](handoff/README.md) 공통 규칙 6 — 바깥 도구는 이 판단표를 따르고, 표에 없으면 먼저 판단. 여백을 쓰는 프로젝트(가계부 · 의뢰 사이트들)에 같은 줄을 넣음
### Added — 단위 점 그래프 · 차트 등장 움직임 (2026-12-05, 채택 R-044 · R-045)
근거: [`research/explainer-motion-2026-12-05.md`](research/explainer-motion-2026-12-05.md), 미리보기 [`research/preview-r044-r045/`](research/preview-r044-r045/)
- **단위 점 그래프**(R-044): `components.css` `.ds-dots` · `.ds-dots-legend` · `.ds-dots-card`, `charts.js` `YB.dots()`. 점은 내림으로 세고 최대 100개, 정확한 값·전체 값은 글자로 함께. 스크린리더용 문장 자동
- **차트 등장 움직임**(R-045): `charts.js` `YB.grow()` — 처음 보일 때 한 번, `--dur-slow` · `--ease-out`. 막대(`.ds-bars` · `.yb-bar`)는 자라고, `YB.line` 선은 그려지고, 점은 차례로 켜짐. `prefers-reduced-motion` 이거나 JS 가 없으면 바로 마지막 모양. 키프레임 `ds-grow-x` · `ds-draw`
- `YB.line` 의 선에 `pathLength="1"` · `class="yb-line"` 추가(겉모습은 그대로)
- `foundations.md` 모션·데이터 시각화, `components.md` 레시피, `showcase.html` 예시. `a11y_check.py` 에 `viz-1/surface`(그래픽 3:1) 쌍 추가
- 기존 화면은 바뀌지 않는다 — 새 클래스와 `YB.grow` 를 부른 곳에서만 움직인다
### Changed — 리플로 사이트와 맞춤 (2026-11-29, 채택 R-001 · 002 · 012 · 013 · 014 · 016 · 018 · 020 · 035)
사이트에서 먼저 쓰고 16쪽에서 확인한 것을 본체가 받아들였다. 근거: [`research/audits/refloworks-2026-11-29-전체점검.md`](research/audits/refloworks-2026-11-29-전체점검.md)
- `marketing.css`: 알약 버튼 색 그림자 제거(R-001), 히어로·CTA 밴드 그라디언트 → 단색(R-002), 제목 한 구절 색칠 없앰(R-012), eyebrow 알약 → 글씨만, 아이콘 둥근 상자 제거(R-013)
- `marketing.css` 새 부품: 허브 `.ds-hub` · `.ds-hub-search` · `.ds-hub-chip` · `.ds-tile`(R-018), 사이트 공통 틀 `.ds-site-nav` · `.ds-site-foot`, 머리 옆 화면 `.ds-hub-split`, 진행 절차 `ol.ds-steps`(R-020). 사이트 이름(`.ds-search` · `.ds-chip` · `.site-nav` · `.site-foot`)은 `components.css` 와 겹치거나 접두사가 없어 본체에서 바꿈
- `tokens.css`: 한글 줄바꿈 기본값(R-014), `::selection` · `overflow-wrap` · 새 창 글 링크 ↗(R-016, 빼려면 `class="no-ext"`)
- **테마 구조**(R-035): [`themes/reflo.css`](themes/reflo.css)(Pretendard), [`themes/ledger.css`](themes/ledger.css)(크림·진녹색 초안). `tokens.css` 다음에 불러온다. 기본 화면은 그대로. `a11y_check.py` 가 테마도 검사
- fix: `.ds-input` · `.ds-textarea` · `select` 에 `box-sizing:border-box`, `select` 높이 48px — 전역 reset 이 없는 쪽에서 입력칸이 카드를 넘고 셀렉트가 납작해지던 문제
- [`handoff/`](handoff/) 추가 — 사이트별 적용 순서(리플로 · 가계부). 디자인 작업과 그 배포는 이 세션에서 한다(`CLAUDE.md` 「사이트에 적용할 때」)
### Changed — 검토에서 채택 (2026-11-28, [`research/review.md`](research/review.md) R-009 · R-010 · R-011)
- `--text-tertiary` #8b95a1 → **#5f6a78**. 안내 문장에 쓰면 흰 바탕 대비가 3.0 : 1 이었다 → 5.5 : 1 (R-009)
- `--warm` #c96f4c → **#a8522f**. 글자·흰 글자 바탕 모두 3.1~3.6 : 1 → 5.4 : 1 (R-010). `--viz-4` 는 그대로
- `.ds-btn-pill.primary` 바탕 `--accent` → **`--accent-strong`**, hover 는 `--accent-pressed`. 흰 글자 3.7 : 1 → 5.7 : 1 (R-011)
- `a11y_check.py`: `text-tertiary` 기준을 3.0 → 4.5 로, `text-tertiary/bg` · `warm/surface` · `on-accent/warm` 쌍 추가. 라이트/다크 전 항목 통과
- `tokens.py` · `yeobaek.py` · `scaffold/yeobaek.py` 같이 갱신. 예시 HTML(`index.html` · `examples.html`)에 직접 적힌 옛 색은 아직 그대로
- 근거와 잰 값: [`research/audits/refloworks-2026-11-28-적용기록.md`](research/audits/refloworks-2026-11-28-적용기록.md). 후보 R-012~R-018 은 `대기`
- **조사 기록 폴더** [`research/`](research/) 추가 — 조사를 모아 두고, DS 반영은 검토 후 채택분만
  - [`research/review.md`](research/review.md): 검토 목록. 후보 R-001~R-008 (모두 `대기`). DS 본체는 아직 안 바꿈
  - [`research/ai-tells.md`](research/ai-tells.md): AI 티 체크리스트 조사 자료(화면 V1~V11·문구 C1~C7·신뢰 T1~T6·코드) + `marketing.css` 자체 점검
  - [`research/weekly/`](research/weekly/): 주간 AI 활용 리서치 요약 (매주 월요일 자동 추가)
  - [`research/audits/refloworks-2026-11-27.md`](research/audits/refloworks-2026-11-27.md): refloworks.com 구조·문구 점검
### Added
- **리플로 전체 점검** [`research/audits/refloworks-2026-11-29-전체점검.md`](research/audits/refloworks-2026-11-29-전체점검.md) — 16쪽을 재서 후보별로 사이트 적용 여부 확인, 본체와 사이트 CSS 차이, 새로 보인 것 8가지. 후보 R-041 추가
- [`references.md`](references.md)에 **완성된 작업물을 보는 곳**(Behance · Dribbble · 노트폴리오 · Squarespace) 추가 — 무엇을 볼 때 쓰는지와 주의점
- **진행 중인 사이트 점검** [`research/audits/sites-2026-11-29.md`](research/audits/sites-2026-11-29.md) — 리플로·가계부를 열어 재고, DS에 주는 시사점 5가지. 검토 후보 R-035~R-040 추가(대기), 기존 후보 8개에 근거 덧붙임
- **[`CLAUDE.md`](CLAUDE.md)** — Claude 작업 규칙서. 파일 지도(본체·생성물·조사), 꼭 지킬 것 9가지, 수정 후 점검 순서, 자주 틀리는 것
- **사이트 유형별 커버리지 조사** [`research/site-types.md`](research/site-types.md) — 12개 유형 × 필요한 페이지·부품·레퍼런스, 공통 부품 6묶음. 검토 후보 R-021~R-034 추가(모두 `대기`, 본체는 안 바꿈). [`references.md`](references.md)에 사이트 유형별 1차 레퍼런스 표
- **무드·이미지 레퍼런스 사이트** 3곳(세이비·코스모스·디자인스퍼레이션)을 [`references.md`](references.md)에 추가 — 용도와 "영감만, 색은 토큰으로" 규칙
- **AI 워크플로우 로드맵** [`ai-workflow.md`](ai-workflow.md) 추가 — 피그마 요소 4종(컴포넌트·프로퍼티·베리어블·스타일) ↔ 여백 코드 대응, CLAUDE.md/DESIGN.md·에이전트·Figma MCP·Code Connect 현황, 시스템 기반 프롬프트 체크리스트, QA. roadmap Phase 9로 연결
- **화면 효과 규칙** [`effects.md`](effects.md) 추가 — 리퀴드 로고·리퀴드 글래스·셰이더 그라디언트·3D(React Three Fiber)를 랜딩 히어로에 한 개만 쓰는 예외 규칙, 토큰 색·reduced-motion·정적 대체·라이선스 체크리스트, Claude 요청 문구. ui-dictionary "움직임"·안티패턴과 연결
- fix: 가로 막대 차트 막대가 안 보이던 문제(`.ds-bar-fill` display:block)
- **UI 이름 사전** [`ui-dictionary.md`](ui-dictionary.md) 추가 — 10개 영역(알림과 피드백·로딩·입력 폼·AI 화면·빈 화면·제스처·움직임·이동 구조·다크 패턴·메뉴 아이콘 별명)별 UI 이름 ↔ 여백 DS 클래스 매핑, 고르는 규칙, 여백식 예시 문구. 빈칸은 roadmap "UI 사전 기반 백로그"로
- 고도화 로드맵(Phase 5~8) 완료. 이후는 실제 도구 쓰며 필요분 보강 + (선택) 파이썬 헬퍼·중앙 업데이터

## [1.9.0] — 2026-08-13
### Added
- **마케팅/랜딩 패턴** [`marketing.css`](marketing.css) — 웹 랜딩·브랜드 페이지용(레퍼 서비스 랜딩 "토스 임팩트" 방향에서 추출)
  - 히어로: 은은한 액센트 틴트 배경 블록(`.ds-hero-wrap`) + 중앙 정렬 임팩트(`.ds-hero`, `.ds-hero .accent`)
  - 알약형 CTA `.ds-btn-pill`(primary/ghost, 포커스 링·active 준수)
  - 플로팅 제품 목업 카드 `.ds-shot`, 기능 카드+아이콘칩 `.ds-feature-card`/`.ds-feature-ico`, 마무리 CTA 밴드 `.ds-cta-band`
  - 전부 토큰 기반 → 라이트 기본 + `[data-theme="dark"]` 자동 대응
- 예시: [`marketing-example.html`](marketing-example.html) (라이트/다크 토글 포함)

## [1.8.0] — 2026-08-07
### Added
- **Phase 8(확장·밀도·접근성) 완료**
- 확장 컴포넌트: 세그먼트 컨트롤(`.yb-seg`), 필터바(`.yb-filterbar`), yb 인터랙티브 요소 포커스 링
- `compact` 밀도 옵션(`.yb-compact` — 여백·글자 촘촘)
- **`a11y_check.py`** — tokens.css 색 대비 WCAG 자동점검(라이트/다크). DS 수정 후 회귀 방지
- 접근성 토큰 `--accent-strong`/`--success-strong`/`--warning-strong`/`--danger-strong` (연틴트 위 글자·채운버튼 AA 확보)
### Changed
- `.ds-btn-primary`·`.ds-badge-*`·`.yb-badge-*` 를 `-strong` 토큰으로 → 라이트/다크 **전 항목 WCAG AA 통과**

## [1.7.0] — 2026-08-07
### Added
- **Phase 7(차트 시스템)** — [`charts.js`](charts.js): DS 토큰 쓰는 미니 차트 헬퍼 `window.YB`(`line`/`spark`/`donut`/`bars`). hover 툴팁, 색은 var 토큰이라 라이트/다크·업데이트 자동
- `yeobaek.CHARTS_JS` + `yeobaek.script_tag()` (주입용), `dashboard.css`에 `.yb-chart`/`.yb-tt`
- 스캐폴드에 라인차트·도넛 데모 추가

## [1.6.0] — 2026-08-07
### Added
- **Phase 6(대시보드 키트) 시작** — [`dashboard.css`](dashboard.css): 표준 대시보드 부품 `yb-*`(kpi·panel·table·alert·bars·delta·chip·tabs·badge·legend·empty). `yeobaek.CSS`에 포함(`yeobaek.DASHBOARD`)
- [`scaffold/`](scaffold/) — 복사해서 데이터만 채우는 빈 대시보드(`serve.py` + README). yeobaek import + 다크토글 + HTML내보내기 기본 탑재
- `build_yeobaek.py`가 dashboard.css도 번들에 포함

## [1.5.0] — 2026-08-07
### Added
- **Phase 5(배포/연결) 완료** — 파이썬 도구용 단일 소스 `yeobaek.py`(`build_yeobaek.py`가 css에서 생성) + `update_ds.py`/`DS업데이트.bat`
- `COMPAT` 레이어(레거시 변수명 `--plane/--bg/--panel/--ink…` → 캐논 토큰) + `TOKENS_COMPAT`
### Changed
- 다크 셀렉터를 `.theme-dark, :root[data-theme="dark"]` 로 확장 (toggle 방식 도구 지원)
- 실도구 5종(일통계·트래픽·원가·매출·차단IP)을 `import yeobaek` 로 편입 → DS 수정 시 **`DS업데이트.bat` + 재실행**만으로 전 도구 반영 (도구별 CSS 수동 편집 종료)

## [1.4.0] — 2026-08-06
### Added
- **Phase 4 데이터 시각화** ([`components.css`](components.css)): 확장 KPI(ds-stat), Delta 추세(pos/neg), 가로 막대차트(ds-bars), 범례(ds-legend), 도넛/링(ds-donut), Sparkline·라인/영역 차트 SVG 레시피
- `showcase.html`에 Phase 4 섹션 추가
- 최종 통합 쇼케이스 v1.4 (Foundations + Phase 1~4 한 페이지)

## [1.3.0] — 2026-08-06
### Added
- **Phase 3 데이터·탐색** ([`components.css`](components.css)): Table(정렬·hover·sticky), Tabs, Pagination, Breadcrumb, Nav(사이드바), Chip/Filter, Accordion(details 기반), Avatar, Stepper, Popover
- `showcase.html`에 Phase 2·3 섹션 추가

## [1.2.0] — 2026-08-06
### Added
- **Phase 1 마무리**: DatePicker(date input) 스타일
- **Phase 2 피드백·오버레이** ([`components.css`](components.css)): Banner/Alert(4종), Toast, Modal/Dialog, Tooltip, Spinner, Skeleton, Progress, EmptyState
- **Foundations 보강** ([`foundations.md`](foundations.md)): 상호작용 상태 규칙, 모션 토큰(`--dur-*`,`--ease-*`), z-index 스케일, 데이터 시각화 팔레트(`--viz-1~6`), 아이콘·접근성·breakpoint 기준
- `prefers-reduced-motion` 대응
- 최종 통합 쇼케이스 아트팩트

## [1.1.0] — 2026-08-06
### Added
- **Phase 1 폼·입력 컴포넌트** ([`components.css`](components.css), [`components.md`](components.md)):
  TextInput, Textarea, Select, Search, Checkbox, Radio, Switch + 폼 레이아웃(라벨/도움말/에러)
- 상호작용 상태 규칙: hover / focus / disabled / error 를 모든 폼 요소에 적용
- 토큰 추가: `--shadow-focus-danger` (에러 포커스 링)
- `showcase.html`에 폼 섹션 추가
- 레퍼런스 라이브러리([`references.md`](references.md))·발전 로드맵([`roadmap.md`](roadmap.md)) 추가

## [1.0.1] — 2026-08-06
### Changed
- 기본 폰트를 `Pretendard` → **`Noto Sans KR`**로 변경 (부드럽고 인간적). 폴백: Pretendard → 맑은 고딕.

## [1.0.0] — 2026-08-06
### Added
- Foundations: 색 토큰(라이트/다크), 타이포, 간격(4px 스케일), 둥글기, 그림자
- Components: 버튼(primary/secondary), 카드, 메트릭, 배지, 리스트 행
- `tokens.css`, `tokens.py`, `design-system.md`, `showcase.html`
- GitHub 공개 저장소로 배포: https://github.com/data2102/design-system
