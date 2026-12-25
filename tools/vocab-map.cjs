// Build the two navigation indexes from the existing cards, WordNet and frequency lists.
// node tools/vocab-map.cjs <directory containing freq.txt, common.txt and package/dict/data.*>
const fs = require("node:fs"),
  vm = require("node:vm"),
  path = require("node:path");
const base = "app/src/main/assets/";
const read = (f) => fs.readFileSync(path.join(process.argv[2], f), "utf8").split(/\r?\n/);
const ctx = vm.createContext({ window: {}, React: { createElement() {} } });
for (const f of ["original", "vocabulary", "alignment", "coach", "study"])
  vm.runInContext(fs.readFileSync(base + f + ".js", "utf8"), ctx);
const cards = vm.runInContext(
  "ALL.map(c=>[c.id,termOf(c).toLowerCase(),c.primaryMeaning||c.m,c.displayWord,c.level])",
  ctx,
);
const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
const known = new Map(),
  freq = new Map();
for (const [, w, , , l] of cards) if (l) known.set(w, levels.indexOf(l));
for (const f of ["freq.txt", "common.txt"])
  read(f).forEach((line, i) => {
    const w = line.split(/\s/)[0];
    freq.set(w, Math.min(i + 1, freq.get(w) || Infinity));
  });
