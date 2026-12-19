# 홈페이지 블록 — 골라서 쌓기 (R-053 · 번호와 후기 · 가격 R-063 · 로고 띠 R-065)

쪽 하나 = **블록 이름 목록(json)**. 블록은 이미 있는 여백 부품(`tokens.css` · `components.css` · `marketing.css`)만 조립한다 — 새 CSS가 없어서 테마만 바꾸면 손님의 얼굴(색 · 글꼴)이 입혀진다. 근거: [`research/homepage-blocks-2026-12-15.md`](../../research/homepage-blocks-2026-12-15.md)

## 쓰는 법

1. `example.json`을 본떠 쪽 json을 적는다.
   - `title` 쪽 제목 · `theme` (`reflo` · `ledger`, 빼면 여백 기본) · `css` DS 파일이 있는 곳(만든 html 기준, 기본 `../../`)
   - `blocks` — 위에서 아래 차례로. 블록마다 `type`과 그 블록의 칸. `type`에는 이름(`hero-split`)과 번호(`첫 화면-2`) 둘 다 쓸 수 있다
2. 만든다:
   ```bash
   node templates/homepage-blocks/build.js 쪽.json 만들-파일.html
   ```
   쌓는 규칙을 어기면 만들지 않고 이유를 알려 준다.
3. 손님과 구조를 정할 때(키트 4단계)는 **블록 번호**로 말한다: 「위 메뉴-1 → 첫 화면-2 → 하는 일-1 → 작업 사례-1 → 가격-2 → 후기-1 → 문의 띠-1 → 맨 아래-1」. 손님이 [`catalog.html`](../../catalog.html)에서 보고 번호만 말해도 된다. 만든 쪽의 블록마다 `data-block="번호"`가 붙어 있어 어느 블록인지 바로 찾는다.

예시 둘: `example.json`(인테리어 공방 · reflo · 가격-2 항목표) · `example-2.json`(사진관 · ledger · 첫 화면-1 · 숫자-1 · 가격-1 요금 카드). 둘 다 가상 가게다.

## 번호 붙이는 법

- **역할-번호.** 역할은 그 블록이 쪽에서 하는 일(위 메뉴 · 첫 화면 · 가격…). 업종으로 나누지 않는다 — 업종은 쪽 예시에 붙인다.
- 같은 역할의 다른 모양(변형)은 다음 번호: 첫 화면-1(글) · 첫 화면-2(글 + 사진). **한 역할에 4개까지만** — 손님이 고르다 지치지 않게.
- 한 번 준 번호는 바꾸지 않는다(손님과 주고받은 말이 남아 있다). 빼게 되면 번호를 비워 둔다.
- 번호 목록의 원본은 `blocks.js`의 `numbers`. 더하면 이 표와 `catalog/items.json`도 같이.

## 블록

