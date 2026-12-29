// Catalog entries only reference original IDs. Ratings, review dates and scores stay on the card.
const Vocab = (() => {
  const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const { names, encoded } = WordGroups;
  const lists = [levels, names].map((labels, path) =>
    labels.map((label, index) => ({ path, label, index, ids: [], groups: [], estimated: 0 })),
  );
  const groups = new Map(),
    places = new Map();
  if (encoded.length !== ALL.length * 2) throw Error("Vocab map length");
  ALL.forEach((card, i) => {
    const level = Number(encoded[2 * i]),
      topic = encoded.charCodeAt(2 * i + 1) - 65;
    const p = { level: levels[level], topic: names[topic], estimated: !card.level, units: [] };
    if (!p.topic || !p.level || (card.level && card.level !== p.level))
      throw Error("Invalid vocabulary index at " + i);
    places.set(card.id, p);
    [level, topic].forEach((index, path) => {
      const list = lists[path][index];
      list.ids.push(card.id);
      if (p.estimated) list.estimated++;
    });
  });
  for (const path of lists)
    for (const list of path) {
      // Stable ordering across restarts. Within a topic, start with easier material.
      if (list.path)
        list.ids.sort((a, b) => levels.indexOf(places.get(a).level) - levels.indexOf(places.get(b).level));
      for (let i = 0; i < list.ids.length; i += 20) {
        const unit = i / 20 + 1;
        const key = 100000 + list.path * 100000 + list.index * 2000 + unit;
        const group = {
          key,
          list,
          unit,
          ids: list.ids.slice(i, i + 20),
          name: list.label + " · Nhóm " + unit,
        };
        list.groups.push(group);
        groups.set(key, group);
        for (const id of group.ids) places.get(id).units[list.path] = key;
      }
    }
  return { lists, groups, places, first: lists[0][0].groups[0], at: (card) => places.get(card.id) };
})();
function WordLookup({ openCard }) {
  const [query, setQuery] = useState("");
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState("");
  const [limit, setLimit] = useState(20);
  const results = useMemo(() => searchCards(query), [query]);
  function changeQuery(value) {
    if (preview) stopSpeaking();
    setPreview(null);
    setMessage("");
    setLimit(20);
    setQuery(value);
  }
  return h(
    "section",
    { className: "vc vc-lookup", role: "search", "aria-label": "Tra nhanh từ vựng" },
    h("div", { className: "vc-head" },
      h("input", {
        type: "search",
        value: query,
        placeholder: "Tìm từ hoặc nghĩa tiếng Việt",
        "aria-label": "Tra nhanh trong 25.000 thẻ",
        autoComplete: "off",
        autoCapitalize: "none",
        spellCheck: false,
        onChange: (e) => changeQuery(e.target.value),
      }),
      query && gmButton("Đóng", () => changeQuery(""), "vc-back"),
    ),
    preview
      ? h("div", { className: "vc-panel vc-preview" },
          h("div", { className: "vc-head" },
            gmButton("← Kết quả", () => {
              stopSpeaking();
              setMessage("");
              setPreview(null);
            }, "vc-back"),
            gmButton("Mở thẻ gốc", () => {
              changeQuery("");
              openCard(preview.id);
            }, "vc-back"),
          ),
          h("strong", { lang: "en" }, preview.displayWord),
          h("div", null, preview.m),
          h(Pronunciation, { card: preview, onMessage: setMessage }),
          message && h("small", { role: "status" }, message),
          preview.exampleKind !== "glossary" && h(React.Fragment, null,
            h("div", { lang: "en" }, preview.ex),
            h("p", null, preview.exVi),
          ),
        )
      : !!query.trim() && h("div", { className: "vc-panel" },
          h("p", { role: "status" }, results.length
            ? results.length + " thẻ khớp · Chọn từ để xem nhanh"
            : "Không tìm thấy từ. Thử cách viết khác hoặc nhập nghĩa tiếng Việt."),
          h("div", { className: "vc-scroll", key: query },
            results.slice(0, limit).map((card) =>
              gmButton(h(React.Fragment, null,
                h("strong", { lang: "en" }, termOf(card)),
                h("span", null, Vocab.at(card).level + " · " + card.primaryMeaning),
              ), () => setPreview(card), "", { key: card.id }),
            ),
            limit < results.length && gmButton("Xem thêm kết quả", () => setLimit(limit + 20), "vc-back"),
          ),
        ),
  );
}
function VocabPicker({
  schedule,
  now,
  cat,
  res,
  open,
  toggle,
  query,
  search,
  results,
  choose,
  view,
  setView,
  openCard,
  currentId,
}) {
  const h = React.createElement;
  const [inside, show] = useState(null);
  const active = Vocab.groups.get(cat);
  const group = inside?.path === view ? inside : null;
  const side = Vocab.lists[view];
  const matched = (s) => matchesSearch(searchText(s), query);
  const progress = (list) => list.ids.reduce((n, id) => n + (res[id] === "r" ? 1 : 0), 0);
  function switchTo(path) {
    setView(path);
    search("");
    show(null);
    toggle(true);
  }
  function button(label, click, key, style = "") {
    return h("button", { key, type: "button", className: style, onClick: click }, label);
  }
  function trail(id) {
    return Vocab.at(BY_ID[id])
      .units.map((k) => Vocab.groups.get(k).name)
      .join("  /  ");
  }
  const current = currentId && Vocab.groups.get(Vocab.places.get(currentId).units[view]);
  return h(
    "section",
    { className: "vc", "aria-label": "Hai cách học từ vựng" },
    h(
      "div",
      { className: "vc-tabs" },
      ["Theo cấp độ", "Theo chủ đề"].map((name, i) =>
        h(
          "button",
          { key: i, type: "button", "aria-pressed": view === i, onClick: () => switchTo(i) },
          h("strong", null, name),
          h("span", null, "25.000 thẻ"),
        ),
      ),
    ),
    !open &&
      button(
        "Chọn " + (view ? "chủ đề" : "cấp độ") + " và nhóm 20 thẻ  ▾",
        () => switchTo(view),
        "pick",
        "vc-open",
      ),
    open &&
      h(
        "div",
        { className: "vc-panel" },
        h(
          "div",
          { className: "vc-head" },
          button(
            group ? "← " + (view ? "Chủ đề" : "Cấp độ") : view ? "Chủ đề" : "A1 – C2",
            () => {
              show(null);
              search("");
            },
            "go",
            "vc-back",
          ),
          button("Đóng ×", () => toggle(false), "close", "vc-back"),
        ),
        h("input", {
          type: "search",
          placeholder: "Tìm từ, nghĩa hoặc " + (view ? "chủ đề" : "cấp độ"),
          value: query,
          onChange: (e) => {
            search(e.target.value);
            show(null);
          },
          "aria-label": "Tìm trong 25.000 thẻ",
        }),
        group
          ? h(
              "div",
              null,
              h("h3", null, group.label + " · " + group.ids.length + " thẻ"),
              h("p", null, progress(group) + " đã nhớ · " + group.groups.length + " nhóm"),
              h(
                "div",
                { className: "vc-grid", key: group.label },
                group.groups.map((g) => {
                  const n = progress(g);
                  const dates = g.ids.map((id) => schedule[id]?.[1]).filter(Number.isFinite);
                  const due = dates.filter((date) => date <= now).length;
                  return button(
                    h(
                      React.Fragment,
                      null,
                      h("strong", null, "Nhóm " + g.unit),
                      h("span", null, n + "/" + g.ids.length + " đã nhớ"),
                      h("progress", { max: g.ids.length, value: n, "aria-hidden": true }),
                      dates.length > 0 && h("small", { className: due ? "vc-due" : "" },
                        due ? due + " từ đến hạn" : "Ôn " + reviewTime(Math.min(...dates))),
                      h(
                        "small",
                        null,
                        termOf(BY_ID[g.ids[0]]) + " … " + termOf(BY_ID[g.ids[g.ids.length - 1]]),
                      ),
                    ),
                    () => choose(g.key),
                    g.key,
                    g.key === active?.key ? "vc-active" : n === g.ids.length ? "vc-done" : "",
                  );
                }),
              ),
            )
          : h(
              React.Fragment,
              null,
              h(
                "p",
                null,
                view
                  ? "Mỗi thẻ thuộc một chủ đề chính. Một số từ nhiều nghĩa được xếp tự động."
                  : "16.277 thẻ có mức ước tính theo tần suất và từ gốc. Mức này chỉ để sắp xếp bài học.",
              ),
              current &&
                !query &&
                button("Thẻ đang học → " + current.name, () => openCard(currentId), "jump", "vc-jump"),
              h(
                "div",
                { className: "vc-scroll", key: view + "-" + query },
                side
                  .filter((list) => matched(list.label))
                  .map((list) =>
                    button(
                      h(
                        React.Fragment,
                        null,
                        h("strong", null, list.label),
                        h(
                          "span",
                          null,
                          progress(list) +
                            "/" +
                            list.ids.length +
                            " đã nhớ · " +
                            list.groups.length +
                            " nhóm",
                        ),
                        h("progress", { max: list.ids.length, value: progress(list) }),
                      ),
                      () => {
                        show(list);
                        search("");
                      },
                      list.index,
                    ),
                  ),
                !!query.trim() &&
                  h(
                    "p",
                    null,
                    results.length + " thẻ khớp" + (results.length > 30 ? " · hiện 30 thẻ đầu" : ""),
                  ),
                results
                  .slice(0, 30)
                  .map((card) =>
                    button(
                      h(
                        React.Fragment,
                        null,
                        h("strong", null, termOf(card) + " · " + card.primaryMeaning),
                        h("span", null, trail(card.id) + (Vocab.at(card).estimated ? " · mức ước tính" : "")),
                      ),
                      () => openCard(card.id),
                      card.id,
                    ),
                  ),
              ),
            ),
      ),
    currentId && h("p", { className: "vc-location" }, trail(currentId)),
  );
}
