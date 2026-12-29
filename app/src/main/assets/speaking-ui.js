function SpeakingView({ now, state, update, openLesson, importProgress, exportProgress, leave }) {
  const h = gh,
    b = gmButton,
    device = window.SpeakingDevice;
  const [query, search] = useState("");
  const [group, setGroup] = useState("all");
  const [range, setRange] = useState(-1);
  const [format, setFormat] = useState("all");
  const [topic, select] = useState(null);
  const [profile, setProfile] = useState(Speaking.profile);
  const [queue, setQueue] = useState([]);
  const [pos, setPos] = useState(0);
  const [start, setStart] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [result, setResult] = useState(null);
  const [exam, setExam] = useState(null);
  const [summary, setSummary] = useState(null);
  const part = exam ? exam.completed.length + 1 : state.part;
  const { band } = state;
  const topics = Speaking.byPart[part];
  const pool = Speaking.partIds[part];
  const searchIndex = useMemo(() => topics.map((t) => {
    const prompts = t.lines
      ? t.lines.map((line) => line.split("|", 2).join(" "))
      : t.ids.flatMap((key) => Speaking.item(key).prompt);
    return searchText([t.name, t.vi, t.group === 5 ? "technology" : "", Speaking.groups[t.group],
      t.act, t.av, ...prompts].join(" "));
  }), [topics]);
  const bandIndex = Speaking.bands.indexOf(band);
  const [lengthOverride, setLevel] = useState(null);
  const targetLevel = Math.min(2, Math.floor(bandIndex / 2));
  const level = lengthOverride ?? targetLevel;
  const [skippedPrep, setSkippedPrep] = useState(0);
  const [notes, setNotes] = useState("");
  const [developer, setDeveloper] = useState(true);
  const timer = Speaking.timer(part, elapsed, queue.length === 1);
  const preparing = !!start && part === 2 && elapsed < 60;
  const [stage, setStage] = useState(0);
  const [showExample, setShowExample] = useState(false);
  const [mine, setMine] = useState(true);
  const [editor, setEditor] = useState(null);
  const [message, tell] = useState("");
  const [audio, setAudio] = useState("idle");
  const [recorded, setRecorded] = useState(false);
  const id = queue[pos],
    q = id && Speaking.item(id);
  const [recent, setRecent] = useState([]);
  useEffect(() => {
    if (!id) setRecent((device?.recentTakes?.() || "").split(",").filter((k) => Speaking.valid.has(k)));
  }, [id]);
  const [seconds, setSeconds] = useState(0);
  const [checks, check] = useState([]);
  const [translation, translate] = useState(true);
  const [ipa, phonetic] = useState(true);
  const [rhythm, showRhythm] = useState(false);
  const patch = (data) => update((prev) => ({ ...prev, ...data }));
  const stars = state.stars,
    done = state.practice;
  const star = (k) => patch({ stars: stars.includes(k) ? stars.filter((x) => x !== k) : [...stars, k] });
  const row = (...parts) => h("div", { className: "sp-row" }, ...parts);
  const box = (...parts) => h("section", { className: "gm-card" }, ...parts);
  const note = (msg) => h("small", null, msg);
  const title = (msg) => h("h3", null, msg);
  const keys = (label, values, k, set) =>
    h(
      "div",
      { className: "sp-options", "aria-label": label },
      values.map((v, i) => b(v, () => set(i), k === i ? "chosen" : "", { key: v, "aria-pressed": k === i })),
    );
  const clock = (n) => Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
  const today = new Date(now).toDateString();
  const count = useMemo(
    () => pool.filter((k) => done[k] && new Date(done[k].at).toDateString() === today).length,
    [pool, done, today],
  );
  const bandPicker = h(
    "label",
    { className: "sp-band" },
    "Band mục tiêu",
    h(
      "select",
      {
        value: band,
        "aria-label": "Band mục tiêu",
        onChange: (event) => {
          silence();
          setLevel(null);
          check([]);
          patch({ band: event.target.value });
        },
      },
      Speaking.bands.map((value) => h("option", { key: value }, value)),
    ),
  );
  function changePart(next, index = null) {
    reset();
    search("");
    setGroup("all");
    setFormat("all");
    select(index);
    patch({ part: next });
  }
  function related(index) {
    const links = [1, 2, 3].filter((k) => part !== k && Speaking.topicIds(k, index).length);
    return (
      links.length > 0 &&
      row(...links.map((k) => b("Cùng chủ đề · Part " + k, () => changePart(k, index), "link", { key: k })))
    );
  }
  const recording = audio === "recording";
  function silence() {
    stopSpeaking();
    if (id) device?.audio("stop", id);
  }
  function hear(text) {
    if (recording) return;
    silence();
    try {
      if (window.ToeicAndroid?.speakAccent) tell(window.ToeicAndroid.speakAccent(text, state.accent) || "");
      else speak(text, tell);
    } catch {
      tell("Không phát được giọng đọc.");
    }
  }
  useEffect(() => {
    const refresh = () => setProfile(Speaking.profile());
    window.addEventListener("speaking-profile", refresh);
    return () => window.removeEventListener("speaking-profile", refresh);
  }, []);
  useEffect(() => {
    setShowExample(false);
    setRecorded(!!id && !!device?.hasTake(id));
    setAudio("idle");
    setSeconds(0);
    tell("");
    check([]);
    setEditor(null);
    setMine(true);
    window.onTake = (status) => {
      setRecorded(!!id && !!device?.hasTake(id));
      setAudio(["playing", "recording"].includes(status) ? status : "idle");
      if (status === "recording") setSeconds(0);
      tell(
        {
          ready: "Đã có quyền micro. Bấm Ghi âm để bắt đầu.",
          denied: "Chưa có quyền micro. Hãy cho phép trong Cài đặt ứng dụng.",
          error: "Không xử lý được bản thu. Kiểm tra micro và thử ghi dài hơn.",
          saved: "Đã lưu bản thu trên máy.",
          deleted: "Đã xóa bản thu.",
        }[status] || "",
      );
    };
    return () => {
      delete window.onTake;
      silence();
    };
  }, [id]);
  useEffect(() => {
    if (!recording) return;
    const at = Date.now();
    const t = setInterval(() => setSeconds(Math.floor((Date.now() - at) / 1000)), 500);
    return () => clearInterval(t);
  }, [recording]);
  useEffect(() => {
    if (!start) return;
    const t = setInterval(() => {
      const total = Math.floor((Date.now() - start) / 1000);
      setElapsed(total);
      if (Speaking.timer(part, total, queue.length === 1).left === 0) finish(pos);
    }, 500);
    return () => clearInterval(t);
  }, [start, pos, part, skippedPrep, queue, exam]);
  function reset() {
    silence();
    setStart(0);
    setResult(null);
    setQueue([]);
    setPos(0);
    gmMove();
  }
  function begin(list, index = 0, test = false, currentPart = part) {
    if (!list.length) return;
    silence();
    setQueue(list);
    setPos(index);
    setLevel(null);
    setNotes("");
    setSkippedPrep(0);
    setStage(test ? 5 : 0);
    setStart(test ? Date.now() : 0);
    setElapsed(0);
    setResult(null);
    patch({ part: currentPart, last: list[index] });
    gmMove();
  }
  function finish(n, endExam = false) {
    silence();
    const duration = Math.floor((Date.now() - start) / 1000);
    const limit = part === 2 ? 180 : Speaking.timer(part, 0, queue.length === 1).left;
    const report = {
      n,
      time: Math.min(limit, duration) - skippedPrep,
      list: queue,
      timedOut: Speaking.timer(part, duration, queue.length === 1).left === 0,
    };
    if (exam) {
      const completed = [...exam.completed, report];
      if (!endExam && part < 3) {
        setExam({ ...exam, completed });
        begin(exam.parts[part], 0, true, part + 1);
        return;
      }
      setExam(null);
      setSummary({ reports: completed, origin: exam.origin });
      setNotes("");
    } else setResult(report);
    setStart(0);
    setQueue([]);
    gmMove();
  }
  function markPractised(key) {
    const at = Date.now();
    update((prev) => ({
      ...prev,
      practice: { ...prev.practice, [key]: Speaking.reviewAfter(prev.practice[key], at) },
    }));
  }
  function move(index, mark = false) {
    silence();
    if (mark) markPractised(id);
    if (index >= queue.length) {
      if (start) finish(index);
      else {
        reset();
        window.alert("Đã đến cuối danh sách. Bạn có thể xem lại các câu đã luyện.");
      }
    } else {
      setPos(index);
      patch({ last: queue[index] });
      gmMove();
    }
  }
  function save(list) {
    try {
      const next = { ...profile };
      if (!list) delete next[id];
      else next[id] = list;
      Speaking.save(next);
      setProfile(next);
      setEditor(null);
      setMine(true);
      setLevel(2);
    } catch (e) {
      window.alert(e.message);
    }
  }
  const topicIds = (i) => Speaking.topicIds(part, i);
  const due = useMemo(() => Speaking.dueFor(part, done, now), [part, done, now]);
  const nextDue = useMemo(
    () => pool.reduce((next, k) => (done[k]?.due > now ? Math.min(next, done[k].due) : next), Infinity),
    [pool, done, now],
  );
  const target = [0, 5, 1, 4][part];
  const wrap = (...kids) => h("main", { className: "gm sp" }, ...kids,
    id && !start && b("Xuất tiến độ", exportProgress, "link"));
  const daily = id
    ? []
    : pool
        .filter((k) => !done[k] || new Date(done[k].at).toDateString() !== today)
        .sort((a, b) => (done[a]?.at || 0) - (done[b]?.at || 0));
  const routine = (part === 1 ? [10, 20, 1, 41, 60] : [])
    .map((i) => topicIds(i).find((k) => daily.includes(k)))
    .filter(Boolean);
  const plan = [...new Set([...due, ...routine, ...daily])].slice(0, Math.max(0, target - count));
  const promptList = (list, finished) =>
    list.map((k, i) => {
      const x = Speaking.item(k);
      return h(
        "button",
        { key: k, className: "sp-question", onClick: () => begin(list, i, false, x.part) },
        h(
          "small",
          null,
          (finished != null ? (i < finished ? "Đã trả lời · " : "Chưa đánh dấu · ") : "") +
            x.t.name +
            " · " +
            (x.j + 1) +
            (profile[k] ? " · Cá nhân" : "") +
            (stars.includes(k) ? " ★" : "") +
            (done[k] ? " · " + done[k].count + " lượt" : "") +
            (done[k]?.due ? (done[k].due <= now ? " · Đến hạn" : " · Ôn " + reviewTime(done[k].due)) : ""),
        ),
        x.prompt[0],
        note(x.prompt[1]),
      );
    });
  if (summary && !id && !result) {
    const { reports, origin } = summary;
    const answered = reports.reduce((sum, r) => sum + r.n, 0);
    const duration = reports.reduce((sum, r) => sum + r.time, 0);
    return wrap(
      box(
        title("Tổng kết thi thử 3 Part"),
        h("h2", null, answered + " / 17 câu · " + clock(duration)),
        note("Chỉ tính câu bạn đã đánh dấu. Mở từng câu để nghe lại và so sánh với bài mẫu."),
        b("Về Speaking", () => {
          setSummary(null);
          reset();
          select(null);
          patch({ part: origin });
        }, "strong"),
      ),
      ...reports.map((report, i) => h("details", { key: i, className: "gm-card" },
        h("summary", null, "Part " + (i + 1) + " · " + report.n + "/" + report.list.length +
          " · " + clock(report.time) + (report.timedOut ? " · Hết giờ" : "")),
        report.timedOut && report.n < report.list.length && b("Đã trả lời trước khi hết giờ", () => {
          markPractised(report.list[report.n]);
          setSummary({ origin, reports: reports.map((r, j) =>
            i === j ? { ...r, n: r.n + 1, timedOut: false } : r) });
        }),
        promptList(report.list, report.n),
      )),
    );
  }
  if (result)
    return wrap(
      box(
        title(
          result.list.length === 1
            ? "Kết thúc lượt nói"
            : part === 3
              ? "Kết thúc thảo luận"
              : "Kết thúc phỏng vấn",
        ),
        h("h2", null, result.n + " / " + result.list.length + " câu · " + clock(result.time)),
        note("Số câu bạn đã đánh dấu trả lời. Mở từng câu để nghe lại bản thu nếu có và xem bài mẫu nếu có."),
        result.timedOut &&
          result.n < result.list.length &&
          b("Đã trả lời câu cuối trước khi hết giờ", () => {
            markPractised(result.list[result.n]);
            setResult({ ...result, n: result.n + 1, timedOut: false });
          }),
        b(
          "Về Speaking",
          () => {
            reset();
            select(null);
          },
          "strong",
        ),
        part === 2 && related(Speaking.item(result.list[0]).t.i),
      ),
      promptList(result.list, result.n),
    );
  if (!id) {
    const term = searchText(query);
    const shown = topics.filter(
      (t, i) =>
        (range < 0 || Speaking.difficulty(t.i) === range) &&
        (format === "all" || (format === "solo") === !!t.compact) &&
        (group === "all" || t.group === Number(group)) &&
        searchIndex[i].includes(term),
    );
    const labels = ["", "Phỏng vấn", "Bài nói cá nhân", "Thảo luận"];
    const randomTopic = () => shown[Math.floor(Math.random() * shown.length)]?.i;
    const mock = (index) => begin(part === 1 ? Speaking.mock(shown) : topicIds(index ?? randomTopic()), 0, true);
    const reviewButton = (list) =>
      b("Ôn đến hạn · " + list.length, () => begin(list), "", { disabled: !list.length });
    const saved = stars.filter((k) => pool.includes(k));
    const personalIds = Object.keys(profile).filter((k) => pool.includes(k));
    const recordings = recent.filter((k) => pool.includes(k));
    const currentTopic = topics.find((t) => t.i === topic);
    if (currentTopic) {
      const list = topicIds(topic);
      return wrap(
        b("← Chủ đề", () => {
          select(null);
          gmMove();
        }),
        box(
          note("Part " + part + " · " + Speaking.groups[currentTopic.group]),
          h("h2", null, currentTopic.name + " · " + currentTopic.vi),
          bandPicker,
          note(currentTopic.compact ? "Đề tự nói · Có mẫu ngắn để phát triển thêm bằng trải nghiệm riêng." : "Có bài mẫu song ngữ ở ba độ dài."),
          row(
            b(part === 2 ? "Luyện thẻ đề" : "Luyện " + list.length + " câu", () => begin(list), "strong"),
            part > 1 && b("Thi thử có giờ", () => mock(topic)),
          ),
          related(topic),
        ),
        promptList(list),
      );
    }
    const launchExam = () => {
      const parts = Speaking.fullMock(shown);
      setExam({ parts, completed: [], origin: part });
      begin(parts[0], 0, true, 1);
    };
    const mockSize = Math.min(3, shown.length);
    const unit = part === 2 ? " thẻ đề" : " câu";
    const completed = pool.filter((k) => done[k]).length;
    return wrap(
      h("header", { className: "sp-heading" },
        b("← Trở về", leave, "link"),
        h("h2", null, "IELTS Speaking"),
      ),
      keys("Phần thi", ["Part 1", "Part 2", "Part 3"], part - 1, (index) => changePart(index + 1)),
      h("section", { className: "sp-hero" },
        h("span", null, topics.length + " CHỦ ĐỀ · " + pool.length + unit.toUpperCase()),
        h("h2", null, labels[part]),
        h("p", null, completed + "/" + pool.length + unit + " đã luyện"),
        gmMeter(completed, pool.length),
        row(
          b(plan.length ? "Luyện hôm nay · " + Math.min(count, target) + "/" + target : "Ôn thêm",
            () => begin(plan.length ? plan : daily.length ? daily.slice(0, target) : pool.slice(0, target)), "strong"),
          pool.includes(state.last) && b("Tiếp tục", () => {
            const last = Speaking.item(state.last);
            begin(topicIds(last.t.i), last.j);
          }),
          reviewButton(due),
        ),
        nextDue < Infinity && h("p", { className: "sp-schedule" }, "Ôn tiếp " + reviewTime(nextDue)),
      ),
      h("section", { className: "sp-exam" },
        h("strong", null, "Thi thử liên tục · Tối đa 13 phút"),
        note("12 câu phỏng vấn ngẫu nhiên · 1 thẻ đề · 4 câu thảo luận. Part 2 và 3 cùng chủ đề theo bộ lọc."),
        b("Thi thử 3 Part", launchExam, "strong wide", { disabled: !shown.length }),
      ),
      h(
        "details",
        { className: "gm-card" },
        h(
          "summary",
          null,
          "Đã lưu · " + saved.length + "   /   Hồ sơ riêng · " + personalIds.length + "   /   Bản thu · " + recordings.length,
        ),
        note("Câu cá nhân và bản thu chỉ lưu trên máy, không đi kèm bản sao lưu tiến độ."),
        row(
          b("★ Đã lưu · " + saved.length, () => begin(saved), "", { disabled: !saved.length }),
          b("Nhập hồ sơ", importProgress),
          b("Xuất tiến độ", exportProgress),
          b("Câu của tôi · " + personalIds.length, () => begin(personalIds), "", {
            disabled: !personalIds.length,
          }),
        ),
        recordings.length > 0 && b("Bản thu gần đây · " + recordings.length, () => begin(recordings)),
        !!Object.keys(profile).length &&
          b(
            "Xóa hồ sơ",
            () => {
              if (window.confirm("Xóa mọi câu cá nhân của cả ba Part trên máy?"))
                try {
                  Speaking.save({});
                  setProfile({});
                } catch (e) {
                  window.alert(e.message);
                }
            },
            "link",
          ),
      ),
      box(
        bandPicker,
        note(Speaking.goals[bandIndex]),
        title("Lọc theo band gợi ý"),
        h("div", { className: "sp-ranges" },
          ["Tất cả", ...Speaking.ranges].map((label, i) =>
            b(label, () => setRange(i - 1), range === i - 1 ? "chosen" : "",
              { key: label, "aria-pressed": range === i - 1 })),
        ),
        note("Gợi ý theo độ quen thuộc và mức trừu tượng của chủ đề. Bạn có thể luyện mọi đề ở bất kỳ band nào."),
        h("input", {
          type: "search", value: query, placeholder: "Tìm chủ đề hoặc câu hỏi Anh / Việt",
          onChange: (e) => search(e.target.value), "aria-label": "Tìm chủ đề",
        }),
        h("div", { className: "sp-filters" },
          h("select", { value: group, onChange: (e) => setGroup(e.target.value), "aria-label": "Nhóm chủ đề" },
            h("option", { value: "all" }, "Tất cả nhóm"),
            Speaking.groups.map((g, i) => topics.some((t) => t.group === i) && h("option", { key: g, value: i }, g)),
          ),
          part > 1 && h("select", { value: format, onChange: (e) => setFormat(e.target.value), "aria-label": "Loại đề" },
            h("option", { value: "all" }, "Mọi loại đề"),
            h("option", { value: "sample" }, "Mẫu đầy đủ"),
            h("option", { value: "solo" }, "Tự nói + mẫu ngắn"),
          ),
        ),
      ),
      h("div", { className: "sp-heading" },
        title(shown.length + " / " + topics.length + " chủ đề"),
        (query || group !== "all" || range >= 0 || format !== "all") &&
          b("Xóa bộ lọc", () => { search(""); setGroup("all"); setRange(-1); setFormat("all"); }, "link"),
      ),
      !shown.length ? note("Không tìm thấy chủ đề phù hợp.") :
        h("div", { className: "sp-mock" },
          note(["", mockSize * 4 + " câu · " + mockSize + " chủ đề · 4–5 phút",
            "1 phút chuẩn bị · 2 phút nói", "4 câu cùng chủ đề · 4–5 phút"][part]),
          b(["", "Bắt đầu phỏng vấn", "Bốc thẻ ngẫu nhiên", "Bắt đầu thảo luận"][part], () => mock(), "strong"),
        ),
      h(
        "div",
        { className: "sp-grid" },
        shown.map((t) => {
          const list = topicIds(t.i);
          return h(
            "button",
            {
              key: t.i,
              onClick: () => {
                select(t.i);
                gmMove();
              },
            },
            h("span", { className: "sp-tag" }, Speaking.ranges[Speaking.difficulty(t.i)]),
            h("strong", null, t.name),
            note(t.vi),
            h("span", { className: "sp-meta" },
              (t.compact ? "Mẫu ngắn" : "Mẫu đầy đủ") + " · " + list.filter((k) => done[k]).length + "/" + list.length),

          );
        }),
      ),
    );
  }
  const personal = mine && profile[id];
  const androidExample = developer && part === 1 && q.t.i === 10;
  const example = androidExample ? Speaking.developerWork[q.j][bandIndex] : q.answers[level];
  const guided = q.t.compact && !personal && !showExample;
  const answer = personal ? (level === 2 ? personal : personal.slice(0, level + 1)) : example || [];
  const full = answer.map((pair) => pair[0]).join(" ");
  function sound(text, label = "▶ Nghe") {
    return b(label, () => hear(text), "", { disabled: recording });
  }
  function transcribe(text) {
    const words =
      text
        .toLowerCase()
        .replaceAll("’", "'")
        .match(/[a-z]+(?:'[a-z]+)*/g) || [];
    return (
      "/" +
      words
        .map(
          (w) =>
            SpeakingIPA[w]?.[state.accent === "UK" ? 0 : 1] ||
            grammarLexicon.get(w)?.detail?.[state.accent.toLowerCase()] ||
            (w.endsWith("'s") && /[aeiou]$/.test(w.slice(0, -2)) && SpeakingIPA[w.slice(0, -2)]
              ? SpeakingIPA[w.slice(0, -2)][state.accent === "UK" ? 0 : 1] + "z"
              : "") ||
            "…",
        )
        .join(" ") +
      "/"
    );
  }
  function mask(text) {
    const words = text.split(/\s+/);
    if (stage === 4)
      return (
        words
          .filter((w) => w.replace(/[^a-z]/gi, "").length >= 5)
          .slice(-4)
          .join(" · ") || words[words.length - 1]
      );
    const order = words
      .map((_, i) => i)
      .sort((a, b) => Math.sin(a * 17 + text.length) - Math.sin(b * 17 + text.length));
    const hide = new Set(order.slice(0, Math.round(words.length * (stage === 2 ? 0.3 : 0.6))));
    return words.map((w, i) => (hide.has(i) ? "____" : w)).join(" ");
  }
  function sentence([text, vi], k) {
    const hidden = k !== -1 && stage >= 2;
    return h(
      "div",
      { key: k, className: "sp-line" },
      h("strong", null, hidden ? mask(text) : rhythm || stage === 1 ? Speaking.pauses(text) : text),
      !hidden && ipa && h("p", { className: "sp-ipa" }, transcribe(text)),
      !hidden && translation && vi && h("p", null, vi),
      row(
        sound(text, k === -1 ? "▶ Câu hỏi" : "▶ Câu " + (k + 1)),
        !hidden && !start && h(GrammarLookup, { sentence: text }),
      ),
    );
  }
  const [lesson, tip, phrase, fix] = full ? Speaking.coach(full) : [];
  const links = new Set([
    lesson,
    ...grammarLinks
      .filter(([re]) => re.test(full))
      .map(([, key]) => key)
      .slice(0, 2),
  ]);
  const modes = ["Nghe mẫu", "Nói nhại", "Ẩn 30%", "Ẩn 60%", "Từ khóa", "Tự nói"];
  const recordingBox = box(
    row(
      title(recording ? "Đang thu · " + clock(seconds) : audio === "playing" ? "Đang phát" : "Lượt của bạn"),
      audio !== "idle"
        ? b("Dừng", silence, "strong")
        : b(
            "● Ghi âm",
            () => {
              stopSpeaking();
              device?.audio("record", id);
            },
            "sp-rec",
            { disabled: !device },
          ),
    ),
    recorded &&
      audio === "idle" &&
      row(
        b("▶ Nghe lại", () => {
          stopSpeaking();
          device.audio("play", id);
        }),
        b("Xóa bản thu", () => {
          if (window.confirm("Xóa bản thu câu này?")) device.audio("delete", id);
        }),
      ),
    note(
      device
        ? "Tối đa " +
            (part === 2 ? 120 : 90) +
            " giây. Ghi lại sẽ thay bản cũ của câu này. Máy giữ 30 bản thu gần nhất."
        : "Ghi âm khả dụng trong app Android.",
    ),
    message && h("p", { role: "status", className: "sp-status" }, message),
  );
  return wrap(
    h(
      "div",
      { className: start ? "sp-row sp-timer" : "sp-row" },
      exam
        ? b("Dừng thi", () => { if (window.confirm("Kết thúc cả bài thi và xem tổng kết?")) finish(pos, true); })
        : b(start ? "Kết thúc" : "← Quay lại", () => (start ? finish(pos) : reset())),
      exam && h("span", null, "Part " + part + "/3"),
      h(
        "strong",
        null,
        pos +
          1 +
          "/" +
          queue.length +
          (start ? " · " + timer.label + " " + clock(timer.left) : " · " + q.t.name),
      ),
      !start && b(stars.includes(id) ? "★ Bỏ lưu" : "☆ Lưu", () => star(id)),
    ),
    gmMeter(pos + 1, queue.length),
    exam && note(["", "Phỏng vấn · 5 phút", "Chuẩn bị 1 phút rồi nói trong 2 phút", "Thảo luận · 5 phút"][part] +
      " · Hết giờ tự chuyển phần. Bấm Đã trả lời khi nói xong."),
    box(
      row(
        keys("Giọng đọc", ["UK", "US"], state.accent === "UK" ? 0 : 1, (k) => {
          silence();
          patch({ accent: k ? "US" : "UK" });
        }),
        b("Dừng đọc", stopSpeaking),
        !start && b("Dịch", () => translate(!translation), translation ? "chosen" : ""),
        !start && b("Nhịp", () => showRhythm(!rhythm), rhythm ? "chosen" : ""),
        !start && b("IPA", () => phonetic(!ipa), ipa ? "chosen" : ""),
      ),
      start
        ? h("div", null, h("h2", null, q.prompt[0]), sound(q.prompt[0], "▶ Câu hỏi"))
        : sentence(q.prompt, -1),
      part === 2 &&
        h(
          "div",
          { className: "sp-cue" },
          h("strong", null, "You should say"),
          h(
            "ul",
            null,
            q.points.map(([en, vi]) => h("li", { key: en }, en, !start && translation && note(vi))),
          ),
          sound(q.points.map(([en]) => en).join(". "), "▶ Gợi ý"),
          !!start &&
            h("textarea", {
              placeholder: "Ghi chú trong 1 phút",
              "aria-label": "Ghi chú Part 2",
              rows: 3,
              value: notes,
              readOnly: !preparing,
              onChange: (event) => setNotes(event.target.value),
            }),
          preparing &&
            b(
              "Bắt đầu nói ngay",
              () => {
                setSkippedPrep(60 - elapsed);
                setStart(Date.now() - 60000);
                setElapsed(60);
              },
              "strong",
            ),
        ),

      !start &&
        done[id]?.due > 0 &&
        note(done[id].due <= now ? "Đến hạn ôn" : "Ôn tiếp " + reviewTime(done[id].due)),
      !start &&
        (rhythm || stage === 1) &&
        note("Dấu / gợi ý chỗ tách ý. Đọc liền trong từng cụm, không cần dừng ở mọi dấu."),
      !start &&
        ipa &&
        note("IPA tham khảo theo từng từ, chưa thể hiện nối âm. Dấu … chỉ từ chưa có phiên âm."),
      !start &&
        note("Cần cài giọng tiếng Anh tương ứng trong cài đặt chuyển văn bản thành giọng nói trên máy."),
    ),
    !!start && !preparing && recordingBox,
    !start &&
      box(
        bandPicker,
        h("p", { className: "gm-rule" }, Speaking.goals[bandIndex]),
        guided && h("div", { className: "sp-cue" },
          title("Tự nói · Có mẫu tham khảo"),
          h("p", null, Speaking.partGoals[part]),
          h("strong", null, (part === 2 ? [
            "I remember … / At the time, … / I felt …",
            "It started when … / What happened next was … / Looking back, …",
            "What stands out is … / It was only when … that … / In hindsight, …",
          ] : [
            "I think … because … / For example, …",
            "One reason is … / Take …, for instance. / As a result, …",
            "It depends on … / While …, … / An exception would be …",
          ])[targetLevel]),
          note("Chọn cách mở ý phù hợp rồi diễn đạt bằng lời của bạn."),
          !editor && row(b("Xem bài mẫu", () => { setShowExample(true); setStage(0); }, "strong"),
            b("Soạn câu trả lời", () => setEditor([["", ""]]))),
        ),
        !guided && q.t.compact && !personal && row(
          note("Mẫu ngắn · Thêm chi tiết và ví dụ của bạn khi luyện có giờ."),
          b("Ẩn bài mẫu", () => { silence(); setShowExample(false); setEditor(null); setStage(0); }),
        ),
        !guided && keys("Chế độ", modes, stage, (k) => {
          silence();
          setStage(k);
          setEditor(null);
        }),
        !guided && note(
          [
            Speaking.partGoals[part],
            "Nghe từng câu, nhắc lại ngay theo nhịp và trọng âm. Thu lại cả đoạn để so sánh.",
            "Điền phần trống bằng lời của bạn.",
            "Nói lại ý chính mà không cần đúng từng từ.",
            "Dùng các từ gợi ý để nói thành câu.",
            Speaking.partGoals[part],
          ][stage],
        ),
        !summary && (guided || stage === 5) &&
          b(
            ["", "Luyện 30 giây", "Luyện 1 phút chuẩn bị · 2 phút nói", "Luyện 60 giây"][part],
            () => begin([id], 0, true),
            "strong",
            { disabled: recording },
          ),
        stage !== 5 &&
          !personal &&
          part === 1 &&
          q.t.i === 10 &&
          keys("Nghề nghiệp", ["Android Developer", "Thiết kế"], developer ? 0 : 1, (k) =>
            setDeveloper(k === 0),
          ),
        stage !== 5 &&
          !androidExample &&
          !guided &&
          !personal &&
          note(
            "Mẫu tham khảo " +
              Speaking.bands[level * 2] +
              " · " +
              (lengthOverride === null ? "Theo mục tiêu" : "Đã chọn độ dài riêng"),
          ),
        stage !== 5 &&
          !guided && (!androidExample || personal) &&
          keys("Độ dài", ["Ngắn", "Mở rộng", "Nâng cao"], level, setLevel),
        stage !== 5 &&
          profile[id] &&
          keys("Nguồn", ["Mẫu chung", "Câu của tôi"], mine ? 1 : 0, (k) => { setShowExample(true); setMine(!!k); }),
        !guided && stage !== 5 &&
          row(
            sound(full, "▶ Cả đoạn"),
            note(full.trim().split(/\s+/).length + " từ"),
            b("Sửa câu riêng", () => setEditor((profile[id] || answer).map((p) => [...p]))),
          ),
        editor &&
          h(
            "div",
            { className: "sp-editor" },
            title("Câu của tôi"),
            note(
              "Viết mỗi ý một câu. Mức ngắn dùng câu đầu, mở rộng dùng hai câu đầu, nâng cao dùng toàn bộ.",
            ),
            editor.map((pair, i) =>
              h(
                "div",
                { key: i },
                pair.map((value, j) =>
                  h("textarea", {
                    key: j,
                    rows: 2,
                    value,
                    maxLength: 400,
                    placeholder: j ? "Nghĩa tiếng Việt" : "English",
                    "aria-label": (j ? "Tiếng Việt " : "English ") + (i + 1),
                    onChange: (e) =>
                      setEditor(
                        editor.map((p, k) =>
                          i !== k ? p : p.map((x, index) => (j === index ? e.target.value : x)),
                        ),
                      ),
                  }),
                ),
                b("Bỏ câu " + (i + 1), () => setEditor(editor.filter((_, k) => k !== i))),
              ),
            ),
            row(
              b("+ Thêm câu", () => setEditor([...editor, ["", ""]]), "", {
                disabled: editor.length >= Speaking.maxProfileLines,
              }),
              b("Lưu riêng", () => save(editor), "strong", {
                disabled: !editor.length || editor.some((p) => !p[0].trim()),
              }),
              b("Hủy", () => setEditor(null)),
              profile[id] &&
                b("Xóa câu riêng", () => {
                  if (window.confirm("Xóa câu riêng này?")) save(null);
                }),
            ),
          ),
        stage !== 5 && answer.map(sentence),
        !guided && stage < 2 &&
          h(
            "details",
            { className: "sp-compare", key: id },
            h("summary", null, "So sánh cách trả lời · 5.0 → 6.0 → 7.0"),
            note("Ba bước phát triển ý cho cùng một câu hỏi. Độ dài câu trả lời không quyết định điểm thi."),
            [0, 2, 4].map((index) => {
              const pairs = androidExample ? Speaking.developerWork[q.j][index] : q.answers[index / 2];
              const text = pairs.map(([en]) => en).join(" ");
              const tips = q.t.compact
                ? (part === 2 ? ["Kể lại sự việc", "Thêm cảm nhận", "Nhấn vào chi tiết đáng nhớ"]
                  : ["Nêu ý chính", "Phát triển ý", "Diễn đạt mở rộng"])
                : part === 2
                  ? ["Kể sự việc theo trình tự", "Làm rõ bước ngoặt", "Kết nối chi tiết cuối với trải nghiệm"]
                  : part === 3
                    ? ["Quan điểm, lý do và ví dụ", "Xét thêm một khía cạnh", "Phân tích hệ quả và chốt ý"]
                    : ["Trả lời trực tiếp", "Làm rõ hoàn cảnh", "Phát triển bằng chi tiết cá nhân"];
              return h(
                "div",
                { className: "sp-line", key: index },
                h("strong", null, Speaking.bands[index] + " · " + tips[index / 2]),
                h("p", null, text),
                translation && note(pairs.map(([, vi]) => vi).join(" ")),
                sound(text, "▶ Nghe " + Speaking.bands[index]),
              );
            }),
          ),
      ),
    !start && recordingBox,
    !preparing &&
      row(
        !start && pos > 0 && b("← Trước", () => move(pos - 1)),
        b(
          start ? "Đã trả lời →" : pos + 1 === queue.length ? "Hoàn thành" : "Đã luyện →",
          () => move(pos + 1, true),
          "strong",
        ),
        !start && pos + 1 < queue.length && b("Bỏ qua", () => move(pos + 1)),
      ),
    !start &&
      box(
        title("Nghe lại và tự kiểm tra · " + band),
        Speaking.selfChecks[Math.floor(bandIndex / 2)].map((s, i) =>
          h(
            "label",
            { key: i },
            h("input", {
              type: "checkbox",
              checked: checks.includes(i),
              onChange: () => check(checks.includes(i) ? checks.filter((k) => k !== i) : [...checks, i]),
            }),
            " " + s,
          ),
        ),
        note("Tự đánh giá lượt này · " + checks.length + "/4. Không quy đổi sang band IELTS."),
      ),
    !start && !summary && guided && related(q.t.i),
    !start && !guided &&
      stage < 2 &&
      box(
        title("Bài tập diễn đạt · " + band),
        h("strong", null, Speaking.drills[bandIndex][0]),
        h("p", null, Speaking.drills[bandIndex][1]),
        title("Nâng cấp câu trả lời"),
        h("p", null, tip),
        h("strong", null, phrase),
        h("p", null, fix),
        q.phrases.length > 0 && title("Cụm từ theo chủ đề"),
        (androidExample && q.j === 0 && !personal
          ? [
              ["figure out", "tìm hiểu nguyên nhân"],
              ["track down a bug", "truy tìm lỗi"],
              ["crop up", "bất ngờ xuất hiện"],
            ]
          : q.phrases
        ).map(([en, vi]) => h("div", { key: en, className: "sp-line" }, sound(en, "▶ " + en), note(vi))),
        !summary && related(q.t.i),
        title("Ôn ngữ pháp liên quan"),
        [...links].map((key) => {
          const l = Grammar.index.get(key);
          return l && b(gmLessonTitle(l) + " →", () => openLesson(l), "wide", { key });
        }),
      ),
  );
}
