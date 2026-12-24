// Original workplace practice passages. Each gap targets one construction.
const workplaceTexts = [
  [
    "Email · Lịch họp",
    "Team,\nOur monthly meeting has been moved to Friday. Please arrive at the training room by nine.",
    "Please [bring/brings/bringing] a copy of the agenda.|Hãy mang theo một bản chương trình họp.|Sau please trong lời yêu cầu dùng nguyên mẫu.",
    "The meeting will [be recorded/be record/recorded] for remote staff.|Buổi họp sẽ được ghi lại cho nhân viên làm từ xa.|Bị động tương lai dùng will be và V3.",
    "Anyone [who/whom/whose] needs a headset should contact IT.|Ai cần tai nghe nên liên hệ bộ phận công nghệ thông tin.|Who làm chủ ngữ của needs.",
    "We look forward to [seeing/see/saw] you there.|Chúng tôi mong được gặp các bạn tại đó.|To sau look forward là giới từ nên dùng V-ing.",
  ],
  [
    "Thông báo · Bảo trì",
    "The building will undergo maintenance this weekend. Visitors should use the east entrance.",
    "The main doors will remain [closed/close to/closure] until Monday.|Các cửa chính sẽ đóng đến thứ Hai.|Remain nhận bổ ngữ tính từ closed chỉ trạng thái.",
    "All deliveries must [go/goes/going] through the loading dock.|Mọi lô hàng phải qua khu bốc dỡ.|Dùng nguyên mẫu sau must.",
    "A technician will be [working/work/works] on the alarm system.|Một kỹ thuật viên sẽ làm việc với hệ thống báo động.|Will be và V-ing diễn tả hoạt động đang diễn ra trong tương lai.",
    "Call reception if you [need/needs/needing] assistance.|Hãy gọi lễ tân nếu bạn cần giúp đỡ.|Vế if có chủ ngữ you nên dùng need.",
  ],
  [
    "Email · Đơn hàng",
    "Dear customer,\nThank you for your recent order. Two items are temporarily unavailable.",
    "We have already [sent/send/sending] the rest of your order.|Chúng tôi đã gửi phần còn lại của đơn hàng.|Have already cần V3 của send là sent.",
    "The missing items are expected [to arrive/arrive/arriving] on Tuesday.|Dự kiến những món còn thiếu sẽ đến vào thứ Ba.|Be expected đi với to-infinitive.",
    "We will notify you as soon as the shipment [arrives/arrive/arriving].|Chúng tôi sẽ báo ngay khi lô hàng tới.|Shipment là số ít và mệnh đề thời gian dùng hiện tại đơn.",
    "We apologize [for/of/at] the delay.|Chúng tôi xin lỗi vì sự chậm trễ.|Dùng apologize for trước lý do.",
  ],
  [
    "Tuyển dụng · Quản lý cửa hàng",
    "North Street Books is recruiting a store manager. The position is full-time.",
    "Applicants must have [at least/at last/at once] two years of experience.|Ứng viên phải có ít nhất hai năm kinh nghiệm.|At least nêu giới hạn tối thiểu.",
    "The successful candidate will be responsible for [training/train/trained] new employees.|Ứng viên được chọn sẽ phụ trách đào tạo nhân viên mới.|Sau giới từ for dùng V-ing.",
    "Applications should be submitted [by/among/while] Friday at the latest.|Hồ sơ phải được nộp muộn nhất vào thứ Sáu.|By đánh dấu hạn chót.",
    "Only shortlisted candidates will [be contacted/be contact/contacted].|Chỉ ứng viên vào danh sách rút gọn mới được liên hệ.|Candidates nhận hành động nên dùng bị động.",
  ],
  [
    "Ghi nhớ · Công tác phí",
    "To keep travel expenses within budget, please follow the updated procedure.",
    "Each employee [is/are/be] required to keep all receipts.|Mỗi nhân viên phải giữ mọi hóa đơn.|Each employee là chủ ngữ số ít.",
    "Submit the form within ten days of [returning/returns/returned to] from your trip.|Hãy nộp biểu mẫu trong vòng mười ngày sau khi trở về từ chuyến đi.|Dùng V-ing sau giới từ of để diễn đạt hành động.",
    "Claims without receipts may [be rejected/be reject/rejected].|Yêu cầu không kèm hóa đơn có thể bị từ chối.|Dùng may be và V3.",
    "For [further/furthering/furthermore] information, contact Finance.|Để biết thêm thông tin, hãy liên hệ phòng tài chính.|Further làm tính từ bổ nghĩa cho information.",
  ],
  [
    "Thư mời · Hội thảo",
    "Join our annual customer service workshop next month. The event is free for all staff.",
    "Registration [opens/open/opening] on Monday morning.|Đăng ký mở vào sáng thứ Hai.|Registration là chủ ngữ số ít trong thông báo lịch.",
    "Seats are [limited/limit/limitation], so please register early.|Số chỗ có hạn nên hãy đăng ký sớm.|Limited làm bổ ngữ chỉ trạng thái sau are.",
    "You will receive a confirmation email after you [register/registers/registering].|Bạn sẽ nhận email xác nhận sau khi đăng ký.|Dùng hiện tại đơn với you trong mệnh đề thời gian.",
    "Lunch is included [in/among/while] the program.|Bữa trưa được bao gồm trong chương trình.|Cụm từ là be included in.",
  ],
];
for (const [p, [title, intro, ...items]] of workplaceTexts.entries()) {
  items.forEach((line, i) => {
    const [text, vi, rule] = line.split("|");
    const [pre, inside, post] = text.split(/[\[\]]/);
    const options = inside.split("/"),
      key = options[0],
      id = "W" + p + "-" + i;
    const ex = { key, options, vi, gap: pre + "____" + post, sentence: pre + key + post };
    Grammar.index.set(id, {
      id,
      title,
      group: "TOEIC · Công sở",
      level: "TOEIC",
      rule,
      examples: [ex],
      workplace: true,
      p,
      i,
      intro,
    });
  });
}
