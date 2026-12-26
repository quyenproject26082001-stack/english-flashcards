const Writing = (() => {
  const modes = {
    sentence: { label: "Viết câu", minutes: 3, minimum: 0 },
    paragraph: { label: "Viết đoạn", minutes: 10, minimum: 0 },
    report: { label: "Task 1", minutes: 20, minimum: 150 },
    essay: { label: "Task 2", minutes: 40, minimum: 250 },
  };
  const bands = ["5.0", "5.5", "6.0", "6.5", "7.0", "7.5", "8.0+"];
  const goals = [
    "Viết câu trọn ý. Kiểm tra chủ ngữ, động từ và dấu chấm.",
    "Nối ý chính với một lời giải thích. Kiểm tra danh từ số nhiều và mạo từ.",
    "Mỗi đoạn có một trọng tâm. Chọn dữ liệu hoặc ví dụ cụ thể để phát triển ý.",
    "Đối chiếu các ý bằng while hoặc although. Kiểm tra cách dùng từ và dấu câu.",
    "Trả lời đủ từng yêu cầu, phát triển ý có chọn lọc. Kết hợp câu đơn và câu phức chính xác.",
    "Kiểm tra tính nhất quán của lập luận, cách quy chiếu và sắc thái từ. Lược chi tiết thừa.",
    "Tổ chức ý để người đọc dễ theo dõi ngay cả khi bỏ bớt từ nối. Rà soát độ chính xác từng nhận định.",
  ];
  const tasks = new Map();
  for (const report of academicReports) tasks.set(report.id, { ...report, mode: "report" });
  for (const essay of academicEssays) {
    tasks.set(essay.id, { ...essay, mode: "essay" });
    const id = essay.id + "-paragraph";
    tasks.set(id, {
      id,
      name: essay.name,
      mode: "paragraph",
      type: "Đoạn thân bài",
      parent: essay.id,
      prompt: essay.paragraph,
      sample: [essay.sample[1]],
      viSample: essay.translation,
      language: essay.language,
      plan: ["Nêu ý chính và giải thích. Đưa ví dụ, sau đó chỉ ra hệ quả hoặc liên hệ lại với đề."],
    });
    essay.sentences.forEach(([prompt, basic, expanded, advanced, tip], index) => {
      const key = essay.id + "-sentence-" + index;
      tasks.set(key, {
        id: key,
        mode: "sentence",
        name: essay.name + " · " + (index + 1),
        type: "Dịch Việt → Anh",
        prompt,
        variants: [basic, expanded, advanced],
        language: [tip],
        parent: id,
      });
    });
  }
  const words = (text) => (text.match(/[a-zA-Z0-9]+(?:['’\-][a-zA-Z0-9]+|[.,][0-9]+)*/g) || []).length;
  const mockMs = 60 * 60 * 1000;
  const maxLength = 10000;
  const cleanText = (value) => (typeof value === "string" ? value.slice(0, maxLength) : "");
  const validTime = (value) => Number.isSafeInteger(value) && value > 0 && value < 8640000000000000;
  function readAttempt(raw, key) {
    if (!validTime(raw?.started) || !Array.isArray(raw.ids)) return null;
    const ids = raw.ids;
    if (key === "mock") {
      if (ids.length !== 2 || tasks.get(ids[0])?.mode !== "report" || tasks.get(ids[1])?.mode !== "essay")
        return null;
    } else if (!tasks.has(key) || ids.length !== 1 || ids[0] !== key) return null;
    return {
      key,
      ids,
      started: raw.started,
      band: bands.includes(raw.band) ? raw.band : "7.0",
      index: ids.length === 2 && raw.index === 1 ? 1 : 0,
      texts: ids.map((_, i) => cleanText(raw.texts?.[i])),
      notes: ids.map((_, i) => cleanText(raw.notes?.[i])),
      checks: ids.map((_, i) => (Number.isInteger(raw.checks?.[i]) ? raw.checks[i] & 15 : 0)),
    };
  }
  function restore(raw, now = Date.now()) {
    const drafts = {};
    for (const [key, value] of Object.entries(raw?.drafts || {})) {
      const attempt = readAttempt(value, key);
      if (attempt) drafts[key] = attempt;
    }
    const history = [];
    for (const row of Array.isArray(raw?.history) ? raw.history : []) {
      const item = readAttempt(row, row?.key);
      if (item && validTime(row.end) && row.end >= item.started) history.push({ ...item, end: row.end });
    }
    const state = {
      band: bands.includes(raw?.band) ? raw.band : "7.0",
      active: typeof raw?.active === "string" && Object.hasOwn(drafts, raw.active) ? raw.active : null,
      drafts,
      history,
    };
    return expire(state, now);
  }
  function begin(state, key, now, copy) {
    const current = expire(state, now);
    if (current !== state && key === "mock") return current;
    if (current.drafts[key]) return { ...current, active: key };
    const randomId = (list) => list[Math.floor(Math.random() * list.length)].id;
    const ids = key === "mock" ? [randomId(academicReports), randomId(academicEssays)] : [key];
    const attempt = readAttempt({ started: now, band: state.band, ids, texts: [copy] }, key);
    if (!attempt) return state;
    return { ...current, active: key, drafts: { ...current.drafts, [key]: attempt } };
  }
  function submit(state, key, now) {
    const item = state.drafts[key];
    if (!item) return state;
    const drafts = { ...state.drafts };
    delete drafts[key];
    const end = Math.max(item.started, key === "mock" ? Math.min(now, item.started + mockMs) : now);
    return {
      ...state,
      active: state.active === key ? null : state.active,
      drafts,
      history: [{ ...item, end }, ...state.history],
    };
  }
  function expire(state, now) {
    const mock = state.drafts.mock;
    return mock && now >= mock.started + mockMs ? submit(state, "mock", now) : state;
  }
  function edit(state, key, patch, now) {
    const next = expire(state, now);
    const item = next.drafts[key];
    if (!item) return next;
    return { ...next, drafts: { ...next.drafts, [key]: { ...item, ...patch } } };
  }
  return { modes, bands, goals, tasks, words, mockMs, maxLength, restore, begin, submit, expire, edit };
})();

function WritingFigure({ visual }) {
  const { kind, title, labels, rows } = visual;
  const colors = ["#4338ca", "#0f766e", "#c2410c", "#9d337a", "#64748b"];
  function table(unit = "") {
    return h(
      "table",
      null,
      h(
        "thead",
        null,
        h(
          "tr",
          null,
          [unit, ...labels].map((text, i) => h("th", { key: i, scope: "col" }, text)),
        ),
      ),
      h(
        "tbody",
        null,
        rows.map(([name, ...numbers]) =>
          h(
            "tr",
            { key: name },
            h("th", { scope: "row" }, name),
            numbers.map((v, i) => h("td", { key: i }, v.toLocaleString("en-US"))),
          ),
        ),
      ),
    );
  }
  function bar(label, value, max, color) {
    return h(
      "div",
      { className: "wr-bar", key: label },
      h("span", null, label),
      h("div", null, h("div", { style: { background: color, width: (value / max) * 100 + "%" } })),
      h("b", null, value),
    );
  }
  function lineGraph() {
    const x = (i) => 32 + i * 63,
      y = (value) => 172 - value * 3.8;
    return h(
      React.Fragment,
      null,
      h(
        "svg",
        { viewBox: "0 0 320 205", role: "img", "aria-label": title },
        [0, 10, 20, 30, 40].map((n) =>
          h(
            "g",
            { key: n },
            h("line", { x1: 30, x2: 296, y1: y(n), y2: y(n), stroke: "#dbe3ee" }),
            h("text", { x: 22, y: y(n) + 4, textAnchor: "end" }, n),
          ),
        ),
        labels.map((text, i) => h("text", { key: text, x: x(i), y: 193, textAnchor: "middle" }, text)),
        rows.map(([label, ...data], k) =>
          h(
            "g",
            { key: label },
            h("polyline", {
              points: data.map((n, i) => x(i) + "," + y(n)).join(" "),
              fill: "none",
              stroke: colors[k],
              strokeWidth: 3,
            }),
            data.map((value, i) => h("circle", { key: i, cx: x(i), cy: y(value), r: 3.5, fill: colors[k] })),
          ),
        ),
      ),
      h(
        "div",
        { className: "wr-legend" },
        rows.map(([name], k) => h("b", { key: name, style: { color: colors[k] } }, name)),
      ),
      h("details", null, h("summary", null, "Bảng số liệu"), table("%")),
    );
  }
  function pie(label, i) {
    let offset = 0;
    const slices = rows.map((row, k) => {
      const from = offset;
      offset += row[i + 1];
      return colors[k] + " " + from + "% " + offset + "%";
    });
    return h(
      "div",
      { key: label },
      h("div", { className: "wr-pie", style: { background: "conic-gradient(" + slices.join(",") + ")" } }),
      label,
    );
  }
  function diagram() {
    switch (kind) {
      case "line":
        return lineGraph();
      case "table":
        return table("Site");
      case "bars":
        return rows.map(([name, ...values]) =>
          h(
            "div",
            { key: name },
            h("strong", null, name),
            values.map((n, i) => bar(labels[i], n, 120, colors[i])),
          ),
        );
      case "mixed":
        return h(
          React.Fragment,
          null,
          visual.values.map((n, i) => bar(labels[i], n, 200, colors[0])),
          h("h3", null, "Ticket type (%)"),
          table("Ticket"),
        );
      case "pie":
        return h(
          React.Fragment,
          null,
          h("div", { className: "wr-pies" }, labels.map(pie)),
          h(
            "table",
            null,
            h(
              "thead",
              null,
              h(
                "tr",
                null,
                h("th", null, "Item"),
                labels.map((year) => h("th", { key: year }, year)),
              ),
            ),
            h(
              "tbody",
              null,
              rows.map(([name, ...data], i) =>
                h(
                  "tr",
                  { key: name },
                  h("th", { scope: "row" }, h("i", { style: { background: colors[i] } }), name),
                  data.map((v, j) => h("td", { key: j }, v + "%")),
                ),
              ),
            ),
          ),
        );
      case "process":
        return h(
          "ol",
          { className: "wr-process" },
          visual.steps.map((step) => h("li", { key: step }, step)),
        );
      case "map":
        return visual.maps.map(([year, ...sites]) =>
          h(
            "div",
            { className: "wr-map", key: year },
            h("strong", null, year),
            h("div", { className: "river" }, "River"),
            sites.slice(0, 3).map((s) => h("span", { key: s }, s)),
            h("div", { className: "road" }, "Main Street"),
            sites.slice(3).map((s) => h("span", { key: s }, s)),
          ),
        );
    }
  }
  return h("figure", { className: "wr-figure" }, h("figcaption", null, title), diagram());
}

const WritingPrompt = React.memo(function WritingPrompt({ task, exam }) {
  return h(
    "section",
    { className: "gm-card wr-prompt" },
    h("small", null, Writing.modes[task.mode].label + " · " + task.type),
    h("p", { lang: task.mode === "report" || task.mode === "essay" ? "en" : "vi" }, task.prompt),
    task.visual && h(WritingFigure, { visual: task.visual }),
    task.mode === "report" && h("p", null, "Summarise the main features and make relevant comparisons."),
    task.mode === "essay" && h("p", null, "Give reasons for your answer and include relevant examples."),
    !exam && task.vi && h("details", null, h("summary", null, "Đề tiếng Việt"), task.vi),
  );
});

const WritingGuide = React.memo(function WritingGuide({ task, band, review }) {
  const level = Writing.bands.indexOf(band);
  const focus = Math.min(2, Math.floor(level / 2));
  const revision = writingRevisions[task.id];
  const names =
    task.mode === "report"
      ? ["Mở bài", "Tổng quan", "Chi tiết 1", "Chi tiết 2"]
      : task.mode === "essay"
        ? ["Mở bài", "Thân bài 1", "Thân bài 2", "Kết luận"]
        : ["Đoạn mẫu"];
  return h(
    "section",
    { className: "gm-card wr-guide" },
    h("h3", null, "Mục tiêu " + band),
    h("p", null, Writing.goals[level]),
    revision &&
      h(
        "details",
        null,
        h("summary", null, task.mode === "report" ? "Nâng cấp phần tổng quan" : "Nâng cấp phần mở bài"),
        [revision[0], revision[1], task.sample[task.mode === "report" ? 1 : 0]].map((version, i) =>
          h(
            "section",
            { key: i, className: i === focus ? "gm-rule" : "" },
            h("b", null, ["5.0 · Nêu ý chính", "6.0 · Làm rõ ý", "7.0+ · Phát triển ý"][i]),
            h("p", { lang: "en" }, version),
          ),
        ),
        h("p", null, revision[2]),
        h("small", null, "Các mốc là hướng luyện tập. Điểm IELTS được xét trên toàn bài."),
      ),
    task.plan &&
      h(
        "details",
        null,
        h("summary", null, "Dàn ý gợi ý"),
        task.plan.map((point, i) => h("p", { key: point }, h("b", null, names[i] + " · "), point)),
      ),
    h(
      "details",
      null,
      h("summary", null, "Từ vựng và cấu trúc"),
      task.language.map((tip) => h("p", { key: tip }, tip)),
    ),
    h(
      "details",
      { open: review || undefined, key: task.id },
      h(
        "summary",
        null,
        task.variants ? "So sánh 3 cách viết" : "Bài mẫu · " + Writing.words(task.sample.join(" ")) + " từ",
      ),
      task.variants
        ? task.variants.map((line, i) =>
            h(
              "div",
              { key: line, className: focus === i ? "gm-rule" : "" },
              h("b", null, ["Cơ bản", "Mở rộng", "Nâng cao"][i]),
              h("p", { lang: "en" }, line),
            ),
          )
        : task.sample.map((para, i) =>
            h(
              "section",
              { key: i },
              h("b", null, names[i]),
              h("p", { lang: "en" }, para),
              h("small", null, task.plan[i]),
            ),
          ),
      task.viSample && h("p", { className: "gm-rule" }, task.viSample),
      h(GrammarLookup, { sentence: task.variants ? task.variants[focus] : task.sample.join(" ") }),
    ),
  );
});

function WritingClock({ item, submit }) {
  const [now, setNow] = useState(Date.now);
  const exam = item.key === "mock";
  const limit = exam ? Writing.mockMs : Writing.modes[Writing.tasks.get(item.key).mode].minutes * 60000;
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const handle = setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(handle);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  const remaining = Math.ceil((item.started + limit - now) / 1000);
  useEffect(() => {
    if (exam && remaining <= 0) submit();
  }, [remaining, exam]);
  const seconds = Math.abs(exam ? Math.max(0, remaining) : remaining);
  return h(
    "strong",
    { className: remaining <= 60 ? "wr-urgent" : "" },
    (remaining < 0 && !exam ? "Quá giờ +" : "") +
      Math.floor(seconds / 60) +
      ":" +
      String(seconds % 60).padStart(2, "0"),
  );
}

function WritingChecklist({ task, text, band, bits, setBits }) {
  const paragraphs = text
    .trim()
    .split(/\n\s*\n/)
    .filter(Boolean).length;
  const goal = Writing.modes[task.mode].minimum;
  const count = Writing.words(text);
  const checks = [
    [
      { report: "Task Achievement", essay: "Task Response" }[task.mode] || "Nội dung",
      {
        report: "Có tổng quan, nêu đặc điểm chính và dùng đúng thông tin từ hình.",
        essay: "Trả lời mọi phần của đề và phát triển đầy đủ quan điểm.",
        paragraph: "Một ý chính rõ ràng, có giải thích và ví dụ phù hợp.",
        sentence: "Truyền đạt đủ ý của câu tiếng Việt.",
      }[task.mode],
    ],
    [
      "Coherence and Cohesion",
      goal
        ? "Các đoạn có trọng tâm và nối với nhau theo trình tự rõ ràng."
        : "Trật tự ý hợp lý, từ nối đúng quan hệ.",
    ],
    ["Lexical Resource", "Chọn từ đúng nghĩa, kết hợp từ tự nhiên và kiểm tra chính tả."],
    ["Grammatical Range and Accuracy", "Kiểm tra thì, hòa hợp chủ vị, mạo từ, dấu câu và cấu trúc mệnh đề."],
  ];
  return h(
    "section",
    { className: "gm-card" },
    h("h3", null, "Tự đánh giá · " + band),
    h(
      "p",
      null,
      count +
        " từ · " +
        paragraphs +
        " đoạn" +
        (goal && count < goal ? " · Thiếu " + (goal - count) + " từ" : ""),
    ),
    checks.map(([name, tip], i) =>
      h(
        "label",
        { className: "wr-check", key: name },
        h("input", {
          type: "checkbox",
          checked: !!(bits & (1 << i)),
          onChange: () => setBits(bits ^ (1 << i)),
        }),
        h("span", null, h("b", null, name), h("small", null, tip)),
      ),
    ),
    h(
      "small",
      null,
      "Đánh dấu các điểm bạn đã kiểm tra. Đây là bài tự đánh giá, không quy đổi thành điểm IELTS.",
    ),
  );
}

function WritingView({ state, update }) {
  const [mode, setMode] = useState(null);
  const [review, showReview] = useState(null);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [pageSize, more] = useState(10);
  const b = gmButton;
  const exam = state.drafts.mock;
  const active = state.drafts[state.active];
  const chosen =
    review && state.history.find((entry) => entry.key === review.key && entry.started === review.started);
  const item = active || chosen;
  const reviewing = !!chosen && !active;
  const wrap = (...children) => h("main", { className: "gm wr" }, ...children);
  const row = (...children) => h("div", { className: "wr-row" }, ...children);
  const label = (attempt) =>
    attempt.key === "mock"
      ? "Thi thử · Task 1 + Task 2"
      : Writing.modes[Writing.tasks.get(attempt.key).mode].label +
        " · " +
        Writing.tasks.get(attempt.key).name;
  const open = (key, copy) => {
    const now = Date.now();
    showReview(null);
    update((s) => Writing.begin(s, key, now, copy));
    gmMove();
  };
  function back() {
    showReview(null);
    update((s) => ({ ...s, active: null }));
    gmMove();
  }
  function patch(change) {
    const now = Date.now();
    update((s) => Writing.edit(s, active.key, change, now));
  }
  function submit(auto = false) {
    if (!auto && active.key === "mock" && !window.confirm("Nộp cả hai bài và kết thúc lượt thi thử này?"))
      return;
    const now = Date.now();
    update((s) => Writing.submit(s, active.key, now));
    showReview({ key: active.key, started: active.started });
    setReviewIndex(active.index);
    gmMove();
  }
  if (item) {
    const mock = item.key === "mock";
    const index = reviewing ? reviewIndex : item.index;
    const key = item.ids[index];
    const task = Writing.tasks.get(key);
    const info = Writing.modes[task.mode];
    const text = item.texts[index];
    const editField = (name, value) => {
      const list = item[name].slice();
      list[index] = value;
      if (!reviewing) patch({ [name]: list });
      else
        update((s) => ({
          ...s,
          history: s.history.map((entry) => (entry === chosen ? { ...entry, [name]: list } : entry)),
        }));
    };
    const count = Writing.words(text);
    return wrap(
      h(
        "div",
        { className: "wr-row wr-session" },
        b(reviewing ? "← Quay lại" : "← Lưu nháp", back, "link"),
        !reviewing && h("span", null, count + (info.minimum ? " / " + info.minimum : "") + " từ"),
        reviewing
          ? h("strong", null, "Đã nộp · " + item.band)
          : h(WritingClock, { key: item.started, item, submit: () => submit(true) }),
      ),
      mock &&
        h(
          "div",
          { className: "wr-tabs" },
          item.ids.map((id, i) =>
            b(
              "Task " + (i + 1) + " · " + Writing.words(item.texts[i]) + " từ",
              () => {
                if (reviewing) setReviewIndex(i);
                else patch({ index: i });
                gmMove();
              },
              i === index ? "chosen" : "",
              { key: id, "aria-pressed": index === i },
            ),
          ),
        ),
      h(WritingPrompt, { task, exam: mock && !reviewing, key }),
      !mock && !reviewing && h(WritingGuide, { task, band: item.band, review: false }),
      h(
        "section",
        { className: "gm-card wr-editor", key: "editor-" + key },
        h("h3", null, reviewing ? "Bài của bạn" : "Bài viết"),
        !reviewing &&
          h(
            "details",
            null,
            h("summary", null, "Ghi chú và dàn ý"),
            h("textarea", {
              value: item.notes[index],
              rows: 4,
              "aria-label": "Ghi chú Writing",
              maxLength: Writing.maxLength,
              onChange: (e) => editField("notes", e.target.value),
            }),
          ),
        reviewing &&
          item.notes[index] &&
          h(
            "details",
            null,
            h("summary", null, "Dàn ý của bạn"),
            h("p", { className: "wr-text" }, item.notes[index]),
          ),
        reviewing
          ? h("p", { className: "wr-text", lang: "en" }, text || "Chưa viết bài này.")
          : h("textarea", {
              "aria-label": "Bài viết tiếng Anh",
              lang: "en",
              rows: task.mode === "sentence" ? 4 : task.mode === "paragraph" ? 8 : 14,
              value: text,
              placeholder: "Write your answer here…",
              maxLength: Writing.maxLength,
              autoCorrect: mock ? "off" : "on",
              spellCheck: !mock,
              onChange: (e) => editField("texts", e.target.value),
            }),
        !reviewing &&
          h(
            "small",
            null,
            (info.minimum ? "Tối thiểu " + info.minimum + " từ · " : "") +
              "Thời gian gợi ý " +
              info.minutes +
              " phút",
          ),
        !reviewing && text.length === Writing.maxLength && h("small", null, "Đã đạt giới hạn 10.000 ký tự."),
        !reviewing &&
          b(mock ? "Nộp cả hai bài" : "Hoàn thành bài viết", () => submit(), "strong wide", {
            disabled: !mock && !count,
          }),
        !reviewing &&
          mock &&
          h("small", null, "Đồng hồ chạy liên tục kể cả khi rời app. Hết giờ, cả hai bài sẽ được nộp."),
      ),
      reviewing &&
        h(WritingChecklist, {
          task,
          text,
          band: item.band,
          bits: item.checks[index],
          setBits: (v) => editField("checks", v),
        }),
      reviewing && h(WritingGuide, { key: "guide-" + key, task, band: item.band, review: true }),
      reviewing &&
        row(
          b(state.drafts[key] ? "Tiếp tục bản nháp" : "Chỉnh sửa bản sao", () => open(key, text)),
          task.parent &&
            b(
              Writing.tasks.get(task.parent).mode === "paragraph" ? "Viết đoạn cùng chủ đề" : "Luyện Task 2",
              () => open(task.parent),
              "strong",
            ),
        ),
    );
  }
  const completed = new Set(
    state.history.flatMap((entry) => entry.ids.filter((_, i) => Writing.words(entry.texts[i]))),
  );
  const picker = h(
    "label",
    { className: "wr-band" },
    "Band mục tiêu",
    h(
      "select",
      {
        "aria-label": "Mục tiêu Writing",
        value: state.band,
        onChange: (event) => {
          const band = event.target.value;
          update((s) => ({ ...s, band }));
        },
      },
      Writing.bands.map((value) => h("option", { key: value }, value)),
    ),
  );
  if (mode === "history")
    return wrap(
      b(
        "← Writing",
        () => {
          setMode(null);
          gmMove();
        },
        "link",
      ),
      h("h2", null, "Lịch sử bài viết"),
      !state.history.length && h("p", null, "Chưa có bài đã nộp."),
      state.history.slice(0, pageSize).map((entry, i) =>
        b(
          h(
            React.Fragment,
            null,
            h("strong", null, label(entry)),
            h(
              "small",
              null,
              new Date(entry.end).toLocaleString("vi-VN") +
                " · " +
                entry.texts.map(Writing.words).join(" + ") +
                " từ · Band mục tiêu " +
                entry.band,
            ),
          ),
          () => {
            showReview({ key: entry.key, started: entry.started });
            setReviewIndex(0);
            gmMove();
          },
          "wr-item",
          { key: i },
        ),
      ),
      state.history.length > pageSize && b("Xem thêm", () => more(pageSize + 10), "wide"),
    );
  if (mode)
    return wrap(
      b(
        "← Writing",
        () => {
          setMode(null);
          gmMove();
        },
        "link",
      ),
      h("h2", null, Writing.modes[mode].label),
      picker,
      [...Writing.tasks.values()]
        .filter((task) => task.mode === mode)
        .map((task) =>
          b(
            h(
              React.Fragment,
              null,
              h(
                "small",
                null,
                task.type +
                  (state.drafts[task.id] ? " · Đang viết" : completed.has(task.id) ? " · Đã luyện" : ""),
              ),
              h("strong", null, task.name),
              h("small", null, task.vi || task.prompt),
            ),
            () => open(task.id),
            "wr-item",
            { key: task.id },
          ),
        ),
    );
  const drafts = Object.values(state.drafts)
    .filter((d) => d.key !== "mock")
    .sort((a, b) => b.started - a.started);
  return wrap(
    h(
      "section",
      { className: "wr-hero" },
      h("small", null, "IELTS ACADEMIC"),
      h("h2", null, "Writing"),
      picker,
      h("p", null, Writing.goals[Writing.bands.indexOf(state.band)]),
    ),
    h(
      "div",
      { className: "wr-grid" },
      Object.entries(Writing.modes).map(([key, info]) => {
        const list = [...Writing.tasks.values()].filter((task) => task.mode === key);
        const total = list.filter((task) => completed.has(task.id)).length;
        return b(
          h(
            React.Fragment,
            null,
            h("strong", null, info.label),
            h("small", null, (info.minimum ? info.minimum + "+ từ · " : "") + info.minutes + " phút"),
            gmMeter(total, list.length),
            h("span", null, total + "/" + list.length + " đã luyện"),
          ),
          () => {
            setMode(key);
            gmMove();
          },
          "",
          { key },
        );
      }),
    ),
    h(
      "section",
      { className: "gm-card" },
      h("h3", null, "Thi thử Academic · 60 phút"),
      h(
        "p",
        null,
        exam
          ? "Hạn nộp " + new Date(exam.started + Writing.mockMs).toLocaleString("vi-VN")
          : "Một đề mỗi Task, dùng chung 60 phút. Task 2 có trọng số gấp đôi Task 1. Hết giờ tự nộp kể cả khi rời app.",
      ),
      b(exam ? "Tiếp tục thi thử" : "Bắt đầu thi thử", () => open("mock"), "wide strong"),
    ),
    drafts.length > 0 &&
      h(
        "section",
        { className: "gm-card" },
        h("h3", null, "Bản nháp"),
        drafts.map((draft) => b(label(draft), () => open(draft.key), "gm-row", { key: draft.key })),
      ),
    b(
      "Lịch sử bài viết · " + state.history.length,
      () => {
        setMode("history");
        gmMove();
      },
      "wide",
    ),
    h("small", null, "Bài viết và dàn ý được lưu trên máy và đi kèm bản sao lưu tiến độ."),
  );
}
