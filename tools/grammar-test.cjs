const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "../app/src/main/assets");
const ctx = vm.createContext({});
for (const file of ["curriculum.js", "grammar-contexts.js", "grammar.js", "workplace.js"]) {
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
const taught = new Set();
assert.equal(g.units.length, 84);
assert.equal(g.units.flatMap((unit) => unit.ids).length, 400);
for (const l of g.lessons) {
  assert.equal(l.unit.level, l.level);
  assert(l.unit.ids.includes(l.id) && l.unit.apply && l.unit.comparison);
  assert(l.study.vi && l.formula && l.extra.length > 0);
  assert(/\[[^\]]+\]/.test(l.study.marked));
  assert.equal(l.study.sentence, l.study.marked.replace(/[\[\]]/g, ""));
  assert.notEqual(l.study.incorrect, l.study.sentence);
  assert.equal(l.study.incorrect, l.study.gap.replace("____", l.study.wrong));
  assert(g.relatedIds(l).every((id) => id !== l.id && g.index.has(id)));
  taught.add(l.study.sentence);
  l.extra.forEach((ex, i) => {
    assert.equal(new Set(ex.options.map(g.norm)).size, 3, l.id);
    assert.equal(ex.gap.replace("____", ex.key), ex.sentence);
    assert.equal(ex.gap.replace("____", ex.wrong), ex.incorrect);
    assert(!/undefined|[%+@#~\[\]]/.test(ex.sentence + ex.vi + ex.options.join(" ")));
    assert(!exampleSet.has(ex.sentence), l.id);
    exampleSet.add(ex.sentence);
    for (let mode = 0; mode < 6; mode++) checkTask(g.idFor(l.id, mode, i + 10));
  });
  for (const mode of [undefined, 0, 1, 2, 3, 4, 5]) {
    const keys = g.lessonSet(l, g.restore(), mode);
    assert(keys.length >= 3 && keys.some((k) => g.task(k).id === l.id), l.id);
    assert.equal(new Set(keys.map((k) => g.task(k).ex.sentence)).size, keys.length);
    assert(keys.every((k) => mode === undefined || g.task(k).mode === mode));
    const retry = g.reviewSession(keys, "retry");
    assert.equal(new Set(retry.keys).size, keys.length);
    retry.keys.forEach((k, i) => {
      assert(!keys.includes(k), k);
      assert.equal(g.task(k).id, g.task(keys[i]).id);
      assert.equal(g.task(k).mode, g.task(keys[i]).mode);
    });
  }
}
assert.equal(taught.size, 400);
assert([...taught].every((text) => !exampleSet.has(text)));
assert.equal(exampleSet.size, 4413);
const oldError = "A1-11:0:0";
const retry = g.reviewSession([oldError], "retry");
const pending = g.restore(JSON.parse(JSON.stringify({ active: retry, errors: { [oldError]: 1000 } })));
assert.equal(pending.active.retryOf[0], oldError);
const fixed = g.grade(pending, g.task(retry.keys[0]).answer);
assert.equal(Object.keys(fixed.errors).length, 0);
const missed = g.grade(pending, "");
assert.deepEqual(Object.keys(missed.errors), [retry.keys[0]]);
assert.equal(g.grade({ ...g.restore(), active: g.session(["A1-04:1:0"], "test") }, "isn’t").active.results[0], 1);
assert.equal(g.restore({active: {...retry, retryOf: ["B2-01:0:0"]}}).active.retryOf, undefined);
for (const r of g.rewrite) {
  assert(g.index.has(r.base));
  assert.equal(new Set(r.examples.map((e) => e.source)).size, 100);
  for (const ex of r.examples)
    assert(ex.source !== ex.sentence && !/OBJECT|PASSIVE|undefined|[%~]/.test(ex.sentence + ex.source));
  g.idsFor(r, 6).forEach(checkTask);
}
for (const l of g.index.values()) if (l.workplace) g.idsFor(l, 0).forEach(checkTask);
assert.equal(ids.size, 28502);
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
  "PASS grammar: 84 units, 400 study examples, 4,413 practice sentences, 28,502 keys, 700 tests and progress round-trip",
);
