# 고를 수 있는 것 — 모음 만들기

[`catalog.html`](../catalog.html)은 여백의 **부품 · 홈페이지 블록 · 화면 · 틀 · 참고**를 한 쪽에 모은 것이다. 거래처가 보고 「이거」라고 고르면, 그 이름(`catalog.html#stat` 같은 주소)으로 바로 맞춰 줄 수 있게 한다. 소개 쪽 [`work.html`](../work.html)과 위 메뉴로 이어진다.

`catalog.html`은 **만든 파일**이다 — 직접 고치지 않고 `items.json`을 고친 뒤 다시 만든다.

```bash
node catalog/build.js              # 그림을 다시 찍고 catalog.html 을 만든다
node catalog/build.js --no-shots   # 그림은 그대로, 쪽만 다시
```

## 항목 하나 더하기

`items.json`의 `items`에 한 줄. 공통 칸:

| 칸 | 뜻 |
|---|---|
| `id` | 주소 이름(영문 · 숫자 · `-`). 겹치면 만들지 않는다 |
| `kind` | `부품` · `블록` · `화면` · `틀` · `참고` 중 하나 |
| `name` · `desc` · `when` | 이름, 한 줄 설명, 어디에 쓰나 — 해요체, 느낌표 없음 |
| `status` | `쓸 수 있음` · `쓰는 중` · `검토 중` · `참고만` |
| `doc` | 저장소 안 문서 경로(카드를 누르면 GitHub에서 열림) · `link` 바깥 주소(있으면 이쪽이 먼저) |

그림은 셋 중 하나:

- `snippet` — 부품 견본. `catalog/snippets/이름.html`에 DS 클래스로 작은 조각을 쓰면 찍어 준다. 값은 토큰으로만.
- `shot` — 저장소 안 쪽의 일부를 찍는다. `{"page": "templates/homepage-blocks/example.html", "selector": "#faq", "width": 1280}`
- `img` — 이미 있는 그림(`work/…`). `fit: "cover"`면 칸을 채우고(위부터), `pos`로 보이는 자리를 옮긴다.

## 레퍼런스가 들어와서 자라는 길

1. 링크를 분석하면 `research/homepage-refs.md`(H 번호) 또는 `research/`에 적는다.
2. 거래처에게 보여 줄 만하면 여기에 `kind: "참고"`, `status: "참고만"`으로 한 줄 — 원본 그림은 가져오지 않고 링크만.
3. 검토해서 채택되면 부품 · 블록으로 만들고, 같은 `id` 줄의 `kind` · `status` · 그림을 바꾼다(`research/review.md`에 R 번호).
4. 실제 거래처 화면에 쓰였으면 `화면`으로 하나 더 — 손님 이름 · 사진은 손님 허락 없이 넣지 않는다(공개 저장소).
