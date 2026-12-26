const gh = React.createElement;
function gmButton(label, click, cls = "", props = {}) {
  return gh("button", { type: "button", className: cls, onClick: click, ...props }, label);
}
function gmMove() {
  stopSpeaking();
  window.scrollTo?.(0, 0);
}
function gmLevel(level, change, all = false) {
  return gh(
    "div",
    { className: "gm-level" },
    [...(all ? ["Mix"] : []), ...Grammar.levels].map((l) =>
      gmButton(l === "Mix" ? "Gộp" : l, () => change(l), l === level ? "chosen" : "", {
        key: l,
        "aria-pressed": l === level,
      }),
    ),
  );
}
function gmMeter(current, total) {
  return gh("progress", { max: total || 1, value: current, "aria-label": "Tiến độ" });
}
function gmLessonTitle(x) {
  return x.level + " · " + x.title;
}
const grammarLexicon = new Map();
for (const card of ALL) {
  const key = termOf(card).toLowerCase();
  if (!grammarLexicon.has(key)) grammarLexicon.set(key, card);
}
function grammarWords(sentence) {
  const found = new Map();
  for (const key of sentence.toLowerCase().match(/[a-z]+/g) || []) {
    if (key.length < 3) continue;
    const stems = [
      key,
      key.replace(/s$/, ""),
      key.replace(/ed$/, ""),
      key.replace(/d$/, ""),
      key.replace(/ing$/, ""),
      key.replace(/ing$/, "e"),
    ];
    const term = stems.find((k) => grammarLexicon.has(k));
    if (term) found.set(term, grammarLexicon.get(term));
  }
  return Array.from(found.values());
}
function GrammarLookup({ sentence }) {
  const [msg, setMsg] = useState("");
  const words = grammarWords(sentence);
  return !words.length
    ? null
    : gh(
        "details",
        { className: "gm-lookup" },
        gh("summary", null, "Tra từ trong câu · " + words.length),
        gh("small", null, "Nghĩa tham khảo theo thẻ gốc. Từ có thể mang nghĩa khác trong câu."),
        words.map((c) =>
          gh(
            "div",
            { key: c.id },
            gmButton("▶ " + c.displayWord, () => speak(termOf(c), setMsg), "link"),
            gh("span", null, c.primaryMeaning),
            gh(MeaningPanel, { card: c }),
          ),
        ),
        msg && gh("small", { role: "status" }, msg),
      );
}
function GrammarPlain({ ex, rule }) {
  const [msg, setMsg] = useState("");
  return gh(
    "div",
    { className: "gm-answer" },
    gh(
      "div",
      { className: "gm-line" },
      gh("strong", null, ex.sentence),
      gmButton("▶", () => speak(ex.sentence, setMsg), "sound", { "aria-label": "Nghe câu mẫu" }),
    ),
    gh("p", null, ex.vi),
    msg && gh("small", { role: "status" }, msg),
    rule && gh("p", { className: "gm-note" }, rule),
    gh(GrammarLookup, { sentence: ex.sentence, key: ex.sentence }),
  );
}
function GramAnalysis({ ex, lesson }) {
  const start = ex.sentence.indexOf(ex.key);
  const parts = [
    ["Phần trước", ex.sentence.slice(0, start)],
    ["Cấu trúc đích", ex.key],
    ["Phần sau", ex.sentence.slice(start + ex.key.length)],
  ];
  return gh(
    "details",
    { className: "gm-lookup" },
    gh("summary", null, "Phân tích cấu trúc"),
    parts
      .filter(([, s]) => s.trim().match(/[a-z]/i))
      .map(([title, text]) => gh("p", { key: title }, gh("b", null, title + " · "), text)),
    gh("p", null, lesson.rule),
    gh("small", null, "So sánh với dạng không phù hợp trong câu này · " + ex.options.slice(1).join(" / ")),
  );
}
function GrammarLesson({ lesson: x, g, go, begin, open }) {
  const [v, setV] = useState(0);
  const ex = x.examples[v];
  const n = Grammar.count(g, x.id);
  const pos = Grammar.lessons.indexOf(x);
  const [total = 0, ok = 0] = g.records[x.id] || [];
  const related = Grammar.rewrite.filter((item) => item.base === x.id);
  return gh(
    "div",
    null,
    gmButton("‹ " + x.level + " · Danh sách bài", () => go("grammar"), "link"),
    gh(
      "section",
      { className: "gm-card" },
      gh("small", null, x.id + "   /   " + x.group),
      gh("h2", null, x.title),
      gh("p", { className: "gm-rule" }, x.rule),
      gh(
        "div",
        { className: "gm-line" },
        gh("b", null, "Ví dụ " + (v + 1) + " / 10"),
        gmButton(
          "Đổi câu ↻",
          () => {
            stopSpeaking();
            setV((v + 1) % 10);
          },
          "link",
        ),
      ),
      gh(GrammarPlain, { ex }),
      gh(GramAnalysis, { ex, lesson: x }),
      gh("p", null, n + " / 10 ví dụ đã trả lời đúng · " + ok + " / " + total + " lượt đúng"),
      gmMeter(n, 10),
    ),
    gh(
      "section",
      { className: "gm-card" },
      gh("h3", null, "Luyện ngay"),
      gh(
        "div",
        { className: "gm-grid" },
        Grammar.modes
          .slice(0, 6)
          .map((label, i) =>
            gmButton(
              label,
              () => begin(shuffle(Grammar.idsFor(x, i)), label + " · " + x.title),
              i === 0 ? "strong" : "",
              { key: i },
            ),
          ),
      ),
      ...related.map((r) =>
        gmButton(
          "Viết lại câu · 10 câu",
          () => begin(shuffle(Grammar.idsFor(r, 6)).slice(0, 10), x.title),
          "wide",
          { key: r.id },
        ),
      ),
    ),
    gh(
      "div",
      { className: "gm-grid" },
      gmButton("← Bài trước", () => open(Grammar.lessons[pos - 1]), "", { disabled: pos === 0 }),
      gmButton("Bài sau →", () => open(Grammar.lessons[pos + 1]), "", {
        disabled: pos === Grammar.lessons.length - 1,
      }),
    ),
  );
}
function GrammarLibrary({ g, open, setG }) {
  const [query, setQuery] = useState("");
  const [only, setOnly] = useState(false);
  const clean = searchText(query).replaceAll("’", "'");
  const all = Grammar.topicLevels(g.level);
  const visible = (clean ? Grammar.lessons : all).filter(
    (x) =>
      (!only || Grammar.count(g, x.id) < 10) &&
      (!clean ||
        searchText([x.title, x.group, x.rule, x.examples[0].sentence].join(" "))
          .replaceAll("’", "'")
          .includes(clean)),
  );
  const groups = new Map();
  for (const x of visible) {
    const k = x.level + " · " + x.group;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(x);
  }
  const done = all.filter((x) => Grammar.count(g, x.id) === 10).length;
  return gh(
    "div",
    null,
    gh(
      "section",
      { className: "gm-card" },
      gh("h2", null, "Ngữ pháp theo cấp độ"),
      gh("p", null, "400 bài · 10 ví dụ mỗi bài. Cấp độ gợi ý để tự học, có thể chuyển tự do."),
      gmLevel(g.level, (level) => {
        setG({ ...g, level });
        setQuery("");
      }),
      gh("small", null, done + " / " + all.length + " bài đã đúng đủ 10 ví dụ"),
      gmMeter(done, all.length),
      gh("input", {
        value: query,
        placeholder: "Tìm cả 6 mức · wish, bị động…",
        type: "search",
        "aria-label": "Tìm ngữ pháp",
        onChange: (e) => setQuery(e.target.value),
      }),
      gh(
        "label",
        null,
        gh("input", { type: "checkbox", checked: only, onChange: (e) => setOnly(e.target.checked) }),
        " Chỉ hiện bài chưa hoàn thành",
      ),
      gh(
        "details",
        null,
        gh("summary", null, "Ký hiệu và cách học"),
        gh(
          "p",
          null,
          "V là động từ nguyên mẫu. V2 là quá khứ đơn. V3 là quá khứ phân từ. V-ing là dạng thêm ing. Học một quy tắc, so sánh các ví dụ rồi thử điền từ trước khi dịch cả câu.",
        ),
        gh("p", null, "Các ví dụ là biến thể của câu mẫu. Một số cấu trúc có thể gặp ở nhiều mức."),
        gh(
          "a",
          { href: "https://learnenglish.britishcouncil.org/grammar", target: "_blank", rel: "noreferrer" },
          "Đọc thêm trên British Council · cần mạng",
        ),
      ),
    ),
    !visible.length && gh("p", null, "Không có bài phù hợp. Hãy đổi từ khóa hoặc bỏ bộ lọc."),
    ...Array.from(groups, ([group, items]) =>
      gh(
        "section",
        { className: "gm-card", key: group },
        gh("h3", null, group),
        items.map((x) =>
          gh(
            "button",
            { className: "gm-row", key: x.id, onClick: () => open(x) },
            gh("span", null, x.title),
            gh("small", null, Grammar.count(g, x.id) + "/10 ›"),
          ),
        ),
      ),
    ),
  );
}
function GrammarPractice({ g, setG, begin }) {
  const [level, select] = useState(g.level);
  const [no, setNo] = useState(1);
  const list = Grammar.topicLevels(level === "Mix" ? null : level);
  const rewrite = Grammar.rewrite.filter((x) => level === "Mix" || x.level === level);
  const testId = level + "-" + no;
  const draw = (mode) =>
    begin(
      shuffle(list)
        .slice(0, 15)
        .map((x) => Grammar.idFor(x.id, mode, Math.floor(Math.random() * 10))),
      level + " · " + Grammar.modes[mode],
    );
  const errors = Object.keys(g.errors);
  return gh(
    "div",
    null,
    gh(
      "section",
      { className: "gm-card" },
      gh("h2", null, "Luyện ngữ pháp"),
      gmLevel(level, select, true),
      gh("small", null, "15 câu ngẫu nhiên mỗi lượt"),
      gh(
        "div",
        { className: "gm-grid" },
        Grammar.modes.slice(0, 6).map((label, i) => gmButton(label, () => draw(i), "", { key: i })),
      ),
      gmButton(
        "Viết lại câu · " + rewrite.length * 100 + " biến thể",
        () =>
          begin(
            shuffle(rewrite.flatMap((r) => Grammar.idsFor(r, 6))).slice(0, 15),
            "Viết lại câu · " + level,
          ),
        "wide",
      ),
      gmButton(
        "Ôn lỗi sai · tất cả các mức (" + errors.length + ")",
        () => begin(errors.sort((a, b) => g.errors[a] - g.errors[b]).slice(0, 20), "Ôn lỗi sai"),
        "wide",
        { disabled: !errors.length },
      ),
    ),
    gh(
      "section",
      { className: "gm-card" },
      gh("h3", null, "Kiểm tra · " + (level === "Mix" ? "Tổng hợp" : level)),
      gh(
        "p",
        null,
        "Mỗi đề 20 câu. Xem lời giải khi nộp xong. Điểm luyện tập không quy đổi thành chứng chỉ.",
      ),
      gh(
        "select",
        { value: no, onChange: (e) => setNo(Number(e.target.value)), "aria-label": "Số đề" },
        Array.from({ length: 100 }, (_, i) =>
          gh(
            "option",
            { value: i + 1, key: i },
            "Đề " +
              (i + 1) +
              (Object.hasOwn(g.tests, level + "-" + (i + 1))
                ? " · " + g.tests[level + "-" + (i + 1)] + "/20"
                : ""),
          ),
        ),
      ),
      gmButton(
        "Làm đề " + no,
        () => begin(Grammar.paper(level === "Mix" ? null : level, no), "Đề " + testId, testId),
        "strong wide",
      ),
    ),
    gh(
      "section",
      { className: "gm-card" },
      gh("h3", null, "TOEIC · Tiếng Anh công sở"),
      gh("p", null, "Bài tự soạn theo dạng điền câu và đoạn văn, dùng chung 24 câu."),
      gmButton(
        "Part 5 · 12 câu lẻ",
        () =>
          begin(
            shuffle(
              workplaceTexts.flatMap((_, p) =>
                [0, 1, 2, 3].map((i) => Grammar.idFor("W" + p + "-" + i, 0, 0)),
              ),
            ).slice(0, 12),
            "TOEIC · Part 5",
          ),
        "wide",
      ),
      workplaceTexts.map(([title], p) =>
        gmButton(
          "Part 6 · " + title,
          () =>
            begin(
              [0, 1, 2, 3].map((i) => Grammar.idFor("W" + p + "-" + i, 0, 0)),
              "TOEIC · Part 6 · " + title,
            ),
          "wide",
          { key: p },
        ),
      ),
    ),
  );
}
function GrammarStats({ g, open, vocab }) {
  const rows = Object.values(g.records);
  const total = rows.reduce((n, r) => n + r[0], 0),
    right = rows.reduce((n, r) => n + r[1], 0);
  return gh(
    "div",
    null,
    gh(
      "section",
      { className: "gm-card" },
      gh("h2", null, "Kết quả của bạn"),
      gh("p", null, "Từ vựng · " + vocab + " / 25.000 thẻ nhớ"),
      gh("p", null, "Ngữ pháp · " + right + " / " + total + " lượt đúng, gồm cả tự chấm"),
      gh(
        "p",
        null,
        "Đã làm " + Object.keys(g.tests).length + " đề · " + Object.keys(g.errors).length + " câu cần ôn",
      ),
    ),
    Grammar.levels.map((level) => {
      const items = Grammar.topicLevels(level);
      const count = items.reduce((n, x) => n + Grammar.count(g, x.id), 0);
      const weak = items
        .filter((x) => g.records[x.id]?.[0] > g.records[x.id]?.[1])
        .sort((a, b) => g.records[a.id][1] / g.records[a.id][0] - g.records[b.id][1] / g.records[b.id][0]);
      return gh(
        "section",
        { className: "gm-card", key: level },
        gh("h3", null, CEFR_LEVELS[level].label),
        gh("p", null, count + " / " + items.length * 10 + " ví dụ đã trả lời đúng ít nhất một lần"),
        gmMeter(count, items.length * 10),
        weak.length > 0 && gh("small", null, "Chủ điểm có tỷ lệ đúng thấp"),
        weak
          .slice(0, 3)
          .map((x) =>
            gmButton(x.title + " · " + g.records[x.id][1] + "/" + g.records[x.id][0], () => open(x), "wide", {
              key: x.id,
            }),
          ),
      );
    }),
  );
}

