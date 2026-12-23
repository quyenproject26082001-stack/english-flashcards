// Refinements are keyed by the original card ID. Keep the shipped v2 files intact.
const toeicGroups = new Set([17, 21, 22, 23, 24, 25, 26, 27, 31, 32, 34]);
const workplaceTerms = new Set(
  "meticulous grievance fruition superfluous disseminate counterproductive painstaking jargon unequivocally attrition hamper ostensibly centralized embed fabricate".split(
    " ",
  ),
);
const pronunciationEdits = {
  employee: ["ɪmˈplɔɪ.iː", "ɪmˈplɔɪ.iː"],
  employer: ["ɪmˈplɔɪ.ə", "ɪmˈplɔɪ.ɚ"],
  staff: ["stɑːf", "stæf"],
  resign: ["rɪˈzaɪn", "rɪˈzaɪn"],
  transfer: ["trænsˈfɜː", "trænsˈfɝː"],
  meticulous: ["məˈtɪk.jə.ləs", "məˈtɪk.jə.ləs"],
  mercenary: ["ˈmɜː.sən.ər.i", "ˈmɝː.sə.ner.i"],
  plume: ["pluːm", "pluːm"],
  verbatim: ["vɜːˈbeɪ.tɪm", "vɝːˈbeɪ.t̬əm"],
};
const wordNotes = {
  meticulous: {
    syn: [["thorough, painstaking", "paying close attention to every detail"]],
    ant: ["careless", "sloppy"],
    family: ["meticulously", "meticulousness"],
    use: [
      ["meticulous planning", "việc lập kế hoạch tỉ mỉ"],
      ["meticulous attention to detail", "sự chú ý kỹ lưỡng đến từng chi tiết"],
    ],
    tip: "Careful nhấn mạnh sự cẩn thận. Meticulous nhấn mạnh cả những chi tiết nhỏ.",
  },
  mercenary: {
    other: ["Tính từ · vụ lợi, vì tiền"],
    use: [["mercenary motives", "động cơ vụ lợi (tính từ)"]],
  },
  plume: { other: ["cột khói, hơi nước"], use: [["a plume of smoke", "một cột khói"]] },
  verbatim: {
    other: ["Trạng từ · nguyên văn"],
    use: [["quote someone verbatim", "trích nguyên văn lời ai đó"]],
  },
  resign: { tip: "Resign là từ chức. Re-sign là ký lại, với âm /s/ thay cho /z/." },
  assure: {
    tip: "Assure someone that … là cam đoan với ai. Ensure là bảo đảm điều gì xảy ra. Insure dùng khi mua bảo hiểm.",
  },
  stationary: { tip: "Stationary là đứng yên. Stationery là văn phòng phẩm." },
  personnel: { tip: "Personnel chỉ nhân sự, còn personal là tính từ chỉ điều thuộc về cá nhân." },
  compliment: { tip: "A compliment là lời khen. A complement là thứ bổ sung để tạo thành một tổng thể." },
  adopt: {
    tip: "Adopt a policy là thông qua chính sách. Adapt a policy là điều chỉnh chính sách cho phù hợp.",
  },
  imminent: { tip: "Imminent là sắp xảy ra. Eminent chỉ người nổi tiếng, xuất chúng." },
  continual: { tip: "Continual diễn tả sự lặp lại nhiều lần. Continuous nhấn mạnh tính không gián đoạn." },
  respectively: { tip: "Respectively là lần lượt theo thứ tự đã nêu. Respectfully là một cách kính trọng." },
  hardly: { tip: "Hardly là hầu như không. Work hard là làm việc chăm chỉ." },
  lately: { tip: "Lately là gần đây. Arrive late là đến muộn." },
  beside: { tip: "Beside nghĩa là bên cạnh. Besides có thể có nghĩa là ngoài ra hoặc ngoài … ra." },
  loose: { tip: "Loose là tính từ chỉ trạng thái lỏng. Lose là động từ chỉ việc mất hoặc thua." },
  reimbursement: {
    use: [
      ["claim reimbursement for travel expenses", "yêu cầu hoàn lại chi phí đi lại"],
      ["submit a reimbursement request", "nộp đề nghị hoàn chi phí"],
    ],
  },
  tentative: {
    use: [
      ["a tentative schedule", "lịch trình dự kiến"],
      ["a tentative agreement", "thỏa thuận sơ bộ"],
    ],
  },
  grievance: {
    use: [
      ["file a grievance", "nộp đơn khiếu nại"],
      ["resolve a grievance", "giải quyết khiếu nại"],
    ],
  },
  attrition: {
    use: [
      ["staff attrition", "sự hao hụt nhân sự"],
      ["attrition rate", "tỷ lệ hao hụt"],
    ],
  },
  hamper: {
    syn: [["hinder, impede", "make progress more difficult"]],
    ant: ["facilitate"],
    use: [["hamper recovery", "cản trở quá trình phục hồi"]],
  },
  disseminate: {
    family: ["dissemination"],
    syn: [["circulate, spread", "share information widely"]],
    use: [["disseminate information", "phổ biến thông tin"]],
  },
};
function refine(card) {
  const patch = alignment[card.id],
    info = card.detail;
  if (patch) {
    const { moreUse, excluded, ...fields } = patch;
    Object.assign(card, fields);
    if (fields.m) {
      delete card.meanings;
      card.meaningSource = "v3";
      delete card.meaningReview;
    }
    if (excluded) info.use = info.use?.filter(([en]) => en !== excluded);
    if (moreUse) info.use = [...moreUse, ...(info.use || [])];
  }
  const term = termOf(card);
  if (card.id === "plus:wizard")
    card.m = card.primaryMeaning = card.exVi = "tuyệt vời, tài tình (cách nói cũ ở Anh)";
  if (Object.hasOwn(pronunciationEdits, term)) {
    [info.uk, info.us] = pronunciationEdits[term];
    delete info.auto;
  }
  if (Object.hasOwn(wordNotes, term)) Object.assign(info, wordNotes[term]);
  if (info.use)
    info.use = info.use.filter(([en]) => en !== card.ex && !/\b(pth|sth|sb|smb|smth)\b/i.test(en));
  card.toeic = toeicGroups.has(card.cat) || workplaceTerms.has(term);
  card.dictation =
    card.exampleKind !== "glossary" &&
    /^[A-Z][A-Za-z ,’'-]+[.!?]$/.test(card.ex) &&
    card.ex.split(/\s+/).length >= 4 &&
    card.ex.length <= 110;
}
function bump(previous = [0, 0, 0], ok) {
  const [wins, misses, streak] = previous;
  return ok ? [wins + 1, misses, streak + 1] : [wins, misses + 1, 0];
}
function readScores(data) {
  const out = Object.create(null);
  if (data.scores && typeof data.scores === "object") {
    for (const [id, row] of Object.entries(data.scores)) {
      if (
        Object.hasOwn(BY_ID, id) &&
        Array.isArray(row) &&
        row.length === 3 &&
        row.every((n) => Number.isSafeInteger(n) && n >= 0) &&
        row[2] <= row[0]
      )
        out[id] = row;
    }
  } else {
    for (const e of Array.isArray(data.log) ? data.log : []) {
      if (e && Object.hasOwn(BY_ID, e.id) && typeof e.ok === "boolean") out[e.id] = bump(out[e.id], e.ok);
    }
  }
  return out;
}
function weak(row) {
  return !!row && row[1] >= 2 && row[2] < 3;
}
function mastery(row, entry) {
  if (weak(row)) return "Hay quên";
  if (entry?.[0] >= 5) return "Nhớ lâu";
  if (entry?.[0] >= 3) return "Khá vững";
  return entry || row ? "Đang học" : "Chưa đánh giá";
}
function practicePool(mode, category, scores, schedule, res, now) {
  const group = ALL.filter((c) => matchesCategory(c, category));
  const ids = group.map((c) => c.id);
  if (mode === "dictation") return group.filter((c) => c.dictation).map((c) => c.id);
  if (mode === "test") return shuffle(group.filter((c) => !c.legacyLevel).map((c) => c.id)).slice(0, 20);
  const difficult = ids.filter((id) => weak(scores[id])).sort((a, b) => scores[b][1] - scores[a][1]);
  if (mode === "weak") return difficult;
  const due = dueCards(schedule, category, now);
  const fresh = ids.filter((id) => !res[id] && !schedule[id]);
  const mistakes = ids.filter((id) => res[id] === "w");
  return [
    ...new Set([...due, ...difficult, ...mistakes, ...fresh, ...ids.filter((id) => !schedule[id])]),
  ].slice(0, 20);
}
function LearningPanel({ category, start, scores, schedule, res, loaded, mode, now }) {
  const summary = useMemo(() => {
    const group = ALL.filter((c) => matchesCategory(c, category));
    return {
      weak: group.filter((c) => weak(scores[c.id])).length,
      dictation: group.filter((c) => c.dictation).length,
      solid: group.filter((c) => schedule[c.id]?.[0] >= 3 && !weak(scores[c.id])).length,
      plan: practicePool("plan", category, scores, schedule, res, now).length,
    };
  }, [category, scores, schedule, res, now]);
  const option = (key, label, count, cat = category) =>
    h(
      "button",
      {
        type: "button",
        key: key + cat,
        disabled: !loaded || !count,
        "aria-pressed": mode === key && category === cat,
        onClick: (e) => {
          e.currentTarget?.closest("details")?.removeAttribute("open");
          start(key, cat, false);
        },
      },
      label,
    );
  return h(
    "details",
    { className: "coach" },
    h("summary", null, "Lộ trình & kiểm tra", h("span", null, summary.weak + " hay quên")),
    h("p", null, summary.solid + " thẻ đã qua ít nhất 3 kỳ ôn và không thuộc nhóm hay quên."),
    h(
      "div",
      { className: "coach-options" },
      option("plan", "Học đề xuất · " + summary.plan, summary.plan),
      option("weak", "Hay quên · " + summary.weak, summary.weak),
      option("dictation", "Chính tả · " + summary.dictation, summary.dictation),
      option("all", "TOEIC nâng cao", true, -110),
    ),
    h(
      "p",
      null,
      "Ưu tiên thẻ đến hạn, hay sai rồi đến từ mới. Sai từ 2 lần sẽ vào nhóm hay quên cho đến khi đúng 3 lần liên tiếp.",
    ),
    h("h3", null, "Kiểm tra từ vựng · 20 câu mỗi mức"),
    h(
      "div",
      { className: "level-options" },
      Object.keys(levelKeys).map((level) => option("test", level, true, levelKeys[level])),
    ),
    h("p", null, "Mẫu ngẫu nhiên theo mức từ vựng tham khảo. Điểm chỉ phản ánh lượt làm bài này."),
  );
}
