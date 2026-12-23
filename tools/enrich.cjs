// Run with the same FVDP, CEFR-J and Octanove files used to build v2.
// node tools/enrich.cjs <source-directory>
const fs = require("node:fs"),
  vm = require("node:vm"),
  path = require("node:path");
const input = (name) => fs.readFileSync(path.join(process.argv[2], name), "utf8").replace(/\r/g, "");
const assets = path.join(__dirname, "../app/src/main/assets");
const ctx = vm.createContext({ React: {}, window: {} });
for (const file of ["original.js", "vocabulary.js"])
  vm.runInContext(fs.readFileSync(path.join(assets, file), "utf8"), ctx);
const cards = vm.runInContext(
  "[...ALL,...addedCards].map(c=>({...c,...detailsById[c.id].context,detail:detailsById[c.id]}))",
  ctx,
);
const levels = new Map(),
  usages = new Map();
for (const src of ["levels.csv", "advanced.csv"]) {
  for (const line of input(src).split("\n").slice(1)) {
    const [terms, name, level] = line.split(",");
    const pos = {
      noun: "n",
      verb: "v",
      adjective: "adj",
      adverb: "adv",
      preposition: "prep",
      conjunction: "conj",
      pronoun: "pron",
      determiner: "det",
      number: "num",
      interjection: "interj",
      "be-verb": "v",
      "do-verb": "v",
      "have-verb": "v",
      "modal auxiliary": "v",
    }[name];
    if (pos && /^[ABC][12]$/.test(level))
      for (const t of terms.split("/")) if (!levels.has(t + "|" + pos)) levels.set(t + "|" + pos, level);
  }
}
const norm = (s) => s.replace(/\s+/g, " ").trim();
for (const part of input("dict.txt").split(/^@/m)) {
  const [title, ...lines] = part.split("\n"),
    word = title.split(" /")[0].trim().toLowerCase();
  let pos = "",
    sense = "";
  for (const line of lines) {
    if (line.startsWith("*")) {
      pos = line.includes("động từ")
        ? "v"
        : line.includes("danh từ")
          ? "n"
          : line.includes("tính từ")
            ? "adj"
            : line.includes("phó từ")
              ? "adv"
              : "";
      sense = "";
    }
    if (line.startsWith("!")) sense = "";
    if (line.startsWith("-")) sense = norm(line.slice(1));
    if (!pos || !sense || !line.startsWith("=") || !line.includes("+")) continue;
    const [en, vi] = line.slice(1).split("+").map(norm);
    const arr = usages.get(word) || [];
    arr.push({ pos, sense, en, vi });
    usages.set(word, arr);
  }
}
// Only reuse complete, already paired sentences with a whole-word match in both languages.
const sentences = new Map();
for (const c of cards) {
  if (!/^[A-Z][a-zA-Z ,'-]{14,94}[.?!]$/.test(c.ex) || !c.exVi || c.exVi.length > 145) continue;
  for (const word of new Set(c.ex.toLowerCase().match(/[a-z]+/g))) {
    if (word.length < 4) continue;
    const arr = sentences.get(word) || [];
    arr.push(c);
    sentences.set(word, arr);
  }
}
const patches = {},
  stats = {};
function record(id, change, key) {
  patches[id] = { ...patches[id], ...change };
  stats[key] = (stats[key] || 0) + 1;
}
for (const c of cards) {
  const word = (c.headword || c.w.replace(/ \([^)]+\)$/, "")).toLowerCase();
  const pos = c.displayWord.match(/\(([a-z]+)(?:\/[^)]*)?\)$/)?.[1] || c.meanings?.[0]?.pos;
  const tags = (c.displayWord.match(/[(]([a-z/]+)[)]$/)?.[1] || pos || "").split("/");
  const ratings = tags.map((tag) => levels.get(word + "|" + (tag === "art" ? "det" : tag))).filter(Boolean);
  const old = c.detail.level || c.level;
  if (ratings.length) {
    const level = ratings.includes(old) ? old : ratings[0];
    if (old !== level) record(c.id, { level }, old ? "changed" : "added");
    if (tags.length > 1)
      record(c.id, { ratedPos: tags.find((tag) => levels.get(word + "|" + tag) === level) }, "multiple");
  } else if (old) record(c.id, { legacyLevel: true }, "legacy");

  const uses = usages.get(word) || [];
  const paired = uses.filter((e) => e.en === c.ex && e.vi === c.exVi);
  const mismatch =
    ["n", "adj", "adv", "v"].includes(pos) &&
    paired.length &&
    paired.every((e) => e.pos !== pos) &&
    !c.displayWord.includes("/");
  const fragments = c.primaryMeaning
    .toLowerCase()
    .split(/[,;/]/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 5 && s.includes(" ") && /^[\p{L} ]+$/u.test(s));
  const covers = (vi) =>
    fragments.some((t) => (" " + vi.toLowerCase().replace(/[^\p{L}]+/gu, " ") + " ").includes(" " + t + " "));
  const extra = uses
    .filter(
      (e) =>
        /^(local time|sweet potato|condensed milk|airborne dust|gold dust|to make a strong impression on someone|customs officer|customs formalities|equilateral triangle|artificial respiration|applied chemistry|to come into vogue|to ratify a contract|ultrasonic waves|acetic acid|centripetal force|lunar month|the inductive method|vernal equinox|autumnal equinox)$/.test(
          e.en,
        ) &&
        pos === e.pos &&
        e.sense === c.primaryMeaning &&
        /^[a-zA-Z' -]{5,60}$/.test(e.en) &&
        !/\b(sth|sb|pth|smb|thou|thy|smth)\b/i.test(e.en) &&
        /^[\p{L} ,'-]{3,90}$/u.test(e.vi) &&
        e.en.toLowerCase().split(" ").includes(word) &&
        e.en !== c.ex &&
        !c.detail.use?.some(([s]) => s === e.en),
    )
    .slice(0, 2);
  if (extra.length) record(c.id, { moreUse: extra.map((e) => [e.en, e.vi]) }, "usage");
  if (c.exampleKind !== "glossary" && !mismatch) continue;
  const source = sentences.get(word)?.find(
    (s) =>
      covers(s.exVi) &&
      s.ex
        .toLowerCase()
        .split(/[^a-z'-]+/)
        .includes(word),
  );
  if (
    source &&
    ![
      "fashion",
      "quick",
      "born",
      "minister",
      "documentary",
      "growing",
      "ancient",
      "opening",
      "bath",
      "leading",
      "retail",
    ].includes(word)
  ) {
    const i = source.ex.toLowerCase().search(new RegExp("\\b" + word + "\\b"));
    record(
      c.id,
      {
        ex: source.ex,
        exVi: source.exVi,
        q: [i, i + word.length],
        exampleKind: "sentence",
        exampleSource: "paired",
      },
      "paired",
    );
  } else if (mismatch) {
    record(
      c.id,
      {
        ex: word,
        exVi: c.primaryMeaning,
        q: [0, word.length],
        exampleKind: "glossary",
        exampleSource: "",
        excluded: c.ex,
      },
      "mismatch",
    );
  }
}
for (const file of ["examples.txt", "advanced.txt"]) {
  for (const line of inputFromTools(file)) {
    const [text, exVi, m] = line.split("|");
    const i = text.indexOf("*"),
      word = text
        .slice(i + 1)
        .match(/^[A-Za-z]+/)[0]
        .toLowerCase();
    const choices = cards.filter((c) => (c.headword || c.w.split(" (")[0]).toLowerCase() === word);
    if (choices.length !== 1) throw Error(word + " " + choices.length);
    const c = choices[0];
    record(
      c.id,
      {
        ex: text.replace("*", ""),
        exVi,
        q: [i, i + word.length],
        exampleKind: "sentence",
        exampleSource: "v3",
        ...(m ? { m, primaryMeaning: m } : {}),
      },
      "written",
    );
  }
}
function inputFromTools(file) {
  return fs.readFileSync(path.join(__dirname, file), "utf8").trim().split(/\r?\n/);
}
fs.writeFileSync(
  path.join(assets, "alignment.js"),
  "const alignment = {\n" +
    Object.entries(patches)
      .map(([id, p]) => JSON.stringify(id) + ":" + JSON.stringify(p))
      .join(",\n") +
    "\n};\n",
);
console.log(stats);
