# 실험실 (research/lab)

여백 DS의 **디자인 실험실** 세션이 쓰는 자리예요. 시안 · 프로토타입 · AI 그림 · 화면 비교처럼 "해 보고 봐야 아는 것"을 여기서 해요. 여기 있는 것은 DS 규칙이 아니에요.

## 역할 나누기

| 세션 | 하는 일 |
|---|---|
| **실험실** | 시안 · 프로토타입 · AI 그림 만들기(피그마 · Canva 등 연결된 도구) · 화면 찍어 비교하기 · 사용자 컴퓨터에만 있는 앱이나 글꼴로 해 보기. 결과를 보여 주고 기록해요. |
| **DS 본체 세션** | 검토 · 채택 · 본체 반영 · main 합치기. |

## 실험 하나의 모양

```
research/lab/날짜-주제/      예: research/lab/2026-12-15-insta-card-dark/
  README.md                  짧은 기록
  (만든 파일 · 그림 · 찍은 화면)
```

`README.md`에는 네 가지만 적어요.

1. **무엇을 왜** — 무엇을 알고 싶었나
2. **어떻게** — 쓴 틀 · 도구 · 비교한 조건
3. **배운 것** — 확인한 것과 확인 못 한 것을 나눠서
4. **다음** — 이어서 해 볼 것, 본체 후보 번호(있으면)

## 지킬 것

1. **시작할 때** main 최신을 받고 `CLAUDE.md` · `README.md`를 읽어요. 새로 만들기 전에 틀(`templates/insta-card` · `templates/homepage-blocks` · `templates/reel-motion`)과 가이드(`image-style.md` · `effects.md`)를 먼저 써 봐요.
2. **본체는 고치지 않아요.** `tokens.css` · `components.css` · `dashboard.css` · `marketing.css` · `charts.js` · `design-system.md` · `foundations.md` · `components.md` · `themes/`. 본체에 넣을 만한 것은 [`../review.md`](../review.md)에 후보(`대기`)로 한 줄 올려요. 번호는 main 최신의 다음 R 번호예요.
3. **시안에도 값은 토큰으로만.** HEX · 임의 px를 쓰지 않아요. 말투는 해요체, 느낌표 없이.
4. **손님 회사 이름 · 사진 · 연락처는 넣지 않아요.** 이 저장소는 공개예요.
5. **브랜치는 `lab/날짜-주제`.** 커밋하고 올려요. main에는 사용자가 「합치자」고 할 때만, 그 전에 main 최신을 먼저 합쳐요.
6. **끝나면** 사용자에게 짧게 알려요: 만든 것, 배운 것, 본체 후보 번호.

## 도구 준비 (이 컴퓨터, 2026-12-15 확인)

- 카드 찍기(`templates/insta-card/render.js`)는 `playwright`가 있어야 해요. 저장소에는 `node_modules`를 두지 않으니 **저장소 밖**에 깔고 `NODE_PATH`로 가리켜요.
- 이 컴퓨터에 깔린 브라우저는 `chromium-1217`이라 **`playwright@1.59`**가 맞아요(1.57은 1200, 1.58은 1208, 1.60은 1223을 찾아서 실패). 브라우저를 새로 받지 않도록 `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`로 깔아요.
  ```bash
  mkdir -p 도구폴더 && cd 도구폴더 && npm init -y && PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm i playwright@1.59
  NODE_PATH=도구폴더/node_modules node templates/insta-card/render.js 카드.json 내보낼폴더
  ```
- `templates/reel-motion`의 `node zoom.test.js`는 따로 깔 것 없이 통과해요.
- 연결된 도구: 피그마 · Canva · 미리캔버스(그림·시안), Mobbin(화면 참고). Refero는 `/mcp`에서 인증해야 써요.
