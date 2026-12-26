function SpeakingView({ now, state, update, openLesson, importProgress }) {
  const h = gh,
    b = gmButton,
    device = window.SpeakingDevice;
  const [query, search] = useState("");
  const [group, setGroup] = useState("all");
  const [topic, select] = useState(null);
  const [profile, setProfile] = useState(Speaking.profile);
  const [queue, setQueue] = useState([]);
  const [pos, setPos] = useState(0);
  const [start, setStart] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [result, setResult] = useState(null);
  const { part, band } = state;
  const topics = Speaking.byPart[part];
  const pool = Speaking.partIds[part];
  const bandIndex = Speaking.bands.indexOf(band);
  const [lengthOverride, setLevel] = useState(null);
  const level = lengthOverride ?? Math.min(2, Math.floor(bandIndex / 2));
  const [skippedPrep, setSkippedPrep] = useState(0);
  const [notes, setNotes] = useState("");
  const [developer, setDeveloper] = useState(true);
  const timer = Speaking.timer(part, elapsed, queue.length === 1);
  const preparing = !!start && part === 2 && elapsed < 60;
  const [stage, setStage] = useState(0);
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
  }, [start, pos, part, skippedPrep, queue]);
  function reset() {
    silence();
    setStart(0);
    setResult(null);
    setQueue([]);
    setPos(0);
    gmMove();
  }
  function begin(list, index = 0, test = false) {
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
    patch({ last: list[index] });
    gmMove();
  }
  function finish(n) {
    silence();
    const duration = Math.floor((Date.now() - start) / 1000);
    const limit = part === 2 ? 180 : Speaking.timer(part, 0, queue.length === 1).left;
    setResult({
      n,
      time: Math.min(limit, duration) - skippedPrep,
      list: queue,
      timedOut: Speaking.timer(part, duration, queue.length === 1).left === 0,
    });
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
  const wrap = (...kids) => h("main", { className: "gm sp" }, ...kids);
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
        { key: k, className: "sp-question", onClick: () => begin(list, i) },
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
        note("Số câu bạn đã đánh dấu trả lời. Mở từng câu để nghe lại bản thu nếu có và xem mẫu."),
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
    const shown = topics.filter(
      (t) =>
        (group === "all" || t.group === Number(group)) &&
        searchText(
          [
            t.name,
            t.vi,
            t.group === 5 ? "technology" : "",
            Speaking.groups[t.group],
            t.q,
            t.qv,
            t.act,
            t.av,
            ...(t.ids || []).flatMap((k) => Speaking.item(k).prompt),
          ].join(" "),
        ).includes(searchText(query)),
    );
    const labels = ["", "Phỏng vấn", "Bài nói cá nhân", "Thảo luận"];
    const randomTopic = () => topics[Math.floor(Math.random() * topics.length)].i;
    const mock = (index) => begin(part === 1 ? Speaking.mock() : topicIds(index ?? randomTopic()), 0, true);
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
          row(
            b(part === 2 ? "Luyện thẻ đề" : "Luyện " + list.length + " câu", () => begin(list), "strong"),
            part > 1 && b("Thi thử có giờ", () => mock(topic)),
          ),
          related(topic),
        ),
        promptList(list),
      );
    }
    return wrap(
      keys("Phần thi", ["Part 1", "Part 2", "Part 3"], part - 1, (index) => changePart(index + 1)),
      h(
        "section",
        { className: "sp-hero" },
        h("span", null, "IELTS SPEAKING · PART " + part),
        h("h2", null, labels[part]),
        h(
          "p",
          null,
          pool.filter((k) => done[k]).length +
            " / " +
            pool.length +
            (part === 2 ? " thẻ đề" : " câu") +
            " đã luyện",
        ),
        gmMeter(Math.min(count, target), target),
        row(
          b(
            plan.length ? "Luyện hôm nay · " + Math.min(count, target) + "/" + target : "Ôn thêm",
            () => begin(plan.length ? plan : daily.length ? daily.slice(0, target) : pool.slice(0, target)),
            "strong",
          ),
          pool.includes(state.last) &&
            b("Tiếp tục", () => {
              const last = Speaking.item(state.last);
              begin(topicIds(last.t.i), last.j);
            }),
          reviewButton(due),
        ),
        h(
          "p",
          { className: "sp-schedule" },
          "Lịch ôn 1 · 3 · 7 · 21 ngày" + (nextDue < Infinity ? " · Lần tới " + reviewTime(nextDue) : ""),
        ),
      ),
      box(
        bandPicker,
        note(Speaking.goals[bandIndex]),
        note("Band là mục tiêu luyện tập. Điểm thi còn phụ thuộc vào cách bạn nói."),
      ),
      box(
        title(
          [
            "",
            "Phỏng vấn thử · 4–5 phút",
            "Thi thử · 1 phút chuẩn bị, 2 phút nói",
            "Thảo luận thử · 4–5 phút",
          ][part],
        ),
        note(
          [
            "",
            "12 câu ngẫu nhiên theo 3 chủ đề. Xem mẫu sau khi kết thúc.",
            "Ghi nhanh từ khóa, sau đó trình bày theo thẻ đề. Đồng hồ tự chuyển sang phần nói.",
            "Phát triển bốn câu trả lời cùng chủ đề. Có thể mở chủ đề cụ thể để luyện tiếp từ Part 2.",
          ][part],
        ),
        row(
          b(
            ["", "Bắt đầu phỏng vấn", "Bốc thẻ ngẫu nhiên", "Bắt đầu thảo luận"][part],
            () => mock(),
            "strong",
          ),
          b("★ Đã lưu · " + saved.length, () => begin(saved), "", { disabled: !saved.length }),
        ),
      ),
      h(
        "details",
        { className: "gm-card" },
        h(
          "summary",
          null,
          "Hồ sơ riêng · " + personalIds.length + " câu · " + recordings.length + " bản thu",
        ),
        note("Câu cá nhân và bản thu chỉ lưu trên máy, không đi kèm bản sao lưu tiến độ."),
        row(
          b("Nhập hồ sơ", importProgress),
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
      title(topics.length + " chủ đề · " + new Set(topics.map((t) => t.group)).size + " nhóm"),
      h("input", {
        value: query,
        placeholder: "Tìm chủ đề Anh hoặc Việt",
        onChange: (e) => search(e.target.value),
        "aria-label": "Tìm chủ đề",
      }),
      h(
        "select",
        { value: group, onChange: (e) => setGroup(e.target.value), "aria-label": "Nhóm chủ đề" },
        h("option", { value: "all" }, "Tất cả nhóm"),
        Speaking.groups.map(
          (g, i) => topics.some((t) => t.group === i) && h("option", { key: g, value: i }, g),
        ),
      ),
      !shown.length && note("Không tìm thấy chủ đề phù hợp."),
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
            h("strong", null, t.name),
            note(t.vi + " · " + list.filter((k) => done[k]).length + "/" + list.length),
          );
        }),
      ),
    );
  }
  const personal = mine && profile[id];
  const androidExample = developer && part === 1 && q.t.i === 10;
  const example = androidExample ? Speaking.developerWork[q.j][bandIndex] : q.answers[level];
  const answer = personal ? personal.slice(0, level === 2 ? 8 : level + 1) : example;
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
  const [lesson, tip, phrase, fix] = Speaking.coach(full);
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
      b(start ? "Kết thúc" : "← Quay lại", () => (start ? finish(pos) : reset())),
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
        keys("Chế độ", modes, stage, (k) => {
          silence();
          setStage(k);
          setEditor(null);
        }),
        note(
          [
            Speaking.partGoals[part],
            "Nghe từng câu, nhắc lại ngay theo nhịp và trọng âm. Thu lại cả đoạn để so sánh.",
            "Điền phần trống bằng lời của bạn.",
            "Nói lại ý chính mà không cần đúng từng từ.",
            "Dùng các từ gợi ý để nói thành câu.",
            Speaking.partGoals[part],
          ][stage],
        ),
        stage === 5 &&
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
          !personal &&
          note(
            "Mẫu tham khảo " +
              Speaking.bands[level * 2] +
              " · " +
              (lengthOverride === null ? "Theo mục tiêu" : "Đã chọn độ dài riêng"),
          ),
        stage !== 5 &&
          (!androidExample || personal) &&
          keys("Độ dài", ["Ngắn", "Mở rộng", "Nâng cao"], level, setLevel),
        stage !== 5 &&
          profile[id] &&
          keys("Nguồn", ["Mẫu chung", "Câu của tôi"], mine ? 1 : 0, (k) => setMine(!!k)),
        stage !== 5 &&
          row(
            sound(full, "▶ Cả đoạn"),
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
              b("+ Thêm câu", () => setEditor([...editor, ["", ""]]), "", { disabled: editor.length >= 8 }),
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
        stage < 2 &&
          h(
            "details",
            { className: "sp-compare", key: id },
            h("summary", null, "So sánh cách trả lời · 5.0 → 6.0 → 7.0"),
            note("Ba bước phát triển ý cho cùng một câu hỏi. Độ dài câu trả lời không quyết định điểm thi."),
            [0, 2, 4].map((index) => {
              const pairs = androidExample ? Speaking.developerWork[q.j][index] : q.answers[index / 2];
              const text = pairs.map(([en]) => en).join(" ");
              const tips =
                part === 2
                  ? ["Kể sự việc theo trình tự", "Bổ sung bối cảnh", "Thêm chi tiết và cảm nhận"]
                  : part === 3
                    ? ["Quan điểm và lý do", "Minh họa bằng ví dụ", "Xét thêm điều kiện hoặc ngoại lệ"]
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
    !start &&
      stage < 2 &&
      box(
        title("Bài tập diễn đạt · " + band),
        h("strong", null, Speaking.drills[bandIndex][0]),
        h("p", null, Speaking.drills[bandIndex][1]),
        title("Nâng cấp câu trả lời"),
        h("p", null, tip),
        h("strong", null, phrase),
        h("p", null, fix),
        title("Cụm từ theo chủ đề"),
        (androidExample && q.j === 0 && !personal
          ? [
              ["figure out", "tìm hiểu nguyên nhân"],
              ["track down a bug", "truy tìm lỗi"],
              ["crop up", "bất ngờ xuất hiện"],
            ]
          : q.phrases
        ).map(([en, vi]) => h("div", { key: en, className: "sp-line" }, sound(en, "▶ " + en), note(vi))),
        related(q.t.i),
        title("Ôn ngữ pháp liên quan"),
        [...links].map((key) => {
          const l = Grammar.index.get(key);
          return l && b(gmLessonTitle(l) + " →", () => openLesson(l), "wide", { key });
        }),
      ),
  );
}