const stems = (w) => [
  w,
  w.replace(/ies$/, "y"),
  w.replace(/s$/, ""),
  w.replace(/es$/, ""),
  w.replace(/(ed|ing)$/, ""),
  w.replace(/(ed|ing)$/, "e"),
  w.replace(/(.)\1(ing|ed)$/, "$1"),
  w.replace(/ly$/, ""),
];
const wn = new Map();
for (const part of ["noun", "verb", "adj", "adv"]) {
  for (const line of read("package/dict/data." + part)) {
    if (!/^\d{8}/.test(line)) continue;
    const f = line.split(" | ")[0].split(/ +/),
      cat = Number(f[1]),
      n = parseInt(f[3], 16);
    for (let i = 0; i < n; i++) {
      const key = f[4 + i * 2].toLowerCase().replaceAll("_", " ").replace(/\(.*/, "");
      if (!wn.has(key)) wn.set(key, new Map());
      const m = wn.get(key);
      m.set(cat, (m.get(cat) || 0) + 1);
    }
  }
}
const clean = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z' -]/g, " ")
    .trim();
const ignore = new Set(
  "a an of the for with to and by it in at up on out my his her that their is was into from as all get be do make have go take one some something someone your or then under not are its own this any other".split(
    " ",
  ),
);
function rank(word) {
  const stem = stems(word).find((w) => known.has(w));
  if (stem) return known.get(stem);
  const f = freq.get(word) || 60000;
  let d = [550, 1700, 4300, 9800, 23000].filter((n) => f > n).length;
  if (word.length > 11) d++;
  if (f === 60000 && word.length < 8) d--;
  return Math.min(5, d);
}
const themes =
  `Gia đình và các mối quan hệ|family families parent parents grandma grandparents grandfather grandmother sister brother sibling cousin aunt uncle mother father baby child kids son daughter wife wedding marriage married husband divorce relative friend friendship neighbour neighbor partner childhood dad mum daughter nephew niece twins bride groom widow grandson spouse foster|gia đình,cha mẹ,vợ chồng,họ hàng,kết hôn,bạn bè,hôn nhân
Công việc và nhân sự|work job office employee employment manager meeting employer salary career interview resign recruit staff colleague worker boss workforce occupation profession hire promotion workplace personnel workplace overtime coworker internship vacancy applicant payroll assistant secretary department professional contractor consultant labour unemployed|công việc,nhân viên,nhân sự,tuyển dụng,làm việc,công ty,nghề nghiệp
Kinh doanh và mua bán|shop store shopping buy sell sale price cost product business company customer client retail purchase goods brand supplier supply market discount bargain merchandise commercial order checkout exchange advertising profit launch trade stock marketing service delivery corporation industry consumer item buyer seller invoice import export|kinh doanh,thương mại,sản phẩm,mua bán,khách hàng,thị trường,cửa hàng,doanh nghiệp
Tiền bạc và tài chính|money bank debt tax cash credit finance investment loan saving savings account fee budget pay payment dollar currency economic economy wealth balance pension fund insurance income wage charge revenue investor inflation bill expense refund deposit loss capital mortgage financial interest afford expenditure paid|ngân hàng,tiền,tài chính,kế toán,khoản vay,thuế,lợi nhuận
Nhà ở và đồ dùng|house home kitchen apartment flat bedroom furniture living room bathroom garden roof wall door floor window rent toilet garage chair table furniture household sofa fridge laundry towel broom blanket pillow curtain lamp shelf oven soap carpet drawer desk wardrobe bed shower stairs housing furniture sink kettle|ngôi nhà,căn hộ,nhà bếp,phòng ngủ,đồ đạc
Quần áo và diện mạo|dress shirt clothing clothes jeans jacket shoe shoes fashion wear coat trousers belt hat tie boot skirt scarf sock button cotton pocket underwear uniform silk wool cloth sweater outfit makeup hair haircut leather glove necklace jewellery sleeve fabric fit fashion|quần áo,giày,vải,thời trang,trang điểm
Ẩm thực và nhà hàng|food lunch dinner breakfast meal cook kitchen coffee bread cheese fruit vegetable meat pork chicken rice tea drink milk fish eat soup salt cake water beer sugar taste hot wine chocolate sandwich eggs egg butter sweet potato hungry restaurant café cafe eating delicious ice sauce dessert snack bake chef recipe menu waiter juice salad onion lemon pizza flour bowl cup beef|thực phẩm,thức ăn,món ăn,nấu ăn,bữa ăn,đồ uống,nhà hàng,bánh
Sức khỏe và y tế|health doctor medicine medical patient disease pain sick hospital treatment injury nurse drug healthy surgery clinic illness cancer care therapy diet infection ill hurt virus symptom stress immune vaccine emergency blood wound dentist mental pill fever headache doctor disability|sức khỏe,bác sĩ,bệnh,điều trị,y tế,thuốc
Trường học và kiến thức|study school university college class course teacher student exam homework subject education educational learn teach lesson grade lecture math science degree campus academic library research training highschool scholarship professor lab textbook classroom test qualification studying skill|trường học,sinh viên,học sinh,giáo dục,đại học,khoa học,học tập
Máy tính và công nghệ|computer internet web website email phone digital online software file screen mobile code data app network system program password server device laptop engine keyboard update application video download upload social media machine tool cable install database browser camera technology technical wifi electronic smartphone computer internet button user wireless robot|máy tính,công nghệ,điện thoại,dữ liệu,phần mềm,trực tuyến
Giao thông và phương tiện|car road traffic train bus vehicle bike bicycle driving drive taxi transport station airport flight ticket plane ship boat journey route ride travel pilot transport road highway street rail railway parking bridge wheel driver passenger motor engine fuel petrol truck lane tire ferry seat motorcycle airline subway transport board carriage crash|giao thông,xe,đường phố,máy bay,tàu,phương tiện,lái xe
Du lịch và địa điểm|trip holiday vacation tourism tourist visitor visit hotel destination country town city village capital passport luggage suitcase map beach guide resort tour accommodation abroad museum downtown scenery border overseas international island park region local urban rural sightseeing district guest booking reservation backpack|du lịch,khách sạn,thành phố,khu vực,địa điểm,quốc gia
Thể thao và trò chơi|sport sports game match football soccer ball race goal club play tennis win winner team basketball player exercise coach stadium league swimming golf run competition champion gym fitness athlete chess tournament baseball cricket workout hockey medal|thể thao,trận đấu,bóng đá,trò chơi,đội bóng
Nghệ thuật và giải trí|music movie film art song sing piano guitar entertainment musician photography photograph artist theatre theater actor dance performance painting drama exhibition picture show concert festival radio band television television tv instrument stage poet comedy album character artistic play opera gallery audience cinema picture cartoon photograph photo drawing entertainment|âm nhạc,nghệ thuật,phim,bài hát,ca sĩ,biểu diễn,hội họa
Ngôn ngữ và sách báo|word language english letter meaning grammar story book text newspaper read write pronunciation author dictionary translation article reader page novel poetry essay chapter journal paper magazine news writer phrase vocabulary spell speech sentence spelling compose spoken press reading writing title|ngôn ngữ,từ ngữ,văn bản,từ điển,sách,ngữ pháp,tiếng anh,báo chí
Luật pháp và an ninh|law crime legal police prison court judge lawyer criminal safety security thief guilty arrest murder victim weapon violence attack trial punishment robbery theft rule evidence danger safe illegal jail crime gun justice suspect steal lawyer authority crime punishment rescue regulation rights prison|pháp luật,an ninh,tội phạm,luật pháp,tòa án,cảnh sát,quân sự
Xã hội và lịch sử|government president state nation political population society nation election minister vote war army military royal history king queen peace power council international historical politics culture church god religion religious community government citizen tradition public campaign leader soldiers soldier party parliament policy national country human|chính trị,xã hội,chính phủ,lịch sử,tôn giáo,quân đội,nhà nước
Khí hậu và thiên nhiên|weather wind rain storm air nature earth environment climate snow temperature tree sun sky river sea land plant mountain planet forest fire star moon rock ocean wave pollution natural cloud energy water wind cold hot flower sunny grass lake field environment garden leaf waste sustainable recycling coast sand stone landscape sun|môi trường,thiên nhiên,khí hậu,bầu trời,thời tiết,núi,sông
Thời gian và lịch trình|time day month year date hour night minute second week morning yesterday today evening future past early late weekend now schedule period season later monday tuesday wednesday thursday friday saturday sunday daily soon annual summer winter spring autumn birthday appointment deadline calendar clock delay moment afternoon tomorrow ago century duration|thời gian,thời điểm,tháng,giờ,lịch trình,tuần,thời hạn
Số lượng và đo lường|number hundred thousand million percent amount size length weight total quantity average distance maximum minimum half double twice count price measure meter mile rate speed dozen percentage majority volume figure height mass value many few several more less much least little enough single pair|số lượng,tỷ lệ,phần trăm,đo lường,khoảng cách
Màu sắc và hình dạng|colour color white black green red grey orange blue yellow purple pink brown round circle square wide tall shape narrow small large big long short size thin thick straight flat line bright dark form edge surface pattern shape curve angle deep|màu,hình dạng,kích thước,bề mặt
Tình cảm và tâm trạng|love hate fear like happy sad upset angry afraid nervous worry cry anxious excited hope sorry proud pleased heart pleasure enjoy stress bored tired lonely calm surprise smile laugh fun happiness emotion feel feeling wish prefer interested shame joy delighted comfortable disappointed hurt frightened worried anger exciting afraid|cảm xúc,cảm giác,tình yêu,yêu thích,lo lắng,tức giận,hạnh phúc
Giao tiếp và ứng xử|talk tell say speak ask answer call question reply message discuss conversation explain thanks agree shout advice promise offer suggest listen chat argue apologize invite request greet inform conversation contact complain discussion thank respond mention criticise communication excuse ask discuss hello|giao tiếp,nói chuyện,trả lời,thảo luận,lời khuyên,thông báo
Tư duy và quyết định|think thought believe know idea understand decide choice choose consider remember opinion wonder forget reason problem solution plan expect decision imagine mind knowledge dream doubt guess recognise realize realise agree prefer decide attention memory information understand imagine focus purpose|suy nghĩ,nhận thức,ý tưởng,quyết định,hiểu biết,trí nhớ,quan điểm`
    .split("\n")
    .map((line) => line.split("|"));
const keys = new Map();
themes.forEach(([name, words]) =>
  words.split(" ").forEach((w) => {
    if (!keys.has(w)) keys.set(w, name);
  }),
);
const lex = [
  "Đặc điểm và tính chất",
  "Đặc điểm và tính chất",
  "Cách thức và mức độ",
  "Khái niệm và sự vật",
  "Hành động và hoạt động",
  "Động vật",
  "Vật dụng và công cụ",
  "Tính chất và đặc điểm",
  "Cơ thể người",
  "Tư duy và quyết định",
  "Giao tiếp và ứng xử",
  "Sự kiện và trải nghiệm",
  "Tình cảm và tâm trạng",
  "Ẩm thực và nhà hàng",
  "Cộng đồng và tập thể",
  "Vị trí và không gian",
  "Động cơ và mục đích",
  "Khí hậu và thiên nhiên",
  "Con người và vai trò",
  "Hiện tượng tự nhiên",
  "Thực vật",
  "Sở hữu và tài sản",
  "Quá trình và thay đổi",
  "Số lượng và đo lường",
  "Quan hệ và so sánh",
  "Màu sắc và hình dạng",
  "Trạng thái và hoàn cảnh",
  "Chất liệu và vật chất",
  "Thời gian và lịch trình",
  "Cơ thể người",
  "Quá trình và thay đổi",
  "Tư duy và quyết định",
  "Giao tiếp và ứng xử",
  "Trao đổi và cạnh tranh",
  "Ăn uống và tiêu dùng",
  "Thao tác và tiếp xúc",
  "Sáng tạo và sản xuất",
  "Tình cảm và tâm trạng",
  "Di chuyển và phương hướng",
  "Giác quan và cảm nhận",
  "Sở hữu và tài sản",
  "Giao tiếp và ứng xử",
  "Trạng thái và hoàn cảnh",
  "Khí hậu và thiên nhiên",
  "Đặc điểm và tính chất",
];
const fixed = [
  "Công việc và nhân sự",
  "Thời gian và lịch trình",
  "Giao tiếp và ứng xử",
  "Vật dụng và công cụ",
  "Kinh doanh và mua bán",
  "Tiền bạc và tài chính",
  "Kinh doanh và mua bán",
  "Giao thông và phương tiện",
  "Du lịch và địa điểm",
  "Ẩm thực và nhà hàng",
  "Nhà ở và đồ dùng",
];
const anchors = [
  [
    "Công việc và nhân sự",
    /^(boss|supervisor|candidate|director|manager|position|qualification|intern|responsibility|workload|employ|labor|recruit|vacanc)|nhân sự|nhân viên|lao động|trách nhiệm/,
  ],
  [
    "Giao thông và phương tiện",
    /\b(wheels?|brakes?|trucks?|airport|wheels|conveyor belt)\b|xe (đạp|hơi|máy|tải)|bánh xe|bến xe/,
  ],
  [
    "Sức khỏe và y tế",
    /^(coma|patellar|respiratory|nervous tissue|melanoma|cancer|heart attack|pneumonia|clinic|inflammation)|nhiễm trùng|khối u|y học|sức khoẻ/,
  ],
  [
    "Ẩm thực và nhà hàng",
    /^(bacon|beef|pork|salmon|lamb|pasta|sandwich|noodles|pizza|milk|meat|bread|sushi|soup|onion|rice|carrot|saucer|chopsticks)\b/,
  ],
  [
    "Máy tính và công nghệ",
    /^(smartphone|keyboard|mouse pad|laptop|tablet|wireless|microphone|online|database|submenu|mouse click|web|email|app|search engine|network|webcam|smartphone|robot|computer|hardware|software)\b/,
  ],
  [
    "Từ chức năng và diễn đạt",
    /^(may|can|must|need|the|should|would|will|and|or|there|here|we|he|you|i|his|they|her|whose|some|how|which|whom|who|that|this|these|those|both|each|every|your|mine|it|them|him|is|am|have|has|do|does|shall|was|were|could|might|are|be|what|where|when|an|its|as|why|anything|all|in|on|at|for|to|a)$/,
  ],
  [
    "Cơ thể người",
    /^(foot|leg|arm|tooth|teeth|mouth|eye|nose|finger|neck|ear|knee|hand|chin|lip|cheek|ankle|shoulder|bone|toe|thumb|wrist|back|skin|muscle|brain|elbow|head|lung)s?$/,
  ],
  [
    "Động vật",
    /^(dog|cat|mouse|hamster|cow|pig|lion|giraffe|fish|duck|bat|ant|bird|pet|bee|horse|frog|elephant|spider|bear|goat|rabbit|whale|animal|dolphin|snake|turtle|tiger|wolf|zebra|insect|monkey|penguin|butterfly|parrot)s?$/,
  ],
  [
    "Kinh doanh và mua bán",
    /^(branch|supplier|contract|purchase|consumer|retail|promotion|revenue|warehouse|employer brand|enterprise|commercial|manufacturer|market|merchandise|goods)\b/,
  ],
  [
    "Số lượng và đo lường",
    /^(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|twenty|square root|zero|hundred|double|triple|dozen|thousand|million)$/,
  ],
];
const attrs = [
  [
    "Hành vi và tính cách",
    /hào phóng|tử tế|thông minh|kiên nhẫn|tính tình|dũng cảm|vui vẻ|hiền|ích kỷ|trung thực|khôn|thái độ|tính cách|lịch sự|hành vi|tham lam|tàn nhẫn|thông thái|thân thiện|đức|đáng tin|chân thành|tự tin|khó chịu|xấu hổ/,
  ],
  [
    "Mức độ và khả năng",
    /có thể|khả năng|có khả|không thể|có tính|rất |mạnh|quá |dễ |dễ dàng|khó |tối |thiếu |đầy |cao độ|nhiều|quá mức|mức độ|mạnh mẽ/,
  ],
  [
    "So sánh và đánh giá",
    /xấu|tốt|hơn|nhất|chất lượng|hoàn hảo|kém|đẹp|đáng |tuyệt|đúng|hợp lý|có lợi|đặc biệt|chính xác|quan trọng|phù hợp|khác |giống /,
  ],
  ["Trạng thái và biến đổi", /bị |được |đã |đang |trở nên|trở thành|sự thay đổi/],
  ["Phủ định và giới hạn", /không |chưa |chẳng |vô |phi /],
  ["Phân loại và đặc trưng", /thuộc|liên quan|mang tính|về |đặc trưng|của /],
];
function assign(w, words, vi, display, id) {
  const c = Number(id.split("-")[0]);
  if (fixed[c]) return fixed[c];
  const anchor = anchors.find(([, re]) => re.test(w) || (re.source.includes("|nhân") && re.test(vi)));
  if (anchor) return anchor[0];
  const raw = theme(w, words, vi, display);
  if (raw === "Đặc điểm và tính chất" || raw === "Hành động và hoạt động") {
    const found = attrs.find(([, re]) => re.test(vi.toLowerCase()));
    if (found) return found[0];
  }
  return raw;
}
const stats = new Map(),
  names = [],
  levelsUsed = Array(6).fill(0);
function theme(w, words, vi, display) {
  const match = themes.find(([, , vs]) =>
    vs
      .split(",")
      .some((v) => (" " + vi.toLowerCase().replace(/[^a-zà-ỹđ]+/gu, " ") + " ").includes(" " + v + " ")),
  );
  if (match) return match[0];
  for (const token of words.slice().reverse())
    for (const stem of stems(token)) if (keys.has(stem)) return keys.get(stem);
  const type = /\((n|adj|v|adv)\b/.exec(display)?.[1];
  for (const token of [w, ...words.slice().reverse()]) {
    const key = stems(token).find((x) => wn.has(x));
    if (key) {
      const entries = [...wn.get(key)].sort((x, y) => y[1] - x[1]);
      const found = entries.find(([k]) =>
        type === "adj"
          ? k < 2 || k === 44
          : type === "adv"
            ? k === 2
            : type === "v"
              ? k >= 29 && k <= 43
              : type === "n"
                ? k >= 3 && k <= 28
                : k >= 3,
      );
      return lex[(found || entries[0])[0]];
    }
  }
  if (/^(in|at|under|into|over|up|on|out|off|by|through|between|down|around|above|against)\b/.test(w))
    return "Vị trí và không gian";
  return w.includes(" ") ? "Cụm từ giao tiếp" : "Từ chức năng và diễn đạt";
}
let encoded = "";
for (const [id, term, vi, display, level] of cards) {
  const w = clean(term),
    all = w.split(/[ -]+/),
    keys = all.filter((w) => !ignore.has(w));
  const words = keys.length ? keys : all;
  const topic = assign(w, words, vi, display, id).replace("Tính chất và đặc điểm", "Đặc điểm và tính chất");
  if (!names.includes(topic)) names.push(topic);
  if (!stats.has(topic)) stats.set(topic, []);
  stats.get(topic).push(w);
  const d = Math.max(...words.map(rank));
  const estimate = level
    ? levels.indexOf(level)
    : Math.min(5, all.length > 1 ? Math.max(1, d) + (d < 4 || all.length >= 4 ? 1 : 0) : d);
  levelsUsed[estimate]++;
  encoded += String(estimate) + String.fromCharCode(65 + names.indexOf(topic));
}
console.log(levelsUsed);
for (const [name, ws] of stats)
  console.log(name, ws.length, ws.filter((_, i) => i % Math.ceil(ws.length / 5) === 0).join(" • "));
fs.writeFileSync(
  base + "vocab-map.js",
  "// Generated by tools/vocab-map.cjs in ALL order. Each pair encodes level then topic.\nconst WordGroups = " +
    JSON.stringify({ names, encoded }) +
    ";\n",
);
