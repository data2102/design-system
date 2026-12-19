# CLAUDE.md — 여백 DS 작업 규칙

이 저장소는 **여백(Yeobaek) 디자인 시스템**의 원본이다. 여러 도구·대시보드·사이트가 여기 파일을 가져다 쓰므로, 여기서의 작은 변경이 모든 화면에 퍼진다. 그래서 "빨리 고치기"보다 "일관성 지키기"가 먼저다.

**답은 무조건 한국어로.** 사용자에게 하는 말(대화 답, 진행 보고, 파일과 함께 보내는 설명, 질문)은 처음부터 끝까지 한국어로 쓴다. 영어 문장을 섞지 않는다 — 코드·파일 이름·명령어만 원래대로 둔다. 긴 작업 뒤 마지막 보고에서 영어로 바뀐 적이 두 번 있었다(2026-11-30, 12-01 사용자 지적). 보내기 전에 한 번 더 본다.

철학 한 줄: 정보를 더하는 게 아니라 빼는 것이 디자인이다. 원칙 5개와 말투는 [`design-system.md`](design-system.md).

## 파일 지도

| 종류 | 파일 | 고쳐도 되나 |
|---|---|---|
| **본체(원본)** | `tokens.css` `components.css` `dashboard.css` `marketing.css` `charts.js` | 검토에서 채택된 것, 또는 사용자가 직접 요청한 것만 |
| **본체(문서)** | `design-system.md` `foundations.md` `components.md` | 위와 같음 |
| **생성물** | `yeobaek.py` `scaffold/yeobaek.py` `catalog.html`(← `catalog/build.js`) | **직접 편집 금지** — `build_yeobaek.py`가 만든다 |
| **손으로 맞추는 사본** | `tokens.py` | `tokens.css` 값을 바꾸면 같이 바꾼다 |
| **테마** | `themes/*.css` | 뼈대(간격·모서리·글자 단계)는 건드리지 않고 색·글꼴 변수만. 고친 뒤 `a11y_check.py` 통과 |
| **넘기는 안내서** | `handoff/` | 본체가 바뀌면 같이 고친다. 사이트 적용은 각 사이트 세션에서 |
| **가이드** | `ui-dictionary.md` `effects.md` `image-style.md` `ai-workflow.md` `references.md` `roadmap.md` | 자유롭게 보강 |
| **도구** | `point/point.js`(가리키기 — 눌러서 고칠 곳 알려 주기) | 자유롭게 보강. 이름표는 `ui-dictionary.md` 말로. 쓰는 법 `point/README.md` |
| **자료함** | `collect/`(인스타·블로그에서 본 디자인 정보 모으기 — 아티팩트 저장소에 쌓임) | 자유롭게 보강. "자료함 정리해 줘"면 `collect/README.md` 순서대로 |
| **모음 원본** | `catalog/items.json` `catalog/snippets/` | 자유롭게 보강. 고친 뒤 `node catalog/build.js`. 쓰는 법 `catalog/README.md` |
| **틀** | `templates/` | 자유롭게 보강. 값은 토큰으로만. 쓰는 법은 `image-style.md` §7 |
| **조사(검토 전)** | `research/` | 자유롭게 추가. DS 규칙이 아님 |
| **예시·소개 화면** | `work.html`(만든 것 — 외주 손님용) `index.html` `examples.html` `showcase.html` `marketing-example.html` `여백-디자인시스템-*.html` | 날짜 붙은 파일은 보관본이라 건드리지 않는다 |

## 꼭 지킬 것

1. **색·간격·둥글기는 토큰으로만.** CSS와 예시 화면에 HEX나 임의 px를 직접 쓰지 않는다. 필요한 값이 토큰에 없으면 토큰을 먼저 제안한다. 이유: 하드코딩된 값은 다크 테마와 이후 토큰 변경을 따라오지 못한다.
2. **조사 내용은 `research/`에, 본체 반영은 검토 뒤에.** 새로 알게 된 것은 `research/`에 기록하고 [`research/review.md`](research/review.md)에 후보(`대기`)로 올린다. 사용자와 검토해 `채택`된 것만 본체를 고친다. 한 번에 1~3개. 이유: 검토 없이 계속 들어가면 시스템이 섞여 일관성이 깨진다.
3. **본체를 고친 뒤 항상 이 순서로 돌린다.**
   ```bash
   python3 a11y_check.py          # 라이트/다크 대비 — 전부 통과해야 함
   python3 build_yeobaek.py       # yeobaek.py 재생성
   cp yeobaek.py scaffold/yeobaek.py
   ```
   `tokens.css` 값을 바꿨으면 `tokens.py`도 같은 값으로 맞춘다.
