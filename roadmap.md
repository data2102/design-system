# 발전 로드맵 (L2 → L3)

여백 디자인 시스템을 "실제 템플릿에 바로 쓸 수 있는" 수준으로 키우는 계획.
원칙: **한 번에 다 만들지 않는다.** 실제 도구를 만들다 필요한 컴포넌트가 나오면 그때 이 백로그에서 꺼내 채우고 버전업.

## 현재 상태 (v1.0 · L2)

- ✅ Foundations: 색(라이트/다크)·타이포·간격·둥글기·그림자 일부
- ✅ Components: 버튼, 카드, 메트릭, 배지, 리스트 행 (5개)
- ❌ 없음: 폼/입력 컴포넌트, 오버레이(모달·토스트), 테이블, 탐색, 모션·아이콘·접근성 규칙, Patterns 층 전체

## Foundations 보강 (컴포넌트의 토대) ✅ v1.2.0 → [`foundations.md`](foundations.md)

- [x] **상호작용 상태 규칙** — default / hover / focus / active / disabled / error / loading
- [x] **모션 토큰** — duration(fast/base/slow), easing. `prefers-reduced-motion` 대응
- [x] **아이콘 세트 규칙** — 아웃라인 한 벌(Tabler/Lucide 권장)
- [x] **접근성 기준** — 대비 4.5:1, 포커스 링, 터치 44px, ARIA
- [x] **z-index / breakpoints** 스케일 명문화
- [x] **데이터 시각화 팔레트** — `--viz-1~6`

## 컴포넌트 백로그 (우선순위 = 업무 도구에 필요한 순)

### Phase 1 — 폼 · 입력 (업무 자동화 도구의 핵심) ✅ v1.1.0
- [x] TextInput (label / help / error)
- [x] Textarea
- [x] Select · Dropdown
- [x] Checkbox · Radio · Switch(토글)
- [x] Search 입력
- [ ] DatePicker (또는 date input 스타일) — 남음
- [x] Form 레이아웃 규칙 (라벨 위치, 필수 표시, 에러 노출)

### Phase 2 — 피드백 · 오버레이 ✅ v1.2.0
- [x] Toast (성공/경고/오류, 자동 사라짐)
- [x] Modal · Dialog (ESC 닫기, aria-modal)
- [x] Tooltip
- [x] Banner · Alert (인라인 상태 메시지, 4종)
- [x] Loading · Skeleton · Progress
- [x] EmptyState (빈 화면 = 사과 말고 초대)
- [ ] Popover — 남음 (Phase 3에서)

### Phase 3 — 데이터 · 탐색 ✅ v1.3.0
- [x] Table (정렬 / hover / 고정 헤더)
- [x] Tabs
- [x] Pagination
- [x] Breadcrumb
- [x] Sidebar · Nav
- [x] Chip · Filter
- [x] Accordion
- [x] Avatar · Stepper
- [x] Popover (Phase 2 잔여분 완료)

### Phase 4 — 데이터 시각화 ✅ v1.4.0
- [x] KPI 카드 확장(ds-stat + delta)
- [x] Sparkline (SVG 레시피)
- [x] 가로 막대차트 + 범례
- [x] 도넛/링 (conic-gradient)
- [x] 라인/영역 차트 (SVG 레시피)

## Patterns 층 (컴포넌트 조합)
- [ ] 폼 검증 흐름 (입력 → 에러 → 성공)
- [ ] 빈 상태 / 로딩 / 에러 3종 세트
- [ ] 리스트 → 상세 이동
- [ ] 대시보드 레이아웃 (KPI + 목록 + 사이드)
- [ ] 필터링 & 검색 패턴

## UI 사전 기반 백로그 → [`ui-dictionary.md`](ui-dictionary.md)

UI 이름 사전을 영역별로 훑어 나온 빈칸. 실제 도구에서 필요해질 때 꺼낸다.

- **알림과 피드백**
  - [ ] Snackbar — `.ds-toast` + 액션(되돌리기) 정식 variant
  - [ ] Banner 닫기 버튼(dismissible)
  - [ ] 숫자·점 Badge (아이콘 위 카운트, 99+ 상한, aria-label)
  - [ ] Coach mark (첫 사용 안내, 닫으면 다시 안 뜸)
  - [ ] Bottom sheet (모바일 화면 만들 때)
- **로딩**: [ ] 단계형 로딩 문구 패턴 · [ ] 낙관적 업데이트 패턴
- **입력 폼**: [ ] 파일 업로드 드롭존(우선) · [ ] Combobox/자동완성 · [ ] Number stepper · [ ] Slider
- **AI 화면**: [ ] Composer · [ ] 스트리밍 응답 · [ ] 출처 표시 · [ ] 👍👎 피드백 · [ ] 재생성/중지
- **빈 화면**: [ ] 오류 화면 · [ ] 권한 없음 (→ Patterns "빈/로딩/에러 3종 세트"와 함께)
- **이동 구조**: [ ] 드로어(좁은 화면 사이드바) · [ ] 하단 탭바(모바일)
- **움직임(화면 효과)** → [`effects.md`](effects.md): [ ] 랜딩 히어로용 셰이더 그라디언트 레시피(토큰 색·reduced-motion·정적 대체) · [ ] 리퀴드 글래스 vendoring 검토
- **다크 패턴**: [ ] design-system.md §9 안티패턴에 UX 다크 패턴 금지 항목 연결

