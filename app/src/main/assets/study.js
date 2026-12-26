ALL.push(...addedCards);
for (const card of ALL) {
  const detail = detailsById[card.id];
  card.detail = detail;
  if (detail.level) card.level = detail.level;
  if (detail.context) Object.assign(card, detail.context);
  refine(card);
}
const levelNames = {
  "-110": "TOEIC nâng cao · Công sở & giao dịch",
  "-101": "CEFR · A1",
  "-102": "CEFR · A2",
  "-103": "CEFR · B1",
  "-104": "CEFR · B2",
  "-105": "CEFR · C1",
  "-106": "CEFR · C2",
};
const levelKeys = Object.fromEntries(
  Object.entries(levelNames)
    .filter(([key]) => key !== "-110")
    .map(([key, label]) => [label.slice(-2), Number(key)]),
);
function matchesCategory(card, category) {
  if(category>=100000)return Vocab.at(card).units.includes(category);
  if (category === -110) return card.toeic;
  return levelNames[category] ? levelKeys[card.level] === category : inCategory(card, category);
}
const h = React.createElement;
const typedModes = new Set(["quiz", "listen", "reverse", "dictation", "test"]);

function readSchedule(raw) {
  const result = Object.create(null);
  if (!raw || typeof raw !== "object") return result;
  for (const [id, entry] of Object.entries(raw)) {
    if (!Object.hasOwn(BY_ID, id) || !Array.isArray(entry)) continue;
    const [stage, due] = entry;
    if (
      Number.isInteger(stage) &&
      stage >= 0 &&
      stage < milestones.length &&
      Number.isSafeInteger(due) &&
      due >= 0 &&
      due <= 8640000000000000
    ) {
      const first = entry[2];
      const initialCheck =
        stage === 0 && Number.isSafeInteger(first) && first >= 0 && [300000, 600000].includes(due - first);
      result[id] = initialCheck ? [stage, due, first] : [stage, due];
    }
  }
  return result;
}
// Milestones measured from the first rating when reviews happen on time.
const milestones = [0, 1, 3, 7, 21, 45, 90, 180];
const dayMs = 86400000;
function scheduleAfter(previous, correct, now, rating = "normal", isNew = !previous) {
  if (!correct) return [0, now + 600000];
  const [stage, due, first] = previous || [0, 0];
  if (due > now && (stage > 0 || first !== undefined)) return previous;
  if (isNew && rating !== "easy") {
    return [0, now + (rating === "hard" ? 300000 : 600000), now];
  }
  const last = milestones.length - 1;
  // A hard answer repeats the current stage. An easy one skips the next check.
  const advance = rating === "easy" && previous ? 2 : 1;
  const next = Math.min(stage + advance, last);
  const gap = stage === last ? 180 : milestones[next] - milestones[stage];
  const delay = gap * dayMs - (first === undefined ? 0 : due - first);
  if (rating === "hard") return [stage, now + Math.round(delay / 2)];
  return [next, now + delay];
}
const dailyGoal = 20;
function studyDate(time) {
  const date = new Date(time);
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
function readDaily(raw) {
  const days = {};
  for (const [key, row] of Object.entries(raw || {})) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || studyDate(key + "T12:00:00") !== key) continue;
    if (!Array.isArray(row?.fresh) || !Array.isArray(row.reviewed)) continue;
    const used = new Set();
    const unique = (ids) =>
      ids.filter((id) => {
        if (typeof id !== "string" || !Object.hasOwn(BY_ID, id) || used.has(id)) return false;
        used.add(id);
        return true;
      });
    const fresh = unique(row.fresh);
    const reviewed = unique(row.reviewed);
    const { attempts, correct, seconds } = row;
    if (!used.size || ![attempts, correct, seconds].every((n) => Number.isSafeInteger(n) && n >= 0)) continue;
    if (attempts < used.size || correct > attempts) continue;
    days[key] = { fresh, reviewed, attempts, correct, seconds };
  }
  return days;
}
function recordDay(days, key, id, isNew, ok, seconds) {
  const row = days[key] || { fresh: [], reviewed: [], attempts: 0, correct: 0, seconds: 0 };
  const updated = {
    ...row,
    attempts: row.attempts + 1,
    correct: row.correct + Number(ok),
    seconds: row.seconds + seconds,
  };
  if (!row.fresh.includes(id) && !row.reviewed.includes(id)) {
    const field = isNew ? "fresh" : "reviewed";
    updated[field] = [...row[field], id];
  }
  return { ...days, [key]: updated };
}
function studyStreak(days, today) {
  const cursor = new Date(today + "T12:00:00");
  if (!days[today]) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  while (days[studyDate(cursor)]) {
    count++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}
function StudyCalendar({ days, today, openCard }) {
  const [selected, select] = useState(today);
  const date = new Date(selected + "T12:00:00");
  const year = date.getFullYear(),
    month = date.getMonth();
  const first = new Date(year, month, 1);
  const length = new Date(year, month + 1, 0).getDate();
  const row = days[selected];
  const entries = (label, ids) =>
    ids.length > 0 &&
    h(
      "details",
      null,
      h("summary", null, label + " · " + ids.length),
      h(
        "div",
        { className: "memory-words" },
        ids.map((id) =>
          h(
            "button",
            {
              key: id,
              onClick: (event) => {
                event.currentTarget.closest(".memory > details").open = false;
                openCard(id);
              },
            },
            termOf(BY_ID[id]),
          ),
        ),
      ),
    );
  const changeMonth = (step) => select(studyDate(new Date(year, month + step, 1)));
  return h(
    "div",
    { className: "memory-month" },
    h(
      "div",
      { className: "memory-row" },
      h("button", { "aria-label": "Tháng trước", onClick: () => changeMonth(-1) }, "‹"),
      h("strong", null, "Tháng " + (month + 1) + " / " + year),
      h(
        "button",
        {
          "aria-label": "Tháng sau",
          disabled: selected.slice(0, 7) >= today.slice(0, 7),
          onClick: () => changeMonth(1),
        },
        "›",
      ),
    ),
    h(
      "div",
      { className: "memory-grid" },
      ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((label) => h("span", { key: label }, label)),
      Array.from({ length }, (_, i) => {
        const key = studyDate(new Date(year, month, i + 1));
        const activity = days[key];
        return h(
          "button",
          {
            key,
            disabled: key > today,
            "aria-pressed": key === selected,
            "aria-label":
              key +
              (activity ? ", " + activity.fresh.length + " mới, " + activity.reviewed.length + " ôn" : ""),
            style: i === 0 ? { gridColumnStart: ((first.getDay() + 6) % 7) + 1 } : undefined,
            className: !activity ? "" : activity.fresh.length >= dailyGoal ? "goal" : "studied",
            onClick: () => select(key),
          },
          i + 1,
        );
      }),
    ),
    h("p", null, "Vàng · Có học　 Xanh · Đủ " + dailyGoal + " từ mới"),
    h("strong", null, date.toLocaleDateString("vi-VN")),
    row
      ? h(
          React.Fragment,
          null,
          h(
            "p",
            null,
            row.correct +
              "/" +
              row.attempts +
              " lượt đúng · " +
              Math.round((row.correct * 100) / row.attempts) +
              "% · " +
              Math.floor(row.seconds / 60) +
              " phút " +
              (row.seconds % 60) +
              " giây (ước tính)",
          ),
          entries("Từ mới", row.fresh),
          entries("Ôn lại", row.reviewed),
        )
      : h("p", null, "Chưa có dữ liệu cho ngày này."),
  );
}
function DailyStudy({ days, now, schedule, start, openCard, view, unit, scores, res }) {
  const today = studyDate(now);
  const row = days[today];
  const fresh = row?.fresh.length || 0;
  const due = useMemo(
    () => Object.values(schedule).filter((entry) => entry[1] <= now).length,
    [schedule, now],
  );
  const next = useMemo(() => {
    if (fresh >= dailyGoal) return null;
    const groups = Vocab.lists[view].flatMap((list) => list.groups);
    const index = Math.max(0, groups.indexOf(unit));
    for (let offset = 0; offset < groups.length; offset++) {
      const group = groups[(index + offset) % groups.length];
      const ids = group.ids.filter((id) => !res[id] && !scores[id] && !schedule[id]);
      if (ids.length) return { group, ids: ids.slice(0, dailyGoal - fresh) };
    }
  }, [view, unit, res, scores, schedule, fresh]);
  return h(
    "section",
    { className: "memory" },
    h(
      "details",
      null,
      h(
        "summary",
        null,
        "Hôm nay · " + fresh + "/" + dailyGoal + " từ mới · " + (row?.reviewed.length || 0) + " đã ôn",
        h("span", null, "Chuỗi " + studyStreak(days, today) + " ngày · Xem lịch"),
      ),
      h(StudyCalendar, { key: today, days, today, openCard }),
    ),
    h(
      "div",
      { className: "memory-actions" },
      h("button", { disabled: !due, onClick: () => start("due", -1, false) }, "Ôn mọi nhóm · " + due),
      h(
        "button",
        { disabled: !next, onClick: () => start("all", next.group.key, false, next.ids) },
        fresh >= dailyGoal ? "Đã đạt mục tiêu" : next ? "Học " + next.ids.length + " từ mới" : "Đã học hết",
      ),
    ),
  );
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
function useReviewClock() {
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
  return now;
}
function StudyTools({ schedule, category, start, mixed, loaded, mode, scores, res, now }) {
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
    h(LearningPanel, { category, start, scores, schedule, res, loaded, mode, now }),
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
  if (mode === "listen" || mode === "dictation")
    return h(
      "div",
      { className: "study-prompt" },
      h(
        "p",
        null,
        mode === "dictation"
          ? "Nghe và gõ cả câu. Có thể bỏ dấu câu và chữ hoa."
          : "Nghe và nhập từ hoặc cụm từ tiếng Anh.",
      ),
      h(
        "button",
        { type: "button", onClick: () => speak(mode === "dictation" ? card.ex : termOf(card), onMessage) },
        mode === "dictation" ? "▶  Nghe câu" : "▶  Nghe phát âm",
      ),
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
    const transcription = " /" + ipa + "/" + (card.detail.auto?.includes(accent) ? " · tự động" : "");
    if (!onMessage || !window.ToeicAndroid?.speakAccent) {
      return h("div", null, label, transcription);
    }
    return h(
      "button",
      {
        type: "button",
        onClick: () => {
          try {
            onMessage(window.ToeicAndroid.speakAccent(termOf(card), accent) || "");
          } catch {
            onMessage("Không phát được giọng đọc.");
          }
        },
      },
      "▶  ",
      label,
      transcription,
    );
  }
  const { uk, us } = card.detail;
  return h("div", { className: "study-ipa" }, row("UK", uk), row("US", us));
}
function CardNotes({ card, entry, score, onMessage, message, openLesson }) {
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
    h("summary", null, "Tra cứu · " + mastery(score, entry)),
    score && h("p", null, score[0] + " đúng · " + score[1] + " sai · " + score[2] + " đúng liên tiếp"),
    entry && h("small", null, "Bậc ôn " + entry[0] + " / " + (milestones.length - 1)),
    h(RelatedLessons, { card, openLesson }),
    info.tip && h("p", { className: "coach-tip" }, info.tip),
    h("h2", null, card.displayWord),
    h(Pronunciation, { card, onMessage }),
    !card.level && h("small",null,Vocab.at(card).level+" · ước tính theo tần suất và từ gốc"),
    card.level &&
      h(
        "small",
        null,
        (card.legacyLevel
          ? "Mức từ bộ gốc, chưa khớp danh sách đối chiếu"
          : /^C/.test(card.level)
            ? "Octanove 1.0"
            : "CEFR-J 1.5") +
          " · " +
          card.level +
          (card.ratedPos ? " (" + card.ratedPos + ")" : ""),
      ),
    entry && h("p", null, "Hẹn ôn · " + reviewTime(entry[1])),
    h("small", null, "Các mục từ điển có thể thuộc nghĩa hoặc từ loại khác với câu đang học."),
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
    card.exampleSource === "v3" && h("small", null, "Ví dụ biên soạn cho bản 3.0"),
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
      "Bản mở rộng gồm 12.477 từ đơn và 4.000 cụm từ. Dữ liệu được lọc, ghép và chuẩn hóa tự động từ các nguồn bên dưới. Bài 20 câu chỉ dùng thẻ khớp từ và từ loại trong danh sách đối chiếu. Tên nhóm cũ vẫn được giữ để tìm lại bài. Nghĩa cụ thể có thể khác theo câu. Lịch sử từ phiên bản cũ chỉ có tối đa 300 lượt để tính thống kê ban đầu.",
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
