# AI로 디자인하는 사람들이 쓰는 스킬 — 2026-12-02 조사

조사 도우미가 웹을 열어 본 결과를 옮겼다. **숫자(별 · 설치 수)는 그날 그 쪽에서 본 값이고 내가 다시 확인하지 않았다.** 설치 수는 skills.sh 순위표, 별은 GitHub 쪽 기준. 원문은 복사하지 않고 줄였다.
DS 규칙이 아니다. 쓸 만한 것은 `review.md` 후보로 올린다.

## 세 줄

- 맨 위는 여전히 frontend-design · Impeccable · Taste Skill · UI UX Pro Max · Emil Kowalski · Vercel 지침. 다만 여럿이 크게 바뀌었다(frontend-design 6월 개정, Taste는 하나로 합침, Emil은 3종 → 19종).
- 새로 커진 것: **DESIGN.md(구글 형식)**, Claude Design(`/design`, `/design-sync`), Hallmark, **브라우저로 직접 보고 고치는 도구**.
- 써 본 글들의 공통 결론: **스킬만으로는 「AI 티」가 안 없어지고, 참고 화면을 줄 때 가장 많이 달라진다.**

## 쓰임새별

| 쓰임새 | 이름 | 하는 일 | 본 숫자 | 알려진 문제 |
|---|---|---|---|---|
| 방향 잡기 | frontend-design (Anthropic) | 코드 전에 미감 방향을 정하게 함. 개정판은 「대담함은 한 곳에만」, 계획 → 비평 → 만들기 → 비평 | 설치 1.2M | 혼자서는 약하다는 평 |
| 방향 잡기 | Taste Skill (leonxlnx) | 업종을 가르고 색 · 글꼴 · 첫 화면을 정한 뒤 브라우저로 확인 | 별 124.2k | 참고 화면 없이 쓰면 브랜드와 안 맞는 주제를 지어냄 |
| 방향 잡기 | UI UX Pro Max | 스타일 · 색 · 글꼴 짝 자료집 | 별 157.1k | 색 · 글꼴만 바뀌고 배치는 그대로라는 시험 결과 |
| 방향 잡기 | Hallmark (Nutlope) | 테마에서 고르고 실제 브라우저로 검사, 새 맥락의 검토자가 마지막으로 봄 | 별 64.5k | 크롬 필요 |
| 방향 잡기 | Claude Design (Anthropic) | 대화로 시안, `/design-sync`로 내 디자인 시스템에서 시작 | — | 토큰을 많이 쓴다는 불만(원문 확인 못 함) |
| 참고 화면 | Refero · Mobbin | 실제 서비스 화면 검색 | 확인 못 함 | — |
| 참고 화면 | awesome-design-md / getdesign.md | 유명 사이트의 DESIGN.md 모음 | 별 130.3k | 남의 얼굴을 그대로 베끼게 됨 |
| 화면 만들기 | shadcn 스킬 + MCP | 부품을 올바른 방식으로 찾아 넣음 | 확인 못 함 | React · Tailwind 전용 |
| 화면 만들기 | 21st MCP · Stitch 스킬 · Paper · Pencil · Webflow · Framer | 부품 검색, 화면 생성, 에이전트가 쓰는 캔버스 | 일부만 | 각 도구를 쓸 때만 뜻이 있음. 검색 요약으로만 본 것이 많다 |
| 피그마 연결 | Figma MCP + 공식 스킬 | 에이전트가 캔버스에 직접 씀 | — | 베타 동안만 무료, 나중에 쓴 만큼 유료로 바뀐다고 밝힘 |
| 점검 · 비평 | Impeccable (pbakaus) | 명령 24개, 규칙 62개 탐지기(CI 가능), PRODUCT.md · DESIGN.md 기억 | 별 120.4k | 훅이 실행 파일을 내려받을 수 있다는 지적. 과정은 강하고 미감은 약하다는 평 |
| 점검 · 비평 | web-design-guidelines (Vercel) | 접근성 · 성능 · UX 규칙으로 코드 검토 | 설치 931.8K | 라이선스 표기 없음 |
| 점검 · 비평 | Playwright MCP · Chrome DevTools MCP · agent-browser | 실제 브라우저를 열어 보고 찍음 | 별 40.4k · 60.1k · 55.0k | 코딩 에이전트에는 MCP보다 CLI 쪽을 권하는 흐름 |
| 움직임 | Emil Kowalski 19종 · GSAP 공식 8종 · Make Interfaces Feel Better | 움직임 넣기 · 검토 · 덜어내기 | 별 61.9k · 19.4k · 4.4k | 종류가 늘어 골라 써야 함 |
| 움직임 | Remotion · HyperFrames · Stageshow | 코드로 영상, 소개용 움직이는 그림 | 별 8.6k · 94.2k | Remotion은 라이선스 조건 |
| 사진 · 그림 | Nano Banana 계열 | 첫 화면 그림 · 목업 생성 | 확인 못 함 | 비슷한 것이 난립 |
| 규칙 파일 | DESIGN.md (Google design.md) | 값(YAML)과 이유(글)를 한 파일에. 검사 · 비교 명령 | 별 29.3k | 알파라 형식이 바뀔 수 있음 |