function GrammarQuestion({ g, setG, q }) {
  const { ex, lesson, mode } = q;
  const [input, write] = useState("");
  const [msg, notify] = useState("");
  const [chosen, pick] = useState([]);
  const [compare, show] = useState(false);
  const options = useMemo(() => shuffle(ex.options || []), [q.key]);
  const tokens = useMemo(() => shuffle(ex.sentence.split(/\s+/)), [q.key]);
  const a = g.active;
  const graded = !!a.reply;
  const correct = a.results.at(-1) === 1;
  const sentence = chosen.map((i) => tokens[i]).join(" ");
  const submit = (value, manual) => {
    show(false);
    stopSpeaking();
    setG((prev) => Grammar.grade(prev, value, manual));
    gmMove();
  };
  const advance = () => {
    setG({ ...g, active: { ...a, reply: null } });
    gmMove();
  };
  const passage = lesson.workplace && a.label.includes("Part 6");
  const text = mode === 3 ? sentence : input;
  const check = () => {
    if (!a.exam && [3, 4, 5, 6].includes(mode) && Grammar.norm(text) !== Grammar.norm(q.answer)) show(true);
    else submit(text);
  };
  const typeHint = ex.key?.includes(" ") ? " · " + ex.key.split(" ").length + " từ" : "";
  const prompt = [
    "Chọn phần phù hợp nhất.",
    "Nhập phần còn thiếu" + typeHint + ".",
    "Sửa phần trong ngoặc vuông. Chỉ nhập phần thay thế.",
    "Chạm vào các từ để xếp câu. Chạm lại để gỡ.",
    "Dịch câu sang tiếng Anh.",
    "Nghe và nhập cả câu tiếng Anh.",
    ex.hint,
  ][mode];
  return gh(
    "section",
    { className: "gm-card" },
    gh("small", null, a.label + " · " + (a.results.length + (graded ? 0 : 1)) + "/" + a.keys.length),
    gmMeter(a.results.length, a.keys.length),
    gh("h3", null, prompt),
    passage &&
      gh(
        "p",
        { className: "gm-note" },
        lesson.intro +
          " " +
          [0, 1, 2, 3]
            .map((i) => {
              const x = Grammar.index.get("W" + lesson.p + "-" + i).examples[0];
              return i < lesson.i ? x.sentence : x.gap.replace("____", "__(" + (i + 1) + ")__");
            })
            .join(" "),
      ),
    gh(
      "p",
      { className: "gm-prompt" },
      [0, 1].includes(mode)
        ? ex.gap
        : mode === 2
          ? ex.gap.replace("____", "[" + ex.wrong + "]")
          : mode === 6
            ? ex.source
            : mode === 5
              ? ""
              : ex.vi,
    ),
    (mode === 1 || mode === 2) && gh("small", null, ex.vi),
    mode === 1 && gh("small", null, "Gợi ý · " + (ex.base || ex.key[0] + "…")),
    mode === 5 && gmButton("▶ Nghe câu", () => speak(ex.sentence, notify), "wide"),
    msg && gh("p", { role: "status" }, msg),
    graded || compare
      ? gh(
          "div",
          null,
          gh(
            "h3",
            { className: graded && correct ? "gm-good" : "gm-review" },
            compare ? "Đối chiếu câu mẫu" : correct ? "Đúng" : "Cần ôn lại",
          ),
          gh("p", null, "Bạn trả lời · " + ((graded ? a.reply.text : text) || "Bỏ qua")),
          gh("p", null, "Đáp án mẫu · " + q.answer),
          gh(GrammarPlain, { ex, rule: ex.rule || lesson.rule }),
          mode === 0 &&
            gh(
              "details",
              { className: "gm-lookup" },
              gh("summary", null, "Đối chiếu từng lựa chọn"),
              ex.options.map((value, i) =>
                gh(
                  "p",
                  { key: i },
                  gh("b", null, (i ? "✗ " : "✓ ") + value),
                  ex.forms?.[i] ? " · " + ex.forms[i] : null,
                  gh("small", null, ex.gap.replace("____", value)),
                  i === 0 ? lesson.rule : null,
                ),
              ),
            ),
          compare
            ? gh(
                "div",
                null,
                gh(
                  "p",
                  null,
                  "Nếu câu của bạn khác cách diễn đạt nhưng vẫn đúng nghĩa và cấu trúc, bạn có thể tự chấm.",
                ),
                gh(
                  "div",
                  { className: "gm-grid" },
                  gmButton("Cần ôn", () => submit(text, false)),
                  gmButton("Tự chấm đúng", () => submit(text, true), "strong"),
                ),
              )
            : gmButton(
                a.results.length === a.keys.length ? "Xem kết quả" : "Câu tiếp theo →",
                advance,
                "wide strong",
              ),
        )
      : gh(
          "div",
          null,
          mode === 0
            ? options.map((o) => gmButton(o, () => submit(o), "wide option", { key: o }))
            : gh(
                "form",
                {
                  onSubmit: (e) => {
                    e.preventDefault();
                    if (text.trim()) check();
                  },
                },
                mode === 3
                  ? gh(
                      "div",
                      null,
                      gh(
                        "div",
                        { className: "gm-tiles answer" },
                        ...chosen.map((n, j) =>
                          gmButton(tokens[n], () => pick(chosen.filter((_, k) => k !== j)), "", { key: n }),
                        ),
                      ),
                      gh(
                        "div",
                        { className: "gm-tiles" },
                        ...tokens.map((word, j) =>
                          gmButton(word, () => pick([...chosen, j]), "", {
                            key: j,
                            disabled: chosen.includes(j),
                          }),
                        ),
                      ),
                    )
                  : gh("input", {
                      value: input,
                      onChange: (e) => write(e.target.value),
                      placeholder: "Nhập câu trả lời…",
                      "aria-label": "Đáp án ngữ pháp",
                      autoComplete: "off",
                      spellCheck: false,
                      autoCapitalize: "none",
                      maxLength: 400,
                    }),
                gh(
                  "button",
                  {
                    type: "submit",
                    className: "strong wide",
                    disabled: !text.trim() || (mode === 3 && chosen.length !== tokens.length),
                  },
                  a.exam ? "Gửi đáp án" : "Kiểm tra",
                ),
              ),
          gmButton("Bỏ qua", () => submit("", false), "link"),
        ),
  );
}
function GrammarRun({ g, setG, go, begin }) {
  const a = g.active;
  const position = a.results.length - (a.reply ? 1 : 0);
  if (position < a.keys.length) {
    const q = Grammar.task(a.keys[position]);
    return gh(GrammarQuestion, { g, setG, q, key: position + "-" + q.key });
  }
  const wrong = a.keys.filter((k, i) => !a.results[i]);
  return gh(
    "section",
    { className: "gm-card" },
    gh("small", null, a.label),
    gh("h2", null, a.keys.length - wrong.length + " / " + a.keys.length + " câu đúng"),
    wrong.length > 0 &&
      gmButton("Làm lại " + wrong.length + " câu sai", () => begin(wrong, "Ôn lại"), "wide strong"),
    gmButton(
      "Chọn bài khác",
      () => {
        setG({ ...g, active: null });
        go("practice");
      },
      "wide",
    ),
    a.keys.map((k, i) => {
      const q = Grammar.task(k);
      return gh(
        "details",
        { key: i, className: "gm-lookup" },
        gh("summary", null, (a.results[i] ? "✓ " : "✗ ") + (i + 1) + ". " + q.lesson.title),
        gh("p", null, "Bạn trả lời · " + (a.inputs[i] || "Bỏ qua")),
        gh(GrammarPlain, { ex: q.ex, rule: q.ex.rule || q.lesson.rule }),
      );
    }),
  );
}
function GrammarView({ page, go, g, setG, vocab, lessonId, open }) {
  const a = g.active;
  const [pending, replace] = useState(null);
  const start = (next) => {
    replace(null);
    setG({ ...g, active: next });
    go("run");
  };
  const begin = (keys, label, testId = null) => {
    const next = { ...Grammar.session(keys, label, !!testId), testId };
    if (a && a.results.length < a.keys.length) {
      replace(next);
      gmMove();
    } else start(next);
  };
  const due = Object.keys(g.errors).filter((k) => g.errors[k] <= Date.now());
  const current = Grammar.topicLevels(g.level);
  const next = current.find((x) => Grammar.count(g, x.id) < 10) || current[0];
  const props = { g, setG, open, go, begin, vocab };
  return gh(
    "main",
    { className: "gm" },
    pending &&
      gh(
        "section",
        { className: "gm-card" },
        gh("b", null, "Đổi buổi học?"),
        gh("p", null, "Kết quả đã chấm vẫn được giữ. Đề đang làm sẽ dừng."),
        gh(
          "div",
          { className: "gm-grid" },
          gmButton("Quay lại", () => replace(null)),
          gmButton("Bắt đầu mới", () => start(pending), "strong"),
        ),
      ),
    !pending &&
      a &&
      page !== "run" &&
      gmButton(
        (a.results.length === a.keys.length ? "Kết quả" : "Tiếp tục") +
          " · " +
          a.label +
          " (" +
          a.results.length +
          "/" +
          a.keys.length +
          ") →",
        () => go("run"),
        "wide resume",
      ),
    pending
      ? null
      : page === "run" && a
        ? gh(GrammarRun, props)
        : page === "grammar"
          ? gh(GrammarLibrary, props)
          : page === "lesson"
            ? gh(GrammarLesson, { ...props, lesson: Grammar.index.get(lessonId), key: lessonId })
            : page === "practice"
              ? gh(GrammarPractice, props)
              : page === "stats"
                ? gh(GrammarStats, props)
                : gh(
                    "div",
                    null,
                    gh(
                      "section",
                      { className: "gm-card gm-hero" },
                      gh("small", null, "KẾ HOẠCH HÔM NAY   /   " + g.level),
                      gh("h2", null, next.title),
                      gh("p", null, next.rule),
                      gmButton("Mở bài học →", () => open(next), "wide"),
                    ),
                    gh(
                      "section",
                      { className: "gm-card" },
                      gh("h3", null, "Lộ trình ngữ pháp"),
                      gmLevel(g.level, (level) => setG({ ...g, level })),
                      gh(
                        "p",
                        null,
                        current.length +
                          " bài · " +
                          current.filter((x) => Grammar.count(g, x.id) === 10).length +
                          " bài đã hoàn thành",
                      ),
                      gmButton(
                        "Học 10 câu hỗn hợp",
                        () =>
                          begin(
                            shuffle(current)
                              .slice(0, 10)
                              .map((x) =>
                                Grammar.idFor(
                                  x.id,
                                  Math.floor(Math.random() * 4),
                                  Math.floor(Math.random() * 10),
                                ),
                              ),
                            "Học nhanh · " + g.level,
                          ),
                        "strong wide",
                      ),
                      gmButton(
                        "Đến hạn · " + due.length,
                        () => begin(due.slice(0, 20), "Ôn đến hạn"),
                        "wide",
                        { disabled: !due.length },
                      ),
                      gh(
                        "small",
                        null,
                        "Câu sai đến hạn sau 10 phút. Bạn cũng có thể ôn ngay trong Luyện tập.",
                      ),
                    ),
                    gh(
                      "section",
                      { className: "gm-card" },
                      gh("h3", null, "Từ vựng"),
                      gh("p", null, vocab + " / 25.000 thẻ đã nhớ"),
                      gmMeter(vocab, 25000),
                      gmButton("Mở bộ thẻ", () => go("words"), "wide"),
                    ),
                  ),
  );
}
function EnglishNav({ page, go }) {
  const selected = page === "lesson" ? "grammar" : page === "run" ? "practice" : page;
  return gh(
    "nav",
    { className: "gm-nav", "aria-label": "Chuyển phần học" },
    [
      ["home", "Hôm nay"],
      ["words", "Từ vựng"],
      ["grammar", "Ngữ pháp"],
      ["speaking", "Speaking"],
      ["writing", "Writing"],
      ["practice", "Luyện tập"],
      ["stats", "Thống kê"],
    ].map(([k, title]) =>
      gmButton(title, () => go(k), selected === k ? "on" : "", { key: k, "aria-pressed": selected === k }),
    ),
  );
}