4. **변경은 `CHANGELOG.md`의 `[Unreleased]`에 적는다.** 컴포넌트 추가·규칙 보강은 minor, 기존 화면에 영향을 주는 토큰 값 변경은 major 후보다(`roadmap.md` 버전 규칙).
5. **새 컴포넌트는 정해진 틀로.** 해부 → variants → states → 접근성 → 마이크로카피 → 코드(`components.css` + `components.md` + `showcase.html`). 만들기 전에 [`ui-dictionary.md`](ui-dictionary.md)와 `research/site-types.md` §12에서 기존 부품을 넓혀 쓸 수 있는지 먼저 본다.
6. **이름 규칙.** 토큰 `역할-단계`(`text-secondary`, `sp-4`), 컴포넌트 `ds-이름` / 변형 `ds-이름-변형`, 대시보드 키트 `yb-이름`, 상태 `is-상태` 또는 `.on`.
7. **접근성 최소선.** 글자 대비 4.5:1, 포커스 링(`--shadow-focus`)은 지우지 않는다, 누르는 영역 44px, 색만으로 상태를 전달하지 않는다, 움직임은 `prefers-reduced-motion`에서 멈춘다.
8. **말투.** "저장했어요"처럼 말하듯. 느낌표·"성공적으로"·"간단히" 금지. 버튼은 동사로 시작, 1~3단어. 빈 화면은 사과 말고 초대.
9. **하지 않는 것.** 장식용 그라데이션·글로우·색 그림자·이유 없는 애니메이션, 이모지와 아웃라인 아이콘 혼용, 한 화면에 채운 파란 버튼 여러 개, 다크 패턴(`ui-dictionary.md` §9). 화면 효과는 랜딩 히어로에 하나만(`effects.md`).

## 자주 틀리는 것 (실제로 났던 실수)

실수가 반복되면 여기에 한 줄 추가한다.

- **`<span>`에 width/height가 안 먹는다.** 막대·트랙처럼 크기가 필요한 인라인 요소는 CSS에서 `display:block`을 준다(가로 막대 차트가 안 보였던 원인).
- **`.ds-hero`가 두 군데 있다.** `tokens.css`(카드의 큰 숫자)와 `marketing.css`(랜딩 히어로)가 같은 이름을 쓴다. 두 파일을 한 페이지에 같이 불러오면 큰 숫자가 가운데 정렬된다. 새 클래스 이름을 지을 때 `grep`으로 중복부터 확인한다.
- **사이트에서 온 이름이 본체와 겹친다.** 리플로의 `.ds-search` · `.ds-chip`은 `components.css`에 이미 다른 모양으로 있었다. 사이트에서 부품을 들여올 때 이름 중복을 먼저 `grep`하고, `ds-` 접두사를 붙인다.
- **부품이 전역 reset에 기댄다.** `width:100%` + padding인 부품은 `box-sizing:border-box`를 스스로 가져야 한다(입력칸이 카드를 넘쳤던 원인).
- **`scaffold/yeobaek.py`를 빼먹는다.** `build_yeobaek.py`는 루트 파일만 만든다. 사본 복사까지가 한 세트다.
- **연한 원색 위에 흰 글자.** `--accent`·`--warm` 같은 밝은 원색은 글자 바탕으로 쓰면 대비가 부족하다. 글자를 얹는 채운 버튼은 `--accent-strong` 등 `-strong` 토큰을 쓴다.
- **예시 HTML 속 옛 색.** `index.html`·`examples.html`에는 스타일이 직접 들어 있어 토큰을 바꿔도 자동으로 안 따라온다. 토큰 값을 바꿨으면 예시 화면에 옛 값이 남았는지 `grep`한다.
- **확인 못 한 것을 사실처럼 쓰기.** 조사 문서에서 열어 보지 못한 출처·숫자는 "확인 못 함"이라고 적는다. 원문은 복붙하지 않고 내 말로 요약하고 링크를 붙인다.

