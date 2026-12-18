# 증감 표시에 비교 기준 붙이기 (2026-12-18, 후보 R-062)

- 출처: ux_superplanning 「그래프 실무 용어 7가지」 06 Delta indicator — 비교 기간이 없으면 증감 숫자가 오해를 부른다는 지적. 조사 문서는 `research/insta-ux_superplanning-2026-12-17.md` §3-1(PR #8, 브랜치 `lab/insta-ux_superplanning`).
- 시안: [`index.html`](index.html) · 찍은 모양 [`shot.png`](shot.png) (라이트 가~라, 다크 나·다).

## 지금 여백

- `components.css` `.ds-delta` · `dashboard.css` `.yb-delta` — 화살표 + 숫자 + 의미 색(`pos/neg/neutral`, 대시보드는 `flat`).
- `components.md` · `showcase.html` · `examples.html` 예시가 모두 「▲ 12%」만 있어요. 무엇과 비교했는지 적으라는 규칙이 없어요.
- 비슷한 대기 후보: R-006 「갱신 날짜(기준일) 표기」 — 그건 「언제 값인가」, 이건 「무엇과 견준 값인가」라 따로 둬요.

## 시안 4가지

| | 모양 | 언제 |
|---|---|---|
| 가 | 「▲ 12%」 (지금) | — |
| 나 | 「▲ 12% 지난주보다」 — 기준 말은 `--text-tertiary` · 보통 굵기 | **기본.** 카드마다 기준이 달라도 됨 |
| 다 | 카드 아래 `.foot`에 「▲ 12% 지난주 42.1억」 — 전 값까지 | 숫자가 작거나 들쭉날쭉해 %만으로 오해가 생길 때(3건 → 6건도 100%) |
| 라 | 줄 위에 「지난주와 비교」 한 번, 카드엔 「▲ 12%」 | 한 줄의 카드가 모두 같은 기준일 때 |

## 채택하면 바뀌는 것 (제안)

1. `components.css` · `dashboard.css`: `.ds-delta .vs` / `.yb-delta .vs` 한 줄씩(흐린 글자 · 보통 굵기 · 앞 간격 `--sp-1`). 새 토큰 없음.
2. `components.md` Stat tile + Delta: 규칙 한 줄 — 「증감에는 무엇과 비교했는지 함께 적어요. 기준이 모두 같으면 줄 위에 한 번.」 예시를 나·다로 바꿈.
3. `showcase.html` · `examples.html` 예시를 나 꼴로.
4. (따로 볼 것) `charts.js` 선 차트 툴팁에도 「전날보다」 같은 맥락 — 데이터에 전 값이 있어야 해서 이번엔 빼요.

## 덤으로 본 것

- `.ds-stat .value`는 글자색을 스스로 정하지 않고 부모를 따라가요. 라이트 쪽 안에 `.theme-dark` 영역을 섞으면 큰 숫자가 바탕색에 묻혀요(시안 처음 찍을 때 겪음). `.yb-kpi .val`은 `color:var(--text-primary)`를 갖고 있어요. 같이 맞출지 검토 때 정해요.
- 화면 읽기 프로그램은 「▲」를 「위쪽 삼각형」으로 읽어요. 「늘었어요/줄었어요」를 읽어 줄 방법(숨은 글자 클래스가 DS에 없음)은 따로 후보로.
