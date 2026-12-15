# 보여 주고 고르게 하는 DS — 레퍼런스 조사 (2026-12-15)

> 조사(검토 전). DS 규칙이 아니다. 하위 조사 셋을 내 말로 묶었다.
> 표시: 직접 연 곳은 그냥 적고, 검색 결과 요약으로만 본 것은 **[검색]**, 열지 못한 것은 **확인 못 함**.
> 배경: `work.html`(만든 것)과 `catalog.html`(고를 수 있는 것)을 시험으로 만든 뒤, 앞으로 어떻게 키울지 정하기 전에 남들이 어떻게 하는지 본다. 사용자 방향은 `roadmap.md` 「장기 방향」.

## 1. 공개 DS 사이트는 어떻게 보여 주나

본 곳: 당근 SEED, 토스 TDS Mobile, KRDS, GOV.UK, GitHub Primer(+Brand), IBM Carbon, Atlassian(일부), Shopify Polaris(목차만).
확인 못 함: Material 3(내용이 안 읽힘), 카카오·배민(공식 공개 사이트 못 찾음), 네이버(못 찾아봄).

| 곳 | 눈여겨볼 것 |
|---|---|
| [SEED](https://seed-design.io) | 부품 쪽 안에 「Action Button과 Chip은 어떻게 다른가」 칸. 고를 때 바로 쓸모 있다 |
| [TDS Mobile](https://tossmini-docs.toss.im/tds-mobile/) | 부품마다 짧은 접근성 표. 말투가 우리처럼 「~해요」 |
| [KRDS](https://www.krds.go.kr/html/site/component/component_summary.html) | 부품 37개를 카드(한글명·영문명·한 줄·분류 꼬리표) + 검색 + 유형 거르개로. **지금 `catalog.html`과 가장 비슷하다.** 보는 사람별 입구, 서비스 패턴은 필수/권장/우수 3단계 |
| [GOV.UK](https://design-system.service.gov.uk/patterns/) | 부품 쪽에 「쓰지 말 때」와 오류 문구 예시. 패턴을 「~를 묻기 / ~하도록 돕기 / 쪽」처럼 동사로 나눈다 |
| [Primer](https://primer.style/) | 첫 쪽에서 제품 화면용(Product)과 마케팅용(Brand) 입구를 나눈다. Brand에는 Hero·Pricing·FAQ 같은 홈페이지 블록이 부품으로 있다 — 우리 부품/블록 구분과 같은 구조 |
| [Carbon](https://carbondesignsystem.com/components/button/usage/) | 부품 쪽 맨 위에 「Stable · 마지막 수정일」 한 줄. 「부품은 가져다 쓰는 것, 패턴은 여러 방법이 있는 모범 답안」 |
| [Atlassian](https://atlassian.design/components/button/examples) | 부품마다 변경 기록 탭, 옛 부품에 「지원 중단」 표시 |

**거의 모두가 가진 뼈대**
- 메뉴: 시작하기 → 기초(색·글자·토큰) → 부품 → 패턴, 여기에 소식.
- 부품 한 쪽: 살아 있는 예시 → 변형 → 상태 → 쓸 때/쓰지 말 때 → 접근성 → 코드. (CLAUDE.md의 컴포넌트 틀과 거의 같다.)
- 부품보다 큰 단위는 **하려는 일**로 이름 붙인다(로그인, 신청, 문의 받기).
- 최근 바뀐 것을 어딘가에 보여 준다(버전, 새소식).

**우리 규모에선 과한 것**: 부품별 변경 기록 탭, 구현별 상태 표, 기여·커뮤니티·공개 로드맵 메뉴, 프레임워크별 코드 탭, 마이그레이션 안내.

## 2. 블록 라이브러리와 홈페이지 빌더는 어떻게 고르게 하나

| 곳 | 눈여겨볼 것 |
|---|---|
| [Relume](https://www.relume.ai/resources/docs/building-a-sitemap-with-ai) | **사이트맵 먼저.** 쪽 목록과 쪽마다 쌓을 섹션 이름을 먼저 정하고, 그다음 와이어프레임, 그다음 스타일. 공통 섹션은 한 곳을 고치면 모든 쪽이 바뀐다. 사이트맵 대안을 여럿 만들어 비교한다 |
| [Relume 스타일 가이드](https://www.relume.ai/style-guide) | 브랜드 색·글꼴을 넣으면 같은 홈 화면 위에 미리 입혀 보여 준다. 손님 승인용 시안을 빨리 내는 용도 |
| [Relume 부품](https://www.relume.ai/components) | 마케팅 갈래 30개 남짓(Navbar, Hero, Feature, CTA, Contact, Pricing, FAQ, Testimonial, Logo, Team, Stats, Timeline…). 변형은 「Banner 1~9」처럼 번호 |
| [Untitled UI](https://www.untitledui.com/react/components) | 갈래마다 변형 12~44개. 블록과 별도로 「쪽 예시」 묶음 |
| [shadcn/ui blocks](https://ui.shadcn.com/blocks) | 블록마다 미리보기/코드 전환, 설치 한 줄. 앱 화면 위주 |
| [Webflow](https://webflow.com/templates) · [Framer](https://www.framer.com/marketplace/templates/) | 템플릿은 **업종**으로 나눈다(Agency, Legal, Restaurants…) |
| [크리에이터링크](https://www.creatorlink.net/template) · [식스샵](https://www.sixshop.com/) · [윅스](https://ko.wix.com/website/templates) | 템플릿은 업종으로 고르고, 그 안에서 블록(섹션)을 더한다 |
| 아임웹 | 사이트는 403(확인 못 함). [검색] 크몽에서 파는 아임웹용 섹션 묶음은 업종이 아니라 **역할**로 16종(위 메뉴, 첫 화면, 문제 제기, 해결책, 서비스, 포트폴리오, 성과, 진행 과정, 가격, 후기, 고객사, FAQ, 문의, 맨 아래…) |

확인 못 함: Tailwind Plus 블록 목록(로그인 화면), Flowbite(403·429). Tailwind Plus 가격은 [검색]만.

**정리**: 블록은 **역할**로 나누고, 업종은 블록이 아니라 **쪽 예시**에 붙인다. 변형은 번호로 부른다.

## 3. 에이전시는 DS를 손님에게 어떻게 쓰나

- [Clearleft — 패턴 포트폴리오](https://clearleft.com/thinking/on-pattern-portfolios): 가장 중요한 납품물이 「부품 모음(재료) + 조립한 쪽 예시(조리법)」. 손님이 에이전시 없이도 새 쪽을 만들 수 있고, 쪽마다 새로 만드는 비용이 준다.
- [thoughtbot — 넘기는 문서](https://thoughtbot.com/blog/leaving-clients-with-more-than-a-figma-file-a-guide-to-design-system-handoff-documentation): 디자이너용(언제 쓰나·바꿔도 되는 것·접근성) / 개발자용(새 부품 더하는 절차) / 모두용(원칙·말투·**누가 얼마나 자주 갱신하나**).
- [Studio C 유지보수 요금제](https://www.studio-c.co/services/website-maintenance-plans): 중간 요금제에 「새 쪽 월 1개 — **기존 디자인 시스템으로**」를 넣는다. 상위 요금제에 연 2회 디자인 손질, 연 1회 점검. 한도를 넘으면 시간 단위.
- 국내 [검색]: 크몽 유지보수 상품은 「디자인 전면 변경은 범위 밖, 별도 견적」, 건수 세는 기준(한 번에 보낸 여러 항목 = 1건, 남은 건수는 이월 없음)을 적어 둔다.
- 국내에서 DS를 납품물로 공개한 에이전시는 찾지 못했다(확인 못 함). 대부분 로고·색·글꼴 BI 가이드 PDF 수준 [검색].

남의 요금은 견적 근거로 쓰지 않는다(확인 안 된 값이 섞여 있다).

## 4. 레퍼런스를 모으고 본체로 올리는 흐름

**모으는 서비스의 분류 축** — [Mobbin](https://mobbin.com): 플랫폼 · 단위(화면/흐름) · UI 패턴 · 웹사이트 구간 · 업종. [Refero 데이터 구조](https://doc.refero.design/mcp/data-model): 화면 종류 · UX 패턴 · UI 요소 · 색 · 글꼴, 흐름은 따로. [Are.na](https://help.are.na/docs/getting-started/channels): 분류 없이 채널·블록, 한 블록이 여러 채널에. 국내 [유아이볼](https://brunch.co.kr/@uibowl/100): 카테고리 · UI 패턴 · 서비스 색. (Land-book · Lapa Ninja · Page Flows는 403으로 확인 못 함.)

**검토 모델**
- [GOV.UK 기준](https://design-system.service.gov.uk/community/contribution-criteria/): 제안 단계는 **쓸모**(여러 곳에서 쓰인 증거)와 **유일함**(기존 것과 안 겹침). 제안 단계에선 디자인·코드를 미리 만들지 않는다. [상태](https://design-system.service.gov.uk/community/component-lifecycle-statuses/)는 Trial → Stable(시험 6개월 동안 문제가 없으면).
- [Brad Frost 10단계](https://bradfrost.com/blog/post/a-design-system-governance-process/): 핵심은 「한 제품용 일회성인가?」 — 그렇다면 시스템에 넣지 않고 그 제품에 둔다.
- Nathan Curtis, Polaris [검색]: 기여를 작은 보강(변형·버그)과 큰 보강(새 부품)으로 나눈다. 큰 것만 무거운 절차.
- RFC 방식(USWDS, Lit 등): 제안마다 책임자 칸과 단계 칸.

**저작권·약관 (법률 조언 아님)**
- [Mobbin 약관](https://mobbin.com/terms): 캡처의 권리는 원래 회사에, 다른 곳에 모아 다시 올리는 것은 금지.
- 국내는 공정이용(저작권법 제35조의5)으로 쓰더라도 출처 표시(제37조)는 남는다는 해설이 있다. 화면 캡처만 다룬 판례는 확인 못 함.
- 실무: 공개 저장소에는 **링크 + 내 말로 쓴 분석 + 필요하면 토큰으로 다시 그린 와이어프레임**. 원본 캡처는 비공개 보관.

## 5. 우리에게 맞춘 정리

지금 가진 것과 견주면 이렇다.

| 이미 있음 | 남들과 비교 |
|---|---|
| `work.html` + `catalog.html` 두 쪽 | 입구 둘(보기 / 고르기)은 Primer·KRDS와 같은 방향. 맞게 가고 있다 |
| 카드 + 칩 거르개 + 검색 | KRDS와 같은 구조. 카드에 「쓰기 좋은 때」를 더 분명히 하면 된다 |
| 블록 10개(역할 이름) | 역할로 나눈 것은 맞다. 신뢰(후기·고객사 로고)·가격·연락 양식이 비어 있다 |
| 참고 H-01~07 → R → 채택 | 「시험」 단계와 올리는 기준, 보관 규칙이 없다 |
| 업종별 쪽 예시 | 없다. 손님은 조립된 결과를 봐야 상상한다(Clearleft) |

**후보 (번호는 논의 뒤 `review.md`에 붙인다)**
1. **블록 번호와 변형** — 「작업 사례-2: 사진이 많을 때」처럼 번호 + 한 줄 + 쓰기 좋은 때. 블록마다 변형 2~4개까지만.
2. **블록 넓히기** — 우선: 손님 후기, 고객사 로고, 가격·견적 안내, 연락 양식. 나중: 팀, 소식, 비교표, 연혁.
3. **업종 쪽 예시** — 블록을 조립한 완성 쪽을 업종별로(예: 제조·B2B, 개인 서비스, 매장). 하나에 블록 5~6개.
4. **사이트맵 먼저** — 손님과 쪽 목록 + 쪽마다 블록 이름부터 합의하는 한 장(`homepage-kit` 단계에 넣기). 같은 쪽을 테마 2~3벌로 나란히.
5. **카드 위 상태 한 줄** — 채택/시험/참고 + 마지막 수정일. 「새로 바뀐 것」은 `CHANGELOG.md`를 보여 준다.
6. **검토 흐름 보강** — H→R 기준(서로 다른 출처 2곳 이상 · 기존 부품으로 안 되는 이유 · 일회성 아님), R과 채택 사이 「시험」(사이트 한 곳 4~8주 + 두 번째로 쓸 곳), 작은 보강/큰 보강 구분, 보관 규칙(H 6개월, R 3번 대기), 태그 6축(플랫폼·단위·화면 종류·패턴·업종·시각).
7. **외주 쓰임새 문서** — 유지보수 안에서 「새 쪽은 모음의 블록으로」, 요청은 「블록 번호 + 바꿀 내용」으로 받기, 계약 끝에 넘길 묶음(부품 목록 + 유지 계획). 금액은 넣지 않는다.

**하지 말 것**
- 변형을 수십 개로 늘리기. 업종 템플릿만 잔뜩 만들고 블록 체계 없이 운영하기.
- 남의 캡처(Mobbin·Refero 포함)를 공개 저장소나 `work.html`에 올리기.
- 한 건만 보고 R로 올리기, R 단계에서 CSS 먼저 짜기, 시험 없이 본체로.
- 손님 화면을 동의 없이 모음에 싣기. 확인 안 된 남의 가격을 견적 근거로 쓰기.
