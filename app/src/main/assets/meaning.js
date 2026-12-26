// Short contexts are translated as a unit. Keep their labels and translations in sync.
function contextLesson({ contexts, ...lesson }) {
  if (!contexts) return { ...lesson, extended: true };
  const senses = contexts.map(([en, vi]) => ({ en, vi, phrase: en, meaning: vi }));
  return {
    ...lesson,
    senses,
    extended: true,
    short: true,
    tip: `So sánh “${senses[0].en}” (${senses[0].vi}) với “${senses[1].en}” (${senses[1].vi}). Che phần tiếng Việt rồi thử đoán lại từ những từ đi kèm.`,
  };
}

const allMeaningLessons = [...meaningLessons, ...meaningContexts.map(contextLesson)];
const meaningsByTerm = new Map(allMeaningLessons.map((lesson) => [lesson.term, lesson]));
const MEANING_PAGE_SIZE = 60;

function MeaningExample({ sense }) {
  const start = sense.en.indexOf(sense.phrase);
  return h(
    "p",
    { lang: "en" },
    sense.en.slice(0, start),
    h("mark", null, sense.phrase),
    sense.en.slice(start + sense.phrase.length),
  );
}

function ContextQuiz({ lesson, hear, close }) {
  const [questions, setQuestions] = useState(makeRound);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  function makeRound() {
    return shuffle(lesson.senses).map((sense) => ({ sense, choices: shuffle(lesson.senses) }));
  }
  const total = questions.length;
  const score = answers.filter((choice, i) => choice === questions[i].sense).length;
  if (index === total) {
    return h(
      "section",
      { className: "meaning-quiz" },
      h("h3", { role: "status" }, lesson.term + " · Đúng " + score + "/" + total),
      questions.map(
        ({ sense }, i) =>
          answers[i] !== sense &&
          h(
            "div",
            { key: sense.meaning, className: "meaning-branch" },
            h("strong", null, sense.phrase + " → " + sense.meaning),
            !lesson.short && h("p", null, sense.vi),
          ),
      ),
      gmButton(
        "Luyện lại",
        () => {
          setQuestions(makeRound());
          setAnswers([]);
          setIndex(0);
        },
        "strong wide",
      ),
      gmButton("Xem sơ đồ nghĩa", close, "wide"),
    );
  }
  const { sense, choices } = questions[index];
  const selected = answers[index];
  const clue = new RegExp("\\b" + lesson.term + "\\b", "i").exec(sense.en);
  return h(
    "section",
    { className: "meaning-quiz" },
    h(
      "div",
      { className: "meaning-row" },
      h("strong", null, "Câu " + (index + 1) + "/" + total),
      gmButton("Dừng luyện", close, "link"),
    ),
    gmMeter(answers.length, total),
    selected
      ? h(MeaningExample, { sense })
      : h(
          "p",
          { lang: "en" },
          sense.en.slice(0, clue.index),
          h("mark", null, clue[0]),
          sense.en.slice(clue.index + clue[0].length),
        ),
    hear(sense.en),
    h(
      "small",
      null,
      lesson.short
        ? "Chọn bản dịch phù hợp với cả cụm hoặc câu."
        : "Chọn nghĩa của từ hoặc cụm có “" + lesson.term + "” trong câu này.",
    ),
    choices.map((choice) => {
      let style = "wide";
      if (selected && choice === sense) style += " meaning-correct";
      else if (choice === selected) style += " meaning-wrong";
      return gmButton(choice.meaning, () => setAnswers([...answers, choice]), style, {
        key: choice.meaning,
        disabled: !!selected,
      });
    }),
    selected &&
      h(
        "div",
        { role: "status", className: "meaning-feedback" },
        h("b", null, (selected === sense ? "Đúng rồi! " : "Đáp án đúng · ") + sense.meaning),
        !lesson.short && h("p", null, sense.vi),
        !lesson.short && h("small", null, "Dấu hiệu · " + sense.phrase),
        sense.bridge && h("p", null, sense.bridge),
        gmButton(
          index + 1 === total ? "Xem kết quả" : "Câu tiếp theo →",
          () => {
            stopSpeaking();
            setIndex(index + 1);
          },
          "wide strong",
        ),
      ),
  );
}

