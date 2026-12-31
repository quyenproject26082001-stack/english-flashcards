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
    "grammar-contexts.js",
    "grammar.js",
    "workplace.js",
    "grammar-ui.js",
    "speaking-sets.js",
    "speaking.js",
    "speaking-ipa.js",
    "speaking-ui.js",
    "vocab-map.js",
    "vocab.js",
    "writing-bank.js",
    "writing.js",
    "meaning-bank.js",
    "meaning-contexts.js",
    "meaning.js",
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
  const lookup = () => root.root.findByProps({ role: "search", "aria-label": "Tra nhanh từ vựng" });
  const findWord = (value) =>
    act(async () => lookup().findByType("input").props.onChange({ target: { value } }));
  const results = () => lookup().findAllByType("strong").map((el) => el.children.join(""));
  const previewFirst = () =>
    act(async () => lookup().findByProps({ className: "vc-scroll" }).findAllByType("button")[0].props.onClick());
  const beforeLookup = JSON.parse(saved);
  await findWord("gỗ");
  assert.equal(results()[0], "wood");
  await findWord("go");
  assert.equal(results()[0], "go");
  await findWord("nhan vien");
  assert.equal(results()[0], "employee");
  assert.equal(results().length, 20);
  await click("Xem thêm kết quả");
  assert(results().length > 20);
  await findWord("  BANK   statement ");
  assert.equal(results()[0], "bank statement");
  await findWord("ngân hàng");
  assert.equal(results()[0], "bank");
  await findWord("bank");
  await previewFirst();
  const bankCard = run('grammarLexicon.get("bank")');
  assert.equal(results()[0], bankCard.displayWord);
  assert(lookup().findAllByType("div").some((node) => node.children.includes(bankCard.m)));
  await act(async () => lookup().findByProps({ className: "study-ipa" }).findAllByType("button")[1].props.onClick());
  assert.equal(accentUsed, "bankUS");
  await click("← Kết quả");
  assert.equal(results()[0], "bank");
  await findWord("zzzzzzznotaword");
  assert(lookup().findByProps({ role: "status" }).children.join("").includes("Không tìm thấy"));
  await act(async () => lookup().findAllByType("button")[0].props.onClick());
  assert.equal(lookup().findByType("input").props.value, "");
  await flush();
  for (const key of ["session", "daily", "schedule", "res", "recent"]) {
    assert.deepEqual(JSON.parse(saved)[key], beforeLookup[key], key);
  }
  console.log("PASS quick lookup: English, Vietnamese, pagination, preview, IPA and preserved session");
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
  const today = run("studyDate(Date.now())");
  const activity = parsed.daily[today];
  assert.deepEqual([...activity.fresh], ["0-0"]);
  assert.deepEqual([...activity.reviewed], ["0-1"]);
  assert.equal(activity.attempts, 5);
  assert.equal(activity.correct, 4);
  await act(async () => window.receiveToeicBackup(backup));
  assert.equal(reloaded, 1);
  assert.equal(alerts.length, 0);
  assert.equal(run('dueCards({"0-0":[0,10],"0-1":[1,5]},-1,9).join()'), "0-1");
  const scheduleAfter = run("scheduleAfter");
  const day = 86400000;
  let entry = scheduleAfter(undefined, true, 0);
  assert.equal(entry[1], 600000);
  assert.equal(scheduleAfter(entry, true, 100), entry);
  entry = run("readSchedule")({ "0-0": entry })["0-0"];
  for (const target of [1, 3, 7, 21, 45, 90, 180, 360]) {
    entry = scheduleAfter(entry, true, entry[1]);
    assert.equal(entry[1], target * day);
  }
  assert.equal(scheduleAfter([2, 0], true, 0, "hard")[1], 2 * day);
  assert.equal(scheduleAfter([2, 0], true, 0, "easy")[1], 18 * day);
  assert.equal(scheduleAfter([2, 0], false, 0)[1], 600000);
  const recordDay = run("recordDay");
  let days = recordDay({}, "2026-12-31", "0-0", true, false, 7);
  days = recordDay(days, "2026-12-31", "0-0", false, true, 5);
  days = recordDay(days, "2027-01-01", "0-0", false, true, 10);
  const restoredDays = run("readDaily")(JSON.parse(JSON.stringify(days)));
  assert.equal(restoredDays["2026-12-31"].seconds, 12);
  assert.equal(restoredDays["2026-12-31"].reviewed.length, 0);
  assert.equal(restoredDays["2027-01-01"].reviewed[0], "0-0");
  assert.equal(run("studyStreak")(restoredDays, "2027-01-02"), 2);
  assert.equal(run("studyStreak")(restoredDays, "2027-01-03"), 0);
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
  const legacyProgress = saved;
  const firstPack = run("Vocab.first");
  const localId = firstPack.ids[0];
  const outsideId = run("Vocab.first.list.groups[1].ids[0]");
  saved = JSON.stringify({
    cat: firstPack.key,
    res: { [localId]: "r", [outsideId]: "w" },
    schedule: { [localId]: [1, 20], [outsideId]: [0, 10] },
  });
  await mount();
  await click("Học 19 từ mới");
  await flush();
  assert.deepEqual(JSON.parse(saved).session.deck, [...firstPack.ids.slice(1)]);
  await click("Khó nhớ");
  await click("Rất dễ");
  await flush();
  const progress = JSON.parse(saved);
  assert.equal(progress.schedule[firstPack.ids[1]][0], 0);
  assert.equal(progress.schedule[firstPack.ids[2]][0], 1);
  assert.equal(progress.daily[today].fresh.length, 2);
  await click("Ôn mọi nhóm · 2");
  await flush();
  assert.deepEqual(JSON.parse(saved).session.deck, [outsideId, localId]);
  await click("Đã nhớ");
  await flush();
  await act(async () => root.unmount());
  await mount();
  await flush();
  assert.deepEqual(JSON.parse(saved).daily[today].reviewed, [outsideId]);
  assert.equal(JSON.parse(saved).daily[today].fresh.length, 2);
  await act(async () => root.unmount());
  saved = legacyProgress;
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
  const beforeGrammar = saved;
  await mount();
  await click("Ngữ pháp");
  await act(async () => root.root.findByProps({ children: "Mạo từ a" }).parent.props.onClick());
  const screenText = () => JSON.stringify(root.toJSON());
  assert(screenText().includes("a table"));
  assert(screenText().includes("Could we get an table for two?"));
  await click("So sánh cách dùng");
  assert(screenText().includes("an empty table") && screenText().includes("the table"));
  await click("Thử tự diễn đạt");
  const trial = root.root.findByProps({ className: "gm-card gm-unit" });
  await act(async () => trial.findAllByType("button").find((b) => b.children.join("") === "Writing").props.onClick());
  assert(root.root.findByProps({ "aria-label": "Đoạn viết thử" }));
  await click("Luyện 6 câu");
  assert(screenText().includes("Could I borrow ____ pen?"));
  for (let i = 0; i < 6; i++) {
    await click("Bỏ qua");
    await click(i === 5 ? "Xem kết quả" : "Câu tiếp theo");
  }
  await click("Ôn 6 lỗi");
  assert(screenText().includes("Let's get ____ taxi."));
  await act(async () => root.unmount());
  saved = beforeGrammar;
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
  assert.deepEqual(Array.from(bank.bands), ["6.5", "7.0", "7.5", "8.0+"]);
  assert.equal(bank.goals.length, bank.bands.length);
  assert.equal(bank.drills.length, bank.bands.length);
  assert(bank.ranges.every((range) => parseFloat(range) >= 6.5));
  for (const band of ["5.0", "5.5", "6.0", ...bank.bands]) {
    const state = bank.restore({band, stars: ["p2-52-0"], practice: {"t10-0": {count: 3, at: 100}}});
    assert.equal(state.band, Number(band) < 6.5 ? "6.5" : band);
    assert.equal(state.practice["t10-0"].count, 3);
    assert.equal(state.stars[0], "p2-52-0");
  }
  assert.equal(bank.topics.length, 120);
  assert.equal(new Set(bank.ids.map((k) => bank.item(k).prompt[0])).size, 1200);
  const dict = run("SpeakingIPA");
  const spokenText = (pairs) => pairs.map(([en]) => en).join(" ");
  const wordCount = (pairs) => spokenText(pairs).trim().split(/\s+/).length;
  const checkShadowing = (pairs, id) => {
    for (const [en, vi] of pairs) {
      assert(!/[.!?][”"]?\s+/.test(en), id + " multiple sentences in one audio clip");
      assert(!/[.!?][”"]?\s+/.test(vi), id + " multiple sentences in one translation");
    }
  };
  const checkSample = (q, min, max) => {
    const full = q.sample;
    checkShadowing(full, q.id);
    assert(wordCount(full) >= min && wordCount(full) <= max, q.id);
    const sentences = spokenText(full).split(/(?<=[.!?])\s+/);
    assert.equal(new Set(sentences).size, sentences.length, q.id);
    assert(full.length >= 2, q.id);
    assert(full.length <= bank.maxProfileLines, q.id);
    assert(full.every((pair) => pair.length === 2 && pair.every((v) => v.trim() && v.length <= 400)), q.id);
  };
  const checkPhrases = (sample, phrases, id) => {
    const answer = spokenText(sample).toLowerCase();
    assert(phrases.length > 0, id);
    for (const [phrase, translation] of phrases) {
      assert(phrase.trim() && translation.trim() && answer.includes(phrase.toLowerCase()), id + " " + phrase);
    }
  };
  for (const id of bank.ids) {
    const q = bank.item(id);
    checkPhrases(q.sample, q.phrases, id);
    checkSample(q, 12, 60);
    assert.ok(run("Grammar").index.has(q.tip[0]));
    for (const [en, vi] of [q.prompt, ...q.sample, ...q.phrases]) {
      assert.ok(en && vi && !en.includes("undefined"));
      for (const w of en.toLowerCase().match(/[a-z]+(?:'[a-z]+)*/g) || [])
        assert.ok(dict[w]?.[0] && dict[w][1], w);
    }
  }
  assert.equal(new Set(bank.mock()).size, 12);
  for (const part of [1, 2, 3]) {
    assert.equal(new Set(bank.byPart[part].map((t) => t.group)).size, 12);
    assert.equal(new Set(bank.byPart[part].map((t) => bank.difficulty(t.i))).size, 3);
  }
  const singleTopic = bank.mock([bank.topics[52]]);
  assert.equal(new Set(singleTopic).size, 4);
  assert(singleTopic.every((key) => key.startsWith("t52-")));
  for (const topic of bank.topics) {
    // Next visits all ten questions, including pairs that never appear together in a mock.
    const sentences = new Set();
    for (const id of bank.topicIds(1, topic.i)) {
      for (const sentence of spokenText(bank.item(id).sample).split(/(?<=[.!?])\s+/)) {
        assert(!sentences.has(sentence), id + " repeats " + sentence);
        sentences.add(sentence);
      }
    }
    const mockLines = bank.mock([topic]).flatMap((id) => bank.item(id).sample.map(([en]) => en));
    assert.equal(new Set(mockLines).size, mockLines.length, topic.name);
  }
  const samples = bank.ids.map((id) => spokenText(bank.item(id).sample));
  assert.equal(new Set(samples).size, 1200);
  for (const v of samples) {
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
  assert.equal(bank.valid.size, 1812);
  assert.equal(bank.partIds[2].length, 120);
  assert.equal(bank.partIds[3].length, 492);
  for (const topic of bank.byPart[3]) {
    const ids = bank.topicIds(3, topic.i);
    assert.equal(ids.length, topic.ids.length);
    const exam = bank.discussionMock(topic.i);
    assert.equal(new Set(exam).size, 4);
    assert(exam.every((id) => ids.includes(id)));
  }
  const speakingScript = bank.item("p2-52-0");
  const telling = spokenText(speakingScript.sample);
  const testCopy = telling.indexOf("tested a script on copies");
  const error = telling.indexOf("nine pictures instead of ten");
  const resolution = telling.indexOf("I now sort a whole trip");
  assert(testCopy >= 0 && error > testCopy && resolution > error);
  const intro = spokenText(bank.item("t0-0").sample);
  assert(intro.includes("one conversation going on"));
  assert(!intro.includes("They can point out"));
  assert(!spokenText(bank.item("t43-9").sample).includes("with subtitles"));
  const coding = spokenText(bank.item("p3-52-0").sample);
  assert(coding.startsWith("I'd give every child a chance to try coding"));
  assert(coding.includes("make more advanced lessons optional"));
  const heatwaves = bank.item("p3-90-4");
  assert(heatwaves.prompt[0].includes("heatwaves"));
  assert(heatwaves.phrases.length > 0);
  assert.equal(bank.restore({ stars: [heatwaves.id] }).stars[0], heatwaves.id);
  for (const [topicId, phrase] of [
    [38, "breaks I've taken at work"],
    [85, "A conversation with my father surprised me"],
    [113, "The museum that surprised me most"],
  ]) {
    const cue = bank.item(bank.topicIds(2, topicId)[0]);
    assert(cue.sample[0][0].includes(phrase), cue.id);
  }
  const ipaCheck = ([en, vi]) => {
    assert(en && vi && en.length <= 400 && vi.length <= 400);
    for (const word of en.toLowerCase().match(/[a-z]+(?:'[a-z]+)*/g) || [])
      assert(dict[word]?.[0] && dict[word][1], word);
  };
  for (const language of [0, 1]) {
    const outlines = bank.partIds[2].map((id) => bank.item(id).points.map((point) => point[language]).join("|"));
    assert.equal(new Set(outlines).size, outlines.length, "Repeated Part 2 outline");
  }
  for (const part of [2, 3]) {
    assert.equal(bank.byPart[part].filter((t) => !t.compact).length, 6);
    assert.equal(new Set(bank.partIds[part].map((k) => bank.item(k).prompt[0])).size, bank.partIds[part].length);
    for (const key of bank.partIds[part]) {
      const q = bank.item(key);
      assert.equal(q.part, part);
      checkPhrases(q.sample, q.phrases, key);
      assert.equal(bank.topicIds(part, q.t.i)[q.j], key);
      assert.equal(q.points.length, part === 2 ? 4 : 0);
      if (q.t.compact) {
        checkSample(q, part === 2 ? 120 : 12, part === 2 ? 190 : 120);
        assert([4, 5].includes(bank.topicIds(3, q.t.i).length));
        assert.equal(bank.topicIds(1, q.t.i).length, 10);
        [q.prompt, ...q.points, ...q.sample, ...q.phrases].forEach(ipaCheck);
        continue;
      }
      [q.prompt, ...q.points, ...q.sample, ...q.phrases].forEach(ipaCheck);
      if (part === 2) {
        checkSample(q, 200, 250);
        assert([4, 5].includes(bank.topicIds(3, q.t.i).length));
      } else {
        checkSample(q, 70, 110);
      }
    }
  }
  assert.equal(bank.developerWork.length, 10);
  for (const [i, sample] of bank.developerWork.entries()) {
    checkPhrases(sample, bank.developerPhrases[i], "Android " + i);
    checkShadowing(sample, "Android " + i);
    assert(wordCount(sample) >= 40 && wordCount(sample) <= 70);
    sample.forEach(ipaCheck);
  }
  const legacy = bank.restore({ practice: { "t10-0": { count: 4, at: 100 } } });
  assert.equal(legacy.band, "7.0");
  assert.equal(legacy.part, 1);
  let review = legacy.practice["t10-0"];
  for (const offset of [1, 3, 7, 21]) {
    assert.equal(review.due, 100 + offset * day);
    assert.equal(bank.reviewAfter(review, review.due - 1).due, review.due);
    assert.deepEqual([...bank.dueFor(1, { "t10-0": review }, review.due)], ["t10-0"]);
    review = bank.reviewAfter(review, review.due);
  }
  assert.equal(bank.restore({ practice: { "t10-0": review } }).practice["t10-0"].due, 0);
  assert.equal(bank.timer(2, 59).left, 1);
  assert.equal(bank.timer(2, 60).left, 120);
  assert.equal(bank.timer(2, 180).left, 0);
  assert.equal(bank.timer(3, 300).left, 0);
  assert.equal(bank.timer(1, 30, true).left, 0);
  assert.equal(bank.timer(3, 60, true).left, 0);

  const changeBand = async (value) =>
    act(async () =>
      root.root
        .findByType("main")
        .findAllByType("select")
        .find((element) => element.props["aria-label"] === "Band mục tiêu")
        .props.onChange({ target: { value } }),
    );
  await click("Về Speaking");
  await changeBand("6.5");
  const topicButtons = root.root.findByProps({ className: "sp-grid" }).findAllByType("button");
  await act(async () => topicButtons[57].props.onClick());
  await click("Luyện 10 câu");
  assert.equal(button("← Đoạn trước").props.disabled, true);
  assert.equal(button("Tiếp theo →").props.disabled, false);
  await click("▶ Cả đoạn");
  assert.equal(accentUsed, spokenText(bank.item("t57-0").sample) + "US");
  await click("Tiếp theo →");
  await click("▶ Cả đoạn");
  assert.equal(accentUsed, spokenText(bank.item("t57-1").sample) + "US");
  assert(accentUsed.includes("ten minutes"));
  await click("← Đoạn trước");
  await click("▶ Cả đoạn");
  assert.equal(accentUsed, spokenText(bank.item("t57-0").sample) + "US");
  await click("← Quay lại");
  await click("← Chủ đề");
  await click("Part 2");
  const filterBy = (label, value) => act(async () =>
    root.root.findByProps({ "aria-label": label }).props.onChange({ target: { value } }));
  const screen = () => JSON.stringify(root.toJSON());
  assert(!screen().includes("Chuyển phần học"));
  for (const topic of bank.topics) {
    const parts = bank.fullMock([topic]);
    assert.deepEqual(Array.from(parts, (list) => list.length), [12, 1, 4]);
    assert.equal(new Set(parts.flat()).size, 17);
    assert(parts[0].every((key) => bank.item(key).t.i !== topic.i));
    assert(parts.slice(1).flat().every((key) => bank.item(key).t.i === topic.i));
  }
  // Advance only the speaking clock, leaving the real application's other timers alone.
  const realInterval = context.setInterval;
  let tick;
  context.setInterval = (callback, ms) => {
    if (ms !== 500) return realInterval(callback, ms);
    tick = callback;
    return null;
  };
  run("globalThis.realNow = Date.now; globalThis.examTime = Date.now(); Date.now = () => examTime");
  const advance = (seconds) => act(async () => {
    run("examTime += " + seconds * 1000);
    tick();
  });
  await click("Thi thử 3 Part");
  await advance(300);
  assert(screen().includes("Part 2/3") && screen().includes("Chuẩn bị"));
  await advance(60);
  assert(root.root.findByType("textarea").props.readOnly);
  await advance(120);
  assert(screen().includes("Part 3/3"));
  await advance(300);
  assert(screen().includes("0 / 17 câu · 13:00"));
  await click("Về Speaking");
  await click("Thi thử 3 Part");
  await click("Dừng thi");
  assert(screen().includes("0 / 17 câu"));
  await click("Về Speaking");
  run("Date.now = realNow");
  context.setInterval = realInterval;
  await click("Part 2");
  await filterBy("Loại đề", "solo");
  await click("7.5–8.0+");
  await filterBy("Tìm chủ đề", "chương trình nhỏ");
  assert(screen().includes("1 / 120 chủ đề"));
  await click("6.5");
  assert(screen().includes("Không tìm thấy"));
  await click("7.5–8.0+");
  await click("Thi thử 3 Part");
  assert(screen().includes("Part 1/3"));
  for (let i = 0; i < 12; i++) await click("Đã trả lời →");
  assert(screen().includes("Part 2/3") && screen().includes("Describe a small program"));
  assert.equal(root.root.findAllByProps({ className: "sp-sample-nav" }).length, 0);
  await click("Bắt đầu nói ngay");
  await click("Đã trả lời →");
  assert(screen().includes("Part 3/3") && screen().includes("Should all children learn to code?"));
  for (let i = 0; i < 4; i++) await click("Đã trả lời →");
  assert(screen().includes("17 / 17 câu"));
  await act(async () => root.root.findAllByProps({ className: "sp-question" })[12].props.onClick());
  assert(screen().includes("Describe a small program"));
  await click("← Quay lại");
  assert(screen().includes("Tổng kết thi thử 3 Part"));
  await click("Về Speaking");
  assert(screen().includes("1 / 120 chủ đề"));
  assert.equal(root.root.findByProps({ "aria-label": "Loại đề" }).props.value, "solo");
  await click("Bốc thẻ ngẫu nhiên");
  assert(screen().includes("Describe a small program"));
  await click("Kết thúc");
  await act(async () => root.root.findByProps({ className: "sp-question" }).props.onClick());
  assert(screen().includes("Có mẫu tham khảo"));
  await click("Xem bài mẫu");
  await click("▶ Cả đoạn");
  assert.equal(accentUsed, spokenText(speakingScript.sample) + "US");
  await click("Nói nhại");
  for (const [i, [sentence]] of speakingScript.sample.entries()) {
    if (i) await click("›");
    await click("▶ Câu " + (i + 1) + "/" + speakingScript.sample.length);
    assert.equal(accentUsed, sentence + "US");
  }
  assert.equal(root.root.findByProps({ "aria-label": "Câu sau" }).props.disabled, true);
  await click("Nghe mẫu");
  await click("Ẩn bài mẫu");
  await click("Soạn câu trả lời");
  await filterBy("English 1", "I built a small game.");
  await click("Lưu riêng");
  await click("▶ Cả đoạn");
  assert.equal(accentUsed, "I built a small game.US");
  await click("Cùng chủ đề · Part 3");
  await click("Luyện 4 câu");
  assert(screen().includes("Should all children learn to code?"));
  await click("Đã luyện →");
  await flush();
  assert.equal(JSON.parse(saved).speaking.practice["p3-52-0"].count, 2);
  const beforeNextSample = JSON.parse(saved).speaking.practice;
  await click("Xem bài mẫu");
  await click("Tiếp theo →");
  assert(screen().includes(bank.item("p3-52-2").prompt[0]));
  assert(screen().includes(spokenText(bank.item("p3-52-2").sample)));
  await flush();
  assert.deepEqual(JSON.parse(saved).speaking.practice, beforeNextSample);
  assert.equal(JSON.parse(saved).speaking.last, "p3-52-2");
  await click("Tiếp theo →");
  assert(screen().includes(bank.item("p3-52-3").prompt[0]));
  assert.equal(button("Tiếp theo →").props.disabled, true);
  await click("← Đoạn trước");
  assert(screen().includes(spokenText(bank.item("p3-52-2").sample)));
  assert.equal(button("Tiếp theo →").props.disabled, false);
  await flush();
  assert.deepEqual(JSON.parse(saved).speaking.practice, beforeNextSample);
  assert.equal(JSON.parse(saved).speaking.last, "p3-52-2");
  await click("← Quay lại");
  await click("← Chủ đề");
  await click("Xóa bộ lọc");
  await click("Part 2");
  await filterBy("Loại đề", "sample");
  const filteredCues = bank.byPart[2].filter((t) => !t.compact).map((t) => bank.item(t.ids[0]));
  await act(async () => root.root.findByProps({ className: "sp-grid" }).findAllByType("button")[0].props.onClick());
  await click("Luyện thẻ đề");
  assert.equal(button("← Đoạn trước").props.disabled, true);
  await click("Tiếp theo →");
  assert(screen().includes(filteredCues[1].prompt[0]));
  assert(screen().includes("2/" + filteredCues.length + " · " + filteredCues[1].t.name));
  assert(screen().includes(spokenText(filteredCues[1].sample)));
  assert(button("Hoàn thành"));
  await click("← Đoạn trước");
  assert(screen().includes(filteredCues[0].prompt[0]));
  await flush();
  assert.deepEqual(JSON.parse(saved).speaking.practice, beforeNextSample);
  await click("← Quay lại");
  await act(async () => root.root.findByProps({ className: "sp-question" }).props.onClick());
  await click("Tiếp theo →");
  await click("← Quay lại");
  assert(screen().includes(filteredCues[1].prompt[0]));
  await click("← Chủ đề");
  await click("Bốc thẻ ngẫu nhiên");
  const memo = root.root.findByType("textarea");
  await act(async () => memo.props.onChange({ target: { value: "a private note" } }));
  assert(!JSON.stringify(root.toJSON()).includes("▶ Cả đoạn"));
  await click("Bắt đầu nói ngay");
  assert(root.root.findByType("textarea").props.readOnly);
  await click("Ghi âm");
  await click("Đã trả lời →");
  assert.equal(media, "saved");
  await flush();
  const spokenProgress = JSON.parse(saved).speaking;
  const cueId = spokenProgress.last;
  assert.equal(spokenProgress.part, 2);
  assert.equal(spokenProgress.band, "6.5");
  assert.equal(spokenProgress.practice[cueId].count, 1);
  assert(!saved.includes("a private note"));
  const cue = bank.item(cueId);
  await act(async () => root.root.findByProps({ className: "sp-question" }).props.onClick());
  await changeBand("7.0");
  await click("▶ Cả đoạn");
  assert.equal(accentUsed, spokenText(cue.sample) + "US");
  const passage = () => root.root.findByProps({ className: "sp-passage" });
  assert.deepEqual(passage().findByProps({ className: "sp-english" }).children, [spokenText(cue.sample)]);
  assert.equal(passage().findAllByType("p").length, 1);
  await click("Dịch");
  assert.deepEqual(passage().findByProps({ className: "sp-vietnamese" }).children,
    [cue.sample.map((pair) => pair[1]).join(" ")]);
  await click("IPA");
  assert.equal(passage().findAllByProps({ className: "sp-ipa" }).length, 1);
  await click("Nói nhại");
  assert.equal(passage().findByType("mark").children[0], bank.pauses(cue.sample[0][0]));
  await click("›");
  await click("▶ Câu 2/");
  assert.equal(accentUsed, cue.sample[1][0] + "US");
  await click("Nghe mẫu");
  await click("Dịch");
  await click("IPA");
  await click("Sửa câu riêng");
  assert.equal(root.root.findAllByType("textarea").length, cue.sample.length * 2);
  await click("Lưu riêng");
  assert.equal(JSON.stringify(JSON.parse(profile)[cueId]), JSON.stringify(cue.sample));
  await act(async () => bank.importProfile({ answers: { [cueId]: cue.sample } }));
  assert.throws(() => bank.importProfile({ answers: { [cueId]: [...cue.sample, ...cue.sample] } }));
  await click("Cùng chủ đề · Part 3");
  await click("Luyện " + bank.topicIds(3, cue.t.i).length + " câu");
  await changeBand("7.0");
  await click("▶ Cả đoạn");
  const discussion = bank.item(bank.topicIds(3, bank.item(cueId).t.i)[0]);
  assert.equal(accentUsed, discussion.sample.map(([en]) => en).join(" ") + "US");
  await click("Đã luyện →");
  await click("Xuất tiến độ");
  const speakingBackup = run("parseToeicBackup(" + JSON.stringify(backup) + ")").speaking;
  assert.equal(speakingBackup.part, 3);
  assert.equal(speakingBackup.practice[discussion.id].count, 1);
  assert.equal(speakingBackup.practice[cueId].due, spokenProgress.practice[cueId].due);
  await click("← Quay lại");
  await click("← Chủ đề");
  await click("Part 1");
  await click("★ Đã lưu ·");
  await click("Mẫu chung");
  for (const band of bank.bands) {
    await changeBand(band);
    await click("▶ Cả đoạn");
    assert.equal(accentUsed, spokenText(bank.developerWork[0]) + "US");
  }
  assert(screen().includes("Mẫu nâng cao"));
  assert(!screen().includes("So sánh mẫu"));
  assert.equal(root.root.findAllByProps({ "aria-label": "Độ dài" }).length, 0);
  await click("Tự nói");
  await click("Luyện 30 giây");
  assert(JSON.stringify(root.toJSON()).includes("0:30"));
  assert(!JSON.stringify(root.toJSON()).includes("▶ Cả đoạn"));
  console.log(
    "PASS Speaking: 120 linked topics, full exam, automatic transitions, early exit, band targets, bilingual tasks, UK/US IPA, timed cue, related discussion and reviews",
  );
  await act(async () => root.unmount());
  console.log("PASS v5: speaking content, IPA, profile isolation, accents, audio controls, mock, backup");
  const writing = run("Writing");
  assert.equal(writing.tasks.size, 27);
  assert.equal(writing.words("It's a well-known fact: 12,500 is 5.2%."), 7);
  assert.equal(writing.words("  ...   "), 0);
  const visualTypes = new Set();
  for (const task of writing.tasks.values()) {
    const minimum = writing.modes[task.mode].minimum;
    if (minimum) {
      assert(writing.words(task.sample.join(" ")) >= minimum, task.id);
      assert.equal(task.sample.length, task.plan.length);
      assert(run("writingRevisions")[task.id]);
    }
    if (task.visual) {
      visualTypes.add(task.visual.kind);
      const picture = renderer.create(React.createElement(run("WritingFigure"), { visual: task.visual }));
      assert(JSON.stringify(picture.toJSON()).includes(task.visual.title));
      picture.unmount();
    }
  }
  assert.equal(visualTypes.size, 7);
  const initial = writing.restore();
  const first = writing.begin(initial, "mock", 100);
  const timed = writing.edit(first, "mock", { texts: ["first", "second"] }, 101);
  const end = 100 + writing.mockMs;
  const locked = writing.edit(timed, "mock", { texts: ["late", "late"] }, end);
  assert.equal(locked.history.length, 1);
  assert.equal(locked.history[0].texts[0], "first");
  assert.equal(writing.submit(locked, "mock", end).history.length, 1);
  assert.equal(writing.restore(timed, end - 1).active, "mock");
  assert.equal(writing.restore(timed, end).history[0].end, end);
  assert.equal(writing.restore({ drafts: { bad: { started: 1, ids: ["bad"] } } }).active, null);
  saved = JSON.stringify({ res: {}, section: "writing" });
  await mount();
  const wrClick = async (label) => {
    const element = root.root
      .findByType("main")
      .findAllByType("button")
      .find(
        (el) =>
          el.findAll((node) =>
            node.children.some((child) => typeof child === "string" && child.includes(label)),
          ).length,
      );
    assert(element && !element.props.disabled, label);
    await act(async () => element.props.onClick());
  };
  const wrType = async (name, value) =>
    act(async () => root.root.findByProps({ "aria-label": name }).props.onChange({ target: { value } }));
  await wrType("Mục tiêu Writing", "7.5");
  await wrClick("Viết câu");
  await wrClick("Điện thoại trong lớp học");
  await wrType("Bài viết tiếng Anh", "Phones distract students.");
  await wrType("Ghi chú Writing", "My sentence plan");
  await flush();
  await act(async () => root.unmount());
  await mount();
  assert.equal(
    root.root.findByProps({ "aria-label": "Bài viết tiếng Anh" }).props.value,
    "Phones distract students.",
  );
  await wrClick("Hoàn thành bài viết");
  await act(async () => root.root.findByType("main").findAllByType("input")[0].props.onChange());
  await wrClick("Viết đoạn cùng chủ đề");
  await wrType("Bài viết tiếng Anh", "My paragraph draft.");
  await wrClick("← Lưu nháp");
  await wrClick("Bắt đầu thi thử");
  assert(!JSON.stringify(root.toJSON()).includes("Bài mẫu"));
  await wrType("Bài viết tiếng Anh", "My report.");
  await wrClick("Task 2 ·");
  await wrType("Bài viết tiếng Anh", "My essay.");
  await click("Xuất tiến độ");
  const restoredWriting = run("parseToeicBackup(" + JSON.stringify(backup) + ")").writing;
  assert.equal(restoredWriting.band, "7.5");
  assert.equal(restoredWriting.history[0].checks[0], 1);
  assert.equal(restoredWriting.history[0].notes[0], "My sentence plan");
  assert.equal(restoredWriting.drafts["phones-paragraph"].texts[0], "My paragraph draft.");
  assert.equal(restoredWriting.drafts.mock.index, 1);
  assert.deepEqual([...restoredWriting.drafts.mock.texts], ["My report.", "My essay."]);
  await click("Speaking");
  await click("← Trở về");
  await wrClick("Task 1 ·");
  assert.equal(root.root.findByProps({ "aria-label": "Bài viết tiếng Anh" }).props.value, "My report.");
  await wrClick("Nộp cả hai bài");
  await wrClick("Task 2 ·");
  assert(JSON.stringify(root.toJSON()).includes("My essay."));
  await flush();
  assert.equal(JSON.parse(saved).writing.history.length, 2);
  await act(async () => root.unmount());
  console.log("PASS Academic Writing: 27 tasks, visuals, drafts, timed exam, history and backup");
  const meanings = run("meaningsByTerm");
  const lexicon = run("grammarLexicon");
  assert.equal(meanings.size, 1000);
  assert.equal(run("allMeaningLessons.length"), meanings.size);
  const examples = new Set();
  for (const [term, lesson] of meanings) {
    assert.equal(run("termOf")(lexicon.get(term)).toLowerCase(), term);
    assert(lesson.core && lesson.tip && lesson.origin && new Set(lesson.family).size >= 2, term);
    assert.equal(lesson.senses.length, 4);
    assert.equal(new Set(lesson.senses.map((sense) => sense.meaning)).size, 4);
    for (const sense of lesson.senses) {
      assert(sense.vi && sense.en.includes(sense.phrase), term);
      assert(new RegExp("\\b" + term + "\\b", "i").test(sense.phrase), term);
      examples.add(sense.en);
    }
  }
  assert.equal(examples.size, 4000);
  const promotion = meanings.get("promotion");
  const promotionId = lexicon.get("promotion").id;
  saved = JSON.stringify({ res: {}, session: { deck: ["0-0"], idx: 0, mode: "all", cat: -1 } });
  await mount();
  await click("Từ đa nghĩa · 1000");
  const library = () =>
    root.root.findByProps({ className: "meaning-grid" }).findAllByType("button")
      .filter((button) => !button.props.className.includes("meaning-more"));
  const searchMeaning = async (value) =>
    act(async () => root.root.findByProps({ "aria-label": "Tìm từ đa nghĩa" }).props.onChange({ target: { value } }));
  assert.equal(library().length, 60);
  await click("Xem thêm từ");
  assert.equal(library().length, 120);
  await searchMeaning("BANK");
  assert.equal(library()[0].children.join(""), "bank");
  await click("bank");
  assert(root.root.findAllByType("b").some((b) => b.children.includes("bờ sông")));
  await click("← Danh sách");
  await searchMeaning("tien hoc phi khong tim thay");
  assert.equal(root.root.findAllByProps({ className: "meaning-grid" }).length, 0);
  await searchMeaning("ticket");
  assert.equal(library()[0].children.join(""), "ticket");
  await click("ticket");
  await click("Đoán nghĩa theo ngữ cảnh");
  const ticketQuiz = root.root.findByProps({ className: "meaning-quiz" });
  assert.equal(ticketQuiz.findByType("mark").children.join("").toLowerCase(), "ticket");
  const ticketText = ticketQuiz.findByType("p").children
    .map((node) => (typeof node === "string" ? node : node.children.join("")))
    .join("");
  const ticketAnswer = meanings.get("ticket").senses.find(({ en }) => en === ticketText);
  assert(ticketAnswer);
  await click(ticketAnswer.vi);
  const feedback = ticketQuiz.findByProps({ role: "status" });
  assert(feedback.findByType("b").children.join("").includes(ticketAnswer.vi));
  assert.equal(feedback.findAllByType("p").length, 0);
  await click("Dừng luyện");
  await click("← Danh sách");
  await searchMeaning("thang chuc");
  await click("promotion");
  await click("Mở thẻ gốc");
  await flush();
  const current = JSON.parse(saved).session;
  assert.equal(current.deck[current.idx], promotionId);
  await click("Hiểu bản chất từ · promotion");
  await click("Đoán nghĩa theo ngữ cảnh");
  const quiz = () => root.root.findByProps({ className: "meaning-quiz" });
  const quizClick = async (label) =>
    act(async () => {
      const control = quiz()
        .findAllByType("button")
        .find((el) => el.children.join("") === label);
      assert(control && !control.props.disabled, label);
      control.props.onClick();
    });
  const seenSenses = new Set();
  for (let i = 0; i < 4; i++) {
    const question = quiz().findByType("p");
    const sentence = question.children
      .map((node) => (typeof node === "string" ? node : node.children.join("")))
      .join("");
    const correct = promotion.senses.find((s) => s.en === sentence);
    assert(correct);
    seenSenses.add(correct.meaning);
    assert.equal(quiz().findAllByProps({ role: "status" }).length, 0);
    await quizClick("▶ Nghe câu");
    assert.equal(spoken, sentence);
    await quizClick(i === 0 ? promotion.senses.find((s) => s !== correct).meaning : correct.meaning);
    assert(
      quiz()
        .findByProps({ role: "status" })
        .findAllByType("p")
        .some((el) => el.children.includes(correct.vi)),
    );
    await quizClick(i === 3 ? "Xem kết quả" : "Câu tiếp theo →");
  }
  assert.equal(seenSenses.size, 4);
  assert(quiz().findByType("h3").children.join("").includes("3/4"));
  await quizClick("Luyện lại");
  assert.equal(quiz().findByType("progress").props.value, 0);
  await flush();
  assert.deepEqual(JSON.parse(saved).schedule, {});
  assert.deepEqual(JSON.parse(saved).daily, {});
  await click("Kiểm tra từ vựng");
  assert.equal(root.root.findAllByType(run("MeaningLesson")).length, 0);
  assert.equal(root.root.findAllByType(run("MeaningPanel")).length, 0);
  await findWord("bank");
  await previewFirst();
  await click("Mở thẻ gốc");
  await flush();
  const opened = JSON.parse(saved).session;
  assert.equal(opened.deck[opened.idx], bankCard.id);
  assert.equal(lookup().findByType("input").props.value, "");
  await act(async () => root.unmount());
  console.log("PASS core meanings: 1000 linked cards, 4000 clues, search, quiz, audio and isolated progress");
  const cloudCommands = [];
  let restoredCloud = null;
  mock.driveCommand = (...args) => cloudCommands.push(args);
  mock.saveRestored = (json) => { restoredCloud = JSON.parse(json); return true; };
  const local = JSON.parse(saved);
  await act(async () => {
    root = renderer.create(React.createElement(run("DrivePanel"), {
      progress: { current: local },
      store: { current: { save: () => true } },
    }));
  });
  assert.equal(cloudCommands.at(-1)[0], "status");
  await click("Đăng nhập");
  assert.equal(cloudCommands.at(-1)[0], "login");
  await act(async () => window.onDriveState({ account: "test@example.com", waiting: true,
    versions: [{ id: "snapshot", date: "2026-01-01T00:00:00Z" }] }));
  assert.equal(cloudCommands.length, 2);
  await click("Sao lưu ngay");
  assert.deepEqual(cloudCommands.at(-1), ["upload", "snapshot"]);
  await click("Khôi phục");
  assert.deepEqual(cloudCommands.at(-1), ["restore", "snapshot"]);
  await act(async () => window.onDriveRestore("{}"));
  assert.equal(restoredCloud, null);
  assert.equal(cloudCommands.at(-1)[0], "cancelRestore");
  const cloudText = JSON.stringify({ format: "toeic-progress-backup", version: 1, progress: local });
  window.confirm = () => false;
  await act(async () => window.onDriveRestore(cloudText));
  assert.equal(restoredCloud, null);
  window.confirm = () => true;
  await act(async () => window.onDriveRestore(cloudText));
  assert.deepEqual(restoredCloud.res, local.res);
  assert.deepEqual(restoredCloud.speaking, local.speaking);
  await click("Đăng xuất");
  assert.equal(cloudCommands.at(-1)[0], "logout");
  await act(async () => root.unmount());
  console.log("PASS Drive UI: login, explicit upload, restore validation, cancellation and logout");
  process.exit(0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
