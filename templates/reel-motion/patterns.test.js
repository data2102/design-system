// node templates/reel-motion/patterns.test.js
const M = require("./patterns.js"), assert = require("assert");
// 끌려오는 단추: 멀면 0, 가운데면 0, 가까울수록 커서 쪽으로
assert.deepStrictEqual(M.magnetic(500, 0, 0, 0, { radius: 200 }), { x: 0, y: 0 });
const a = M.magnetic(100, 0, 0, 0, { radius: 200, strength: 0.3 });
assert(a.x > 0 && a.x <= 100 * 0.3 && a.y === 0, "커서 쪽으로, 세기 이하");
// 쌓이는 카드: 처음엔 제자리·원래 크기, 많이 내리면 멈추는 자리에서 멈추고 작아짐
const o = { cardH: 400, gap: 40, top: 100, peek: 24, count: 4 };
assert.deepStrictEqual(M.stackAt(0, 2, o), { y: 100 + 2 * 440, scale: 1 });
const s0 = M.stackAt(5000, 0, o), s3 = M.stackAt(5000, 3, o);
assert.strictEqual(s0.y, 100); assert.strictEqual(s3.y, 100 + 3 * 24);
assert(s0.scale < 1 && s0.scale >= 0.9, "맨 아래 카드는 작아짐"); assert.strictEqual(s3.scale, 1, "맨 위 카드는 그대로");
// 아래 카드가 위 카드보다 앞서지 않음(덮는 순서)
for (let sc = 0; sc <= 2000; sc += 50) for (let i = 0; i < 3; i++) assert(M.stackAt(sc, i, o).y <= M.stackAt(sc, i + 1, o).y, "순서 " + sc);
// 이어지는 전환: 양 끝이 정확히 a, b
const A = { x: 0, y: 0, w: 10, h: 10, r: 4 }, B = { x: 100, y: 50, w: 200, h: 100, r: 0 };
assert.deepStrictEqual(M.morphRect(A, B, 0), A); assert.deepStrictEqual(M.morphRect(A, B, 1), B);
assert.strictEqual(M.ease(0), 0); assert.strictEqual(M.ease(1), 1); assert(Math.abs(M.ease(.5) - 0.5) < 0.5);
console.log("움직임 셋 — 모두 통과");