// Only suggest explicit patterns. The link is a study aid, not a full syntactic parse.
const grammarLinks = [
  [/\bthere is\b/i, "A1-26"],
  [/\bthere are\b/i, "A1-27"],
  [/\b(?:can|cannot|can't) [a-z]/i, "A1-30"],
  [/\b(?:will|won't) be \w+(ed|en)\b/i, "B1-13"],
  [/\bwill have \w+(ed|en)\b/i, "B2-02"],
  [/\bwill [a-z]/i, "A2-11"],
  [/\b(?:had|has|have) been \w+ing\b/i, "B1-01"],
  [/\b(?:has|have) been \w+(ed|en)\b/i, "B1-15"],
  [/\bhas (?:already |just )?(?:been|done|had|seen|made|gone|sent|\w+ed)\b/i, "A2-17"],
  [/\b(?:have) (?:already |just )?(?:been|done|had|seen|made|gone|sent|\w+ed)\b/i, "A2-16"],
  [/\b(?:was|were) \w+ing\b/i, "A2-07"],
  [/\b(?:is|am|are) \w+ing\b/i, "A1-24"],
  [/\b(?:before|after|without|about|by) \w+ing\b/i, "A2-45"],
  [/\bshould have \w+(ed|en)\b/i, "B2-24"],
  [/\bshould [a-z]/i, "A2-38"],
  [/\bmust be \w+(ed|en)\b/i, "B1-16"],
  [/\bmust [a-z]/i, "A2-39"],
  [/\b(?:has|have) to \w+/i, "A2-40"],
  [/\b(?:was|were) \w+ed\b/i, "B1-12"],
  [/\b(?:is|are) \w+ed\b/i, "B1-11"],
  [/\byesterday\b/i, "A2-03"],
  [/\b(?:look|looking) forward to\b/i, "B2-58"],
  [/\bused to \w+ing\b/i, "B2-07"],
  [/\bused to \w+/i, "A2-10"],
  [/\b(?:an) [aeiou]/i, "A1-12"],
  [/\b(?:a) [b-df-hj-np-tv-z]/i, "A1-11"],
];
function RelatedLessons({ card, openLesson }) {
  const special = termOf(card) === "meticulous";
  const sentence = special ? "She has been meticulous about keeping financial records." : card.ex;
  const matches = grammarLinks.filter(([re]) => re.test(sentence)).slice(0, 3);
  if (!matches.length) return null;
  return gh(
    "section",
    { className: "gm" },
    gh("h3", null, "Ngữ pháp gợi ý từ ví dụ"),
    special && gh("p", null, sentence),
    special &&
      gh(
        "p",
        null,
        "She là chủ ngữ. Has been là hiện tại hoàn thành của be. Meticulous là tính từ. Sau giới từ about dùng keeping, với financial records làm tân ngữ.",
      ),
    matches.map(([, id]) =>
      gmButton(gmLessonTitle(Grammar.index.get(id)) + " →", () => openLesson(Grammar.index.get(id)), "wide", {
        key: id,
      }),
    ),
  );
}
