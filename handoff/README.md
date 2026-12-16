# handoff — 사이트 세션에 넘기는 안내서

여백 DS를 올리는 것과 사이트에 입히는 것을 **design-system 세션 한곳에서** 한다(2026-11-29 결정 — 리플로 사이트의 디자인 수정과 그 배포는 이 세션, 글·양식은 리플로 세션). 이 폴더는 사이트별 적용 순서다. DS가 바뀌면 여기도 같이 고친다. 누가 무엇을 맡는지는 [`../CLAUDE.md`](../CLAUDE.md) 「사이트에 적용할 때」.

| 파일 | 대상 | 상태 |
|---|---|---|
| [`reflo.md`](reflo.md) | refloworks.com (리플로 사업자 사이트) | 본체 ↔ 사이트 맞추기 + 남은 문제 |
| [`ledger.md`](ledger.md) | 가계부 (idea-ecru-seven.vercel.app) | 여백 DS 처음 들이기 (테마 초안) |

## 사이트 세션에서 시작하는 말 (복붙)

```
여백 디자인 시스템(github.com/data2102/design-system)의 handoff/○○.md 를 읽고,
거기 적힌 순서대로 이 사이트에 적용해 줘.
- 먼저 저장소의 CLAUDE.md 와 handoff/○○.md 를 읽기
- 한 번에 한 단계씩 하고, 단계마다 바뀐 화면을 PC·휴대폰으로 확인
- DS에 없는 것이 필요하면 임시로 만들지 말고 "DS에 올릴 후보"로 적어 두기
```

## 공통 규칙

1. **DS 파일은 받아서 쓰고, 사이트에서 고치지 않는다.** `tokens.css` · `components.css` · `marketing.css` · `themes/*.css`는 본체에서 받은 그대로 둔다. 사이트만의 모양은 사이트 전용 CSS 파일에 쓴다.
2. **불러오는 순서:** `tokens.css` → `themes/○○.css` → `components.css`(쓰면) → `marketing.css`(쓰면) → 사이트 전용 CSS.
3. **사이트에서 먼저 고쳐 본 것은 기록한다.** 본체와 달라진 점을 적어 이 저장소의 `research/review.md`에 후보로 올린다. 그래야 다음에 본체가 따라온다.
4. **값은 토큰으로.** 스케일 밖 글자 크기(12.5 · 13.5 · 16.5px 같은)와 모서리(3 · 7 · 9 · 10px)는 쓰지 않는다.
5. **받아 오는 주소**
   ```
   https://raw.githubusercontent.com/data2102/design-system/main/tokens.css
   https://raw.githubusercontent.com/data2102/design-system/main/components.css
   https://raw.githubusercontent.com/data2102/design-system/main/marketing.css
   https://raw.githubusercontent.com/data2102/design-system/main/themes/reflo.css
   https://raw.githubusercontent.com/data2102/design-system/main/themes/ledger.css
   ```
6. **바깥 디자인 도구(스킬·플러그인·AI 모델)는 [`references.md`](../references.md) 「AI 디자인 도구 — 쓸지 말지」 판단을 따른다.** 표에 없는 도구는 설치하기 전에 표에 올려 판단부터 한다. 기본 기준: 프로젝트의 방향과 여백 뼈대를 덮어쓰는 것, 회사·의뢰인 자료를 바깥 서버로 보내는 것, 실행 파일을 내려받거나 사용 기록을 보내는 것, 사이트 약관을 우회하는 것은 쓰지 않는다. 자료집으로 찾아보기만 하는 것은 괜찮다.
7. **인스타·블로그 카드는 [`templates/insta-card/`](../templates/insta-card/) 틀로 만든다.** 그림은 [`image-style.md`](../image-style.md)의 스타일 문장으로 만들고, 카드 글을 json에 적어 `render.js`로 찍는다(쓰는 법 `image-style.md` §7). 카드 모양을 사이트 세션에서 따로 만들지 않는다 — 고칠 것이 있으면 이 저장소에 후보로 올린다.
8. **홈페이지는 [`templates/homepage-blocks/`](../templates/homepage-blocks/) 블록으로 쌓는다.** 구조는 블록 번호 목록으로 정하고(「위 메뉴-1 → 첫 화면-2 → 작업 사례-1 → … → 맨 아래-1」, 손님은 `catalog.html`에서 번호로 고른다), 없는 블록이 필요하면 사이트에서 만들지 말고 이 저장소에 후보로 올린다.