function MeaningLesson({ lesson }) {
  const [practising, setPractising] = useState(false);
  const [message, setMessage] = useState("");
  const hear = (line) =>
    gmButton(lesson.short ? "▶ Nghe" : "▶ Nghe câu", () => speak(line, setMessage), "link");
  function changeView(quiz) {
    stopSpeaking();
    setMessage("");
    setPractising(quiz);
  }
  return h(
    "div",
    { className: "meaning-content" },
    practising
      ? h(ContextQuiz, { lesson, hear, close: () => changeView(false) })
      : h(
          React.Fragment,
          null,
          h(
            "div",
            { className: "meaning-root" },
            h("strong", { lang: "en" }, lesson.term),
            lesson.short && h("small", null, " · Gợi ý liên tưởng"),
            h("p", null, lesson.core),
          ),
          gmButton("Đoán nghĩa theo ngữ cảnh · 4 câu", () => changeView(true), "strong wide"),
          h(
            "div",
            { className: "meaning-tree" },
            lesson.senses.map((sense) =>
              h(
                "div",
                { className: "meaning-branch", key: sense.meaning },
                h("b", null, sense.meaning),
                sense.bridge && h("small", null, sense.bridge),
                h(MeaningExample, { sense }),
                !lesson.short && h("small", null, sense.vi),
                hear(sense.en),
              ),
            ),
          ),
          h("h3", null, "Mẹo ghi nhớ"),
          h("p", null, lesson.tip),
          h("h3", null, lesson.extended ? "Từ và cụm liên quan" : "Cùng họ từ"),
          lesson.family.map((entry) => h("p", { key: entry }, entry)),
          h("h3", null, lesson.extended ? "Dạng từ liên quan trong lịch sử" : "Nguồn gốc"),
          h("p", null, lesson.origin),
          h(
            "small",
            null,
            lesson.extended
              ? "Tham khảo Etymological Wordnet, Wiktionary (CC BY-SA 3.0) và Etymonline. Các nghĩa có thể khác nguồn gốc. Ví dụ có biên tập từ FVDP của Hồ Ngọc Đức và bộ thẻ."
              : "Nguồn từ nguyên · Etymonline, mục “" +
                  lesson.term +
                  "”. Sơ đồ trên là cách liên tưởng để học.",
          ),
        ),
    message && h("small", { role: "status" }, message),
  );
}

function MeaningPanel({ card }) {
  const [expanded, setExpanded] = useState(false);
  const lesson = meaningsByTerm.get(termOf(card).toLowerCase());
  if (!lesson) return null;
  return h(
    "div",
    { className: "gm meaning-panel" },
    gmButton(
      "Hiểu bản chất từ · " + lesson.term,
      () => {
        if (expanded) stopSpeaking();
        setExpanded(!expanded);
      },
      "wide",
      { "aria-expanded": expanded },
    ),
    expanded && h(MeaningLesson, { lesson, key: lesson.term }),
  );
}

function MeaningLibrary({ openCard }) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState("");
  const [lesson, select] = useState(null);
  const [limit, setLimit] = useState(MEANING_PAGE_SIZE);
  const index = useMemo(() => {
    if (!expanded) return [];
    return allMeaningLessons.map((entry) => ({
      entry,
      text: searchText([entry.term, ...entry.senses.flatMap((s) => [s.meaning, s.phrase])].join(" ")),
    }));
  }, [expanded]);
  const results = useMemo(() => {
    const key = searchText(query);
    if (!key) return allMeaningLessons;
    const exact = meaningsByTerm.get(key);
    const matches = index
      .filter(({ entry, text }) => entry !== exact && matchesSearch(text, key))
      .map(({ entry }) => entry);
    if (exact) matches.unshift(exact);
    return matches;
  }, [index, query]);
  return h(
    "section",
    { className: "gm meaning-panel" },
    gmButton(
      "Từ đa nghĩa · " + meaningsByTerm.size + " từ",
      () => {
        if (expanded) stopSpeaking();
        setExpanded(!expanded);
        select(null);
      },
      "wide",
      { "aria-expanded": expanded },
    ),
    expanded &&
      (lesson
        ? h(
            React.Fragment,
            null,
            h(
              "div",
              { className: "meaning-row" },
              gmButton(
                "← Danh sách",
                () => {
                  stopSpeaking();
                  select(null);
                },
                "link",
              ),
              gmButton(
                "Mở thẻ gốc",
                () => {
                  setExpanded(false);
                  select(null);
                  stopSpeaking();
                  openCard(grammarLexicon.get(lesson.term).id);
                },
                "link",
              ),
            ),
            h(MeaningLesson, { lesson, key: lesson.term }),
          )
        : h(
            React.Fragment,
            null,
            h("input", {
              type: "search",
              value: query,
              placeholder: "Tìm từ, cụm từ hoặc nghĩa tiếng Việt",
              "aria-label": "Tìm từ đa nghĩa",
              onChange: (event) => {
                setQuery(event.target.value);
                setLimit(MEANING_PAGE_SIZE);
              },
            }),
            results.length
              ? h(
                  "div",
                  { className: "meaning-grid", key: query },
                  results
                    .slice(0, limit)
                    .map((entry) => gmButton(entry.term, () => select(entry), "", { key: entry.term })),
                  limit < results.length &&
                    gmButton(
                      "Xem thêm từ · " + limit + "/" + results.length,
                      () => setLimit(limit + MEANING_PAGE_SIZE),
                      "link meaning-more",
                    ),
                )
              : h("small", null, "Chưa có từ phù hợp trong bộ này."),
          )),
  );
}
