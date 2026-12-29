const { readFileSync, writeFileSync } = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const base = process.argv[2];
const dir = "app/src/main/assets/";
const model = vm.runInNewContext(
  readFileSync(dir + "speaking-sets.js", "utf8") +
    "\n" +
    readFileSync(dir + "speaking.js", "utf8") +
    "; Speaking",
);
const terms = new Set();
function add(str) {
  for (const w of str.toLowerCase().match(/[a-z]+(?:'[a-z]+)*/g) || []) terms.add(w);
}
// Supplemental vocabulary for learner-written answers, including places and inflections.
add("doodling fan generally instrumental messaging prints stargazing subtitled tempting trends trickier weakness");
add(
  "IELTS TOEIC London Paris Hanoi Beijing Seoul Tokyo Singapore Bangkok Sydney Canada Spain China Japan Vietnam Thailand Britain Germany America France Australian German French Korean Japanese Vietnamese Italian countries cities travel",
);
add(
  "festivals temples cultures history religions Buddhist Catholic Christian Muslim languages landscapes students employees professionals companies applications phones screens updates devices instruments activities friends relatives parents brothers sisters partners choices careers results experiences feelings plans those these we're they've who's family's friend's mother's father's",
);
add(
  "gives offers seems keeps sounds needs comes looks remembers feels plays breaks thinks wants does goes tries studies learning losing aiming needing expressing recognising listening finding working travelling preparing competing enjoying enjoyed depending speaking pronounced learning learned preparing",
);
for (const [en] of model.developerWork.flat(2)) add(en);
for (const id of model.valid) {
  const q = model.item(id);
  for (const [en] of [q.prompt, ...q.answers.flat(), ...q.phrases, ...(q.points || [])]) add(en);
}
(async () => {
  const { phonemize } = await import(pathToFileURL(path.join(base, "phon/package/dist/phonemizer.js")));
  const ipa = Object.create(null);
  for (const [lang, name] of [
    ["en-gb", "en_UK"],
    ["en-us", "en_US"],
  ]) {
    const dict = new Map();
    for (const line of readFileSync(path.join(base, name + ".txt"), "utf8").split(/\r?\n/)) {
      const [w, s] = line.split("\t");
      if (s) dict.set(w.toLowerCase(), s.split(",")[0].replaceAll("/", "").trim());
    }
    for (const term of [...terms].sort()) {
      const text = dict.get(term) || (await phonemize(term, lang)).join(" ").trim();
      (ipa[term] ??= []).push(text);
    }
  }
  ipa.ielts = ["ˈaɪ.elts", "ˈaɪ.elts"];
  ipa.hanoi = ["hæˈnɔɪ", "hæˈnɔɪ"];
  ipa.toeic = ["ˈtəʊ.ɪk", "ˈtoʊ.ɪk"];
  ipa.i = ["aɪ", "aɪ"];
  ipa.a = ["ə", "ə"];
  ipa.to = ["tə", "tə"];
  ipa.the = ["ðə", "ðə"];
  ipa.and = ["ənd", "ənd"];
  writeFileSync(
    dir + "speaking-ipa.js",
    "/* ipa-dict, https://github.com/open-dict-data/ipa-dict\n" +
      readFileSync(path.join(base, "ipa-license"), "utf8").trim() +
      "\n*/\nconst SpeakingIPA = " +
      JSON.stringify(ipa) +
      ";\n",
  );
  console.log("IPA terms", terms.size);
})();
