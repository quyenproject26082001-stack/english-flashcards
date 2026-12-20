ALL.push(...addedCards);
for (const card of ALL) {
  const detail = detailsById[card.id];
  card.detail = detail;
  if (detail.level) card.level = detail.level;
  if (detail.context) Object.assign(card, detail.context);
}
const levelNames = {
  "-101": "CEFR · A1",
  "-102": "CEFR · A2",
  "-103": "CEFR · B1",
  "-104": "CEFR · B2",
  "-105": "CEFR · C1",
  "-106": "CEFR · C2",
};
const levelKeys = Object.fromEntries(
  Object.entries(levelNames).map(([key, label]) => [label.slice(-2), Number(key)]),
);
function matchesCategory(card, category) {
  return levelNames[category] ? levelKeys[card.level] === category : inCategory(card, category);
}
const h = React.createElement;
const typedModes = new Set(["quiz", "listen", "reverse"]);
const intervals = [1, 3, 7, 14, 30, 60, 120];
function readSchedule(raw) {
  const result = Object.create(null);
  if (!raw || typeof raw !== "object") return result;
  for (const [id, entry] of Object.entries(raw)) {
    if (!Object.hasOwn(BY_ID, id) || !Array.isArray(entry)) continue;
    const [stage, due] = entry;
    if (
      Number.isInteger(stage) &&
      stage >= 0 &&
      stage <= intervals.length &&
      Number.isSafeInteger(due) &&
      due >= 0 &&
      due <= 8640000000000000
    )
      result[id] = [stage, due];
  }
  return result;
}
function scheduleAfter(previous, correct, now) {
  if (!correct) return [0, now + 600000];
  // Early practice does not advance the same card multiple times.
  if (previous && previous[0] > 0 && previous[1] > now) return previous;
  const stage = Math.min((previous?.[0] || 0) + 1, intervals.length);
  return [stage, now + intervals[stage - 1] * 86400000];
}
function dueCards(schedule, category, now) {
  return Object.keys(schedule)
    .filter((id) => schedule[id][1] <= now && matchesCategory(BY_ID[id], category))
    .sort((a, b) => schedule[a][1] - schedule[b][1]);
}
function reviewTime(due) {
  return new Date(due).toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}
