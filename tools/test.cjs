const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const React = require("react");
const renderer = require("react-test-renderer");
(async () => {
  const { act } = renderer,
    path = "app/src/main/assets/";
  const read = (f) => fs.readFileSync(path + f, "utf8");
  const ids = ["0-0", "0-1", "0-2"];
  let saved = JSON.stringify({
    res: { "0-1": "r" },
    cat: -1,
    mixed: false,
    session: { deck: ids, idx: 0, mode: "all", cat: -1 },
  });
  let accentUsed = "",
    root,
    spoken = "",
    backup = "",
    alerts = [],
    reloaded = 0;
  const events = {};
  const mock = {
    speakAccent: (t, a) => {
      accentUsed = t + a;
      return "";
    },
    load: () => saved,
    save: (d) => {
      saved = d;
      return true;
    },
    exportProgress: (t) => {
      backup = t;
    },
    stop() {},
    speak: (t) => {
      spoken = t;
      return "";
    },
  };
  const window = {
    ToeicAndroid: mock,
    alert: (m) => alerts.push(m),
    confirm: () => true,
    location: {
      reload() {
        reloaded++;
      },
    },
    addEventListener: (e, f) => (events[e] = f),
    removeEventListener: (e) => delete events[e],
  };
  const document = { getElementById: () => ({}), addEventListener() {}, removeEventListener() {} };
  const context = vm.createContext({
    window,
    document,
    console,
    React,
    ReactDOM: {
      createRoot: () => ({
        render: (e) => {
          root = renderer.create(e);
        },
      }),
    },
    setInterval,
    clearInterval,
    setTimeout,
    clearTimeout,
  });
  const run = (s) => vm.runInContext(s, context);
  const html = read("index.html");
  assert(html.includes('href="study.css"'));
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(scripts, [
    "original.js",
    "vocabulary.js",
    "alignment.js",
    "coach.js",
    "study.js",
    "curriculum.js",
    "grammar.js",
    "workplace.js",
    "grammar-ui.js",
    "speaking.js",
    "speaking-ipa.js",
    "speaking-ui.js",
    "vocab-map.js",
    "vocab.js",
    "app.js",
  ]);
  await act(async () => {
    for (const script of scripts) vm.runInContext(read(script), context, { filename: script });
  });
  const cards = run("ALL");
  assert.equal(cards.length, 25000);
  assert.equal(new Set(cards.map((c) => c.id)).size, 25000);
  assert.equal(
    run("ALL.every(c=>BY_ID[c.id]===c&&CATS[c.cat]&&BATCHES.filter(b=>inCategory(c,b.value)).length===1)"),
    true,
  );
  assert.equal(
    run("ALL.every(c=>c.m && c.detail?.us && c.detail?.uk && c.ex && c.exVi && c.ex.slice(...c.q))"),
    true,
  );
  const button = (label) => {
    const b = root.root.findAllByType("button").find((b) => b.children.join("").includes(label));
    if (!b)
      throw new Error(
        "Missing control " +
          label +
          " " +
          root.root
            .findAllByType("button")
            .map((b) => b.children.join(""))
            .join(" "),
      );
    return b;
  };
  const click = (label) =>
    act(async () => {
      await button(label).props.onClick({ stopPropagation() {} });
    });
  const flush = () =>
    act(async () => {
      events["toeic-flush"]();
    });
  await flush();
  assert.equal(JSON.parse(saved).res["0-1"], "r");
  assert.equal(JSON.parse(saved).session.deck.length, 3);
  const ipaButtons = root.root
    .findAllByType("button")
    .filter(
      (b) =>
        b.children.includes("▶  ") && b.children.some((t) => typeof t === "string" && t.startsWith(" /")),
    );
  assert.equal(ipaButtons.length, 2);
  await act(async () => ipaButtons[0].props.onClick());
  assert.equal(accentUsed, "employeeUK");
  await act(async () => ipaButtons[1].props.onClick());
  assert.equal(accentUsed, "employeeUS");
  await click("Chưa nhớ");
  await flush();
  const again = JSON.parse(saved).schedule["0-0"];
  assert.equal(again[0], 0);
  assert(again[1] > Date.now() + 590000);
  await click("Đã nhớ");
  await flush();
  assert.equal(JSON.parse(saved).schedule["0-1"][0], 1);
  await click("Nghe và gõ");
  await click("Nghe phát âm");
  assert.equal(spoken, "employee");
  const answer = async (word) => {
    await act(async () =>
      root.root.findByProps({ id: "quiz-answer" }).props.onChange({ target: { value: word } }),
    );
    await act(async () => root.root.findByType("form").props.onSubmit({ preventDefault() {} }));
    await flush();
    assert.equal(JSON.parse(saved).session.quizResult.ok, true);
  };
  await answer("employee");
  await click("Việt → Anh");
  await answer("employee");
  await click("Kiểm tra từ vựng");
  await answer("employee");
  await click("Xuất tiến độ");
  assert(JSON.parse(backup).progress.schedule["0-0"]);
  assert(backup.length < 8 * 1024 * 1024);
  const parsed = run("parseToeicBackup(" + JSON.stringify(backup) + ")");
  assert.equal(parsed.session.deck.length, 25000);
  assert.equal(parsed.schedule["0-0"][0], 1);
  await act(async () => window.receiveToeicBackup(backup));
  assert.equal(reloaded, 1);
  assert.equal(alerts.length, 0);
  assert.equal(run('dueCards({"0-0":[0,10],"0-1":[1,5]},-1,9).join()'), "0-1");
  assert.equal(run("scheduleAfter([1,500],true,10)[0]"), 1);
  assert.equal(run("scheduleAfter([1,500],true,501)[0]"), 2);
  assert.equal(run('Object.keys(readSchedule({bad:[1,0],"0-0":[100,0]})).length'), 0);
  await act(async () => root.unmount());
  saved = JSON.stringify({ res: {}, cat: -106, mixed: false, session: null });
  await act(async () => {
    root = renderer.create(React.createElement(run("ToeicFlashcards")));
  });
  await flush();
  const advanced = JSON.parse(saved).session;
  assert(
    advanced.deck.length > 700 &&
      advanced.deck.every((id) => run("BY_ID[" + JSON.stringify(id) + "].level") === "C2"),
  );
  await click("Nghe và gõ");
  await click("Nghe phát âm");
  assert.equal(spoken, run("termOf(BY_ID[" + JSON.stringify(advanced.deck[0]) + "])"));
  await act(async () => root.unmount());
  console.log(
    JSON.stringify({
      levels: run("Object.fromEntries(Object.keys(levelKeys).map(l=>[l,ALL.filter(c=>c.level===l).length]))"),
      pairs: cards.filter((c) => c.exampleKind !== "glossary").length,
      auto: cards.filter((c) => c.detail.auto).length,
      extras: cards.filter((c) => c.detail.use).length,
    }),
  );
  for (const c of cards.slice(8523)) assert.equal(c.ex.slice(...c.q).toLowerCase(), c.w);
  const maxBackup = JSON.stringify(
    {
      format: "toeic-progress-backup",
      version: 1,
      progress: {
        res: Object.fromEntries(cards.map((c) => [c.id, "r"])),
        schedule: Object.fromEntries(cards.map((c) => [c.id, [7, Date.now()]])),
        session: { cat: -1, deck: cards.map((c) => c.id) },
      },
    },
    null,
    2,
  );
  console.log("Backup bytes for 25000 rated cards", Buffer.byteLength(maxBackup));
  assert(Buffer.byteLength(maxBackup) < 8 * 1024 * 1024);
  saved = JSON.stringify({ res: { "0-0": "w" }, cat: -1, schedule: { "0-0": [0, 10] } });
  await act(async () => {
    root = renderer.create(React.createElement(run("ToeicFlashcards")));
  });
  await click("Đến hạn");
  await flush();
  assert.deepEqual(JSON.parse(saved).session.deck, ["0-0"]);
  await click("Đã nhớ");
  await flush();
  assert.equal(JSON.parse(saved).schedule["0-0"][0], 1);
  await act(async () => root.unmount());
  console.log(
    "PASS: all 25000 cards, legacy sessions, categories, IPA, review scheduling, three quiz modes, JSON backup and restore.",
  );
  const byId = run("BY_ID");
  for (const c of cards) {
    assert(c.primaryMeaning && c.displayWord && c.detail.uk.trim() && c.detail.us.trim());
    assert(c.q[0] >= 0 && c.q[0] < c.q[1] && c.q[1] <= c.ex.length, c.id);
    if (c.level) assert(/^[ABC][12]$/.test(c.level), c.id);
    if (["v3", "paired"].includes(c.exampleSource))
      assert.equal(c.ex.slice(...c.q).toLowerCase(), c.w.split(" (")[0].toLowerCase(), c.id);
  }
  const shifted = cards.find((c) => c.level !== "A1" && c.level);
  assert.equal(
    run(
      "restoreStudySession(" +
        JSON.stringify({ cat: -101, deck: [cards.find((c) => c.level === "A1").id, shifted.id], idx: 1 }) +
        ").idx",
    ),
    1,
  );
  assert.equal(byId["plus:plume"].ex, "A white plume decorated her hat.");
  assert.equal(byId["plus:mercenary"].ex, "The army hired a mercenary.");
  assert(byId["plus:verbatim"].ex.includes("verbatim transcript"));
  assert.equal(run("weak([1,2,1])"), true);
  assert.equal(run("weak([3,2,3])"), false);
  assert.equal(run('readScores({log:[{id:"0-0",ok:false},{id:"0-0",ok:true}]})["0-0"].join()'), "1,1,1");
  assert.equal(
    run('practicePool("plan",-1,{"0-2":[0,2,0]},{"0-1":[1,1]},{},100).slice(0,2).join()'),
    "0-1,0-2",
  );
  const full = JSON.parse(maxBackup);
  full.progress.scores = Object.fromEntries(cards.map((c) => [c.id, [10, 12, 3]]));
  assert(Buffer.byteLength(JSON.stringify(full)) < 8 * 1024 * 1024);
  saved = JSON.stringify({
    cat: -1,
    res: {},
    log: [
      { id: "0-2", ok: false, at: 1 },
      { id: "0-2", ok: false, at: 2 },
    ],
  });
  const mount = () =>
    act(async () => {
      root = renderer.create(React.createElement(run("ToeicFlashcards")));
    });
  await mount();
  await click("Hay quên ·");
  await flush();
  assert.deepEqual(JSON.parse(saved).session.deck, ["0-2"]);
  await click("Học đề xuất");
  await flush();
  assert.equal(JSON.parse(saved).session.deck.length, 20);
  await click("Chính tả ·");
  await click("Nghe câu");
  assert.equal(spoken, cards[0].ex);
  await answer(spoken.toLowerCase().replace(".", ""));
  assert.deepEqual(JSON.parse(saved).scores["0-0"], [1, 0, 1]);
  const vocab = run("Vocab");
  assert.equal(vocab.lists.length, 2);
  for (const path of vocab.lists) {
    const seen = new Set();
    for (const list of path) {
      for (const [i, g] of list.groups.entries()) {
        assert(g.ids.length > 0 && g.ids.length <= 20);
        if (i < list.groups.length - 1) assert.equal(g.ids.length, 20);
        for (const id of g.ids) {
          assert(!seen.has(id));
          assert(vocab.places.get(id).units.includes(g.key));
          seen.add(id);
        }
      }
    }
    assert.equal(seen.size, 25000);
    assert.equal(
      path.reduce((n, l) => n + l.estimated, 0),
      16277,
    );
  }
  assert(cards.every((c) => !c.level || vocab.at(c).level === c.level));
  assert(!JSON.stringify(root.toJSON()).includes("TOEIC nâng cao"));
  console.log("PASS two vocabulary paths, each covers all 25,000 IDs exactly once in packs of up to 20");
  for (const lvl of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
    await click(lvl);
    await flush();
    const { deck, mode } = JSON.parse(saved).session;
    assert.equal(mode, "test");
    assert.equal(new Set(deck).size, 20);
    assert(deck.every((id) => byId[id].level === lvl && !byId[id].legacyLevel));
  }
  const testDeck = JSON.parse(saved).session.deck;
  for (const [i, id] of testDeck.entries()) {
    const c = byId[id];
    if (i === 0) await click("Bỏ qua");
    else await answer(c.ex.slice(...c.q));
    if (i === 3) {
      await flush();
      await act(async () => root.unmount());
      await mount();
      assert.equal(JSON.parse(saved).session.points, 3);
    }
    await click("Câu tiếp theo");
  }
  await flush();
  assert.equal(JSON.parse(saved).session.points, 19);
  assert.equal(JSON.parse(saved).session.idx, 20);
  await click("Xuất tiến độ");
  assert.equal(run("parseToeicBackup(" + JSON.stringify(backup) + ").session.points"), 19);
  assert.deepEqual(JSON.parse(backup).progress.scores["0-2"], [0, 2, 0]);
  assert(JSON.stringify(root.toJSON()).includes("19 / 20"));
  await act(async () => root.unmount());
  console.log(
    "PASS v3: dictation, adaptive practice, all levels, score after relaunch, backup and data audit",
  );
  saved = JSON.stringify({
    res: { "0-1": "r" },
    cat: -1,
    session: { deck: ids, idx: 1, cat: -1, mode: "all" },
  });
  await mount();
  await click("Ngữ pháp");
  await click("Luyện tập");
  await click("Viết lại câu");
  await act(async () =>
    root.root
      .findByProps({ "aria-label": "Đáp án ngữ pháp" })
      .props.onChange({ target: { value: "incorrect" } }),
  );
  await act(async () => root.root.findByType("form").props.onSubmit({ preventDefault() {} }));
  await click("Cần ôn");
  await click("Câu tiếp theo");
  await flush();
  const g4 = JSON.parse(saved);
  assert.deepEqual(g4.grammar.active.results, [0]);
  assert.equal(g4.session.idx, 1);
  await act(async () => root.unmount());
  await mount();
  assert(JSON.stringify(root.toJSON()).includes("2/15"));
  await click("Xuất tiến độ");
  const restored = run("parseToeicBackup(" + JSON.stringify(backup) + ")");
  assert.equal(restored.grammar.active.results.length, 1);
  assert.equal(Object.keys(restored.grammar.errors).length, 1);
  await click("Từ vựng");
  await flush();
  assert.equal(JSON.parse(saved).session.idx, 1);
  await act(async () => root.unmount());
  console.log("PASS v4: grammar self-assessment, progress, vocabulary switch, backup and resume");
  const bank = run("Speaking");
  assert.equal(bank.topics.length, 120);
  assert.equal(new Set(bank.ids.map((k) => bank.item(k).prompt[0])).size, 1200);
  const dict = run("SpeakingIPA");
  for (const id of bank.ids) {
    const q = bank.item(id);
    assert.equal(q.answers.length, 3);
    assert.ok(run("Grammar").index.has(q.tip[0]));
    for (const [en, vi] of [q.prompt, ...q.answers.flat(), ...q.phrases]) {
      assert.ok(en && vi && !en.includes("undefined"));
      for (const w of en.toLowerCase().match(/[a-z]+(?:'[a-z]+)*/g) || [])
        assert.ok(dict[w]?.[0] && dict[w][1], w);
    }
  }
  assert.equal(new Set(bank.mock()).size, 12);
  const versions = bank.ids.flatMap((k) => bank.item(k).answers.map((a) => a.map((p) => p[0]).join(" ")));
  assert.equal(new Set(versions).size, 3600);
  for (const v of versions) {
    assert(!v.includes("~") && !v.includes("undefined"));
    assert.equal(bank.pauses(v).replaceAll(" / ", " "), v);
  }
  for (const entry of vocab.groups.values()) {
    const restored = run(
      "restoreStudySession(" + JSON.stringify({ deck: entry.ids, cat: entry.key, idx: 1 }) + ")",
    );
    assert.deepEqual(Array.from(restored.deck), Array.from(entry.ids));
    assert.equal(restored.cat, entry.key);
  }
  let profile = "{}",
    media = "";
  context.Event = class {
    constructor(type) {
      this.type = type;
    }
  };
  window.dispatchEvent = (e) => events[e.type]?.();
  window.SpeakingDevice = {
    readProfile: () => profile,
    writeProfile: (s) => {
      profile = s;
      return true;
    },
    hasTake: () => media === "saved",
    audio: (action) => {
      if (action === "record") media = "recording";
      if (action === "stop" && media === "recording") media = "saved";
      if (action === "delete") media = "deleted";
      if (action === "play") media = "playing";
      if (media) window.onTake?.(media);
    },
  };
  await mount();
  await click("Speaking");
  await act(async () =>
    window.receiveToeicBackup(
      JSON.stringify({
        format: "speaking-profile-v1",
        answers: { "t10-0": [["A private sample.", "Một câu riêng."]] },
      }),
    ),
  );
  await click("Luyện hôm nay");
  assert(JSON.stringify(root.toJSON()).includes("A private sample."));
  await click("UK");
  await click("▶ Cả đoạn");
  assert.equal(accentUsed, "A private sample.UK");
  await click("US");
  await click("▶ Cả đoạn");
  assert.equal(accentUsed, "A private sample.US");
  await click("Ẩn 60%");
  assert(!JSON.stringify(root.toJSON()).includes("A private sample."));
  await click("Ghi âm");
  assert.equal(media, "recording");
  await act(async () =>
    root.root
      .findAllByType("button")
      .find((n) => n.children.join("") === "Dừng")
      .props.onClick(),
  );
  assert.equal(media, "saved");
  await click("Xóa bản thu");
  assert.equal(media, "deleted");
  await click("☆ Lưu");
  await click("Đã luyện →");
  await flush();
  assert.equal(JSON.parse(saved).speaking.practice["t10-0"].count, 1);
  assert(!saved.includes("A private sample."));
  await click("Xuất tiến độ");
  assert(!backup.includes("A private sample."));
  const g5 = run("parseToeicBackup(" + JSON.stringify(backup) + ")");
  assert.equal(g5.speaking.stars[0], "t10-0");
  assert.equal(g5.speaking.practice["t10-0"].count, 1);
  await click("← Quay lại");
  await click("Bắt đầu phỏng vấn");
  await click("Đã trả lời →");
  await click("Kết thúc");
  assert(JSON.stringify(root.toJSON()).includes("Kết thúc phỏng vấn"));
  await act(async () => root.unmount());
  console.log("PASS v5: speaking content, IPA, profile isolation, accents, audio controls, mock, backup");
  process.exit(0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
