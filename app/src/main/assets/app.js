const CEFR_LEVELS = {
  A1: { label: "A1 · Cơ bản", color: "bg-emerald-100 text-emerald-800" },
  A2: { label: "A2 · Sơ cấp", color: "bg-teal-100 text-teal-800" },
  B1: { label: "B1 · Trung cấp", color: "bg-sky-100 text-sky-800" },
  B2: { label: "B2 · Trên trung cấp", color: "bg-indigo-100 text-indigo-800" },
  C1: { label: "C1 · Nâng cao", color: "bg-purple-100 text-purple-800" },
  C2: { label: "C2 · Thành thạo", color: "bg-fuchsia-100 text-fuchsia-800" },
};
function LevelBadge({ card, inverse = false }) {
  const info = CEFR_LEVELS[card.level];
  return React.createElement(
    "span",
    {
      className:
        "inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold " +
        (inverse ? "bg-white/20 text-white" : info ? info.color : "bg-slate-100 text-slate-500"),
      title: info
        ? "Mức CEFR tham khảo của mục từ; từng nghĩa có thể thuộc mức khác."
        : "Mục này chưa có dữ liệu CEFR đối chiếu.",
    },
    info
      ? info.label + (card.legacyLevel ? " · bộ gốc" : card.ratedPos ? " · " + card.ratedPos : "")
      : "Chưa phân mức",
  );
}
const BY_ID = Object.fromEntries(ALL.map((c) => [c.id, c]));
let VOICES = [];
const loadVoices = () => {
  try {
    VOICES = window.speechSynthesis.getVoices();
  } catch (e) {}
};
if (typeof window !== "undefined" && window.speechSynthesis) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}
let SPEAK_TIMER = null;
const stopSpeaking = () => {
  if (SPEAK_TIMER) clearTimeout(SPEAK_TIMER);
  SPEAK_TIMER = null;
  try {
    if (window.ToeicAndroid) window.ToeicAndroid.stop();
    else window.speechSynthesis?.cancel();
  } catch (e) {}
};
const speak = (text, onMsg) => {
  if (window.ToeicAndroid) {
    try {
      onMsg(window.ToeicAndroid.speak(text.replace(/ \(.*\)$/, "")) || "");
    } catch (e) {
      onMsg("Không phát được giọng đọc.");
    }
    return;
  }
  const synth = typeof window !== "undefined" ? window.speechSynthesis : null;
  if (!synth || typeof SpeechSynthesisUtterance === "undefined") {
    onMsg("Trình duyệt này không hỗ trợ đọc giọng nói.");
    return;
  }
  try {
    if (!VOICES.length) loadVoices();
    const u = new SpeechSynthesisUtterance(text.replace(/ \(.*\)$/, ""));
    const v = VOICES.find((x) => x.lang === "en-US") || VOICES.find((x) => x.lang.startsWith("en"));
    if (v) u.voice = v;
    u.lang = "en-US";
    u.rate = 0.9;
    u.onerror = (e) => {
      if (e.error === "interrupted" || e.error === "canceled") return;
      onMsg("Không phát được âm thanh trên trình duyệt này.");
    };
    stopSpeaking();
    SPEAK_TIMER = setTimeout(() => {
      SPEAK_TIMER = null;
      synth.speak(u);
    }, 60);
  } catch (e) {
    onMsg("Không phát được âm thanh trên trình duyệt này.");
  }
};
const shuffle = (a) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
const KEY = "toeic-progress-v1";
const lsLoad = () => {
  try {
    const t = window.ToeicAndroid ? window.ToeicAndroid.load() : localStorage.getItem(KEY);
    return t ? JSON.parse(t) : null;
  } catch (e) {
    return null;
  }
};
const lsSave = (d) => {
  try {
    if (window.ToeicAndroid) return window.ToeicAndroid.save(JSON.stringify(d));
    localStorage.setItem(KEY, JSON.stringify(d));
    return true;
  } catch (e) {
    return false;
  }
};
const errText = (e) =>
  e && (e.code || e.message) ? [e.code, e.message].filter(Boolean).join(": ") : String(e);
const makeStore = async () => {
  if (window.ToeicAndroid)
    return {
      kind: "điện thoại",
      info: "Tiến độ được lưu trên điện thoại",
      load: async () => lsLoad(),
      save: async (d) => {
        if (!lsSave(d)) throw new Error("Không lưu được tiến độ");
        return "điện thoại";
      },
    };
  let ref = null,
    why = "",
    uid = "";
  try {
    if (typeof claude === "undefined") throw new Error("không có runtime");
    const user = await claude.use("user");
    const db = await claude.use("db");
    if (!db || !user) throw new Error("db/user không khả dụng");
    const id = await user.id();
    ref = db.collection("data/users/" + id).doc("progress");
    uid = String(id).slice(-6);
  } catch (e) {
    why = errText(e);
  }
  return {
    kind: ref ? "tài khoản" : "trình duyệt",
    why,
    info: "",
    load: async function () {
      let note = ref ? "tài khoản ..." + uid : "trình duyệt (" + why + ")";
      if (ref) {
        try {
          const s = await ref.get();
          if (s.exists) {
            this.info = "Đã khôi phục " + Object.keys(s.data().res || {}).length + " thẻ từ " + note;
            return s.data();
          }
          note += ": chưa có dữ liệu";
        } catch (e) {
          note += ": lỗi đọc " + errText(e);
        }
      }
      const l = lsLoad();
      this.info = l ? "Đã khôi phục từ trình duyệt (" + note + ")" : "Không có dữ liệu cũ — " + note;
      return l;
    },
    save: async (d) => {
      const okLocal = lsSave(d);
      if (ref) {
        await ref.set(d);
        return "tài khoản";
      }
      if (!okLocal) throw new Error("trình duyệt chặn lưu" + (why ? " (" + why + ")" : ""));
      return "trình duyệt";
    },
  };
};
const cleanName = (s) => s.replace(/^Đợt \d+ · /, "").replace(/^\d+\.\s*/, "");
const MODE_LABEL = {
  all: "Cả hai",
  both: "Cả hai",
  new: "Chưa nhớ",
  known: "Đã nhớ",
  wrong: "Câu sai",
  quiz: "Điền từ",
  listen: "Nghe và gõ",
  reverse: "Việt → Anh",
  due: "Đến hạn",
  test: "Kiểm tra trình độ từ vựng",
  plan: "Học đề xuất",
  weak: "Hay quên",
  dictation: "Chính tả",
};
const searchText = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
const SEARCH_INDEX = ALL.map((c) => ({
  id: c.id,
  text: searchText(c.w + " " + c.m + " " + (c.forms || []).join(" ") + " " + CATS[c.cat]),
}));
const matchesSearch = (text, query) =>
  searchText(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((part) => text.includes(part));
const validCategory = (c) =>
  c === -1 ||
  (Number.isInteger(c) && Object.hasOwn(levelNames, c)) ||
  BATCHES.some((b) => b.value === c) ||
  (Number.isInteger(c) && c >= 0 && c < CATS.length);
const restoreStudySession = (saved) => {
  if (!saved || !Array.isArray(saved.deck) || !validCategory(saved.cat)) return null;
  const mode = [
    "all",
    "both",
    "new",
    "known",
    "wrong",
    "quiz",
    "listen",
    "reverse",
    "due",
    "plan",
    "weak",
    "test",
    "dictation",
  ].includes(saved.mode)
    ? saved.mode
    : "all";
  // A CEFR revision must not remove the learner's current card from a v2 session.
  const migrated =
    levelNames[saved.cat] &&
    saved.points === undefined &&
    saved.deck.some((id) => Object.hasOwn(BY_ID, id) && !matchesCategory(BY_ID[id], saved.cat));
  const sessionCategory = migrated ? -1 : saved.cat;
  const deck = [
    ...new Set(
      saved.deck.filter(
        (id) =>
          Object.hasOwn(BY_ID, id) &&
          matchesCategory(BY_ID[id], sessionCategory) &&
          (mode !== "dictation" || BY_ID[id].dictation),
      ),
    ),
  ];
  if (!deck.length) return null;
  const originalIndex = Number.isInteger(saved.idx) ? Math.max(0, Math.min(saved.deck.length, saved.idx)) : 0;
  const currentId = saved.deck[originalIndex];
  const idx = originalIndex >= saved.deck.length ? deck.length : Math.max(0, deck.indexOf(currentId));
  return {
    deck,
    idx,
    cat: sessionCategory,
    mixed: !!saved.mixed,
    mode,
    points:
      mode === "test" && Number.isInteger(saved.points)
        ? Math.max(0, Math.min(saved.points, idx + (saved.quizResult?.ok ? 1 : 0)))
        : 0,
    quizResult:
      typedModes.has(mode) &&
      currentId === deck[idx] &&
      saved.quizResult &&
      typeof saved.quizResult.ok === "boolean"
        ? saved.quizResult
        : null,
    quizInput: typeof saved.quizInput === "string" ? saved.quizInput : "",
  };
};
const recentEntries = (entries) => {
  const seen = new Set();
  return [...(Array.isArray(entries) ? entries : [])]
    .reverse()
    .filter((e) => {
      if (!e || !BY_ID[e.id] || seen.has(e.id)) return false;
      seen.add(e.id);
      return true;
    })
    .slice(0, 60)
    .reverse();
};
const historyTime = (at) =>
  Number.isFinite(at) && at > 0
    ? new Date(at).toLocaleString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "2-digit",
      })
    : "Lịch sử từ phiên bản cũ";
