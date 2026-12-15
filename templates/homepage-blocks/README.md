# 홈페이지 블록 — 골라서 쌓기 (R-053)

쪽 하나 = **블록 이름 목록(json)**. 블록은 이미 있는 여백 부품(`tokens.css` · `components.css` · `marketing.css`)만 조립한다 — 새 CSS가 없어서 테마만 바꾸면 손님의 얼굴(색 · 글꼴)이 입혀진다. 근거: [`research/homepage-blocks-2026-12-15.md`](../../research/homepage-blocks-2026-12-15.md)

## 쓰는 법

1. `example.json`을 본떠 쪽 json을 적는다.
   - `title` 쪽 제목 · `theme` (`reflo` · `ledger`, 빼면 여백 기본) · `css` DS 파일이 있는 곳(만든 html 기준, 기본 `../../`)
   - `blocks` — 위에서 아래 차례로. 블록마다 `type`과 그 블록의 칸
2. 만든다:
   ```bash
   node templates/homepage-blocks/build.js 쪽.json 만들-파일.html
   ```
   쌓는 규칙을 어기면 만들지 않고 이유를 알려 준다.
3. 손님과 구조를 정할 때(키트 4단계)는 블록 이름으로 말한다: 「nav → hero-split → services → works → steps → faq → cta → foot」.

## 블록

| `type` | 무엇 | 부품 | 칸 | 규칙 |
|---|---|---|---|---|
| `nav` | 위 메뉴 | `.ds-site-nav` | `mark` · `name` · `links[{text,to}]` · `cta{text,to}` | 맨 위에 하나 |
| `hero` | 첫 화면 ① 가운데 글 | `.ds-hero` | `eyebrow` · `title`(줄바꿈 `\n`) · `lead` · `cta{text,to}` · `second{text,to}` | 첫 화면은 하나, nav 바로 다음. 채운 단추는 여기만 |
| `hero-split` | 첫 화면 ② 글 + 사진 | `.ds-hub-split` · `.ds-tile` | 위와 같음 + `img` · `alt` | 결과가 사진인 손님 |
| `services` | 하는 일 | `.ds-feature-card` | `id` · `title` · `lead` · `items[{title,text}]` | 카드 3~6, 아이콘 상자 없음 |
| `works` | 작업 사례 | `.ds-tiles` | `id` · `title` · `lead` · `items[{title,meta,img,alt}]` | 3열, 휴대폰 2열 |
| `numbers` | 숫자 | `.ds-stat` | `id` · `title` · `items[{label,value,unit}]` | 2~4개, 잰 숫자만 |
| `steps` | 진행 절차 | `ol.ds-steps` | `id` · `title` · `items[{title,text}]` | 실제로 차례가 있을 때만 |
| `faq` | 묻고 답하기 | `.ds-accordion` | `id` · `title` · `items[{q,a}]` | |
| `cta` | 문의 띠 | `.ds-cta-band` | `id` · `title` · `lead` · `button` · `href` | 하나만, 테두리 단추 |
| `foot` | 맨 아래 | `.ds-site-foot` | `name` · `about` · `cols[{title,links[]}]` · `note` | 맨 끝에 하나 |

사진 칸을 비우면 「작업 사진」 같은 자리 표시가 들어간다. 글은 글자로만 들어간다(태그는 막힌다).

## 더하는 법

- 없는 블록(긴 소개 글 · 추천사 · 오시는 길 · 문의 양식)은 실제 일에서 필요해질 때 하나씩. 먼저 [`ui-dictionary.md`](../../ui-dictionary.md) · `research/site-types.md` §12에서 넓혀 쓸 부품을 찾고, 부품이 없으면 블록보다 부품을 먼저 본체에 올린다(검토 → 채택).
- 첫 화면 움직임(`research/homepage-refs.md` H-01 · H-07)은 첫 화면 블록의 변형으로. 효과는 한 쪽에 하나(`effects.md`).
- 블록 안에서 HEX · 임의 px를 쓰지 않는다.