## 일하는 순서 — 글에서 본 것

1. **참고 화면 먼저** → 디자인 시스템으로 바꾸기 → 첫 화면 → 나머지 → 움직임 → 데스크톱 · 모바일 확인. https://veloxthemes.com/blog/claude-code-skills-web-design
2. **DESIGN.md를 CLAUDE.md에 걸기** → 부품 하나씩 → 화면을 찍어 한 번에 두세 가지만 고치기, 「건드리지 말 것」을 같이 말하기. https://dev.to/kent-tokyo/what-i-do-before-letting-claude-code-touch-web-app-design-53n0
3. **주 스킬 하나 + 움직임 하나 + 감사 하나**, 셋을 넘기지 않는다. https://www.bitdoze.com/best-ai-skills-for-web-design/
4. **피그마 왕복** — 코드 → 피그마 라이브러리 → 다듬기 → 토큰 맞추기. https://www.figma.com/blog/the-figma-canvas-is-now-open-to-agents/
5. **Claude Design 왕복** — `/design-sync` → 시안 → Claude Code.

## 흐름과 조심할 것

- **뜨는 것**: 「규칙 글」에서 「직접 보고 검사하는 스킬」로. DESIGN.md가 사실상 공용 형식.
- **지는 것**: 「스타일 67가지」 같은 프리셋 묶음, 「Inter 금지」 같은 금지 목록. 금지하니 **새 뻔한 모양**(크림 바탕 + 세리프 + 주황 포인트 / 검정 + 형광 / 신문풍)이 생겨 Anthropic 개정판이 이 셋을 이름 붙여 경고했다고 한다. https://dev.to/kenimo49/anthropic-rewrote-frontend-design-skill-3-ai-design-cliches-named-with-hex-codes-22m4
- **다 똑같아 보인다**: 근거는 블로그 시험뿐, 제대로 된 연구는 못 찾음.
- **설치 안전**: Snyk가 스킬 3,984개 중 36.82%에서 문제, 76개에서 악성 코드를 찾았다고 한다(2026-02). 설치 수는 그대로 믿기 어렵다(설치 1.8M인데 별 47개인 예). https://snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub/

## 우리에게

- 지금 하는 순서(레퍼런스 조사 → 피그마 → 코드, 스킬은 통째로 넣지 않고 점검표로)가 위 결론과 같은 방향이다.
- 후보(→ `review.md`): ① 여백 DS 토큰을 DESIGN.md 형식으로도 내보내기 ② Impeccable의 탐지기만 배포 전 감사에 시험 ③ Hallmark의 「새 맥락의 검토자가 마지막으로 본다」 방식.
- 눈여겨볼 것: 「크림 바탕 + 세리프 + 주황 포인트」가 새 AI 티로 이름 붙었다 — `ai-tells.md`에 더할 후보.

## 확인 못 한 것

한국어 자료(GeekNews · velog · 요즘IT · 디스콰이엇), Reddit · X 글, aitmpl 내려받기 수, skills.sh 디자인 검색 결과, v0 · Lovable · Subframe · Magic Patterns · Canva MCP, 글꼴 · 색 전용 스킬. Paper · Pencil · Webflow · Framer · Stageshow · Uizze는 검색 요약으로만 봤다.