function parseToeicBackup(text) {
  if (typeof text !== "string" || text.length > 8 * 1024 * 1024) throw new Error("Tệp tiến độ quá lớn.");
  const raw = JSON.parse(text.replace(/^\uFEFF/, ""));
  if (raw?.format && (raw.format !== "toeic-progress-backup" || raw.version !== 1))
    throw new Error("Định dạng hoặc phiên bản sao lưu không hỗ trợ.");
  const d = raw?.format === "toeic-progress-backup" ? raw.progress : raw;
  if (!d || typeof d !== "object" || !d.res || Array.isArray(d.res) || typeof d.res !== "object")
    throw new Error("Tệp không phải tiến độ TOEIC.");
  const res = Object.create(null);
  for (const [id, value] of Object.entries(d.res))
    if (Object.hasOwn(BY_ID, id) && ["r", "w"].includes(value)) res[id] = value;
  const entry = (e) =>
    e && typeof e === "object" && Object.hasOwn(BY_ID, e.id) && Number.isFinite(e.at) && e.at >= 0;
  const log = Array.isArray(d.log)
    ? d.log
        .filter((e) => entry(e) && typeof e.ok === "boolean")
        .slice(-300)
        .map((e) => ({
          id: e.id,
          ok: e.ok,
          at: e.at,
          mode: typeof e.mode === "string" ? e.mode : "all",
          cat: validCategory(e.cat) ? e.cat : -1,
        }))
    : [];
  const recent = Array.isArray(d.recent)
    ? d.recent
        .filter(entry)
        .slice(-60)
        .map((e) => ({
          id: e.id,
          at: e.at,
          mode: typeof e.mode === "string" ? e.mode : "all",
          cat: validCategory(e.cat) ? e.cat : -1,
        }))
    : [];
  return {
    res,
    log,
    recent,
    schedule: readSchedule(d.schedule),
    scores: readScores(d),
    grammar: Grammar.restore(d.grammar),
    speaking: Speaking.restore(d.speaking),
    cat: validCategory(d.cat) ? d.cat : -1,
    mixed: !!d.mixed,
    session: restoreStudySession(d.session),
  };
}
function ToeicFlashcards() {
  const [page, setPage] = useState("words");
  const [lessonId, setLesson] = useState("A1-01");
  const [speaking, setSpeaking] = useState(() => Speaking.restore());
  const [grammar, setGrammar] = useState(() => Grammar.restore());
  const goPage = (tab) => {
    gmMove();
    setPage(tab);
  };
  const openLesson = (lesson) => {
    setLesson(lesson.id);
    setGrammar((g) => ({ ...g, level: lesson.level }));
    goPage("lesson");
  };
  const [cat, setCat] = useState(-1);
  const [mixed, setMixed] = useState(false);
  const [mode, setMode] = useState("all");
  const [deck, setDeck] = useState(() => ALL.map((c) => c.id));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [res, setRes] = useState({});
  const [schedule, setSchedule] = useState({});
  const [scores, setScores] = useState({});
  const [points, setPoints] = useState(0);
  const [log, setLog] = useState([]);
  const [showLog, setShowLog] = useState(false);
  const [recent, setRecent] = useState([]);
  const [historyTab, setHistoryTab] = useState("recent");
  const [searchQuery, setSearchQuery] = useState("");
  const [audioMsg, setAudioMsg] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [sheet, setSheet] = useState(null);
  const [saveMsg, setSaveMsg] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const [quizInput, setQuizInput] = useState("");
  const [quizResult, setQuizResult] = useState(null);
  const storeRef = React.useRef(null);
  useEffect(() => {
    let alive = true;
    (async () => {
      let d = null;
      try {
        storeRef.current = await makeStore();
        d = await storeRef.current.load();
      } catch (e) {}
      if (!alive) return;
      if (d) {
        const r = d.res || {};
        const c = validCategory(d.cat) ? d.cat : -1;
        const mix = !!d.mixed;
        let pool = ALL.filter((x) => matchesCategory(x, c)).map((x) => x.id);
        if (mix) pool = shuffle(pool);
        setRes(r);
        setSchedule(readSchedule(d.schedule));
        setScores(readScores(d));
        const savedGrammar = Grammar.restore(d.grammar);
        setGrammar(savedGrammar);
        setSpeaking(Speaking.restore(d.speaking));
        if (savedGrammar.active && d.section === "run") setPage("run");
        setLog(Array.isArray(d.log) ? d.log.filter((e) => BY_ID[e.id]) : []);
        setRecent(recentEntries(d.recent || (Array.isArray(d.log) ? d.log : [])));
        const session = restoreStudySession(d.session);
        if (session) {
          setCat(session.cat);
          setMixed(session.mixed);
          setDeck(session.deck);
          setIdx(session.idx);
          setMode(session.mode);
          setPoints(session.points);
          setQuizInput(session.quizInput);
          setQuizResult(session.quizResult);
        } else {
          setCat(validCategory(c) ? c : -1);
          setMixed(mix);
          setDeck(pool);
          setIdx(0);
        }
      }
      if (storeRef.current) setSaveMsg(storeRef.current.info || "");
      setLoaded(true);
    })();
    return () => {
      alive = false;
    };
  }, []);
  const latest = React.useRef(null);
  const flush = () => {
    if (!loaded || !storeRef.current || !latest.current) return;
    Promise.resolve(storeRef.current.save(latest.current))
      .then((k) => setSaveMsg("Đã lưu vào " + k + " ✓"))
      .catch((e) => setSaveMsg("Lỗi lưu: " + errText(e)));
  };
  useEffect(() => {
    latest.current = {
      res,
      schedule,
      grammar,
      speaking,
      section: page,
      scores,
      log: log.slice(-300),
      recent: recent.slice(-60),
      cat,
      mixed,
      session: { deck, idx, mode, points, cat, mixed, quizInput, quizResult },
    };
    if (!loaded) return;
    const t = setTimeout(flush, 150);
    return () => clearTimeout(t);
  }, [
    loaded,
    res,
    schedule,
    grammar,
    speaking,
    page,
    scores,
    points,
    log,
    recent,
    cat,
    mixed,
    deck,
    idx,
    mode,
    quizInput,
    quizResult,
  ]);
  useEffect(() => {
    const f = () => {
      if (document.visibilityState !== "visible") flush();
    };
    document.addEventListener("visibilitychange", f);
    window.addEventListener("pagehide", flush);
    return () => {
      document.removeEventListener("visibilitychange", f);
      window.removeEventListener("pagehide", flush);
    };
  });
  const exportProgress = () => {
    if (!loaded || !latest.current) return;
    flush();
    const text = JSON.stringify({
      format: "toeic-progress-backup",
      version: 1,
      exportedAt: new Date().toISOString(),
      progress: latest.current,
    });
    if (window.ToeicAndroid) {
      window.ToeicAndroid.exportProgress(text);
      return;
    }
    const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "toeic-progress-" + Date.now() + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  };
  const receiveBackup = async (text) => {
    try {
      const raw = JSON.parse(text.replace(/^\uFEFF/, ""));
      if (raw?.format === "speaking-profile-v1") {
        Speaking.importProfile(raw);
        return;
      }
      const data = parseToeicBackup(text);
      if (
        !window.confirm(
          "Nhập bản sao lưu sẽ thay tiến độ hiện tại bằng " +
            Object.keys(data.res).length +
            " thẻ đã đánh giá và thay cả tiến độ ngữ pháp, Speaking. Bạn có muốn tiếp tục?",
        )
      )
        return;
      const previous = latest.current;
      latest.current = data;
      try {
        await storeRef.current.save(data);
      } catch (e) {
        latest.current = previous;
        throw e;
      }
      window.location.reload();
    } catch (e) {
      window.alert("Không nhập được: " + (e.message || String(e)));
    }
  };
  const importProgress = () => {
    if (!loaded) return;
    if (window.ToeicAndroid) {
      window.ToeicAndroid.importProgress();
      return;
    }
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      if (file.size > 8 * 1024 * 1024) {
        window.alert("Tệp quá lớn.");
        return;
      }
      try {
        await receiveBackup(await file.text());
      } catch (e) {
        window.alert("Không đọc được tệp.");
      }
    };
    input.click();
  };
  useEffect(() => {
    window.receiveToeicBackup = receiveBackup;
    window.addEventListener("toeic-flush", flush);
    return () => {
      delete window.receiveToeicBackup;
      window.removeEventListener("toeic-flush", flush);
    };
  });
  const resetAll = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    stopSpeaking();
    setConfirmReset(false);
    setRes({});
    setSchedule({});
    setScores({});
    setGrammar(Grammar.restore());
    setSpeaking(Speaking.restore());
    setPoints(0);
    setLog([]);
    setRecent([]);
    setShowLog(false);
    setMode("all");
    setQuizInput("");
    setQuizResult(null);
    setDeck(ALL.filter((x) => matchesCategory(x, cat)).map((x) => x.id));
    setIdx(0);
    setFlipped(false);
  };
  const stat = useMemo(() => {
    const catS = CATS.map(() => ({ r: 0, t: 0 }));
    const levelStats = Object.fromEntries(Object.keys(levelNames).map((k) => [k, { t: 0, r: 0 }]));
    let allR = 0;
    ALL.forEach((c) => {
      catS[c.cat].t++;
      if (c.toeic) {
        levelStats[-110].t++;
        if (res[c.id] === "r") levelStats[-110].r++;
      }
      const item = levelStats[levelKeys[c.level]];
      if (item) {
        item.t++;
        if (res[c.id] === "r") item.r++;
      }
      if (res[c.id] === "r") {
        catS[c.cat].r++;
        allR++;
      }
    });
    const of = (v) => {
      if (levelNames[v]) return levelStats[v];
      if (v === -1) return { r: allR, t: ALL.length };
      const b = BATCHES.find((x) => x.value === v);
      if (b)
        return catS.slice(b.start, b.end).reduce((s, x) => ({ r: s.r + x.r, t: s.t + x.t }), { r: 0, t: 0 });
      return catS[v];
    };
    return { of };
  }, [res]);
  const nameOf = (v) =>
    v === -1
      ? "Tất cả chủ đề"
      : levelNames[v] || BATCHES.find((x) => x.value === v)?.label || cleanName(CATS[v]);
  const cur = stat.of(cat);
  const wrongIds = useMemo(() => ALL.filter((c) => res[c.id] === "w").map((c) => c.id), [res]);
  const rightCount = Object.values(res).filter((v) => v === "r").length;
  const done = idx >= deck.length;
  const card = done ? null : BY_ID[deck[idx]];
  const quizAnswer = !card
    ? ""
    : mode === "dictation"
      ? card.ex
      : mode === "quiz" || mode === "test"
        ? card.ex.slice(card.q[0], card.q[1])
        : termOf(card);
  const currentCardId = card?.id;
  useEffect(() => {
    setAudioMsg("");
  }, [currentCardId, mode]);
  useEffect(() => {
    if (!loaded || !currentCardId) return;
    setRecent((items) => recentEntries([...items, { id: currentCardId, at: Date.now(), mode, cat }]));
  }, [loaded, currentCardId, mode, cat]);
  const searchResults = useMemo(
    () =>
      searchText(searchQuery)
        ? SEARCH_INDEX.filter((item) => matchesSearch(item.text, searchQuery)).map((item) => BY_ID[item.id])
        : [],
    [searchQuery],
  );
  const start = (m, c, mix) => {
    stopSpeaking();
    const keep = (x) =>
      m === "known"
        ? res[x.id] === "r"
        : m === "new"
          ? res[x.id] !== "r"
          : m === "wrong"
            ? res[x.id] === "w"
            : true;
    setPoints(0);
    let pool = ["test", "plan", "dictation", "weak"].includes(m)
      ? practicePool(m, c, scores, schedule, res, Date.now())
      : m === "due"
        ? dueCards(schedule, c, Date.now())
        : ALL.filter((x) => matchesCategory(x, c) && keep(x)).map((x) => x.id);
    if (mix && m !== "due") pool = shuffle(pool);
    setMode(m);
    setCat(c);
    setMixed(mix);
    setDeck(pool);
    setIdx(0);
    setFlipped(false);
    setQuizInput("");
    setQuizResult(null);
  };
  const openCard = (id, studyMode = "all") => {
    const chosen = BY_ID[id];
    if (!chosen) return;
    stopSpeaking();
    const pool = ALL.filter((x) => x.cat === chosen.cat).map((x) => x.id);
    setMode(studyMode === "quiz" ? "quiz" : "all");
    setCat(chosen.cat);
    setMixed(false);
    setDeck(pool);
    setIdx(pool.indexOf(id));
    setFlipped(false);
    setQuizInput("");
    setQuizResult(null);
    setSheet(null);
    setPickerOpen(false);
    setShowLog(false);
    setSearchQuery("");
  };
  const go = (d) => {
    if (d < 0 && mode === "test") return;
    if (d > 0 && typedModes.has(mode) && !quizResult) return;
    stopSpeaking();
    setFlipped(false);
    setQuizInput("");
    setQuizResult(null);
    setIdx((i) => Math.max(0, Math.min(deck.length, i + d)));
  };
  function recordAnswer(ok) {
    const now = Date.now();
    setScores((s) => ({ ...s, [card.id]: bump(s[card.id], ok) }));
    if (mode === "test" && ok) setPoints((n) => n + 1);
    setSchedule((s) => ({ ...s, [card.id]: scheduleAfter(s[card.id], ok, now) }));
    setRes((r) => ({ ...r, [card.id]: ok ? "r" : "w" }));
    setLog((l) => [...l.slice(-299), { id: card.id, ok, at: Date.now(), mode, cat }]);
  }
  const mark = (ok) => {
    if (!card) return;
    recordAnswer(ok);
    go(1);
  };
  const revealQuiz = (skip = false) => {
    if (!card || quizResult || (!skip && !quizInput.trim())) return;
    const normalize = (s) =>
      s
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .replace(/[‐‑–—-]/g, " ")
        .replace(/[’‘]/g, "'")
        .replace(/\s+/g, " ")
        .toLocaleLowerCase("en-US");
    const compare = (value) =>
      mode === "dictation"
        ? normalize(value.replace(/[.,!?]/g, " ").replace(/[’‘']/g, ""))
        : normalize(value);
    const ok = !skip && compare(quizInput) === compare(quizAnswer);
    setQuizResult({ ok, skipped: skip });
    recordAnswer(ok);
  };
  const flipCard = () => {
    if (!card) return;
    if (flipped) stopSpeaking();
    else {
      setAudioMsg("");
      speak(card.ex, setAudioMsg);
    }
    setFlipped((f) => !f);
  };
  useEffect(() => {
    const h = (e) => {
      if (page !== "words") return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === " " && !done && !typedModes.has(mode)) {
        e.preventDefault();
        flipCard();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });
  const status = card && res[card.id];
  const pct = deck.length ? Math.round((Math.min(idx, deck.length) / deck.length) * 100) : 0;
  const btn = "rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors";
  return React.createElement(
    "div",
    { className: "min-h-screen bg-slate-100 text-slate-900 p-4 flex justify-center" },
    React.createElement(
      "div",
      { className: "w-full max-w-md" },
      React.createElement("h1", { className: "text-xl font-bold" }, "English Flashcards"),
      React.createElement(
        "p",
        { className: "text-xs text-slate-500 mt-1 mb-2" },
        "5.0 · 25.000 thẻ · Ngữ pháp · Speaking",
      ),
      React.createElement(
        "div",
        { className: "text-xs text-slate-500 mb-3 min-h-4" },
        !loaded ? "Đang tải tiến độ…" : saveMsg,
      ),
      React.createElement(
        "div",
        { className: "flex gap-2 mb-3" },
        React.createElement(
          "button",
          {
            disabled: !loaded,
            onClick: exportProgress,
            className:
              "flex-1 rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-semibold text-indigo-700 disabled:opacity-50",
          },
          "Xu\u1EA5t ti\u1EBFn \u0111\u1ED9",
        ),
        React.createElement(
          "button",
          {
            disabled: !loaded,
            onClick: importProgress,
            className:
              "flex-1 rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-semibold text-indigo-700 disabled:opacity-50",
          },
          "Nh\u1EADp ti\u1EBFn \u0111\u1ED9",
        ),
      ),
      loaded && h(EnglishNav, { page, go: goPage }),
      loaded && page === "speaking" && h(SpeakingView, { state: speaking, update: setSpeaking, openLesson, importProgress }),
      loaded &&
        page !== "words" &&
        page !== "speaking" &&
        h(GrammarView, {
          page,
          go: goPage,
          g: grammar,
          setG: setGrammar,
          vocab: rightCount,
          open: openLesson,
          lessonId,
          key: page,
        }),
      page === "words" &&
        h(
          React.Fragment,
          null,
          React.createElement(
            "button",
            {
              onClick: () => setShowLog((v) => !v),
              className:
                "w-full mb-3 rounded-xl bg-white border border-slate-200 px-3 py-2 text-left text-sm font-semibold text-slate-700",
            },
            "\uD83D\uDD58 ",
            showLog ? "Ẩn lịch sử vừa học" : `Vừa học · ${recent.length} mục gần đây`,
            " ",
            React.createElement("span", { className: "float-right" }, showLog ? "▴" : "▾"),
          ),
          showLog &&
            React.createElement(
              "section",
              {
                "aria-label": "L\u1ECBch s\u1EED v\u1EEBa h\u1ECDc",
                className: "mb-3 rounded-2xl bg-white border border-slate-200 overflow-hidden",
              },
              React.createElement(
                "div",
                { className: "flex border-b border-slate-100 p-2 gap-2" },
                React.createElement(
                  "button",
                  {
                    onClick: () => setHistoryTab("recent"),
                    className: `flex-1 rounded-lg py-2 text-sm font-semibold ${historyTab === "recent" ? "bg-indigo-100 text-indigo-700" : "text-slate-500"}`,
                  },
                  "V\u1EEBa h\u1ECDc",
                ),
                React.createElement(
                  "button",
                  {
                    onClick: () => setHistoryTab("answers"),
                    className: `flex-1 rounded-lg py-2 text-sm font-semibold ${historyTab === "answers" ? "bg-indigo-100 text-indigo-700" : "text-slate-500"}`,
                  },
                  "L\u01B0\u1EE3t tr\u1EA3 l\u1EDDi (",
                  log.length,
                  ")",
                ),
              ),
              React.createElement(
                "p",
                { className: "px-3 py-2 text-xs text-slate-500" },
                "M\u1EDBi nh\u1EA5t \u1EDF tr\xEAn \xB7 Ch\u1EA1m m\u1ED9t m\u1EE5c \u0111\u1EC3 h\u1ECDc ti\u1EBFp t\u1EEB th\u1EBB \u0111\xF3.",
              ),
              React.createElement(
                "div",
                { className: "max-h-72 overflow-y-auto divide-y divide-slate-100" },
                (historyTab === "recent" ? recent : log).length === 0 &&
                  React.createElement(
                    "p",
                    { className: "p-4 text-sm text-slate-500" },
                    "Ch\u01B0a c\xF3 l\u1ECBch s\u1EED. M\u1EDF m\u1ED9t th\u1EBB \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u.",
                  ),
                [...(historyTab === "recent" ? recent : log)].reverse().map((e, i) => {
                  const c = BY_ID[e.id];
                  if (!c) return null;
                  const result = historyTab === "answers" ? (e.ok ? "r" : "w") : res[e.id];
                  return React.createElement(
                    "button",
                    {
                      key: `${e.id}-${i}`,
                      onClick: () => openCard(e.id, e.mode),
                      className: "w-full text-left px-3 py-3 flex items-start gap-3 hover:bg-slate-50",
                    },
                    React.createElement(
                      "span",
                      {
                        className:
                          result === "r"
                            ? "text-emerald-600"
                            : result === "w"
                              ? "text-rose-600"
                              : "text-slate-400",
                      },
                      result === "r" ? "✓" : result === "w" ? "✗" : "◷",
                    ),
                    React.createElement(
                      "span",
                      { className: "flex-1 min-w-0" },
                      React.createElement("span", { className: "block text-sm font-semibold" }, c.w),
                      React.createElement(
                        "span",
                        { className: "block text-xs text-slate-500 truncate" },
                        c.m,
                      ),
                      React.createElement(
                        "span",
                        { className: "block text-[11px] text-slate-400 mt-1" },
                        cleanName(CATS[c.cat]),
                        " \xB7 ",
                        historyTime(e.at),
                      ),
                    ),
                    React.createElement(
                      "span",
                      { className: "text-xs text-indigo-600 shrink-0" },
                      "H\u1ECDc ti\u1EBFp \u2192",
                    ),
                  );
                }),
              ),
            ),
          (() => {
            const row = (v, name) => {
              const s = stat.of(v);
              const full = s.t > 0 && s.r === s.t;
              return React.createElement(
                "button",
                {
                  key: v,
                  onClick: () => setSheet(v),
                  className: `w-full text-left rounded-xl px-3 py-2.5 mb-1 flex items-center gap-3 ${v === cat ? "bg-indigo-50 ring-1 ring-indigo-200" : "active:bg-slate-100"}`,
                },
                React.createElement(
                  "div",
                  { className: "flex-1 min-w-0" },
                  React.createElement("div", { className: "text-sm font-medium truncate" }, name),
                  React.createElement(
                    "div",
                    { className: "h-1 rounded-full bg-slate-100 mt-1.5 overflow-hidden" },
                    React.createElement("div", {
                      className: `h-full ${full ? "bg-emerald-500" : "bg-indigo-500"}`,
                      style: { width: `${s.t ? (s.r / s.t) * 100 : 0}%` },
                    }),
                  ),
                ),
                React.createElement(
                  "span",
                  {
                    className: `text-sm font-bold tabular-nums shrink-0 ${full ? "text-emerald-600" : "text-slate-700"}`,
                  },
                  s.r,
                  React.createElement("span", { className: "text-slate-400 font-medium" }, "/", s.t),
                ),
              );
            };
            return React.createElement(
              React.Fragment,
              null,
              React.createElement(
                "div",
                { className: "flex gap-2 mb-2" },
                React.createElement(
                  "button",
                  {
                    onClick: () => setPickerOpen((o) => !o),
                    className:
                      "flex-1 min-w-0 rounded-2xl bg-white border border-slate-200 shadow-sm px-3 py-2 text-left",
                  },
                  React.createElement(
                    "div",
                    { className: "flex items-center justify-between gap-2" },
                    React.createElement(
                      "div",
                      { className: "min-w-0" },
                      React.createElement(
                        "div",
                        { className: "text-[11px] text-slate-400" },
                        "Ch\u1EE7 \u0111\u1EC1 \xB7 ",
                        MODE_LABEL[mode],
                      ),
                      React.createElement(
                        "div",
                        { className: "text-sm font-semibold truncate" },
                        nameOf(cat),
                      ),
                    ),
                    React.createElement(
                      "div",
                      { className: "flex items-center gap-2 shrink-0" },
                      React.createElement(
                        "span",
                        { className: "text-sm font-bold tabular-nums" },
                        cur.r,
                        React.createElement("span", { className: "text-slate-400 font-medium" }, "/", cur.t),
                      ),
                      React.createElement(
                        "span",
                        {
                          className: `text-slate-400 transition-transform ${pickerOpen ? "rotate-180" : ""}`,
                        },
                        "\u25BE",
                      ),
                    ),
                  ),
                  React.createElement(
                    "div",
                    { className: "h-1 rounded-full bg-slate-100 mt-1.5 overflow-hidden" },
                    React.createElement("div", {
                      className: "h-full bg-emerald-500 transition-all",
                      style: { width: `${cur.t ? (cur.r / cur.t) * 100 : 0}%` },
                    }),
                  ),
                ),
                React.createElement(
                  "button",
                  {
                    disabled: ["due", "test", "plan"].includes(mode),
                    onClick: () => start(mode, cat, !mixed),
                    className: `${btn} ${mixed ? "bg-indigo-600 text-white" : "bg-white border border-slate-300"}`,
                  },
                  "Tr\u1ED9n",
                ),
              ),
              React.createElement(
                "button",
                {
                  onClick: () => start("quiz", cat, mixed),
                  className: `${btn} w-full mb-3 ${mode === "quiz" ? "bg-amber-500 text-white" : "bg-amber-100 text-amber-900"}`,
                },
                "\u270D\uFE0F Ki\u1EC3m tra t\u1EEB v\u1EF1ng \xB7 ",
                cur.t,
                " th\u1EBB",
              ),
              h(StudyTools, { schedule, scores, res, category: cat, start, mixed, loaded, mode }),
              pickerOpen &&
                React.createElement(
                  "div",
                  {
                    className:
                      "mb-3 rounded-2xl bg-white border border-slate-200 shadow-sm max-h-[55vh] overflow-y-auto p-2",
                  },
                  React.createElement(
                    "div",
                    { className: "sticky top-0 z-10 bg-white pb-2" },
                    React.createElement(
                      "label",
                      { htmlFor: "topic-search", className: "block px-1 mb-1 text-xs text-slate-500" },
                      "T\xECm ch\u1EE7 \u0111\u1EC1, t\u1EEB ti\u1EBFng Anh ho\u1EB7c ngh\u0129a ti\u1EBFng Vi\u1EC7t",
                    ),
                    React.createElement(
                      "div",
                      { className: "flex gap-2" },
                      React.createElement("input", {
                        id: "topic-search",
                        type: "search",
                        value: searchQuery,
                        onChange: (e) => setSearchQuery(e.target.value),
                        placeholder: "V\xED d\u1EE5: cong nghe, B2, promotion\u2026",
                        className:
                          "w-full min-w-0 rounded-xl border border-slate-300 px-3 py-2 text-base focus:border-indigo-500 outline-none",
                      }),
                      React.createElement(
                        "button",
                        {
                          onClick: () => setSearchQuery(""),
                          disabled: !searchQuery,
                          "aria-label": "X\xF3a t\xECm ki\u1EBFm",
                          className: "px-2 text-slate-500 disabled:opacity-30",
                        },
                        "\u2715",
                      ),
                    ),
                  ),
                  !searchText(searchQuery) && row(-1, "Tất cả chủ đề"),
                  Object.entries(levelNames)
                    .filter(([, label]) => matchesSearch(searchText(label), searchQuery))
                    .map(([value, label]) => row(Number(value), label)),
                  BATCHES.map((b) => {
                    const s = stat.of(b.value);
                    const batchMatch = matchesSearch(searchText(b.label), searchQuery);
                    const categoryIds = CATS.slice(b.start, b.end)
                      .map((_, k) => b.start + k)
                      .filter(
                        (ci) =>
                          !searchText(searchQuery) ||
                          batchMatch ||
                          matchesSearch(searchText(CATS[ci]), searchQuery),
                      );
                    if (!categoryIds.length) return null;
                    return React.createElement(
                      "div",
                      { key: b.value },
                      React.createElement(
                        "button",
                        {
                          onClick: () => setSheet(b.value),
                          className:
                            "w-full flex items-center justify-between px-2 pt-3 pb-1 text-left text-[11px] font-bold uppercase tracking-wide text-slate-400",
                        },
                        React.createElement("span", null, b.label),
                        React.createElement("span", { className: "tabular-nums" }, s.r, "/", s.t),
                      ),
                      categoryIds.map((ci) => row(ci, cleanName(CATS[ci]))),
                    );
                  }),
                  searchText(searchQuery) &&
                    React.createElement(
                      "div",
                      { className: "border-t border-slate-100 mt-2 pt-2" },
                      React.createElement(
                        "p",
                        { className: "px-2 py-1 text-xs font-semibold text-slate-500" },
                        "T\u1EEB v\u1EF1ng \xB7 ",
                        searchResults.length,
                        " k\u1EBFt qu\u1EA3",
                        searchResults.length > 30 ? " · hiển thị 30 mục đầu, nhập thêm để thu hẹp" : "",
                      ),
                      searchResults.length === 0 &&
                        React.createElement(
                          "p",
                          { className: "p-3 text-sm text-slate-500" },
                          "Kh\xF4ng c\xF3 t\u1EEB ph\xF9 h\u1EE3p. Th\u1EED t\u1EEB ng\u1EAFn h\u01A1n ho\u1EB7c t\xECm kh\xF4ng d\u1EA5u.",
                        ),
                      searchResults.slice(0, 30).map((c) =>
                        React.createElement(
                          "button",
                          {
                            key: c.id,
                            onClick: () => openCard(c.id, mode),
                            className: "w-full text-left rounded-xl p-3 hover:bg-indigo-50",
                          },
                          React.createElement(
                            "span",
                            { className: "block text-sm font-semibold" },
                            c.w,
                            " ",
                            React.createElement(LevelBadge, { card: c }),
                            " ",
                            React.createElement("span", { className: "text-indigo-500" }, "\u2192"),
                          ),
                          React.createElement(
                            "span",
                            { className: "block text-xs text-slate-500 truncate" },
                            c.m,
                          ),
                          React.createElement(
                            "span",
                            { className: "block text-[11px] text-slate-400 mt-1" },
                            cleanName(CATS[c.cat]),
                          ),
                        ),
                      ),
                    ),
                ),
              sheet !== null &&
                (() => {
                  const s = stat.of(sheet);
                  const left = s.t - s.r;
                  const opt = (m, label, n, cls) =>
                    React.createElement(
                      "button",
                      {
                        disabled: n === 0,
                        onClick: () => {
                          start(m, sheet, m === "both" ? true : mixed);
                          setSheet(null);
                          setPickerOpen(false);
                        },
                        className: `w-full flex items-center justify-between rounded-2xl px-4 py-3.5 font-semibold disabled:opacity-40 ${cls}`,
                      },
                      React.createElement("span", null, label),
                      React.createElement(
                        "span",
                        { className: "tabular-nums text-sm opacity-80" },
                        n,
                        " t\u1EEB",
                      ),
                    );
                  return React.createElement(
                    "div",
                    {
                      className: "fixed inset-0 z-50 flex items-end justify-center bg-black/40",
                      onClick: () => setSheet(null),
                    },
                    React.createElement(
                      "div",
                      {
                        onClick: (e) => e.stopPropagation(),
                        className: "w-full max-w-md rounded-t-3xl bg-white p-5",
                        style: {
                          maxHeight: "90vh",
                          overflowY: "auto",
                          paddingBottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))",
                        },
                      },
                      React.createElement("div", {
                        className: "mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200",
                      }),
                      React.createElement(
                        "div",
                        { className: "font-bold text-lg leading-snug" },
                        nameOf(sheet),
                      ),
                      React.createElement(
                        "div",
                        { className: "text-sm mb-4" },
                        React.createElement(
                          "span",
                          { className: "text-emerald-600 font-semibold" },
                          s.r,
                          " \u0111\xE3 nh\u1EDB",
                        ),
                        React.createElement("span", { className: "text-slate-400" }, " \xB7 "),
                        React.createElement(
                          "span",
                          { className: "text-rose-600 font-semibold" },
                          left,
                          " ch\u01B0a nh\u1EDB",
                        ),
                      ),
                      React.createElement(
                        "div",
                        { className: "flex flex-col gap-2" },
                        opt("new", "Học từ chưa nhớ", left, "bg-rose-100 text-rose-700"),
                        opt("known", "Ôn từ đã nhớ", s.r, "bg-emerald-100 text-emerald-700"),
                        opt("both", "Trộn cả hai", s.t, "bg-indigo-600 text-white"),
                        opt("quiz", "Kiểm tra từ vựng", s.t, "bg-amber-100 text-amber-900"),
                      ),
                      React.createElement(
                        "button",
                        {
                          onClick: () => setSheet(null),
                          className: "mt-3 w-full py-2 text-sm text-slate-500",
                        },
                        "\u0110\xF3ng",
                      ),
                    ),
                  );
                })(),
            );
          })(),
          React.createElement(
            "div",
            { className: "h-1.5 rounded-full bg-slate-200 mb-1 overflow-hidden" },
            React.createElement("div", {
              className: "h-full bg-indigo-600 transition-all",
              style: { width: `${pct}%` },
            }),
          ),
          React.createElement(
            "div",
            { className: "flex justify-between text-xs text-slate-500 mb-3" },
            React.createElement("span", null, Math.min(idx + 1, deck.length), " / ", deck.length),
            React.createElement(
              "span",
              null,
              React.createElement(
                "span",
                { className: "text-emerald-600 font-semibold" },
                rightCount,
                " \u0111\xFAng",
              ),
              " · ",
              React.createElement(
                "span",
                { className: "text-rose-600 font-semibold" },
                wrongIds.length,
                " sai",
              ),
            ),
          ),
          deck.length === 0
            ? React.createElement(
                "div",
                { className: "rounded-2xl bg-white p-8 text-center shadow-sm" },
                React.createElement(
                  "p",
                  { className: "font-semibold mb-1" },
                  "Kh\xF4ng c\xF3 th\u1EBB n\xE0o trong l\u1EF1a ch\u1ECDn n\xE0y",
                ),
                React.createElement(
                  "p",
                  { className: "text-sm text-slate-500" },
                  "H\xE3y ch\u1ECDn ch\u1EE7 \u0111\u1EC1 ho\u1EB7c ch\u1EBF \u0111\u1ED9 kh\xE1c.",
                ),
              )
            : done
              ? React.createElement(
                  "div",
                  { className: "rounded-2xl bg-white p-8 text-center shadow-sm" },
                  React.createElement(
                    "p",
                    { className: "text-lg font-bold mb-1" },
                    "H\u1EBFt b\u1ED9 th\u1EBB",
                  ),
                  mode === "test"
                    ? h(
                        "p",
                        { className: "coach-result" },
                        nameOf(cat) + " · " + points + " / " + deck.length + " đúng",
                      )
                    : React.createElement(
                        "p",
                        { className: "text-sm text-slate-500 mb-4" },
                        "C\xF2n ",
                        wrongIds.length,
                        " t\u1EEB ch\u01B0a nh\u1EDB.",
                      ),
                  React.createElement(
                    "div",
                    { className: "flex gap-2 justify-center" },
                    React.createElement(
                      "button",
                      {
                        onClick: () => start(mode === "due" ? "all" : mode, cat, mixed),
                        className: `${btn} bg-slate-900 text-white`,
                      },
                      mode === "due"
                        ? "Học cả nhóm"
                        : mode === "test"
                          ? "Đề mới"
                          : mode === "plan"
                            ? "Lượt tiếp theo"
                            : "Học lại bộ này",
                    ),
                    mode === "test" && points < deck.length
                      ? h(
                          "button",
                          {
                            className: btn + " bg-rose-600 text-white",
                            onClick: () => {
                              start("wrong", cat, false);
                              setDeck(deck.filter((id) => res[id] === "w"));
                            },
                          },
                          "Ôn câu sai",
                        )
                      : mode !== "test" &&
                          wrongIds.length > 0 &&
                          React.createElement(
                            "button",
                            {
                              onClick: () => start("wrong", -1, mixed),
                              className: `${btn} bg-rose-600 text-white`,
                            },
                            "\xD4n c\xE2u sai",
                          ),
                  ),
                )
              : typedModes.has(mode)
                ? React.createElement(
                    "div",
                    { className: "rounded-2xl bg-white shadow-md p-5" },
                    React.createElement(
                      "div",
                      { className: "flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-4" },
                      React.createElement("span", null, CATS[card.cat]),
                      React.createElement(LevelBadge, { card: card }),
                    ),
                    h(ExercisePrompt, { card, mode, message: audioMsg, onMessage: setAudioMsg }),
                    !quizResult
                      ? React.createElement(
                          "form",
                          {
                            onSubmit: (e) => {
                              e.preventDefault();
                              revealQuiz();
                            },
                          },
                          React.createElement(
                            "label",
                            { htmlFor: "quiz-answer", className: "block text-sm font-semibold mb-2" },
                            "\u0110\xE1p \xE1n c\u1EE7a b\u1EA1n",
                          ),
                          React.createElement("input", {
                            id: "quiz-answer",
                            value: quizInput,
                            onChange: (e) => setQuizInput(e.target.value),
                            autoComplete: "off",
                            autoCapitalize: "none",
                            spellCheck: false,
                            placeholder:
                              mode === "dictation"
                                ? "Nhập cả câu tiếng Anh"
                                : "Nh\u1EADp ph\u1EA7n c\xF2n thi\u1EBFu",
                            className:
                              "w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none focus:border-amber-500",
                          }),
                          React.createElement(
                            "div",
                            { className: "flex gap-2 mt-3" },
                            React.createElement(
                              "button",
                              {
                                type: "button",
                                onClick: () => revealQuiz(true),
                                className: `${btn} bg-slate-100 text-slate-600`,
                              },
                              "B\u1ECF qua",
                            ),
                            React.createElement(
                              "button",
                              {
                                type: "submit",
                                disabled: !quizInput.trim(),
                                className: `${btn} bg-amber-500 text-white disabled:opacity-40`,
                              },
                              "Ki\u1EC3m tra",
                            ),
                          ),
                        )
                      : React.createElement(
                          "div",
                          { className: `rounded-xl p-4 ${quizResult.ok ? "bg-emerald-50" : "bg-rose-50"}` },
                          React.createElement(
                            "p",
                            {
                              className: `font-bold mb-2 ${quizResult.ok ? "text-emerald-700" : "text-rose-700"}`,
                            },
                            quizResult.ok ? "✓ Chính xác" : quizResult.skipped ? "Đã bỏ qua" : "✗ Chưa đúng",
                          ),
                          React.createElement(
                            "p",
                            { className: "text-sm" },
                            React.createElement("strong", null, "\u0110\xE1p \xE1n:"),
                            " ",
                            quizAnswer,
                            mode === "dictation" &&
                              !quizResult.ok &&
                              quizInput &&
                              h("small", { className: "coach-input" }, "Bạn đã gõ · " + quizInput),
                          ),
                          React.createElement(
                            "p",
                            { className: "text-sm mt-1" },
                            React.createElement("strong", null, "T\u1EEB/c\u1EE5m t\u1EEB:"),
                            " ",
                            card.w,
                            " \u2014 ",
                            card.m,
                          ),
                          mode !== "dictation" &&
                            React.createElement("p", { className: "text-base font-medium mt-3" }, card.ex),
                          React.createElement("p", { className: "text-sm text-slate-600 mt-2" }, card.exVi),
                          React.createElement(
                            "button",
                            { onClick: () => go(1), className: `${btn} w-full mt-4 bg-slate-900 text-white` },
                            "C\xE2u ti\u1EBFp theo \u2192",
                          ),
                        ),
                  )
                : React.createElement(
                    React.Fragment,
                    null,
                    React.createElement(
                      "div",
                      {
                        onClick: flipCard,
                        className: "cursor-pointer select-none",
                        style: {
                          perspective: 1000,
                          height:
                            card.senses.length || card.usageNote || card.meanings?.length > 2 ? 540 : 430,
                        },
                      },
                      React.createElement(
                        "div",
                        {
                          style: {
                            position: "relative",
                            width: "100%",
                            height: "100%",
                            transformStyle: "preserve-3d",
                            transition: "transform .45s",
                            transform: flipped ? "rotateY(180deg)" : "none",
                          },
                        },
                        React.createElement(
                          "div",
                          {
                            className:
                              "absolute inset-0 rounded-2xl bg-white shadow-md flex flex-col items-center justify-center p-6 text-center",
                            style: { backfaceVisibility: "hidden" },
                          },
                          React.createElement(
                            "span",
                            { className: "text-xs text-slate-400 mb-3" },
                            CATS[card.cat],
                          ),
                          React.createElement(
                            "span",
                            { className: "mb-3" },
                            React.createElement(LevelBadge, { card: card }),
                          ),
                          React.createElement("span", { className: "card-term font-bold" }, card.displayWord),
                          h(Pronunciation, { card }),
                          React.createElement(
                            "button",
                            {
                              onClick: (e) => {
                                e.stopPropagation();
                                setAudioMsg("");
                                speak(card.speech || card.w.replace(/ \([^)]+\)$/, ""), setAudioMsg);
                              },
                              className:
                                "mt-3 rounded-full border border-slate-300 px-3 py-1 text-sm text-slate-600 hover:bg-slate-100",
                              "aria-label": "Nghe ph\xE1t \xE2m",
                            },
                            "\uD83D\uDD0A Nghe",
                          ),
                          audioMsg &&
                            React.createElement(
                              "span",
                              { className: "text-xs text-rose-600 mt-2" },
                              audioMsg,
                            ),
                          React.createElement(
                            "span",
                            { className: "text-xs text-slate-400 mt-3" },
                            "Ch\u1EA1m \u0111\u1EC3 l\u1EADt",
                          ),
                        ),
                        React.createElement(
                          "div",
                          {
                            className:
                              "absolute inset-0 rounded-2xl bg-indigo-600 text-white shadow-md flex flex-col items-center justify-center p-5 text-center overflow-y-auto",
                            style: {
                              backfaceVisibility: "hidden",
                              transform: "rotateY(180deg)",
                              justifyContent:
                                card.senses.length || card.usageNote || card.meanings?.length > 2
                                  ? "flex-start"
                                  : "center",
                            },
                          },
                          React.createElement(
                            "span",
                            { className: "mb-2" },
                            React.createElement(LevelBadge, { card: card, inverse: true }),
                          ),
                          React.createElement(
                            "span",
                            { className: "text-sm opacity-70 mb-2" },
                            card.displayWord,
                          ),
                          React.createElement(
                            "span",
                            { className: "text-xl font-semibold leading-snug" },
                            card.primaryMeaning,
                          ),
                          React.createElement(
                            "div",
                            { className: "w-full shrink-0 border-t border-indigo-400 mt-5 pt-4" },
                            React.createElement(
                              "div",
                              { className: "text-sm opacity-75 mb-2" },
                              card.exampleKind === "glossary"
                                ? "Ôn nghĩa · Chưa có ví dụ ngữ cảnh"
                                : card.exampleKind === "phrase"
                                  ? "Cụm dùng trong từ điển"
                                  : card.senses.length
                                    ? "Ví dụ cho nghĩa trong chủ đề này"
                                    : "Câu ví dụ",
                            ),
                            React.createElement(
                              "p",
                              { className: "text-base font-medium leading-snug" },
                              card.ex,
                            ),
                            React.createElement(
                              "p",
                              { className: "mt-3 text-sm leading-relaxed text-indigo-100" },
                              card.exVi,
                            ),
                            React.createElement(
                              "button",
                              {
                                onClick: (e) => {
                                  e.stopPropagation();
                                  setAudioMsg("");
                                  speak(card.ex, setAudioMsg);
                                },
                                className:
                                  "mt-4 rounded-full bg-white/20 border border-indigo-300 px-4 py-2 text-sm font-semibold",
                                "aria-label": "Nghe l\u1EA1i c\xE2u v\xED d\u1EE5",
                              },
                              card.exampleKind === "glossary"
                                ? "🔊 Nghe từ"
                                : card.exampleKind === "phrase"
                                  ? "🔊 Nghe cụm từ"
                                  : "🔊 Nghe lại cả câu",
                            ),
                            audioMsg &&
                              React.createElement(
                                "span",
                                { className: "text-xs text-rose-100 mt-2" },
                                audioMsg,
                              ),
                            card.senses.length > 0 &&
                              React.createElement(
                                "p",
                                { className: "mt-4 text-sm text-indigo-100" },
                                "C\xE1c ngh\u0129a/c\xE1ch d\xF9ng kh\xE1c \xB7 Cu\u1ED9n \u0111\u1EC3 xem",
                              ),
                            card.senses.map((sense, senseIndex) =>
                              React.createElement(
                                "div",
                                {
                                  key: senseIndex,
                                  className: "mt-5 border-t border-indigo-400 pt-4 text-left",
                                },
                                React.createElement(
                                  "p",
                                  { className: "text-base font-semibold" },
                                  senseIndex + 2,
                                  ". ",
                                  sense.meaning,
                                  " ",
                                  React.createElement(
                                    "span",
                                    { className: "text-sm font-normal opacity-80" },
                                    "(",
                                    sense.pos === "phrase" ? "cụm từ" : sense.pos,
                                    ")",
                                  ),
                                ),
                                React.createElement(
                                  "p",
                                  { className: "mt-2 text-base leading-relaxed" },
                                  sense.en,
                                ),
                                React.createElement(
                                  "p",
                                  { className: "mt-2 text-sm leading-relaxed text-indigo-100" },
                                  sense.vi,
                                ),
                                React.createElement(
                                  "button",
                                  {
                                    type: "button",
                                    onClick: (e) => {
                                      e.stopPropagation();
                                      setAudioMsg("");
                                      speak(sense.en, setAudioMsg);
                                    },
                                    className:
                                      "mt-3 rounded-full bg-white/20 border border-indigo-300 px-4 py-2 text-sm font-semibold",
                                    "aria-label": `Nghe câu: ${sense.meaning}`,
                                  },
                                  "\uD83D\uDD0A Nghe c\xE2u n\xE0y",
                                ),
                              ),
                            ),
                            card.meanings?.length > 0 &&
                              React.createElement(
                                "div",
                                { className: "mt-5 border-t border-indigo-400 pt-4 text-left" },
                                React.createElement(
                                  "p",
                                  { className: "text-sm font-semibold mb-2" },
                                  "C\xE1c ngh\u0129a t\u1EEB \u0111i\u1EC3n \xB7 Ch\u1ECDn theo ng\u1EEF c\u1EA3nh",
                                ),
                                React.createElement(
                                  "ul",
                                  { className: "text-sm space-y-2" },
                                  card.meanings.map((item, i) =>
                                    React.createElement(
                                      "li",
                                      { key: i },
                                      React.createElement(
                                        "span",
                                        { className: "opacity-70" },
                                        "(",
                                        item.pos,
                                        ")",
                                      ),
                                      " ",
                                      item.meaning,
                                    ),
                                  ),
                                ),
                              ),
                            card.meaningReview &&
                              React.createElement(
                                "p",
                                { className: "mt-4 text-left text-xs text-indigo-100" },
                                "\u0110\xE3 \u0111\u1ED1i chi\u1EBFu c\xE1c ngh\u0129a li\u1EC7t k\xEA \xB7 ",
                                card.meaningReview.date,
                                " \xB7 ",
                                card.meaningReview.sources.map((url, i) =>
                                  React.createElement(
                                    React.Fragment,
                                    { key: url },
                                    React.createElement(
                                      "a",
                                      {
                                        className: "underline",
                                        href: url,
                                        target: "_blank",
                                        rel: "noreferrer",
                                        onClick: (e) => e.stopPropagation(),
                                      },
                                      "Oxford ",
                                      i + 1,
                                    ),
                                    i < card.meaningReview.sources.length - 1 ? " · " : "",
                                  ),
                                ),
                              ),
                            card.usageNote &&
                              React.createElement(
                                "p",
                                {
                                  className:
                                    "mt-5 rounded-lg bg-indigo-800/40 p-3 text-left text-sm leading-relaxed",
                                },
                                React.createElement("strong", null, "L\u01B0u \xFD: "),
                                card.usageNote,
                              ),
                          ),
                        ),
                      ),
                    ),
                    React.createElement(
                      "div",
                      { className: "h-5 mt-2 text-center text-xs" },
                      status === "r" &&
                        React.createElement(
                          "span",
                          { className: "text-emerald-600" },
                          "L\u1EA7n tr\u01B0\u1EDBc: \u0111\xE3 nh\u1EDB",
                        ),
                      status === "w" &&
                        React.createElement(
                          "span",
                          { className: "text-rose-600" },
                          "L\u1EA7n tr\u01B0\u1EDBc: ch\u01B0a nh\u1EDB",
                        ),
                    ),
                    React.createElement(
                      "div",
                      { className: "flex gap-2 mt-1" },
                      React.createElement(
                        "button",
                        {
                          onClick: () => mark(false),
                          className: `${btn} flex-1 bg-rose-100 text-rose-700 hover:bg-rose-200`,
                        },
                        "\u2717 Ch\u01B0a nh\u1EDB",
                      ),
                      React.createElement(
                        "button",
                        {
                          onClick: () => mark(true),
                          className: `${btn} flex-1 bg-emerald-100 text-emerald-700 hover:bg-emerald-200`,
                        },
                        "\u2713 \u0110\xE3 nh\u1EDB",
                      ),
                    ),
                  ),
          React.createElement(
            "div",
            { className: "flex gap-2 mt-3" },
            React.createElement(
              "button",
              {
                onClick: () => go(-1),
                disabled: idx === 0 || mode === "test",
                className: `${btn} flex-1 bg-white border border-slate-300 disabled:opacity-40`,
              },
              "\u2190 L\xF9i",
            ),
            React.createElement(
              "button",
              {
                onClick: () => go(1),
                disabled: done || (typedModes.has(mode) && !quizResult),
                className: `${btn} flex-1 bg-white border border-slate-300 disabled:opacity-40`,
              },
              "Ti\u1EBFn \u2192",
            ),
          ),
          card &&
            (!typedModes.has(mode) || quizResult) &&
            h(CardNotes, {
              key: card.id,
              card,
              entry: schedule[card.id],
              score: scores[card.id],
              openLesson,
              message: audioMsg,
              onMessage: setAudioMsg,
            }),
        ),
      React.createElement(
        "button",
        { onClick: resetAll, className: "mt-5 text-sm font-semibold text-rose-600 underline" },
        confirmReset ? "Bấm lần nữa để xóa tiến độ học" : "Xóa tiến độ từ vựng, ngữ pháp và Speaking",
      ),
      React.createElement(
        "details",
        { className: "mt-5 mb-4 text-xs text-slate-500 rounded-xl bg-white p-3" },
        React.createElement(
          "summary",
          { className: "cursor-pointer font-semibold" },
          "Về bộ 25.000 mục và nguồn dữ liệu",
        ),
        h(SourceNotes),
        React.createElement(
          "p",
          { className: "mt-2" },
          "Nh\xE3n tr\xECnh \u0111\u1ED9 tham kh\u1EA3o: A1 c\u01A1 b\u1EA3n \u2192 A2 s\u01A1 c\u1EA5p \u2192 B1 trung c\u1EA5p \u2192 B2 tr\xEAn trung c\u1EA5p \u2192 C1 n\xE2ng cao \u2192 C2 th\xE0nh th\u1EA1o. M\u1EE9c ghi tr\xEAn th\u1EBB l\xE0 m\u1EE9c \u0111\u1ED1i chi\u1EBFu c\u1EE7a m\u1EE5c t\u1EEB, kh\xF4ng ph\u1EA3i m\u1EE9c ri\xEAng cho m\u1ECDi ngh\u0129a. \u201CCh\u01B0a ph\xE2n m\u1EE9c\u201D ngh\u0129a l\xE0 ch\u01B0a c\xF3 d\u1EEF li\u1EC7u \u0111\u1ED1i chi\u1EBFu; kh\xF4ng t\u1EF1 hi\u1EC3u l\xE0 A1.",
        ),
        React.createElement(
          "p",
          { className: "mt-2" },
          "Gi\u1EEF 915 th\u1EBB c\u0169; th\xEAm 4.085 m\u1EE5c t\u1EEB v\u1EF1ng th\xF4ng d\u1EE5ng. M\u1EE9c A1\u2013C1 d\u1EF1a tr\xEAn danh s\xE1ch \u0111\u1ED1i chi\u1EBFu, kh\xF4ng ph\u1EA3i ph\xE2n h\u1EA1ng ch\xEDnh th\u1EE9c t\u1EEBng ngh\u0129a. B\u1ED9 g\u1ED1c g\u1ED3m t\u1EEB v\xE0 c\u1EE5m t\u1EEB; 5.000 m\u1EE5c kh\xF4ng \u0111\u1ED3ng ngh\u0129a 5.000 h\u1ECD t\u1EEB v\xE0 kh\xF4ng b\u1EA3o \u0111\u1EA3m \u0111i\u1EC3m TOEIC 900.",
        ),
        React.createElement(
          "p",
          { className: "mt-2" },
          "Ph\u1EA7n m\u1EDF r\u1ED9ng trong b\u1ED9 g\u1ED1c 5.000 m\u1EE5c c\xF3 1080 c\xE2u v\xE0 3005 c\u1EE5m d\xF9ng trong ng\u1EEF c\u1EA3nh. \u0110\xE3 bi\xEAn so\u1EA1n b\u1ED5 sung 1.174 v\xED d\u1EE5 c\xF2n thi\u1EBFu, s\u1EEDa c\xE1c l\u1ED7i ngh\u0129a v\xE0 v\xED d\u1EE5 \u0111\u01B0\u1EE3c ph\xE1t hi\u1EC7n, l\u1ECDc ngh\u0129a l\u1EC7ch t\u1EEB lo\u1EA1i v\xE0 ki\u1EC3m tra \u0111\xE1p \xE1n cho to\xE0n b\u1ED9 th\u1EBB. M\u1ED9t m\u1EE5c c\xF3 th\u1EC3 c\xF3 nhi\u1EC1u ngh\u0129a; v\xED d\u1EE5 minh h\u1ECDa m\u1ED9t c\xE1ch d\xF9ng c\u1EE5 th\u1EC3. Ng\xE0y 06/10/2026 \u0111\xE3 \u0111\u1ED1i chi\u1EBFu v\xE0 s\u1EEDa th\xEAm 8 m\u1EE5c \u0111a ngh\u0129a v\u1EDBi Oxford: bear, bound, compound, check, draft, seal, board, fair. Ch\u01B0a ho\xE0n th\xE0nh \u0111\u1ED1i chi\u1EBFu ngh\u0129a t\u1EEBng m\u1EE5c c\u1EE7a to\xE0n b\u1ED9 b\u1ED9 th\u1EBB. Gi\u1ECDng \u0111\u1ECDc d\xF9ng ch\u1EE9c n\u0103ng \u0111\u1ECDc ti\u1EBFng Anh c\u1EE7a thi\u1EBFt b\u1ECB. \u0110\u1EC3 ph\xE1t \xE2m ngo\u1EA1i tuy\u1EBFn trong APK, h\xE3y t\u1EA3i gi\u1ECDng ti\u1EBFng Anh trong c\xE0i \u0111\u1EB7t Android. Ti\u1EBFn \u0111\u1ED9 APK \u0111\u01B0\u1EE3c l\u01B0u ri\xEAng tr\xEAn m\xE1y; d\xF9ng Xu\u1EA5t/Nh\u1EADp ti\u1EBFn \u0111\u1ED9 \u0111\u1EC3 chuy\u1EC3n gi\u1EEFa c\xE1c thi\u1EBFt b\u1ECB. G\u1EE1 \u1EE9ng d\u1EE5ng s\u1EBD x\xF3a d\u1EEF li\u1EC7u trong app n\u1EBFu ch\u01B0a xu\u1EA5t sao l\u01B0u.",
        ),
        React.createElement(
          "p",
          { className: "mt-2" },
          "D\u1EEF li\u1EC7u t\u1EEB \u0111i\u1EC3n: T\u1EEB \u0111i\u1EC3n Anh\u2013Vi\u1EC7t thichhoc.com (thichhoc-dict), gi\u1EA5y ph\xE9p CC BY-SA 4.0. Ngu\u1ED3n g\u1ED1c: WordNet 3.1 (Princeton), CMUdict (CMU), Wiktionary. \u0110\xE3 ch\u1EC9nh s\u1EEDa d\u1EEF li\u1EC7u. ",
          React.createElement(
            "a",
            {
              className: "underline",
              href: "https://github.com/thichhoc-org/thichhoc-dict",
              target: "_blank",
              rel: "noreferrer",
            },
            "Ngu\u1ED3n",
          ),
          " \xB7 ",
          React.createElement(
            "a",
            {
              className: "underline",
              href: "https://creativecommons.org/licenses/by-sa/4.0/",
              target: "_blank",
              rel: "noreferrer",
            },
            "Gi\u1EA5y ph\xE9p",
          ),
          ".",
        ),
        React.createElement(
          "p",
          { className: "mt-2" },
          "V\xED d\u1EE5/c\u1EE5m d\xF9ng tr\xEDch t\u1EEB Free Vietnamese Dictionary Project v\xE0 Open Vietnamese Dictionary Project, H\u1ED3 Ng\u1ECDc \u0110\u1EE9c v\xE0 c\u1ED9ng t\xE1c vi\xEAn; b\u1EA3n d\u1EEF li\u1EC7u Underthesea/Vietnamy (tecxmate/vnme-data), GPL-3.0. C\xF3 c\xE2u \u0111\u01B0\u1EE3c bi\xEAn so\u1EA1n b\u1ED5 sung. Ph\u1EA7n d\u1EEF li\u1EC7u m\u1EDF r\u1ED9ng \u0111\u01B0\u1EE3c cung c\u1EA5p theo GPL-3.0, gi\u1EEF ghi ngu\u1ED3n v\xE0 gi\u1EA5y ph\xE9p g\u1ED1c c\u1EE7a c\xE1c th\xE0nh ph\u1EA7n. ",
          React.createElement(
            "a",
            {
              className: "underline",
              href: "https://github.com/tecxmate/vnme-data",
              target: "_blank",
              rel: "noreferrer",
            },
            "Ngu\u1ED3n v\xED d\u1EE5",
          ),
          " \xB7 ",
          React.createElement(
            "a",
            {
              className: "underline",
              href: "https://www.gnu.org/licenses/gpl-3.0.html",
              target: "_blank",
              rel: "noreferrer",
            },
            "Gi\u1EA5y ph\xE9p",
          ),
          ".",
        ),
        React.createElement(
          "p",
          { className: "mt-2" },
          "\u0110\xE3 g\u1ED9p th\xEAm 3.523 m\u1EE5c t\u1EEB 57 \u0111\u1EC1 Study4: 3.367 t\u1EEB v\xE0 156 c\u1EE5m t\u1EEB. Gi\u1EEF nguy\xEAn ID c\u1EE7a 5.000 th\u1EBB c\u0169 \u0111\u1EC3 t\u01B0\u01A1ng th\xEDch v\u1EDBi ti\u1EBFn \u0111\u1ED9. Hai m\u1EE5c l\u1ECDc nh\u1EA7m trong danh s\xE1ch tr\u01B0\u1EDBc \u0111\xE3 \u0111\u01B0\u1EE3c s\u1EEDa: ach \u0111\u01B0\u1EE3c g\u1ED9p v\xE0o ache, c\xF2n ar trong m\xE3 \u0111\u01A1n h\xE0ng \u0111\u01B0\u1EE3c lo\u1EA1i. Nh\xF3m Study4 n\u1EB1m trong b\u1ED9 ch\u1ECDn; bản gốc có tổng cộng 8.523 mục.",
        ),
        React.createElement(
          "p",
          { className: "mt-2" },
          "Ph\u1EA7n Study4 c\xF3 ngh\u0129a ti\u1EBFng Vi\u1EC7t v\xE0 phi\xEAn \xE2m cho m\u1ECDi m\u1EE5c. 1.468 m\u1EE5c c\xF3 c\xE2u/c\u1EE5m v\xED d\u1EE5; 2.055 m\u1EE5c c\xF2n l\u1EA1i d\xF9ng b\xE0i \xF4n t\u1EEB theo ngh\u0129a v\xE0 \u0111\u01B0\u1EE3c ghi r\xF5 tr\xEAn th\u1EBB. Kh\xF4ng t\u1EF1 g\xE1n m\u1EE9c CEFR khi ch\u01B0a c\xF3 ngu\u1ED3n \u0111\u1ED1i chi\u1EBFu. Phi\xEAn \xE2m tham kh\u1EA3o t\u1EEB CMUdict; m\u1ED9t s\u1ED1 m\u1EE5c \u0111\u01B0\u1EE3c bi\xEAn so\u1EA1n ho\u1EB7c phi\xEAn \xE2m t\u1EF1 \u0111\u1ED9ng b\u1EB1ng eSpeak NG.",
        ),
        React.createElement(
          "p",
          { className: "mt-2" },
          "Ngh\u0129a v\xE0 v\xED d\u1EE5 b\u1ED5 sung: Free Vietnamese Dictionary Project, H\u1ED3 Ng\u1ECDc \u0110\u1EE9c v\xE0 c\u1ED9ng t\xE1c vi\xEAn; \u0111\xE3 ch\u1ECDn l\u1ECDc, ch\u1EC9nh s\u1EEDa v\xE0 bi\xEAn so\u1EA1n th\xEAm. ",
          React.createElement(
            "a",
            {
              className: "underline",
              href: "https://github.com/yenthanh132/avdict-database-sqlite-converter",
              target: "_blank",
              rel: "noreferrer",
            },
            "Ngu\u1ED3n t\u1EEB \u0111i\u1EC3n",
          ),
          ". Phi\xEAn \xE2m CMUdict: Carnegie Mellon University, gi\u1EA5y ph\xE9p BSD. Th\u01B0 vi\u1EC7n giao di\u1EC7n v\xE0 d\u1EEF li\u1EC7u \u0111\xE3 \u0111\u01B0\u1EE3c \u0111\xF3ng g\xF3i trong t\u1EC7p \u0111\u1EC3 d\xF9ng ngo\u1EA1i tuy\u1EBFn.",
        ),
        React.createElement(
          "p",
          { className: "mt-2" },
          "Danh s\xE1ch \u0111\u1ED1i chi\u1EBFu t\u1EEB v\xE0 m\u1EE9c: ",
          React.createElement(
            "a",
            {
              className: "underline",
              href: "https://github.com/vanoren/oxford-word-lists",
              target: "_blank",
              rel: "noreferrer",
            },
            "vanoren/oxford-word-lists",
          ),
          ". \u0110\xE2y l\xE0 b\u1ED9 m\u1EDF r\u1ED9ng th\xF4ng d\u1EE5ng, ch\u01B0a c\xF3 ph\xE9p \u0111o \u0111\u1ED9 bao ph\u1EE7 tr\xEAn \u0111\u1EC1 ETS.",
        ),
      ),
    ),
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(ToeicFlashcards, null));