| 번호 | `type` | 무엇 | 쓰기 좋은 때 | 부품 | 칸 | 규칙 |
|---|---|---|---|---|---|---|
| 위 메뉴-1 | `nav` | 위 메뉴 | 쪽마다 같다 | `.ds-site-nav` | `mark` · `name` · `links[{text,to}]` · `cta{text,to}` | 맨 위에 하나 |
| 첫 화면-1 | `hero` | 가운데 글 | 사진이 없거나 적을 때 | `.ds-hero` | `eyebrow` · `title`(줄바꿈 `\n`) · `lead` · `cta{text,to}` · `second{text,to}` | 첫 화면은 하나, nav 바로 다음. 채운 단추는 여기만 |
| 첫 화면-2 | `hero-split` | 글 + 사진 | 결과가 사진인 일 | `.ds-hub-split` · `.ds-tile` | 위와 같음 + `img` · `alt` | 〃 |
| 로고 띠-1 | `logos` | 함께한 곳 | 허락받은 곳 4곳 이상 · 첫 화면 바로 아래 | `hb-logos`(틀 안) | `id` · `title` · `items[{name,img,agreed}]` · `note` | 4~8개, 곳마다 `agreed: true` 꼭. 회색 한 색, 누르지 않음. 로고 그림이 없으면 이름 글자 |
| 하는 일-1 | `services` | 하는 일 | 하는 일 3~6개 | `.ds-feature-card` | `id` · `title` · `lead` · `items[{title,text}]` | 아이콘 상자 없음 |
| 작업 사례-1 | `works` | 사진 격자 | 작업 사진 6장 이상 | `.ds-tiles` | `id` · `title` · `lead` · `items[{title,meta,img,alt}]` | 3열, 휴대폰 2열 |
| 숫자-1 | `numbers` | 숫자 | 잰 숫자 2~4개 | `.ds-stat` | `id` · `title` · `items[{label,value,unit}]` | 잰 숫자만 |
| 후기-1 | `reviews` | 후기 카드 | 허락받은 후기 2개 이상 | `.ds-feature-card` + `figure` · `blockquote` | `id` · `title` · `lead` · `items[{text,who,what}]` | 2~6개, `who` 꼭. 별점 · 얼굴 사진 없음 |
| 가격-1 | `prices` | 요금 카드 | 묶음이 2~4개로 정해진 일 | `.ds-feature-card` · `.ds-chip` | `id` · `title` · `lead` · `items[{name,price,unit,tag,text,items[]}]` · `note` | 2~4개. 카드 안에 단추 없음. `note` 꼭 |
| 가격-2 | `price-list` | 항목표 | 일마다 값이 달라 「얼마부터」를 알릴 때 | `.ds-table` | `id` · `title` · `lead` · `items[{item,price,note}]` · `note` | `note` 꼭. 가격은 한 쪽에 하나(1 또는 2) |
| 진행 절차-1 | `steps` | 진행 절차 | 실제로 차례가 있을 때 | `ol.ds-steps` | `id` · `title` · `items[{title,text}]` | |
| 묻고 답하기-1 | `faq` | 묻고 답하기 | 같은 질문을 자주 받을 때 | `.ds-accordion` | `id` · `title` · `items[{q,a}]` | |
| 문의 띠-1 | `cta` | 문의 띠 | 쪽 끝 | `.ds-cta-band` | `id` · `title` · `lead` · `button` · `href` | 하나만, 테두리 단추 |
| 맨 아래-1 | `foot` | 맨 아래 | 쪽마다 같다 | `.ds-site-foot` | `name` · `about` · `cols[{title,links[]}]` · `note` | 맨 끝에 하나 |

**후기 · 가격 · 로고 띠는 믿음이 걸린 블록이다.** 로고는 거래처의 허락을 받은 것만 올린다(공개 저장소의 예시에는 지어낸 이름만).

- 후기: 실제로 받은 글만, 손님 허락을 받고, 맞춤법만 고친다. 이름 대신 「아파트 손님 · 주방 하부장」처럼 누가 · 어떤 일. 지어낸 후기는 넣지 않는다 — 시안에서는 「예시 글이에요」를 `lead`에 적는다.
- 가격: 「부터」면 「부터」라고 쓰고, 부가세 포함 여부와 달라지는 조건을 `note`에 적는다(숨기면 만들지 않는다). 강조는 꼬리표(`tag`) 하나까지 — 미리 골라 두거나 색으로 한 묶음만 띄우지 않는다(`ui-dictionary.md` §9 다크 패턴).
- 후기 · 가격 · 로고 띠 블록의 작은 배치(`hb-` 클래스)는 `blocks.js` 안에 토큰으로만 있다. 다른 곳에서도 쓰게 되면 그때 본체 부품으로 올린다(검토 → 채택).

사진 칸을 비우면 「작업 사진」 같은 자리 표시가 들어간다. 글은 글자로만 들어간다(태그는 막힌다).

## 더하는 법

- 없는 블록(긴 소개 글 · 고객사 로고 · 오시는 길 · 문의 양식)은 실제 일에서 필요해질 때 하나씩. 먼저 [`ui-dictionary.md`](../../ui-dictionary.md) · `research/site-types.md` §12에서 넓혀 쓸 부품을 찾고, 부품이 없으면 블록보다 부품을 먼저 본체에 올린다(검토 → 채택).
- 첫 화면 움직임(`research/homepage-refs.md` H-01 · H-07)은 첫 화면 블록의 변형으로. 효과는 한 쪽에 하나(`effects.md`).
- 블록 안에서 HEX · 임의 px를 쓰지 않는다.


섹션 이름(손님 · AI가 쓰는 말)과 블록 번호의 맞춤표는 [`ui-dictionary.md`](../../ui-dictionary.md) §12-1.
