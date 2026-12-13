// node templates/reel-motion/zoom.test.js
const assert = require("assert"), { zoomAt, stepAt, totalFrames } = require("./zoom.js");
const near = (a, b) => assert(Math.abs(a - b) < 1e-9, a + " ≠ " + b);
const full = (v) => { near(v.scale, 1); near(v.x, 0); near(v.y, 0); };
for (const r of [{ x: .06, y: .3, w: .42 }, { x: .5, y: .1, w: .2 }, { x: 0, y: 0, w: .5 }]) {
  full(zoomAt(0, r).inner); full(zoomAt(1, r).outer);          // 양 끝에서 한 화면이 딱 맞게 참
  let prev = 0;
  for (let p = 0; p <= 1.0001; p += .05) {
    const q = Math.min(1, p), v = zoomAt(q, r);
    near(v.inner.x, v.outer.x + r.x * v.outer.scale);          // 안쪽 화면이 제자리에서 떨어지지 않음
    near(v.inner.scale, r.w * v.outer.scale);
    assert(v.outer.x <= 1e-9 && v.outer.x + v.outer.scale >= 1 - 1e-9);   // 빈 곳이 안 보임
    assert(v.outer.y <= 1e-9 && v.outer.y + v.outer.scale >= 1 - 1e-9);
    if (prev) near(v.outer.scale / prev, Math.pow(r.w, .05));  // 배수가 일정 = 빠르기가 고름
    prev = v.outer.scale;
  }
}
assert.throws(() => zoomAt(0, { x: .8, y: 0, w: .4 }));
const R = [{ x: 0, y: 0, w: .5 }, { x: 0, y: 0, w: .5 }];
assert.deepStrictEqual(stepAt(0, R, 30, 24), { step: 0, p: 0 });
assert.deepStrictEqual(stepAt(54, R, 30, 24), { step: 1, p: 0 });
assert.deepStrictEqual(stepAt(totalFrames(R, 30, 24), R, 30, 24), { step: 1, p: 1 });
console.log("모두 통과");
