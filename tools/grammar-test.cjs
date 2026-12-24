const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "../app/src/main/assets");
const ctx = vm.createContext({});
for (const file of ["curriculum.js", "grammar.js", "workplace.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), ctx, { filename: file });
}
const g = vm.runInContext("Grammar", ctx);
const exampleSet = new Set(),
  ids = new Set();
const max = g.restore();
function checkTask(k) {
  const q = g.task(k);
  assert(q && q.answer && q.ex.vi, k);
  assert(!ids.has(k));
  ids.add(k);
  const initial = { ...g.restore(), active: g.session([k], "test") };
  const good = g.grade(initial, q.answer);
  assert.equal(good.active.results[0], 1);
  assert.equal(g.grade(good, q.answer), good);
  const bad = g.grade(initial, "", undefined, 1000);
  assert.equal(bad.active.results[0], 0);
  assert.equal(bad.errors[k], 601000);
  max.errors[k] = 601000;
}
assert.deepEqual(
  Array.from(g.levels, (x) => g.topicLevels(x).length),
  [60, 70, 75, 80, 70, 45],
);
for (const l of g.lessons) {
  assert(l.rule && l.group && l.title);
  assert.equal(l.examples.length, 10);
  for (const e of l.examples) {
    assert.equal(new Set(e.options.map(g.norm)).size, 3);
    assert.equal(e.gap.replace("____", e.key), e.sentence);
    assert.equal(e.gap.replace("____", e.wrong), e.incorrect);
    assert(!/undefined|[%+@#~\[\]]/.test(e.sentence + e.vi + e.options.join(" ")));
    exampleSet.add(e.sentence);
  }
  for (let m = 0; m < 6; m++) g.idsFor(l, m).forEach(checkTask);
}
assert.equal(exampleSet.size, 4000);
for (const r of g.rewrite) {
  assert(g.index.has(r.base));
  assert.equal(new Set(r.examples.map((e) => e.source)).size, 100);
  for (const ex of r.examples)
    assert(ex.source !== ex.sentence && !/OBJECT|PASSIVE|undefined|[%~]/.test(ex.sentence + ex.source));
  g.idsFor(r, 6).forEach(checkTask);
}
for (const l of g.index.values()) if (l.workplace) g.idsFor(l, 0).forEach(checkTask);
assert.equal(ids.size, 26024);
assert.equal(Object.keys(g.restore(max).errors).length, ids.size);
const seen = new Set();
for (const level of [null, ...g.levels])
  for (let n = 1; n <= 100; n++) {
    const paper = g.paper(level, n);
    assert.equal(new Set(paper).size, 20);
    assert(paper.every((key) => ids.has(key) && (!level || g.task(key).lesson.level === level)));
    seen.add(paper.join());
  }
assert.equal(seen.size, 700);
let data = g.restore();
data.active = { ...g.session(g.paper("C1", 5), "C1", true), testId: "C1-5" };
for (let i = 0; i < 20; i++) {
  const q = g.task(data.active.keys[i]);
  data = g.restore(JSON.parse(JSON.stringify(g.grade(data, i === 2 ? "" : q.answer))));
}
assert.equal(data.tests["C1-5"], 19);
assert.equal(data.active.inputs.length, 20);
assert.equal(Object.keys(data.errors).length, 1);
const k = Object.keys(data.errors)[0];
data.active = g.session([k], "again");
data = g.grade(data, g.task(k).answer);
assert.equal(Object.keys(data.errors).length, 0);
assert.equal(g.restore({ active: { keys: ["__proto__"], results: [0] } }).active, null);
console.log(
  "PASS grammar: 400 topics, 4,000 sentence pairs, 26,024 exercise keys, 700 tests and progress round-trip",
);