function StudyTools({ schedule, category, start, mixed, loaded, mode }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const timer = setInterval(refresh, 15000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  const { next, count } = useMemo(() => {
    let next = Infinity,
      count = 0;
    for (const [id, [, due]] of Object.entries(schedule)) {
      if (!matchesCategory(BY_ID[id], category)) continue;
      if (due <= now) count++;
      else next = Math.min(next, due);
    }
    return { next, count };
  }, [schedule, category, now]);
  function button(key, title, disabled = false) {
    return h(
      "button",
      {
        type: "button",
        disabled: !loaded || disabled,
        "aria-pressed": mode === key,
        onClick: () => start(key, category, key === "due" ? false : mixed),
      },
      title,
    );
  }
  return h(
    "section",
    { className: "study-tools", "aria-label": "Ôn tập theo nhóm đã chọn" },
    h(
      "div",
      { className: "study-modes" },
      button("due", "Đến hạn · " + count, !count),
      button("listen", "Nghe và gõ"),
      button("reverse", "Việt → Anh"),
    ),
    h(
      "p",
      null,
      count
        ? "Ôn theo thứ tự đến hạn trong nhóm đang chọn."
        : Number.isFinite(next)
          ? "Lượt ôn tiếp theo trong nhóm · " + reviewTime(next)
          : "Đánh giá thẻ để hẹn ôn. Thẻ sai sẽ trở lại sau 10 phút.",
    ),
  );
}
function termOf(card) {
  return card.headword || card.w.replace(/ \([^)]+\)$/, "");
}
function ExercisePrompt({ card, mode, message, onMessage }) {
  if (mode === "listen")
    return h(
      "div",
      { className: "study-prompt" },
      h("p", null, "Nghe và nhập từ hoặc cụm từ tiếng Anh."),
      h("button", { type: "button", onClick: () => speak(termOf(card), onMessage) }, "▶  Nghe phát âm"),
      message && h("p", { role: "status" }, message),
    );
  if (mode === "reverse")
    return h(
      "div",
      { className: "study-prompt" },
      h("p", null, "Nhập từ hoặc cụm từ tiếng Anh trên thẻ."),
      h("strong", null, card.primaryMeaning),
      h(
        "small",
        null,
        "Chữ đầu · " + termOf(card)[0] + "   /   " + termOf(card).trim().split(/\s+/).length + " từ",
      ),
    );
  return h(
    "div",
    { className: "study-prompt" },
    h(
      "p",
      null,
      card.exampleKind === "glossary"
        ? "Nhập từ tiếng Anh theo nghĩa gợi ý."
        : "Điền phần còn thiếu theo ngữ cảnh.",
    ),
    h("strong", null, card.primaryMeaning),
    card.exampleKind !== "glossary" &&
      h("p", null, card.ex.slice(0, card.q[0]), h("b", null, " _____ "), card.ex.slice(card.q[1])),
  );
}
function Pronunciation({ card, onMessage }) {
  function row(accent, ipa) {
    const label = h("b", null, accent);
    const transcription = " /" + ipa + "/";
    if (!onMessage || !window.ToeicAndroid?.speakAccent) {
      return h("div", null, label, transcription);
    }
    return h("button", {
      type: "button",
      onClick: () => {
        try {
          onMessage(window.ToeicAndroid.speakAccent(termOf(card), accent) || "");
        } catch {
          onMessage("Không phát được giọng đọc.");
        }
      },
    }, "▶  ", label, transcription);
  }
  const { uk, us } = card.detail;
  return h(
    "div",
    { className: "study-ipa" },
    row("UK", uk),
    row("US", us),
  );
}
function CardNotes({ card, entry, onMessage, message }) {
  const info = card.detail;
  function list(title, values) {
    if (!values?.length) return null;
    return h(
      "div",
      null,
      h("h3", null, title),
      h(
        "ul",
        null,
        values.map((v, i) => h("li", { key: i }, v)),
      ),
    );
  }
  return h(
    "details",
    { className: "study-notes" },
    h("summary", null, "Tra cứu và lịch ôn"),
    h("h2", null, card.displayWord),
    h(Pronunciation, { card, onMessage }),
    info.auto && h("small", null, "Phiên âm tự động · " + info.auto),
    entry && h("p", null, "Hẹn ôn · " + reviewTime(entry[1])),
    list("Nghĩa khác theo từ điển", info.other),
    list(
      "Từ gần nghĩa theo từng nghĩa",
      info.syn?.map(([terms, sense]) => h("span", null, h("b", null, terms), h("small", null, sense))),
    ),
    list("Từ trái nghĩa", info.ant),
    list("Cùng họ từ", info.family),
    list(
      "Cụm từ và cách dùng",
      info.use?.map(([en, vi]) =>
        h(
          "button",
          { type: "button", onClick: () => speak(en, onMessage) },
          "▶  " + en,
          h("small", null, vi),
        ),
      ),
    ),
    message && h("p", { role: "status" }, message),
    card.exampleKind === "glossary" && h("small", null, "Thẻ này dùng bài ôn nghĩa. Chưa có ví dụ song ngữ."),
    info.level &&
      h("small", null, "Mức tham khảo · " + (/^C/.test(info.level) ? "Octanove 1.0" : "CEFR-J 1.5")),
  );
}
function SourceNotes() {
  const link = (name, href) => h("a", { href, target: "_blank", rel: "noreferrer" }, name);
  return h(
    "section",
    { className: "study-sources" },
    h(
      "p",
      null,
      "Bản mở rộng gồm 12.477 từ đơn và 4.000 cụm từ. Dữ liệu được lọc, ghép và chuẩn hóa tự động từ các nguồn bên dưới. Mức tham khảo áp dụng cho từ và từ loại khớp nguồn. Nghĩa cụ thể có thể khác theo câu.",
    ),
    h(
      "p",
      null,
      link(
        "CEFR-J Wordlist 1.5 và Octanove Vocabulary Profile C1/C2 1.0",
        "https://github.com/openlanguageprofiles/olp-en-cefrj",
      ),
      " · Yukio Tono, Tokyo University of Foreign Studies và Octanove Labs. Dữ liệu Octanove đã điều chỉnh theo CC BY-SA 4.0.",
    ),
    h(
      "p",
      null,
      link("WordNet 3.1", "https://wordnet.princeton.edu/"),
      " · Princeton University. Các quan hệ từ được tổng hợp từ nhiều nghĩa.",
    ),
    h(
      "p",
      null,
      link("IPA Dictionary", "https://github.com/open-dict-data/ipa-dict"),
      " · open-dict-data, ipacards (GPL 3.0), cmudict-ipa (MIT). Phiên âm bổ sung do eSpeak NG tạo. Nút nghe sử dụng giọng tiếng Anh trên thiết bị.",
    ),
    h(
      "p",
      null,
      link("Tatoeba", "https://tatoeba.org/"),
      " qua OPUS (CC BY 2.0). ",
      link("FrequencyWords", "https://github.com/hermitdave/FrequencyWords"),
      " · Hermit Dave (CC BY-SA 4.0), ",
      link("Google 10000 English", "https://github.com/first20hours/google-10000-english"),
      " và tần suất trong TED2020 qua OPUS dùng để chọn lọc. J. Tiedemann, Parallel Data, Tools and Interfaces in OPUS, 2012.",
    ),
    h(
      "details",
      null,
      h("summary", null, "Thông báo bản quyền và giấy phép"),
      h("pre", null, vocabularyNotices),
    ),
  );
}
