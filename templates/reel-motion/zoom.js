// 이어지는 확대 — 안쪽 화면(inner)이 바깥 화면(outer) 속 한 자리에 들어 있을 때, 그 사이를 끊김 없이 오간다.
// 값만 계산한다. 화면에 입히는 것은 쓰는 쪽(Remotion · HTML)이 한다.
//
// zoomAt(p, r)
//   p  0 = 안쪽 화면이 꽉 참, 1 = 바깥 화면이 꽉 참. 빠져나오기는 0→1, 들어가기는 1→0
//   r  안쪽 화면이 놓인 자리 {x, y, w}. 바깥 화면의 폭·높이를 각각 1로 본 값(0~1).
//      두 화면의 가로세로 비가 같아야 한다(그래서 높이는 w 와 같다)
//   돌려주는 것: outer · inner 마다 {scale, x, y}. x 는 화면 폭, y 는 화면 높이의 배수.
//      transform: translate(x*W px, y*H px) scale(scale), transform-origin: 0 0
(function (root) {
  function zoomAt(p, r) {
    if (!(r.w > 0 && r.w < 1)) throw new Error("r.w 는 0과 1 사이여야 해요");
    if (r.x < 0 || r.y < 0 || r.x + r.w > 1 || r.y + r.w > 1) throw new Error("안쪽 화면이 바깥 화면을 벗어났어요");
    var s = Math.pow(r.w, 1 - p);            // 보이는 폭. 배수로 바뀌어야 빠르기가 고르게 보인다
    var k = (1 - s) / (1 - r.w);             // 안쪽 자리에서 전체로 옮겨 가는 정도
    var vx = r.x * k, vy = r.y * k;
    return {
      outer: { scale: 1 / s, x: -vx / s, y: -vy / s },
      inner: { scale: r.w / s, x: (r.x - vx) / s, y: (r.y - vy) / s }
    };
  }

  // 여러 겹을 차례로 지난다. 겹마다 멈춤(hold) → 움직임(move), 마지막 겹에서 멈춤
  // rects[i] = i번째 화면이 i+1번째 화면 안에 놓인 자리. 단위는 프레임
  // 돌려주는 것: {step, p}. step 번째와 step+1 번째 화면을 p 로 그린다
  function stepAt(frame, rects, hold, move, ease) {
    var one = hold + move, last = rects.length - 1;
    var i = Math.min(last, Math.max(0, Math.floor(frame / one)));
    var t = Math.min(1, Math.max(0, (frame - i * one - hold) / move));
    return { step: i, p: ease ? ease(t) : t };
  }
  function totalFrames(rects, hold, move) { return rects.length * (hold + move) + hold; }

  var api = { zoomAt: zoomAt, stepAt: stepAt, totalFrames: totalFrames };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.YBZoom = api;
})(typeof window !== "undefined" ? window : this);
