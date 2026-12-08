# 레퍼런스 라이브러리

여백 디자인 시스템을 발전시킬 때 참고하는 실제 디자인 시스템들과, **각각에서 구체적으로 훔칠 것**.
(디자인 시스템은 보통 **Foundations → Components → Patterns** 3층으로 구성된다. 우리는 지금 Foundations + 기본 Components만 있고 Patterns는 비어 있음.)

## 디자인 시스템의 3층 구조

| 층 | 내용 | 우리 상태 |
|---|---|---|
| **Foundations** | 색·타이포·간격·둥글기·그림자·모션·아이콘·접근성 토큰 | 절반 (모션·아이콘·접근성 규칙 없음) |
| **Components** | 버튼·인풋·카드·모달·토스트·테이블 등 재사용 UI | 5개뿐 (버튼·카드·메트릭·배지·리스트) |
| **Patterns** | 로그인·폼 검증·빈 상태·대시보드 레이아웃 등 "조합된 사용법" | 없음 |

## 참고 시스템 & 훔칠 것

| 시스템 | 강점 | 여백 DS가 훔칠 것 | 링크 |
|---|---|---|---|
| **Toss TDS** | 한국어 서비스, 친근한 톤, 큰 숫자 중심 | 마이크로카피 말투, 컬러 역할 최소화, Flat+Compound API 병행 | [toss.tech](https://toss.tech/article/toss-design-system) · [컬러 업데이트](https://toss.tech/article/tds-color-system-update) · [컴포넌트](https://developers-apps-in-toss.toss.im/design/components.html) |
| **Material 3** | 토큰 3계층, 상태 레이어(hover/press 오버레이), elevation | 토큰 계층화, 상호작용 상태(state layer) 규칙, 모션 토큰 | [m3.material.io](https://m3.material.io) |
| **Shopify Polaris** | 컴포넌트 문서 구조가 모범 | 컴포넌트 페이지 틀: 해부(anatomy)→상태→best practices→content | [polaris.shopify.com](https://polaris.shopify.com) |
| **Ant Design** | 엔터프라이즈 폼·테이블·데이터 밀도 | 업무 도구용 폼/테이블 컴포넌트 설계 | [ant.design](https://ant.design/components/overview) |
| **Radix UI / shadcn/ui** | 접근성 headless 패턴, 코드로 바로 가져다 씀 | 키보드/포커스/ARIA 접근성 로직 — 우리 코드 워크플로우에 직결 | [radix-ui.com](https://www.radix-ui.com/primitives) · [ui.shadcn.com](https://ui.shadcn.com) |
| **IBM Carbon** | 데이터 시각화·그리드·토큰 명명 | 차트 팔레트 규칙, 데이터 viz 가이드 | [carbondesignsystem.com](https://carbondesignsystem.com) |
| **GitLab Pajamas / Nord** | 컴포넌트별 usage·접근성 문서 예시 | 모달·토스트 등 개별 컴포넌트 사용 규칙 서술 방식 | [design.gitlab.com](https://design.gitlab.com) · [nordhealth.design](https://nordhealth.design) |

## 사이트 유형별 1차 레퍼런스

여러 종류의 사이트(커머스·예약·커뮤니티·블로그·문서·교육·공공·모바일·금융)를 만들 때 먼저 볼 곳. 유형별 상세와 빈칸은 [`research/site-types.md`](research/site-types.md).

| 디자인 시스템 | 잘 맞는 유형 |
|---|---|
| [TDS Mobile](https://tossmini-docs.toss.im/tds-mobile/) | 금융 · 모바일 — 여백의 뿌리와 같은 결 |
| [SEED Design](https://seed-design.io) (당근) | 모바일 · 커뮤니티 · 커머스, 한국어 |
| [KRDS](https://www.krds.go.kr) (범정부) | 공공 · 한국어 폼 · KWCAG |
| [GOV.UK Design System](https://design-system.service.gov.uk) | 폼 흐름(오류 요약 · 답변 확인 · 완료) |
| [USWDS](https://designsystem.digital.gov) | 기관 식별, 단계·절차 |
| [Primer Brand](https://primer.style/brand/) | 블로그 · 브랜드 쇼케이스 |
| [Nextra](https://nextra.site/docs) · [Vercel Geist](https://vercel.com/geist/snippet) | 문서 |
| [Baymard Institute](https://baymard.com) | 커머스 · 예약 UX 근거 |
| [Material 3](https://m3.material.io) · [Apple HIG](https://developer.apple.com/design/human-interface-guidelines) | 모바일 동작·상태 |

여러 DS를 한꺼번에 비교: [Component Gallery](https://component.gallery)(부품 60종 × DS 95개) · [Design Systems Surf](https://designsystems.surf)

## 무드·이미지 레퍼런스 사이트 (시안 영감용)

UI 규칙이 아니라 **분위기·이미지·색 조합**을 찾을 때. 핀터레스트에서 비슷한 이미지만 계속 나올 때 쓴다.

| 사이트 | 잘하는 것 | 여백 DS에서 쓰는 곳 |
|---|---|---|
| **세이비** [Savee](https://savee.com) | 큐레이션된 감각적인 이미지 탐색·저장 | 랜딩 히어로·발표 자료의 무드 잡기 |
| **코스모스** [Cosmos](https://www.cosmos.so) | 한 이미지에서 비슷한 무드로 넓혀 가기, 무드보드 | 방향을 하나 정한 뒤 변주 찾기 |
| **디자인스퍼레이션** [Designspiration](https://www.designspiration.com) | **색상별 검색**(색 여러 개 조합) | 차트·마케팅에 쓸 색 조합 참고 |

**완성된 작업물을 보는 곳** (포트폴리오 플랫폼 — 출처: [디자이너가 선호하는 포트폴리오 사이트 TOP 4](https://m.blog.naver.com/qortmdgms/223734000815))

| 사이트 | 잘하는 것 | 여백 DS에서 쓰는 곳 |
|---|---|---|
| [Behance](https://www.behance.net/) | 프로젝트 단위로 과정·설명까지 정리된 작업 (UI/UX 사례 연구가 많음) | 화면 하나가 아니라 **흐름 전체**(가계부 앱, 사업자 사이트)를 어떻게 풀었는지 볼 때 |
| [Dribbble](https://dribbble.com/) | 짧고 감각적인 화면 한 장 (대시보드·모바일 앱·랜딩 검색) | 부품 하나의 마감(카드, 내역 목록, 금액 입력) 참고. 실제 서비스가 아닌 "보여주기용"이 많으니 사용성은 따로 판단 |
| [노트폴리오](https://notefolio.net/) | 한국 디자이너 작업 — 한글 타이포·국내 서비스 감각 | 한글이 들어간 화면의 글자 크기·줄 간격·말투 참고 |
| [Squarespace](https://squarespace.com/) | 포트폴리오 겸 개인 사이트 템플릿 | 리플로 같은 1인 사업자 사이트의 구성(소개 → 작업 → 문의) 참고 |

쓸 때 규칙
- 여기서 찾은 건 **영감**이다. 실제 화면의 색은 항상 `tokens.css` 토큰으로 옮긴다(HEX 하드코딩 금지, 대비는 `a11y_check.py`).
- 색 조합을 새 토큰으로 들이고 싶으면 바로 바꾸지 말고 [`research/review.md`](research/review.md)에 후보로 올려 검토한다.
- 이미지를 그대로 가져다 쓰지 않는다(저작권). 무드·구도·색만 참고.
- 업무 도구·대시보드엔 무드 이미지가 필요 없다 — 랜딩·브랜드·발표용.

## AI 디자인 도구(스킬) — 쓸지 말지

「AI 티 나는 화면」을 줄여 준다는 Claude 플러그인·스킬들. 출처: 「클로드 플러그인·스킬, 내 일에 맞는 것부터 깔기 — 12개 설치 명령」(사용자가 보낸 노션 캡처, 2026-11-30). 별 수는 그 글에 적힌 값.

| 도구 | 하는 일 | 여백 DS 판단 |
|---|---|---|
| [Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0) | 다듬기·리뷰 명령 + AI 티 검사(`detect`) | **규칙 목록만 이미 씀**(11/27, `research/ai-tells.md` · 리플로 적용기록). 검사기는 실행 파일을 내려받는 구조라 돌리지 않음 — 우리 검사는 `ux_check.js` · `a11y_check.py` |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT) | UI 스타일 80개·팔레트 194개를 골라 붙여 줌 | **쓰지 않음.** 디자인 시스템을 새로 정해 주는 도구라 이미 있는 여백과 부딪힌다 |
| [Taste](https://github.com/Leonxlnx/taste-skill) (MIT) | 업종별로 팔레트·글꼴·히어로 배치를 「뽑아」 랜딩을 새로 만들고, 헤드리스 Chrome 으로 점검한 뒤 실패가 남으면 끝내지 못하게 막음(Stop 훅) | **도구는 쓰지 않음** — 색·글꼴을 자기가 정하고 프로젝트에 파일을 복사한다. **점검 항목은 참고**: 빈 그림 칸, 열 정렬 어긋남, 섹션 높이 편차, 자리 표시 글, 지어낸 주소, 느린 망에서 빈 이미지 → R-017 |

나머지(Superpowers, Karpathy Skills, GStack, 문서·영상·기억 도구)는 디자인 시스템과 관계없음. Karpathy 4원칙은 리플로 「함께 지키는 규칙」 20번에 이미 들어가 있다.

### 2차 판단 (2026-12-08) — 「Claude에 붙이는 무료 레포 10개」 · Juice-1

출처: 사용자가 보낸 인스타 캡처 두 장(무료 레포 10개 목록, Juice-1 소개). 글에 링크가 없어 저장소는 이름으로 찾았다 — 같은 이름이 여럿인 것(Humanizer · Ponytail · book-to-skill)은 가장 널리 쓰이는 원본으로 봤고, 글쓴이가 가리킨 것과 같은지는 **확인 못 함**. 모두 README 기준이고 코드는 열어 보지 않았다.

| 도구 | 하는 일 | 여백 판단 |
|---|---|---|
| [unslop](https://github.com/heydamir/unslop) (CC BY 4.0) | AI 티 나는 화면 진단 → 여러 번에 나눠 고침 | **규칙만 이미 씀**(11/28, `research/ai-tells.md`). 플러그인은 설치하지 않음 — 브라우저·ffmpeg를 내려받고, 그림 생성에 바깥 유료 서비스를 쓴다 |
| [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT) | 스타일·색·글꼴 자료집 + 디자인 시스템 추천 | **여백에는 쓰지 않음**(위 1차와 같음). 프로젝트에서 「자료집으로 찾아보기만」 하는 것은 괜찮다 — 그 프로젝트의 정해진 방향과 여백 뼈대를 덮어쓰지 않는 조건 |
| [Diagram Design](https://github.com/cathrynlavery/diagram-design) (MIT) | 말로 설명하면 HTML·SVG 도표 | **필요할 때만**(블로그·인스타 설명 그림). 쓸 때 색은 토큰으로 바꾸고, 바깥 글꼴 불러오기(Google Fonts)는 끈다. 화면 부품이 아니라 DS에 넣지 않음 |
| [Humanizer](https://github.com/blader/humanizer) (MIT) | AI 글 패턴 26개를 찾아 다시 씀 | **쓰지 않음 — 영어 전용.** 한국어 글은 우리 말투 규칙(`design-system.md` §말투)과 `research/ai-tells.md` C1~C7로 본다(보강 후보 R-008) |
| [Last 30 Days](https://github.com/mvanhorn/last30days-skill) (MIT) | 최근 30일 SNS 글 모아 요약 | 관계없음. 바깥 전송·키가 많다 |
| [Scrapling](https://github.com/D4Vinci/Scrapling) (BSD-3) | 봇 차단을 우회하는 수집기 | **쓰지 않음.** 차단 우회는 사이트 약관과 부딪힌다. 레퍼런스는 직접 열어 찍는다 |
| [book-to-skill](https://github.com/virgiliojr94/book-to-skill) (MIT) | 책·문서를 스킬로 변환 | 관계없음 |
| [Ponytail](https://github.com/DietrichGebert/ponytail) (MIT) | 새 코드보다 있는 코드·기본 기능 먼저 | 관계없음. 생각은 이미 같다 — 「새 부품 전에 기존 부품을 넓혀 쓸 수 있는지」(CLAUDE.md 5번) |
| [Caveman](https://github.com/JuliusBrussee/caveman) (Apache-2.0) | 답을 줄여 토큰 아끼기 → 지금은 상업 제품 | **쓰지 않음.** 기본으로 사용 기록을 보내고, 짧은 말투는 「말하듯」 규칙과 맞지 않는다 |
| [Superpowers](https://github.com/obra/superpowers) (MIT) | 계획 → 테스트 → 리뷰 개발 순서 | 관계없음(1차와 같음) |
| Juice-1 ([tryjuice.ai](https://tryjuice.ai)) — 상용 | 글로 쓴 요청 → HTML 화면 생성 | **쓰지 않음.** 요청과 참고 그림을 그쪽 서버에 보내 지울 때까지 보관하고, 그림은 공개 주소가 된다 — 회사·의뢰인 자료를 넣을 수 없다. 「AI 티 없는 결과 92%」는 자사 채점 모델로 잰 숫자라 외부 검증 없음. 약관·가격·학습 사용 여부 **확인 못 함**. 써 본다면 가상의 요청으로 비교만, 사용자가 정한 뒤 |

정리: 이번 목록에서 **새로 설치할 것은 없다.** 여백이 가져올 것은 이미 가져왔다(unslop 규칙 → ai-tells). 이 판단은 여백을 쓰는 모든 프로젝트에 같이 적용한다(`handoff/README.md` 공통 규칙 6).

## 학습용 메타 자료

- DS 자동화 커리큘럼(Claude Code × Figma MCP) — 패스트캠퍼스 교육과정 소개서 · 같은 강사 영상 [클로드 코드 + 피그마로 일관된 디자인](https://youtu.be/cSx1GCgoCrU) → 우리 로드맵은 [`ai-workflow.md`](ai-workflow.md)
- 화면 효과 오픈소스 4종 고르기 — [HANIEE_IM 가이드](https://hani.nioh.cloud/guides/claude-code-site-effects) → 우리 규칙은 [`effects.md`](effects.md)
- UI 이름 사전(영역 분류의 기준) — [우디디자인랩 UI 미니 사전](https://woodydesignlab.com/ui/dict) → 우리 매핑은 [`ui-dictionary.md`](ui-dictionary.md)

- 디자인 시스템 해부 개념 — [The Design System Guide](https://thedesignsystem.guide/foundations)
- 컴포넌트/접근성 체크리스트 — [designsystemchecklist.com](https://www.designsystemchecklist.com)
- 스터디할 실제 시스템 모음 — [UXPin: 15 best design systems](https://www.uxpin.com/studio/blog/best-design-system-examples/)

## 조사에서 얻은 핵심 원칙

1. **컴포넌트 문서에는 "해부도(anatomy)"를 넣는다** — 어느 부분이 어느 토큰의 영향을 받는지 명시하면 구현 모호함이 사라짐.
2. **디자이너·개발자 둘 다 1급 독자**로 다룬다 — 사용 가이드 + 코드 구현을 같은 페이지에.
3. **베이스라인 컴포넌트 세트**: Button, Input, Select, Card, Modal, Table/List, Tabs, Toast, EmptyState. (우리는 이 중 Card만 있음)
4. **큰 시스템도 라이브러리는 ~8개**(tokens, components, icons, docs, patterns, illustrations, themes)로 나뉜다 — 우리는 아직 하나로 충분.