## 컴포넌트 하나 추가할 때의 규칙 (매번 이 틀로)

1. **해부(anatomy)** — 구성 요소와 각 부분이 쓰는 토큰
2. **variants** — 종류 (예: 버튼 primary/secondary/ghost)
3. **states** — default / hover / focus / active / disabled / error / loading
4. **접근성** — 키보드 조작, ARIA, 포커스, 대비
5. **마이크로카피** — 이 컴포넌트에서의 말투 예시
6. **코드** — `tokens.css` 클래스 + `tokens.py` 반영 + showcase.html에 추가

## 고도화 로드맵 (Phase 5~8) — 시스템이 "굴러가는 방식"을 좋게

원칙: **반복되는 수작업을 없애는 것 먼저, 새 컴포넌트는 실제 도구가 필요해질 때.**

| 단계 | 방향 | 상태 |
|---|---|---|
| **Phase 5 · 배포/연결** | 한 소스를 모든 도구가 참조 → 고치면 재실행만으로 전파 | ✅ 완료 (v1.5.0) |
| **Phase 6 · 대시보드 키트** | 표준 컴포넌트(dashboard.css `yb-*`) + serve.py 스캐폴드 | ✅ 핵심 완료 (v1.6.0) |
| **Phase 7 · 차트 시스템** | DS 토큰 쓰는 미니 차트 헬퍼 `window.YB`(charts.js) | ✅ 완료 (v1.7.0) |
| **Phase 8 · 확장·밀도·접근성** | 세그먼트·필터바, compact 밀도, a11y_check.py(대비 자동점검) | ✅ 완료 (v1.8.0) |

### Phase 5 — 배포/연결 (파이썬 도구용 단일 소스)
- [x] `yeobaek.py` — tokens.css + components.css 를 묶은 파이썬 배포 번들 (`build_yeobaek.py`가 생성)
- [x] `update_ds.py` + `DS업데이트.bat` — GitHub 최신 yeobaek.py 를 폴더로 내려받아 갱신 (오프라인 도구는 사본으로 동작, 업데이트할 때만 인터넷)
- [x] 검증: `차단IP_확인.py` 를 `import yeobaek` 로 전환 (토큰 주입)
- [x] 나머지 도구(일통계·트래픽·원가·매출) 전환 완료 — `COMPAT` 레이어로 레거시 변수명 연결, 커버리지 자동검증
- [ ] (선택) 여러 폴더를 한 번에 갱신하는 중앙 업데이터

### Phase 9 — AI 워크플로우 (Claude Code × Figma MCP) → [`ai-workflow.md`](ai-workflow.md)
- [x] `CLAUDE.md` — 이 repo 작업 규칙(토큰만, HEX 금지, 수정 후 a11y_check·build_yeobaek, 자주 틀리는 것)
- [ ] `DESIGN.md` — 다른 프로젝트에 복사하는 한 장 요약
- [ ] 피그마 Variables 동기화 (tokens.css → 라이트/다크 모드)
- [ ] 쇼케이스 자동 생성 (CSS 스캔)
- [ ] QA 에이전트 체크리스트 · 피그마 컴포넌트 라이브러리 · Code Connect

## 장기 방향 — 보여 주고 고르게 하는 디자인 시스템 (2026-12-15 사용자)

> 「포트폴리오처럼 활용할 수 있도록 디자인 시스템을 소개하는 작업물을 만들고 싶다. 그렇게 해 두면 레퍼런스를 분석 · 검토한 다음 추가하기 편하고, 외주 업체 유지보수를 맡았을 때 거래처가 원하는 컴포넌트 · 화면을 보고 적용해 줄 수 있다.」

| 층 | 무엇 | 파일 |
|---|---|---|
| 보여 주기 | 우리가 이렇게 만든다 — 실제 화면, 얼굴 바꾸기, 일하는 순서 | [`work.html`](work.html) |
| 고르기 | 거래처가 보고 고르는 모음 — 부품 · 블록 · 화면 · 틀 · 참고. 항목마다 주소(`catalog.html#id`) | [`catalog.html`](catalog.html) ← [`catalog/`](catalog/) |
| 쌓기 | 레퍼런스 분석 → `참고` → 검토 · 채택 → `부품` · `블록` → 거래처에 쓰이면 `화면` | [`catalog/README.md`](catalog/README.md) |

다음에 할 것(필요해질 때, 한 번에 하나):
- [ ] 거래처 유지보수 흐름: 거래처가 고른 `id` 목록 → 그 사이트 테마로 견본 쪽을 찍어 보여 주기(`templates/homepage-blocks` + 테마)
- [ ] 참고 항목 중 자주 쓰일 것(H-01 · H-07 첫 화면 움직임)을 블록 변형으로 만들어 보기 — 실험실 세션
- [ ] 부품 견본에 어두운 화면 그림도 같이
- [ ] 쪽 공개 방법 정하기(지금은 claude.ai 비공개 링크 · GitHub 저장소)

## 버전 규칙

- Foundation 보강·컴포넌트 추가 = minor (v1.1, v1.2 …)
- 색·간격 등 토큰 값 변경(기존 화면에 영향) = major (v2.0)
- 기록은 [`CHANGELOG.md`](CHANGELOG.md)에.