## 화면을 만들어 달라는 요청을 받으면

- 테마를 먼저 정한다: 업무 도구·보고서·랜딩은 라이트, 모니터링·자동화 콘솔은 다크(`.theme-dark`).
- 있는 컴포넌트로 조립한다. 없으면 "DS에 먼저 추가할까요?"를 묻고, 임시로 만들 땐 토큰만 써서 만든다.
- 다 만든 뒤 스스로 점검: HEX 하드코딩 없음 · primary 버튼 하나 · 포커스 링 살아 있음 · 말투 규칙 · AI 티 체크리스트(`research/ai-tells.md`).

## 사이트에 적용할 때

디자인 작업은 **이 세션에서** 한다(2026-11-29 사용자 결정). DS 본체를 올리는 것과 사이트에 입히는 것을 한곳에서 해서, 두 세션이 같은 파일을 따로 고치다 엇갈리는 일을 막는다. 순서는 [`handoff/`](handoff/) 안내서.

**리플로 (refloworks.com)**
- 원본은 `data2102/claudesetting`의 `docs/사이트/`, 배포 저장소는 `data2102/reflo_site`. **원본을 고친다** — 배포 저장소를 직접 고치면 다음 배포 때 덮어써진다.
- 이 세션이 맡는 것: `tokens.css` · `marketing.css` · `tools/tools.css`와 쪽의 모양(배치·색·글꼴·여백). 글·양식·콘텐츠·방향은 리플로 세션의 일이다 — 고칠 것이 보이면 고치지 않고 사용자에게 말한다.
- 일하기 전에 `claudesetting`의 `CLAUDE.md` · `PROGRESS.md` · `docs/함께-지키는-규칙.md` · `docs/디자인-시스템.md`를 읽고 그 규칙을 따른다(위 메뉴·맨 아래는 `apply_frame.py`로만, 첫 화면 머리의 검색 확인 태그 두 줄은 지우지 않기 등).
- 고치기 전에 두 저장소의 **최신을 먼저 받아 온다.** 리플로 세션도 글·양식을 고칠 때 같은 파일을 만진다.
- 배포: 무엇이 바뀌는지 먼저 보여 주고(`python3 tools/site-build/deploy_site.py`), 사용자가 「배포하자」고 한 뒤에 `--push`. 배포 저장소는 공개라 커밋 메시지에 회사·개인 이야기를 쓰지 않는다. 배포 전 `ux_check.js` · `link_check.py`.
- 디자인을 고쳤으면 `claudesetting`의 `docs/디자인-시스템.md`와 `PROGRESS.md`에도 남긴다.

**가계부** — `data2102/idea`의 `gagyebu/` (React + Vite, `main`에 올리면 Vercel이 배포).
- 일을 나눈다(2026-11-30 사용자 결정): **디자인**(`src/styles.css`, 화면 모양)은 이 세션, **기능**은 가계부 세션. 규칙과 변수 표는 `gagyebu/CLAUDE.md`.
- 고치기 전에 `main`의 최신을 받아 온다(기능 세션이 하루에도 여러 번 올린다). `main`에는 사용자가 「합치자」고 한 뒤에 올린다.
- 가계부의 얼굴(먹색 + 딥그린)은 가계부 것이다. 여백 DS 본체 CSS를 갈아 끼우지 않고, 뼈대(글자 단계·모서리·누르는 자리·대비)만 맞춘다.

사이트에서 먼저 고쳐 본 것은 `research/review.md`에 후보로 돌아온다.

**실험실(로컬) 세션과 주고받기** — 클라우드 → 실험실은 `send_message`, 실험실 → 클라우드는 우편함 PR(#10, `lab/mailbox`, 합치지 않음)에 댓글. 새 클라우드 세션은 이 PR부터 구독한다. 규칙은 [`handoff/sessions.md`](handoff/sessions.md). R 번호는 클라우드 세션이 매긴다(실험실과 겹친 적 있음: R-062).

## Git

- 본체 변경과 조사·문서 추가는 가능하면 커밋을 나눈다.
- main에는 사용자가 요청할 때만 올린다. 올리기 전에 main의 새 커밋을 먼저 합친다(다른 세션이 `research/`와 토큰을 고치고 있을 수 있다).
