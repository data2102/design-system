# 여백 자료함 — 인스타·블로그에서 본 디자인 정보 모으기

- 화면: [여백 자료함](https://claude.ai/artifact/EqL19puh5pberpVxotFyD6) (아티팩트 slug `700636dd-db82-48f6-a14c-80bea07de87d`). 이 폴더의 `index.html`이 그 원본이다.
- 자료는 아티팩트 저장소(db)에 있다. 저장소에는 `items`(자료 한 건)와 `accounts`(계정 소개) 두 묶음이 있다. 저장소는 저장소(git)에 없다.

## 쓰는 법 (사용자)

1. 좋은 게시물을 보면 자료함 맨 위 칸에 링크를 넣는다. 그러면 「새로 옴」으로 쌓인다. 대화에 링크를 붙여 넣어도 된다.
2. 몇 개 모이면 대화에서 "자료함 정리해 줘"라고 한다.

## Claude가 할 일 — "자료함 정리해 줘"

1. `db_query`로 `items`에서 `status == "new"`인 것을 찾는다. 대화에 붙여 넣은 링크도 같이 본다.
2. 링크마다 web-fetch로 읽는다. 읽은 것만 적고, 못 읽은 것은 「못 읽었어요」라고 적는다(그림 속 글, 영상 내용 등). 원문은 옮기지 않고 우리 말로 요약한다.
3. 아래 칸을 채운다: `account`, `kind`(릴스/게시물/글), `title`, `gist`(두 줄 안), `terms`(나온 UI 이름), `topic`(아래 갈래 중 하나).
4. 상태를 바꾼다.
   - 정리만 함 → `done`
   - DS나 사전에 넣을 만함 → `cand`. `research/review.md`에도 `대기`로 올린다.
   - 넣었음 → `in`. 어디에 넣었는지 `to`에 적는다.
   - 안 맞음 → `skip`
5. 처음 보는 계정이면 `accounts/<계정>`에 한 줄 소개를 쓴다.
6. 용어는 `ui-dictionary.md`와 견줘서, 없는 이름은 사전 보강 후보로 말한다.

갈래: UI 이름 · 인터랙션·움직임 · AI 티 빼기 · 홈페이지·포트폴리오 · 색·글꼴 · 도구·AI 작업 · 기타

## 화면 고치기

`index.html`을 고친 뒤, `tokens.css` · `components.css`와 함께 publish_files로 같은 slug에 올린다. `as` 경로는 `index.html`, `tokens.css`, `components.css`다. 저장소 쓰기 규칙은 `interact` 이상이다.
