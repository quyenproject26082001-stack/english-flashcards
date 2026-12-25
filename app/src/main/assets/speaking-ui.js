function SpeakingView({ state, update, openLesson, importProgress }) {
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
  const [level, setLevel] = useState(2);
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
    if (!id) setRecent((device?.recentTakes?.() || "").split(",").filter((k) => Speaking.ids.includes(k)));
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
  const today = new Date().toDateString();
  const count = Object.values(done).filter((d) => new Date(d.at).toDateString() === today).length;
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
      if (total >= 300) finish(pos);
    }, 500);
    return () => clearInterval(t);
  }, [start, pos]);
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
    setStage(test ? 5 : 0);
    setStart(test ? Date.now() : 0);
    setElapsed(0);
    setResult(null);
    patch({ last: list[index] });
    gmMove();
  }
  function finish(n) {
    silence();
    setResult({ n, time: Math.min(300, Math.floor((Date.now() - start) / 1000)), list: queue });
    setStart(0);
    setQueue([]);
    gmMove();
  }
  function move(index, mark = false) {
    silence();
    if (mark)
      update((prev) => ({
        ...prev,
        practice: { ...prev.practice, [id]: { count: (prev.practice[id]?.count || 0) + 1, at: Date.now() } },
      }));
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
  const topicIds = (i) => Speaking.ids.slice(i * 10, i * 10 + 10);
  const wrap = (...kids) => h("main", { className: "gm sp" }, ...kids);
  const daily = id
    ? []
    : Speaking.ids
        .filter((k) => !done[k] || new Date(done[k].at).toDateString() !== today)
        .sort((a, b) => (done[a]?.at || 0) - (done[b]?.at || 0));
  const routine = [10, 20, 1, 41, 60].map((i) => topicIds(i).find((k) => daily.includes(k))).filter(Boolean);
  const plan = [...new Set([...routine, ...daily])].slice(0, Math.max(0, 5 - count));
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
            (done[k] ? " · " + done[k].count + " lượt" : ""),
        ),
        x.prompt[0],
        note(x.prompt[1]),
      );
    });
  if (result)
    return wrap(
      box(
        title("Kết thúc phỏng vấn"),
        h("h2", null, result.n + " / " + result.list.length + " câu · " + clock(result.time)),
        note("Số câu bạn đã đánh dấu trả lời. Mở từng câu để nghe lại bản thu nếu có và xem mẫu."),
        b("Về Speaking", reset, "strong"),
      ),
      promptList(result.list, result.n),
    );
  if (!id) {
    const plain = (s) =>
      s
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replaceAll("đ", "d");
    const shown = Speaking.topics.filter(
      (t) =>
        (group === "all" || t.group === Number(group)) &&
        plain([t.name, t.vi, t.q, t.av, t.act, t.qv].join(" ")).includes(plain(query.trim())),
    );
    if (topic != null) {
      const t = Speaking.topics[topic];
      return wrap(
        b("← Chủ đề", () => {
          select(null);
          gmMove();
        }),
        box(
          note(Speaking.groups[t.group]),
          h("h2", null, t.name + " · " + t.vi),
          b("Luyện 10 câu", () => begin(topicIds(topic)), "strong"),
        ),
        promptList(topicIds(topic)),
      );
    }
    return wrap(
      h(
        "section",
        { className: "sp-hero" },
        h("span", null, "IELTS SPEAKING   /   PART 1"),
        h("h2", null, "Hôm nay nói gì?"),
        h("p", null, "Mục tiêu 7.0+ · " + Object.keys(done).length + " / 1.200 câu đã luyện"),
        gmMeter(Math.min(count, 5), 5),
        row(
          b(
            plan.length ? "Luyện hôm nay · " + Math.min(count, 5) + "/5" : "Ôn thêm · Đã đủ 5 câu",
            () => begin(plan.length ? plan : daily.length ? daily.slice(0, 5) : Speaking.ids.slice(0, 5)),
            "strong",
          ),
          state.last &&
            b("Tiếp tục", () => begin(topicIds(Speaking.item(state.last).t.i), Speaking.item(state.last).j)),
        ),
      ),
      box(
        title("Phỏng vấn thử · 4–5 phút"),
        note(
          "12 câu ngẫu nhiên theo 3 chủ đề. Tự nói, đánh dấu từng câu và xem mẫu sau khi kết thúc. Hết 5 phút sẽ tự dừng.",
        ),
        row(
          b("Bắt đầu phỏng vấn", () => begin(Speaking.mock(), 0, true), "strong"),
          b("★ Đã lưu · " + stars.length, () => begin(stars), "", { disabled: !stars.length }),
        ),
      ),
      box(
        title("Hồ sơ riêng"),
        note("Câu cá nhân và bản thu chỉ lưu trên máy, không đi kèm bản sao lưu tiến độ."),
        row(
          b("Nhập hồ sơ", importProgress),
          b("Câu của tôi · " + Object.keys(profile).length, () => begin(Object.keys(profile)), "", {
            disabled: !Object.keys(profile).length,
          }),
        ),
        recent.length > 0 && b("Bản thu gần đây · " + recent.length, () => begin(recent)),
        !!Object.keys(profile).length &&
          b(
            "Xóa hồ sơ",
            () => {
              if (window.confirm("Xóa mọi câu cá nhân trên máy?"))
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
      title("120 chủ đề · 12 nhóm"),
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
        Speaking.groups.map((g, i) => h("option", { key: g, value: i }, g)),
      ),
      note(
        "Mỗi câu có 3 mức phát triển ý. Hãy chọn cách nói hợp với mình và thay chi tiết bằng trải nghiệm thật. Ứng dụng không chấm band.",
      ),
      !shown.length && note("Không tìm thấy chủ đề phù hợp."),
      h(
        "div",
        { className: "sp-grid" },
        shown.map((t) =>
          h(
            "button",
            {
              key: t.i,
              onClick: () => {
                select(t.i);
                gmMove();
              },
            },
            h("strong", null, t.name),
            note(t.vi + " · " + topicIds(t.i).filter((k) => done[k]).length + "/10"),
          ),
        ),
      ),
    );
  }
  const personal = mine && profile[id];
  const answer = personal ? personal.slice(0, level === 2 ? 8 : level + 1) : q.answers[level];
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
        ? "Tối đa 90 giây. Ghi lại sẽ thay bản cũ của câu này. Máy giữ 30 bản thu gần nhất."
        : "Ghi âm khả dụng trong app Android.",
    ),
    message && h("p", { role: "status", className: "sp-status" }, message),
  );
  return wrap(
    row(
      b(start ? "Kết thúc" : "← Quay lại", () => (start ? finish(pos) : reset())),
      h("strong", null, pos + 1 + "/" + queue.length + (start ? " · " + clock(elapsed) : " · " + q.t.name)),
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
      !start &&
        (rhythm || stage === 1) &&
        note("Dấu / gợi ý chỗ tách ý. Đọc liền trong từng cụm, không cần dừng ở mọi dấu."),
      !start &&
        ipa &&
        note("IPA tham khảo theo từng từ, chưa thể hiện nối âm. Dấu … chỉ từ chưa có phiên âm."),
      !start &&
        note("Cần cài giọng tiếng Anh tương ứng trong cài đặt chuyển văn bản thành giọng nói trên máy."),
    ),
    !!start && recordingBox,
    !start &&
      box(
        keys("Chế độ", modes, stage, (k) => {
          silence();
          setStage(k);
          setEditor(null);
        }),
        note(
          [
            "Nghe cả đoạn rồi tự trả lời bằng trải nghiệm của bạn.",
            "Nghe từng câu, nhắc lại ngay theo nhịp và trọng âm. Thu lại cả đoạn để so sánh.",
            "Điền phần trống bằng lời của bạn.",
            "Nói lại ý chính mà không cần đúng từng từ.",
            "Dùng các từ gợi ý để nói thành câu.",
            "Trả lời trực tiếp, thêm lý do và một chi tiết thật.",
          ][stage],
        ),
        stage !== 5 && keys("Độ dài", ["Ngắn", "Mở rộng", "Nâng cao"], level, setLevel),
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
      ),
    !start && recordingBox,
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
        title("Nghe lại và tự kiểm tra"),
        [
          "Nói liền ý, có chi tiết thật",
          "Dùng từ đúng ngữ cảnh",
          "Câu và thì phù hợp",
          "Phát âm rõ, có trọng âm",
        ].map((s, i) =>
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
        title("Nâng cấp câu trả lời"),
        h("p", null, tip),
        h("strong", null, phrase),
        h("p", null, fix),
        title("Cụm từ theo chủ đề"),
        q.phrases.map(([en, vi]) =>
          h("div", { key: en, className: "sp-line" }, sound(en, "▶ " + en), note(vi)),
        ),
        title("Ôn ngữ pháp liên quan"),
        [...links].map((key) => {
          const l = Grammar.index.get(key);
          return l && b(gmLessonTitle(l) + " →", () => openLesson(l), "wide", { key });
        }),
      ),
  );
}
