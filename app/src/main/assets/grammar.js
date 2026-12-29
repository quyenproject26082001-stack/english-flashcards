// Stable IDs use the level, local lesson number, exercise mode and variant.
// Keep released lessons and phrase banks in order when adding content.
const Grammar = (() => {
  const levels = Object.keys(grammarSource);
  const modes = [
    "Trắc nghiệm",
    "Điền từ",
    "Sửa lỗi",
    "Xếp câu",
    "Dịch Việt → Anh",
    "Nghe chép câu",
    "Viết lại câu",
  ];
  const people = ["Mai", "Alex", "Linh", "David", "Minh", "Anna", "Lan", "Sam", "Hoa", "Tom"];
  const roles = [
    "Mai",
    "Alex",
    "my friend",
    "our manager",
    "the teacher",
    "Anna",
    "the director",
    "Sam",
    "my colleague",
    "the customer",
  ];
  const roleVi = [
    "Mai",
    "Alex",
    "bạn tôi",
    "quản lý của chúng tôi",
    "giáo viên",
    "Anna",
    "giám đốc",
    "Sam",
    "đồng nghiệp của tôi",
    "khách hàng",
  ];
  const bank = {
    "@": [
      "the report",
      "the proposal",
      "the article",
      "the document",
      "the summary",
      "the draft",
      "the review",
      "the statement",
      "the memo",
      "the analysis",
    ],
    "#": [
      "the office",
      "the library",
      "the hotel",
      "the school",
      "the station",
      "the museum",
      "the bank",
      "the shop",
      "the airport",
      "the hospital",
    ],
    "+": [
      "the tickets",
      "the books",
      "the packages",
      "the invitations",
      "the letters",
      "the chairs",
      "the files",
      "the samples",
      "the supplies",
      "the documents",
    ],
  };
  const viBank = {
    "@": [
      "báo cáo",
      "đề xuất",
      "bài viết",
      "tài liệu",
      "bản tóm tắt",
      "bản nháp",
      "bài đánh giá",
      "bản tuyên bố",
      "bản ghi nhớ",
      "bản phân tích",
    ],
    "#": [
      "văn phòng",
      "thư viện",
      "khách sạn",
      "trường học",
      "nhà ga",
      "bảo tàng",
      "ngân hàng",
      "cửa hàng",
      "sân bay",
      "bệnh viện",
    ],
    "+": [
      "những chiếc vé",
      "những cuốn sách",
      "các bưu kiện",
      "những tấm thiệp mời",
      "những lá thư",
      "những chiếc ghế",
      "các tệp",
      "các mẫu",
      "vật tư",
      "các tài liệu",
    ],
  };
  const actions = [
    ["send", "sends", "sent", "sent", "sending", "the email", "gửi email"],
    ["check", "checks", "checked", "checked", "checking", "the schedule", "kiểm tra lịch"],
    ["book", "books", "booked", "booked", "booking", "the tickets", "đặt vé"],
    ["print", "prints", "printed", "printed", "printing", "the report", "in báo cáo"],
    ["submit", "submits", "submitted", "submitted", "submitting", "the form", "nộp biểu mẫu"],
    ["update", "updates", "updated", "updated", "updating", "the list", "cập nhật danh sách"],
    ["write", "writes", "wrote", "written", "writing", "the summary", "viết bản tóm tắt"],
    [
      "prepare",
      "prepares",
      "prepared",
      "prepared",
      "preparing",
      "the slides",
      "chuẩn bị các trang trình chiếu",
    ],
    ["review", "reviews", "reviewed", "reviewed", "reviewing", "the contract", "xem lại hợp đồng"],
    ["sign", "signs", "signed", "signed", "signing", "the document", "ký tài liệu"],
  ];
  const capital = (s) => s.replace(/(^|[.?!] )([a-zà-ỹđ])/gu, (_, gap, c) => gap + c.toUpperCase());
  const norm = (s) =>
    s
      .normalize("NFC")
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[.,!?“”"…:;]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  function parse(en, vi, v, format) {
    const personOnly =
      format ||
      en.includes("] friend.") ||
      en.startsWith("%,") ||
      en.includes("%s'") ||
      en.includes(" %!") ||
      en.includes(", %.") ||
      en.includes("% 's") ||
      en.includes("%'s") ||
      en.includes("Where is %");
    const replace = (text, translated) =>
      text.replace(/%|[@#+]|~[0-4]?/g, (token) => {
        if (token === "%") return (personOnly ? people : translated ? roleVi : roles)[v];
        if (token[0] === "~")
          return translated ? actions[v][6] : actions[v][Number(token[1])] + " " + actions[v][5];
        return (translated ? viBank : bank)[token][v];
      });
    const raw = replace(en, false);
    const [before, inside, after] = raw.split(/[\[\]]/);
    const options = inside.split("/").map((x) => (before ? x : capital(x)));
    const key = options[0];
    const sentence = capital(before + key + after);
    const wrong = options[1 + (v % (options.length - 1))];
    const patterns = en.split("[")[1].split("]")[0].split("/");
    const forms = patterns.map((token, i) => {
      const form = token.match(/~([0-4])/);
      if (form)
        return token.startsWith("to ")
          ? "Nguyên mẫu có to"
          : [
              "Dạng nguyên mẫu không to",
              "Hiện tại đơn ngôi ba số ít",
              "Dạng quá khứ đơn V2",
              "Dạng quá khứ phân từ V3",
              "Dạng V-ing",
            ][Number(form[1])];
      return (
        {
          am: "Hiện tại của be dùng với I",
          is: "Hiện tại của be dùng với chủ ngữ ngôi ba số ít",
          are: "Hiện tại của be dùng với you, we, they hoặc chủ ngữ số nhiều",
          was: "Quá khứ của be, thường dùng với I và ngôi ba số ít",
          were: "Quá khứ của be với you và chủ ngữ số nhiều, cũng dùng trong giả định",
          do: "Trợ động từ hiện tại với I, you, we, they",
          does: "Trợ động từ hiện tại ngôi ba số ít",
          did: "Trợ động từ quá khứ",
          a: "Mạo từ trước âm phụ âm",
          an: "Mạo từ trước âm nguyên âm",
          many: "Đi với danh từ đếm được số nhiều",
          much: "Chỉ lượng của danh từ không đếm được",
          since: "Chỉ mốc bắt đầu khi nói về thời gian",
          for: "Có thể chỉ khoảng thời gian",
          who: en.endsWith("?") || en.includes("? ") ? "Đại từ nghi vấn hỏi người" : "Đại từ quan hệ chỉ người",
          whose: "Từ chỉ sở hữu",
          where: "Hỏi hoặc chỉ nơi chốn",
          when: "Hỏi hoặc chỉ thời gian",
        }[options[i].toLowerCase()] || ""
      );
    });
    return {
      forms,
      base: en.split("[")[1].split("]")[0].includes("~") ? actions[v][0] + " " + actions[v][5] : "",
      sentence,
      key,
      options,
      wrong,
      incorrect: capital(before + wrong + after),
      gap: capital(before + "____" + after),
      vi: capital(replace(vi, true)),
    };
  }
  const lessons = [],
    index = new Map();
  for (const level of levels) {
    let group,
      n = 0;
    for (const line of grammarSource[level].trim().split(/\r?\n/)) {
      if (line.startsWith("=")) {
        group = line.slice(1);
        continue;
      }
      if (!line.trim()) continue;
      const [title, rule, en, vi] = line.split("|");
      const id = level + "-" + String(++n).padStart(2, "0");
      const examples = Array.from({ length: 10 }, (_, v) => parse(en, vi, v, false));
      const x = { id, level, group, title, rule, examples };
      lessons.push(x);
      index.set(id, x);
    }
  }
  // The first ten variants are stable for saved sessions. New material starts at 10.
  // A study example is never a question in its own practice set.
  const units = [];
  let unit;
  for (const line of grammarContexts.trim().split("\n")) {
    if (line.startsWith("=")) {
      const [level, title, comparison, apply] = line.slice(1).split("|");
      unit = { level, title, comparison, apply, ids: [] };
      units.push(unit);
      continue;
    }
    const [id, formula, marked, vi, wrong, ...drills] = line.split("|");
    const lesson = index.get(id);
    const key = marked.match(/\[([^\]]+)\]/)[1];
    const gap = marked.replace("[" + key + "]", "____").replace(/[\[\]]/g, "");
    const study = {
      marked, vi, key, gap, wrong,
      sentence: gap.replace("____", key),
      incorrect: gap.replace("____", wrong),
    };
    const extra = [];
    for (let i = 0; i < drills.length; i += 2) {
      const ex = parse(drills[i], drills[i + 1], i / 2, false);
      if (id === "A1-14" && i > 0)
        ex.rule = "Ở đây nói chung về cả nhóm. Dùng danh từ số nhiều và bỏ mạo từ. A và an chỉ dùng với danh từ đếm được số ít.";
      extra.push(ex);
    }
    unit.ids.push(id);
    Object.assign(lesson, { unit, study, formula, extra });
  }
  function relatedIds(lesson) {
    const ids = lesson.unit.ids;
    const related = {
      "A1-11": ["A2-54"], "A1-12": ["A2-53"], "A1-13": ["A1-14"],
      "A2-10": ["B2-07", "B2-08"], "B2-07": ["A2-10"], "B2-08": ["A2-10"],
      "A2-53": ["A1-12", "A2-54"], "A2-54": ["A1-11", "A2-53"],
      "B1-19": ["A2-49", "B2-11"], "B2-11": ["B1-19"],
      "B1-54": ["B2-20"], "B2-20": ["B1-54"],
    };
    return [...new Set([...(related[lesson.id] || []), ...ids])].filter((k) => k !== lesson.id);
  }

  // Meaning-preserving transformations. Each contains a source and a target frame.
  const conversions = [
    [
      "A1",
      "Phủ định với be",
      "% is not ready to ~0.",
      "% isn't ready to ~0.",
      "Dùng dạng rút gọn isn’t.",
      "Is not có thể viết gọn thành isn’t.",
      "% chưa sẵn sàng ~.",
    ],
    [
      "A1",
      "Phủ định với does",
      "% does not ~0.",
      "% doesn't ~0.",
      "Rút gọn does not.",
      "Giữ nguyên động từ sau doesn’t.",
      "% không ~.",
    ],
    [
      "A2",
      "Won’t",
      "% will not ~0.",
      "% won't ~0.",
      "Dùng won’t.",
      "Will not có dạng rút gọn bất quy tắc won’t.",
      "% sẽ không ~.",
    ],
    [
      "A2",
      "Have to",
      "% must ~0 today.",
      "% has to ~0 today.",
      "Diễn đạt nghĩa vụ bằng have to.",
      "Với một người dùng has to. Hai cách đều nói về nghĩa vụ ở đây.",
      "Hôm nay % phải ~.",
    ],
    [
      "A2",
      "Too và to",
      "% is so tired that they cannot ~0.",
      "% is too tired to ~0.",
      "Dùng too … to.",
      "Mức độ mệt khiến hành động không thực hiện được.",
      "% quá mệt nên không thể ~.",
    ],
    [
      "B1",
      "Quá khứ đơn bị động",
      "% ~2 yesterday.",
      "OBJECT PASSIVE ~3 yesterday.",
      "Bắt đầu bằng tân ngữ và chuyển sang bị động.",
      "Đưa tân ngữ lên đầu. Dùng was hoặc were và V3 rồi thêm by cùng người thực hiện.",
      "Hôm qua % đã ~.",
    ],
    [
      "B1",
      "Tương lai bị động",
      "% will ~0 tomorrow.",
      "OBJECT will be ~3 tomorrow.",
      "Đổi sang bị động với will be.",
      "Sau will be dùng V3. Giữ tomorrow và người thực hiện.",
      "Ngày mai % sẽ ~.",
    ],
    [
      "B1",
      "Bị động với modal",
      "% must ~0 today.",
      "OBJECT must be ~3 today.",
      "Đổi sang bị động với must be.",
      "Dùng must be và V3 để giữ nghĩa bắt buộc.",
      "Hôm nay % phải ~.",
    ],
    [
      "B1",
      "Unless",
      "If % does not ~0, we will wait.",
      "Unless % ~1, we will wait.",
      "Bắt đầu bằng Unless.",
      "Unless đã bao hàm nghĩa nếu không. Động từ sau chủ ngữ số ít thêm s.",
      "Nếu % không ~ thì chúng tôi sẽ đợi.",
    ],
    [
      "B1",
      "Be able to",
      "% can ~0 without help.",
      "% is able to ~0 without help.",
      "Dùng be able to để diễn đạt khả năng.",
      "Đổi can thành is able to trước nguyên mẫu.",
      "% có thể tự ~.",
    ],
    [
      "B2",
      "Động từ nguyên mẫu bị động",
      "Someone needs to ~0 for %.",
      "OBJECT needs to be ~3 for %.",
      "Chuyển sang bị động, lược someone.",
      "Vật cần xử lý làm chủ ngữ. Chia need theo số của vật.",
      "Có người cần ~ giúp %.",
    ],
    [
      "B2",
      "Be made to",
      "% made me ~0.",
      "I was made to ~0 by %.",
      "Chuyển sang bị động, bắt đầu bằng I.",
      "Khôi phục to sau was made.",
      "% bắt tôi ~.",
    ],
    [
      "B2",
      "Phân từ hoàn thành",
      "After % had ~3, they left.",
      "Having ~3, % left.",
      "Bắt đầu bằng Having.",
      "Hai hành động có cùng người thực hiện. Dùng Having và V3.",
      "Sau khi ~ xong, % rời đi.",
    ],
    [
      "B1",
      "Tường thuật mệnh lệnh",
      "% said to me, “Please ~0.”",
      "% asked me to ~0.",
      "Tường thuật bằng asked me.",
      "Chuyển yêu cầu lịch sự thành asked me to và nguyên mẫu.",
      "% nhờ tôi ~.",
    ],
    [
      "C1",
      "Đảo if loại 3",
      "If % had ~3, we would have finished.",
      "Had % ~3, we would have finished.",
      "Bỏ if và đảo had.",
      "Had đứng trước chủ ngữ. Giữ nguyên mệnh đề kết quả.",
      "Nếu % đã ~ thì chúng tôi đã xong.",
    ],
    [
      "C1",
      "Đảo if với should",
      "If % should ~0, call me.",
      "Should % ~0, call me.",
      "Bắt đầu bằng Should.",
      "Đảo should và chủ ngữ thay cho if.",
      "Nếu % có ~ thì hãy gọi tôi.",
    ],
    [
      "C1",
      "Only after",
      "I relaxed only after % had ~3.",
      "Only after % had ~3 did I relax.",
      "Đưa Only after ra đầu.",
      "Vế chính cần did và nguyên mẫu, không đảo trong vế after.",
      "Chỉ sau khi % ~ xong tôi mới thở phào.",
    ],
    [
      "C1",
      "Câu chẻ chủ ngữ",
      "% ~2.",
      "It was % who ~2.",
      "Nhấn chủ ngữ bằng It was … who.",
      "Dùng who trước hành động đã thực hiện.",
      "Chính % đã ~.",
    ],
    [
      "C2",
      "At no point",
      "% did not ~0 at any point.",
      "At no point did % ~0.",
      "Bắt đầu bằng At no point.",
      "Đảo did, bỏ not vì trạng ngữ đã mang nghĩa phủ định.",
      "Không lúc nào % ~.",
    ],
    [
      "C2",
      "On no account",
      "% must not ~0 under any circumstances.",
      "On no account must % ~0.",
      "Bắt đầu bằng On no account.",
      "Đảo must lên trước chủ ngữ và bỏ not.",
      "Trong bất kỳ trường hợp nào % cũng không được ~.",
    ],
  ];
  function convert(row, v) {
    const [level, title, source, target, hint, rule, vi] = row;
    const person = people[Math.floor(v / 10)],
      action = actions[v % 10];
    const object = action[5],
      plural = /s$/.test(object);
    const simple = (text) =>
      text.replaceAll("%", person).replace(/~([0-4])/g, (_, n) => action[n] + " " + object);
    const passive = target.includes("OBJECT");
    const by = target.includes("for %") ? "" : " by " + person;
    const answer = passive
      ? target
          .replace("OBJECT", capital(object))
          .replace("PASSIVE", plural ? "were" : "was")
          .replace("needs", plural ? "need" : "needs")
          .replace("~3", action[3] + by)
          .replace("%", person)
      : simple(target);
    return {
      sentence: answer,
      source: simple(source),
      vi: capital(vi.replace("%", person).replace("~", action[6])),
      hint,
      rule,
    };
  }
  const rewrite = conversions.map((row, i) => {
    const [level, title] = row;
    const base = lessons.find((l) => l.title === title);
    return {
      id: "R" + i,
      level,
      title,
      base: base.id,
      examples: Array.from({ length: 100 }, (_, v) => convert(row, v)),
    };
  });
  rewrite.forEach((x) => index.set(x.id, x));
  const idFor = (id, mode, v) => id + ":" + mode + ":" + v;
  function task(key) {
    if (typeof key !== "string" || key.length > 24) return null;
    const [id, m, n] = key.split(":"),
      lesson = index.get(id),
      mode = Number(m),
      variant = Number(n);
    if (
      !lesson ||
      (lesson.workplace && mode !== 0) ||
      !Number.isInteger(variant) ||
      !Number.isInteger(mode) ||
      mode < 0 ||
      mode > (lesson.base ? 6 : 5) ||
      (lesson.base && mode !== 6) ||
      idFor(id, mode, variant) !== key
    )
      return null;
    const ex = lesson.examples[variant] || (variant >= 10 && lesson.extra?.[variant - 10]);
    if (!ex) return null;
    return {
      key,
      id: lesson.base || id,
      lesson: index.get(lesson.base || id),
      mode,
      variant,
      ex,
      answer: [0, 1, 2].includes(mode) ? ex.key : ex.sentence,
    };
  }
  const topicLevels = (l) => lessons.filter((x) => !l || x.level === l);
  const idsFor = (unit, mode) => unit.examples.map((_, v) => idFor(unit.id, mode, v));
  // Mix neighbouring structures. Once a learner has seen the new examples,
  // prefer uncompleted slots before cycling back to the same wording.
  function practiceKey(lesson, mode, data) {
    const [attempts = 0, , bits = 0] = data.records[lesson.id] || [];
    const count = lesson.extra.length;
    // Stagger the older variants so neighbouring lessons do not all start with Alex.
    const offset = Number(lesson.id.slice(3)) % (10 - count);
    const order = Array.from({ length: 10 }, (_, i) =>
      i < count ? 10 + i : count + ((i - count + offset) % (10 - count)),
    );
    const open = order.filter((n) => !(bits & (1 << (n % 10))));
    const choices = open.length ? open : order;
    const turn = attempts - (10 - open.length);
    return idFor(lesson.id, mode, choices[Math.max(0, turn) % choices.length]);
  }
  function lessonSet(lesson, data, mode) {
    const ids = [lesson.id, ...lesson.unit.ids.filter((k) => k !== lesson.id)];
    const mixed = mode === undefined;
    const round = data.records["A1-11"]?.[0] || 0;
    if (mixed && lesson.unit.ids[0] === "A1-11" && round < 2) {
      // Include zero article and silent h. Pair each item with a fresh retry.
      return [["A1-11", 10], ["A1-12", 10], ["A1-13", 10], ["A1-12", 12], ["A1-14", 11], ["A2-53", 10]]
        .map(([id, n]) => idFor(id, 0, n + round));
    }
    return ids.map((id, i) => practiceKey(index.get(id), mixed ? [0, 1, 2, 3, 0, 1, 2][i] : mode, data));
  }
  function reviewSession(errors, label) {
    const used = new Set(errors);
    const keys = errors.map((key) => {
      const q = task(key);
      if (q.lesson.workplace) return key;
      const unit = index.get(key.split(":")[0]);
      const n = q.variant;
      const choices = q.mode === 6
        ? Array.from({ length: 99 }, (_, i) => (n + 11 + i) % 100)
        : [
            ...(q.id === "A1-14" && n >= 11 ? [n === 11 ? 12 : 11] : []),
            ...unit.extra.map((_, i) => 10 + ((Math.max(0, n - 9) + i) % unit.extra.length)),
            ...unit.examples.map((_, i) => (n + 1 + i) % 10),
          ];
      const next = choices.map((v) => idFor(unit.id, q.mode, v)).find((k) => !used.has(k));
      if (next) used.add(next);
      return next || key;
    });
    return { ...session(keys, label), retryOf: errors };
  }
  function matches(q, text) {
    const entered = norm(text);
    const expected = norm(q.answer);
    if (entered === expected) return true;
    if (q.mode !== 1 && q.mode !== 2) return false;
    const expand = (s) => s.replace(/\bwon't\b/g, "will not").replace(/\bcan't\b/g, "cannot")
      .replace(/\b(is|are|was|were|do|does|did|have|has|had|should|would|could|must|need)n't\b/g, "$1 not");
    return expand(entered) === expand(expected);
  }

  function paper(level, num) {
    // Repeatable paper, rotating topic and variant. No dependency on device RNG.
    let seed = (levels.indexOf(level) + 2) * 1009 + num;
    function draw(n) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed % n;
    }
    const list = topicLevels(level);
    for (let j = list.length - 1; j > 0; j--) {
      const k = draw(j + 1);
      [list[j], list[k]] = [list[k], list[j]];
    }
    return list.slice(0, 20).map((x, i) => idFor(x.id, [0, 1, 0, 2, 3][i % 5], draw(10)));
  }
  function session(keys, label, exam = false) {
    return { keys, label, exam, inputs: [], results: [], reply: null };
  }
  function restore(raw = {}) {
    const data = {
      level: levels.includes(raw?.level) ? raw.level : "A1",
      records: {},
      errors: {},
      active: null,
      tests: {},
    };
    for (const [id, row] of Object.entries(raw?.records || {})) {
      if (
        index.has(id) &&
        Array.isArray(row) &&
        row.length === 3 &&
        row.every((n) => Number.isSafeInteger(n) && n >= 0) &&
        row[1] <= row[0] &&
        row[2] <= 1023
      )
        data.records[id] = row;
    }
    for (const [id, due] of Object.entries(raw?.errors || {}))
      if (task(id) && Number.isSafeInteger(due) && due >= 0 && due < 8640000000000000) data.errors[id] = due;
    for (const [id, n] of Object.entries(raw?.tests || {}))
      if (/^(A1|A2|B1|B2|C1|C2|Mix)-(100|[1-9][0-9]?)$/.test(id) && Number.isInteger(n) && n >= 0 && n <= 20)
        data.tests[id] = n;
    const s = raw?.active;
    if (
      s &&
      Array.isArray(s.keys) &&
      s.keys.length &&
      s.keys.length <= 100 &&
      s.keys.every((k) => task(k)) &&
      Array.isArray(s.results) &&
      s.results.length <= s.keys.length &&
      s.results.every((n) => n === 0 || n === 1)
    ) {
      const reply =
        s.reply && s.results.length && typeof s.reply.text === "string"
          ? { text: s.reply.text.slice(0, 400) }
          : null;
      data.active = {
        ...session(s.keys, String(s.label || "Luyện tập").slice(0, 100), !!s.exam),
        retryOf: !s.exam && Array.isArray(s.retryOf) && s.retryOf.length === s.keys.length &&
          s.retryOf.every((k, i) => task(k) && k.split(":")[0] === s.keys[i].split(":")[0] &&
            task(k).mode === task(s.keys[i]).mode) ? s.retryOf : undefined,
        inputs: s.results.map((_, i) => (typeof s.inputs?.[i] === "string" ? s.inputs[i].slice(0, 400) : "")),
        results: s.results,
        reply,
        testId:
          Object.hasOwn(data.tests, s.testId) || /^(A1|A2|B1|B2|C1|C2|Mix)-(100|[1-9][0-9]?)$/.test(s.testId)
            ? s.testId
            : null,
      };
    }
    return data;
  }
  function grade(g, text, manual, now = Date.now()) {
    const run = g.active;
    if (!run || run.reply || run.results.length === run.keys.length) return g;
    const q = task(run.keys[run.results.length]);
    const valid = manual ?? matches(q, text);
    const results = [...run.results, Number(valid)];
    const [attempts, right, bits] = g.records[q.id] || [0, 0, 0];
    const errors = { ...g.errors },
      tests = { ...g.tests };
    // Resolve the original error only after its replacement has been attempted.
    const original = run.retryOf?.[run.results.length];
    if (original) delete errors[original];
    if (valid) delete errors[q.key];
    else errors[q.key] = now + 600000;
    const record = [attempts + 1, right + Number(valid), valid ? bits | (1 << q.variant % 10) : bits];
    if (run.testId && results.length === run.keys.length)
      tests[run.testId] = results.reduce((a, b) => a + b, 0);
    return {
      ...g,
      errors,
      tests,
      records: { ...g.records, [q.id]: record },
      active: {
        ...run,
        results,
        inputs: [...run.inputs, text.slice(0, 400)],
        reply: run.exam ? null : { text: text.slice(0, 400) },
      },
    };
  }
  function count(g, id) {
    return (g.records[id]?.[2] || 0).toString(2).split("1").length - 1;
  }
  return {
    lessons,
    units,
    relatedIds,
    lessonSet,
    practiceKey,
    reviewSession,
    levels,
    index,
    modes,
    rewrite,
    norm,
    idFor,
    task,
    idsFor,
    paper,
    restore,
    grade,
    session,
    count,
    topicLevels,
  };
})();
