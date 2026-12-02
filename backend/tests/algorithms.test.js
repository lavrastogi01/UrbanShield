const test = require("node:test");
const assert = require("node:assert/strict");

test("Priority ordering: higher severity incidents come first", () => {
  const incidents = [
    { id: "1", severity: 3 },
    { id: "2", severity: 9 },
    { id: "3", severity: 6 },
  ];
  const sorted = [...incidents].sort((a, b) => b.severity - a.severity);
  assert.deepEqual(
    sorted.map((i) => i.id),
    ["2", "3", "1"]
  );
});

test("Shortest path distance: direct vs indirect route", () => {
  const dist = {
    A: { A: 0, B: 4, C: 10 },
    B: { A: 4, B: 0, C: 3 },
    C: { A: 10, B: 3, C: 0 },
  };
  const viaB = dist.A.B + dist.B.C;
  assert.equal(viaB < dist.A.C, true);
  assert.equal(viaB, 7);
});
