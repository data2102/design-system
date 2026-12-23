// 움직임 셋 — 끌려오는 단추 · 쌓이는 카드 · 이어지는 전환. 값만 계산한다(그리기는 쓰는 쪽).
// 이름과 여백 판정은 ui-dictionary.md §7. 웹 화면에 꺼내 쓸 때도 이 판정을 따른다.
//
// magnetic(px, py, cx, cy, opt)  마그네틱 호버 Magnetic hover
//   커서(px,py)가 단추 가운데(cx,cy)에서 radius 안에 들어오면 단추가 커서 쪽으로 끌려온다.
//   돌려주는 것: {x, y} 단추를 옮길 거리. 가장자리에서 0, 가운데로 갈수록 strength 배까지
//   여백 판정: 업무 화면엔 쓰지 않음(누를 곳이 움직이면 겨누기 어렵다)
//
// stackAt(scroll, i, opt)  쌓이는 카드 Sticky stack
//   카드 i가 scroll 만큼 올라갔을 때의 자리와 크기. 위에 닿으면 멈추고(top + i*peek),
//   뒤 카드가 덮을 때마다 step(기본 0.04)씩 작아진다(minScale까지)
//   돌려주는 것: {y, scale}
//   여백 판정: 랜딩 소개 한 곳만 — 「화면 효과 하나」 자리를 쓴다
//
// morphRect(a, b, p)  이어지는 전환 View Transition · 공유 요소 전환
//   목록의 카드 자리 a에서 상세 화면의 자리 b로. p 0→1
//   돌려주는 것: {x, y, w, h, r}(r은 모서리)
//   여백 판정: 목록 → 상세에서 「같은 것」일 때만. 다른 것을 이으면 거짓 연결
(function (root) {
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

  function magnetic(px, py, cx, cy, opt) {
    opt = opt || {};
    var radius = opt.radius || 200, strength = opt.strength == null ? 0.3 : opt.strength;
    var dx = px - cx, dy = py - cy, d = Math.sqrt(dx * dx + dy * dy);
    if (d >= radius) return { x: 0, y: 0 };
    var pull = strength * (1 - d / radius);    // 가까울수록 세게
    return { x: dx * pull, y: dy * pull };
  }

  function stackAt(scroll, i, opt) {
    var cardH = opt.cardH, gap = opt.gap || 0, top = opt.top || 0, peek = opt.peek || 0;
    var minScale = opt.minScale || 0.9, count = opt.count || 1;
    var start = top + i * (cardH + gap);          // 처음 자리
    var stick = top + i * peek;                   // 멈추는 자리
    var y = Math.max(stick, start - scroll);
    // 뒤 카드가 얼마나 덮었나: 다음 카드가 멈추는 자리까지 올라온 정도
    var covered = 0;
    for (var k = i + 1; k < count; k++) {
      var nextStart = top + k * (cardH + gap), nextStick = top + k * peek;
      covered += clamp((scroll - (nextStart - nextStick - cardH)) / cardH, 0, 1);
    }
    var scale = Math.max(minScale, 1 - covered * (opt.step || 0.04));   // 덮는 카드 하나마다 조금씩
    return { y: y, scale: scale };
  }

  function morphRect(a, b, p) {
    function m(k) { return a[k] + (b[k] - a[k]) * p; }
    return { x: m("x"), y: m("y"), w: m("w"), h: m("h"), r: m("r") };
  }

  // --ease-standard cubic-bezier(.2,0,0,1)
  function ease(t) {
    if (t <= 0) return 0; if (t >= 1) return 1;
    var a = 0, b = 1, m;
    for (var n = 0; n < 24; n++) { m = (a + b) / 2; if (3 * (1 - m) * (1 - m) * m * .2 + m * m * m < t) a = m; else b = m; }
    return 3 * (1 - m) * m * m + m * m * m;
  }

  var api = { magnetic: magnetic, stackAt: stackAt, morphRect: morphRect, ease: ease, clamp: clamp };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.YBMotion = api;
})(typeof window !== "undefined" ? window : this);
