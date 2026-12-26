// Topic numbers link these tasks to the original Part 1 catalogue.
// Each discussion row contains a question, a position, a reason, an example and a qualification.
const speakingSets = [
  {
    topic: 10,
    phrases: [
      ["track down a bug", "tìm ra lỗi"],
      ["work under pressure", "làm việc dưới áp lực"],
    ],
    cue: [
      "Describe a difficult task you completed at work or school.",
      "Kể về một nhiệm vụ khó bạn đã hoàn thành ở nơi làm việc hoặc trường học.",
    ],
    points: [
      "What the task was|Nhiệm vụ là gì",
      "Why it was difficult|Điều gì khiến nó khó",
      "How you dealt with it|Bạn đã giải quyết ra sao",
      "How you felt afterwards|Cảm xúc sau đó",
    ],
    story: [
      "Last autumn I had to track down a bug in a drawing app that our team was about to release.|Mùa thu năm ngoái mình phải tìm một lỗi trong ứng dụng vẽ mà nhóm sắp phát hành.",
      "A few people had lost their drawings, but every time I tried saving one on my own phone, it worked perfectly.|Vài người bị mất tranh, nhưng mỗi lần mình thử lưu trên máy mình thì đều thành công.",
      "One of them had spent an entire evening drawing a portrait for her sister, so I felt personally responsible.|Một người đã dành cả tối vẽ chân dung tặng chị nên mình thấy bản thân có trách nhiệm.",
      "I asked her to talk me through exactly what she had done, right down to the last tap.|Mình nhờ cô ấy kể lại từng thao tác, đến cả lần chạm cuối cùng.",
      "It turned out that she had switched to another app while the picture was still being saved.|Hóa ra cô ấy chuyển sang ứng dụng khác khi tranh vẫn đang được lưu.",
      "Once I could reproduce the problem, I changed the way we saved files and asked a colleague to test the fix.|Khi tái hiện được lỗi, mình đổi cách lưu tệp và nhờ đồng nghiệp kiểm tra bản sửa.",
      "We even tried answering a call halfway through a save, which was something our usual tests had missed.|Bọn mình còn thử nhận cuộc gọi giữa lúc lưu, tình huống mà bộ kiểm thử thường ngày đã bỏ sót.",
      "I was relieved when it worked, but what really stayed with me was how much I learnt just by listening to a user.|Mình nhẹ cả người khi sửa được, nhưng điều mình nhớ nhất là đã học được rất nhiều chỉ nhờ lắng nghe người dùng.",
    ],
    discussion: [
      "Should employers reward teamwork or individual performance?|Nên thưởng cho tập thể hay cá nhân?|I think both matter.|Mình nghĩ cả hai đều quan trọng.|Shared goals give people a reason to help each other.|Mục tiêu chung khuyến khích mọi người giúp nhau.|A developer who spends a day helping a colleague may save the whole team a week.|Một lập trình viên dành một ngày giúp đồng nghiệp có thể tiết kiệm cả tuần cho nhóm.|Unless managers notice that contribution, a reward based on individual output can actually discourage cooperation.|Nếu quản lý bỏ qua đóng góp đó, thưởng theo sản lượng cá nhân có thể làm mọi người ngại hợp tác.",
      "Is working under pressure a useful skill?|Làm việc dưới áp lực có phải kỹ năng hữu ích không?|It helps in an emergency.|Kỹ năng này hữu ích lúc khẩn cấp.|People need to decide what can wait.|Mọi người cần biết việc nào có thể để sau.|When an online shop stops working, restoring access matters more than updating the design.|Khi cửa hàng trực tuyến bị lỗi, khôi phục truy cập quan trọng hơn cập nhật thiết kế.|If every task is treated as urgent, though, even experienced staff start making avoidable mistakes.|Tuy vậy, nếu việc gì cũng gấp thì ngay cả người có kinh nghiệm cũng bắt đầu mắc lỗi có thể tránh được.",
      "How might automation affect people starting their careers?|Tự động hóa có thể ảnh hưởng thế nào tới người mới đi làm?|It could make the first job harder to find.|Công việc đầu tiên có thể khó tìm hơn.|Many routine tasks used to be given to beginners.|Nhiều việc thường lệ trước đây được giao cho người mới.|A junior designer might once have spent days preparing different sizes of the same image.|Trước đây một nhân viên thiết kế mới có thể dành nhiều ngày chỉnh kích thước cùng một ảnh.|If that work disappears, companies will need other ways to give new staff practical experience.|Nếu công việc đó biến mất, doanh nghiệp sẽ cần cách khác để nhân viên mới tích lũy kinh nghiệm.",
      "Who should pay for professional training?|Ai nên trả chi phí đào tạo nghề nghiệp?|It depends on who benefits.|Còn tùy vào bên hưởng lợi.|Companies should cover the skills they require for a job.|Công ty nên chi trả cho các kỹ năng họ yêu cầu.|If a hospital adopts a new booking system, staff should learn it during paid hours.|Nếu bệnh viện dùng hệ thống đặt lịch mới thì nhân viên nên được học trong giờ hưởng lương.|For a qualification that opens doors elsewhere, sharing the cost might be fairer.|Với bằng cấp mở ra cơ hội ở nơi khác, chia sẻ chi phí có thể công bằng hơn.",
    ],
  },
  {
    topic: 50,
    name: "Technology",
    vi: "Công nghệ",
    phrases: [
      ["get around", "đi lại"],
      ["rely on a device", "phụ thuộc vào thiết bị"],
    ],
    cue: ["Describe a piece of technology you find useful.", "Mô tả một thiết bị công nghệ hữu ích với bạn."],
    points: [
      "What it is|Thiết bị gì",
      "When you got it|Bạn có nó khi nào",
      "How you use it|Bạn dùng thế nào",
      "Why it matters to you|Vì sao nó quan trọng với bạn",
    ],
    story: [
      "The device I probably rely on most is a second-hand phone I bought just before I moved to a new city.|Thiết bị mình dùng nhiều nhất có lẽ là chiếc điện thoại cũ mua ngay trước khi chuyển đến thành phố mới.",
      "I got it from a friend about two years ago, mainly because my old phone could barely hold a charge.|Mình mua lại của bạn khoảng hai năm trước, chủ yếu vì máy cũ rất nhanh hết pin.",
      "The screen has a tiny crack in one corner, but the battery still lasts me a full day.|Màn hình hơi nứt ở một góc nhưng pin vẫn đủ dùng cả ngày.",
      "I use it to get around, particularly when I need to change buses somewhere I have never been before.|Mình dùng nó để tìm đường, nhất là khi cần đổi xe buýt ở một nơi chưa từng tới.",
      "On my first morning at work, I got off at the wrong stop and had no idea which way to walk.|Sáng đầu tiên đi làm, mình xuống nhầm trạm và chẳng biết đi hướng nào.",
      "Luckily I had downloaded a map the night before, so I found a shortcut and got there just in time.|May là mình đã tải bản đồ từ tối hôm trước nên tìm được đường tắt và đến vừa kịp.",
      "These days I save places that look interesting and try a different route home every Friday.|Giờ mình lưu những chỗ thú vị và thử đường về khác mỗi thứ Sáu.",
      "What I appreciate most is the confidence it gives me to explore somewhere unfamiliar on my own.|Điều mình quý nhất là nó giúp mình tự tin khám phá nơi xa lạ một mình.",
    ],
    discussion: [
      "Do people rely too heavily on their phones?|Mọi người có quá phụ thuộc điện thoại không?|In some situations they do.|Trong một số tình huống thì có.|It is easy to follow directions without paying attention to your surroundings.|Rất dễ làm theo chỉ dẫn mà không để ý xung quanh.|Someone might take the same route every day and still struggle if their battery dies.|Có người ngày nào cũng đi cùng tuyến mà vẫn lúng túng khi hết pin.|For someone with limited vision, though, spoken directions can actually mean greater independence.|Tuy nhiên với người thị lực kém, chỉ dẫn bằng giọng nói lại có thể giúp họ tự lập hơn.",
      "Should schools restrict phone use?|Trường học có nên hạn chế điện thoại không?|I would limit it during lessons.|Mình sẽ hạn chế trong tiết học.|Even a short message can break a student's concentration.|Một tin nhắn ngắn cũng có thể làm học sinh mất tập trung.|A teacher could ask everyone to put their phones away during a discussion.|Giáo viên có thể yêu cầu cả lớp cất điện thoại khi thảo luận.|A complete ban seems excessive when the same device can record a science experiment or help with pronunciation.|Cấm hoàn toàn có vẻ quá mức khi chính thiết bị ấy có thể ghi lại thí nghiệm hoặc hỗ trợ phát âm.",
      "How can cities make digital services more accessible?|Thành phố có thể giúp người dân tiếp cận dịch vụ số bằng cách nào?|They could simplify the first few steps.|Họ có thể đơn giản hóa vài bước đầu.|A complicated sign-up process puts people off.|Thủ tục đăng ký phức tạp khiến người ta ngại dùng.|Libraries could offer short sessions where residents practise making appointments online.|Thư viện có thể tổ chức buổi ngắn để người dân thực hành đặt lịch trực tuyến.|Keeping a phone line open would also help anyone who cannot afford a reliable connection.|Duy trì đường dây điện thoại cũng giúp người không đủ tiền trả cho kết nối ổn định.",
      "Why do people replace devices that still work?|Vì sao mọi người thay thiết bị vẫn còn dùng được?|Advertising plays a part.|Quảng cáo có một phần ảnh hưởng.|A new camera can make an older model seem dated.|Camera mới có thể làm mẫu cũ trông lỗi thời.|Someone who rarely takes photos might still be tempted by a better lens.|Người ít chụp ảnh vẫn có thể bị thu hút bởi ống kính tốt hơn.|Sometimes the choice is practical, though, especially when a device stops receiving security updates.|Đôi khi đó là lựa chọn thiết thực, nhất là khi thiết bị ngừng nhận cập nhật bảo mật.",
    ],
  },
  {
    topic: 11,
    phrases: [
      ["break a task down", "chia nhỏ nhiệm vụ"],
      ["learn by doing", "học qua thực hành"],
    ],
    cue: ["Describe a skill you learnt from another person.", "Kể về kỹ năng bạn học được từ người khác."],
    points: [
      "What you learnt|Bạn học gì",
      "Who taught you|Ai dạy bạn",
      "How you practised|Bạn thực hành thế nào",
      "How you use the skill now|Bây giờ bạn áp dụng ra sao",
    ],
    story: [
      "One skill I learnt at university was how to give a short talk without reading every word from a screen.|Một kỹ năng mình học ở đại học là thuyết trình ngắn mà không đọc từng chữ trên màn hình.",
      "A classmate called Linh taught me when we were preparing a presentation about the cost of living in our city.|Một bạn cùng lớp tên Linh đã dạy mình khi cả hai chuẩn bị bài thuyết trình về chi phí sinh hoạt trong thành phố.",
      "At our first rehearsal I was so nervous that I barely looked up, even when somebody asked a question.|Lúc tập lần đầu mình hồi hộp đến mức hầu như không ngẩng lên, kể cả khi có người hỏi.",
      "Linh helped me break the task down by asking me to explain just one chart to her over coffee.|Linh giúp mình chia nhỏ nhiệm vụ bằng cách nhờ mình giải thích một biểu đồ khi đi uống cà phê.",
      "She then took my notes away and asked what I would tell a friend who was looking for a flat.|Rồi bạn ấy cất ghi chú của mình đi và hỏi mình sẽ nói gì với một người bạn đang tìm căn hộ.",
      "We practised like that every afternoon for a week, using a single picture to remind us of each point.|Suốt một tuần, chiều nào bọn mình cũng tập như vậy, mỗi ý chỉ dùng một hình để gợi nhớ.",
      "By Friday I could explain why rents had gone up without having to remember a single line of my script.|Đến thứ Sáu mình giải thích được vì sao tiền thuê tăng mà chẳng cần thuộc một dòng nào.",
      "I still use her method in meetings because it leaves me free to notice when someone looks confused.|Mình vẫn dùng cách đó khi họp vì nhờ vậy mình có thể nhận ra lúc người nghe chưa hiểu.",
    ],
    discussion: [
      "When is it better to learn by doing?|Khi nào học qua thực hành hiệu quả hơn?|It works well for practical skills.|Cách này hợp với kỹ năng thực tế.|You get feedback straight away.|Bạn nhận phản hồi ngay.|A cook can taste a sauce and adjust the seasoning as it simmers.|Đầu bếp có thể nếm và chỉnh gia vị khi sốt đang sôi nhẹ.|Where mistakes are costly, it makes sense to practise under supervision first.|Khi sai sót gây hậu quả lớn, nên thực hành có giám sát trước.",
      "What makes a teacher memorable?|Điều gì làm học sinh nhớ mãi một giáo viên?|I think personal attention matters.|Mình nghĩ sự quan tâm riêng rất quan trọng.|Students remember feeling understood.|Học sinh nhớ cảm giác được thấu hiểu.|A quiet child might remember the teacher who let them practise in pairs before addressing the class.|Một em ít nói có thể nhớ người thầy cho em tập theo cặp trước khi nói trước lớp.|That small adjustment can change how willing someone is to participate for years afterwards.|Thay đổi nhỏ đó có thể ảnh hưởng tới sự chủ động tham gia của một người trong nhiều năm.",
      "Should exams include more group projects?|Các kỳ thi có nên có thêm dự án nhóm không?|I would include some.|Mình sẽ đưa vào một số dự án.|They show how well students share responsibility.|Chúng cho thấy học sinh biết chia sẻ trách nhiệm đến đâu.|A class could design a garden together and explain how they divided the work.|Một lớp có thể cùng thiết kế khu vườn và giải thích cách chia việc.|I would still ask each student to defend a decision so that quieter members receive credit.|Mình vẫn sẽ yêu cầu từng em giải thích một quyết định để cả những em ít nói cũng được ghi nhận.",
      "Will online courses replace classrooms?|Khóa học trực tuyến sẽ thay thế lớp học chứ?|I doubt they will replace them completely.|Mình không nghĩ chúng sẽ thay thế hoàn toàn.|Some learners need regular personal contact.|Một số người học cần thường xuyên gặp người khác.|A recorded lecture is easy to replay, but it cannot notice a puzzled expression.|Bài giảng ghi hình dễ xem lại nhưng không thể nhận ra nét mặt bối rối.|A mixture of independent study and small workshops could suit people who need both flexibility and support.|Kết hợp tự học và các buổi thực hành nhóm nhỏ có thể hợp với người cần cả sự linh hoạt lẫn hỗ trợ.",
    ],
  },
  {
    topic: 20,
    phrases: [
      ["bring people together", "gắn kết mọi người"],
      ["within walking distance", "gần đến mức đi bộ được"],
    ],
    cue: ["Describe a place in your hometown that has changed.", "Mô tả một nơi đã thay đổi ở quê bạn."],
    points: [
      "Where it is|Địa điểm ở đâu",
      "What it used to look like|Trước đây trông thế nào",
      "What has changed|Có gì thay đổi",
      "How you feel about it|Cảm nhận của bạn",
    ],
    story: [
      "There is a stretch of river within walking distance of my parents' house that looks completely different these days.|Có một đoạn sông cách nhà bố mẹ mình một quãng đi bộ, giờ trông khác hẳn.",
      "When I was little, the bank was lined with old sheds where fishermen kept their nets and wooden boats.|Hồi mình còn bé, dọc bờ sông có những lán cũ để ngư dân cất lưới và thuyền gỗ.",
      "I used to cycle past on the way to school and wave to my uncle as he unloaded the morning catch.|Mình thường đạp xe qua đó đi học và vẫy tay chào bác lúc bác dỡ cá đánh bắt buổi sáng.",
      "About three years ago the town moved the boats downstream and built a wide path along the water.|Khoảng ba năm trước thị trấn chuyển thuyền xuống hạ lưu và làm lối đi rộng ven sông.",
      "They kept one of the sheds and turned it into a little exhibition space for photographs of the old harbour.|Họ giữ lại một lán và biến nó thành phòng trưng bày nhỏ về cảng xưa.",
      "Now families go there after dinner, and on Sunday mornings a group of older residents teach children to fish.|Giờ các gia đình đến đó sau bữa tối, còn sáng chủ nhật một nhóm người lớn tuổi dạy trẻ câu cá.",
      "Last time I went, I spotted my uncle in one of the photographs and sent him a picture of it.|Lần gần nhất mình nhận ra bác trong một bức ảnh và chụp gửi bác xem.",
      "Although I miss the noise of the boats, I love the way the new space brings people together.|Dù nhớ tiếng thuyền, mình thích cách không gian mới gắn kết mọi người.",
    ],
    discussion: [
      "Should towns preserve old buildings?|Các thị trấn có nên giữ công trình cũ không?|I would keep buildings with a local story.|Mình sẽ giữ những nơi gắn với câu chuyện địa phương.|They help residents understand how their town grew.|Chúng giúp dân hiểu thị trấn phát triển ra sao.|An old factory could house a market while keeping its original brick walls.|Nhà máy cũ có thể trở thành chợ mà vẫn giữ tường gạch ban đầu.|Whether that is worthwhile depends partly on how much it would cost to make the building safe.|Việc đó có đáng làm hay không một phần tùy vào chi phí bảo đảm an toàn công trình.",
      "How can planners encourage people to walk?|Nhà quy hoạch có thể khuyến khích đi bộ thế nào?|They should connect places people actually use.|Họ nên kết nối những nơi mọi người thực sự lui tới.|A pleasant path is of little use if it ends at a busy road.|Đường đi đẹp cũng ít ích lợi nếu kết thúc ở con đường đông xe.|A safe crossing between a school and a park could change a family's daily routine.|Lối sang đường an toàn giữa trường và công viên có thể thay đổi thói quen hằng ngày của một gia đình.|In hotter cities, shade along the route might matter just as much as distance.|Ở thành phố nóng hơn, bóng mát trên đường có thể quan trọng ngang khoảng cách.",
      "Who should decide how public spaces are used?|Ai nên quyết định cách sử dụng không gian công cộng?|Local residents should have a say.|Cư dân địa phương nên có tiếng nói.|They know what happens there at different times.|Họ biết nơi đó diễn ra hoạt động gì ở từng thời điểm.|A square that looks empty at noon might host a busy evening market.|Quảng trường trông vắng lúc trưa có thể có chợ tối nhộn nhịp.|Planners still need to consider people who rarely attend meetings, including children.|Nhà quy hoạch vẫn cần xét tới những người ít dự họp, kể cả trẻ em.",
      "Can improving a neighbourhood cause problems?|Cải tạo khu phố có thể gây vấn đề gì không?|Yes, it can push up rents.|Có, việc này có thể làm tăng tiền thuê.|More people want to move in when facilities improve.|Khi tiện ích tốt hơn, nhiều người muốn chuyển đến.|A family shop may struggle to renew its lease after a popular park opens nearby.|Một cửa hàng gia đình có thể khó gia hạn thuê sau khi công viên nổi tiếng mở gần đó.|Unless existing residents can afford to stay, the benefits may go mainly to newcomers.|Nếu cư dân cũ không đủ tiền ở lại, phần lớn lợi ích có thể thuộc về người mới đến.",
    ],
  },
  {
    topic: 70,
    phrases: [
      ["make a detour", "đi đường vòng"],
      ["miss a connection", "lỡ một chuyến nối tiếp"],
    ],
    cue: ["Describe a journey that did not go as planned.", "Kể về một chuyến đi không đúng kế hoạch."],
    points: [
      "Where you were going|Bạn đi đâu",
      "Who was with you|Bạn đi với ai",
      "What went wrong|Đã có trục trặc gì",
      "What you learnt|Bạn rút ra điều gì",
    ],
    story: [
      "Last summer my cousin and I took a train to a small coastal town where a friend was getting married.|Hè năm ngoái mình và em họ đi tàu đến một thị trấn ven biển dự đám cưới bạn.",
      "We had booked an early train because we wanted to help set up the tables before the guests arrived.|Bọn mình đặt chuyến sớm vì muốn phụ kê bàn trước khi khách đến.",
      "My cousin was carrying a box of handmade place cards that the bride had spent weeks decorating.|Em họ mình mang theo hộp thẻ tên chỗ ngồi mà cô dâu đã dành nhiều tuần trang trí.",
      "Halfway there the train stopped for nearly an hour, and by the time we reached the next station we had missed our connection.|Đi được nửa đường thì tàu dừng gần một tiếng, đến ga tiếp theo bọn mình đã lỡ chuyến nối.",
      "The next train was not due until the evening, so waiting would have meant missing the wedding altogether.|Mãi đến tối mới có tàu tiếp nên nếu đợi thì bọn mình sẽ lỡ cả đám cưới.",
      "A woman at the ticket office suggested taking a local bus, which meant making a detour through the hills.|Một cô ở quầy vé gợi ý đi xe buýt địa phương, tức là phải vòng qua vùng đồi.",
      "We arrived just as the first guests were walking in and handed out the cards ourselves.|Bọn mình đến đúng lúc những vị khách đầu tiên bước vào và tự tay phát thẻ.",
      "Ever since that trip I have allowed an extra day whenever I travel for something I cannot afford to miss.|Từ chuyến đó mình luôn dành dư một ngày khi đi dự sự kiện quan trọng không thể bỏ lỡ.",
    ],
    discussion: [
      "Why do some travellers avoid detailed plans?|Vì sao một số du khách tránh lên kế hoạch chi tiết?|They enjoy having a choice each morning.|Họ thích được lựa chọn mỗi sáng.|A fixed schedule can make a holiday feel like work.|Lịch cố định có thể khiến kỳ nghỉ giống như đi làm.|Someone might want to spend an extra day in a village they discover by chance.|Có người muốn ở thêm một ngày tại ngôi làng tình cờ khám phá.|That freedom is easier to enjoy outside the busy season, when rooms are still available.|Sự tự do đó dễ tận hưởng hơn ngoài mùa cao điểm khi vẫn còn phòng.",
      "How can tourism benefit small towns?|Du lịch có thể giúp thị trấn nhỏ ra sao?|It can support local businesses.|Du lịch có thể hỗ trợ kinh doanh địa phương.|Visitors spend money on services that residents also use.|Khách chi tiền cho những dịch vụ người dân cũng dùng.|A bus route might survive because tourists fill the empty seats in summer.|Một tuyến xe buýt có thể duy trì nhờ khách du lịch lấp chỗ trống mùa hè.|More of that income stays in the town when local people own the businesses.|Nhiều thu nhập hơn được giữ lại khi doanh nghiệp thuộc người địa phương.",
      "Should governments make train travel cheaper?|Chính phủ có nên giảm giá đi tàu không?|I would start with busy commuter routes.|Mình sẽ bắt đầu với tuyến đi làm đông khách.|Lower fares could persuade drivers to leave their cars at home.|Vé rẻ hơn có thể thuyết phục tài xế để xe ở nhà.|A monthly pass might save a family enough to give up a second car.|Vé tháng có thể giúp gia đình tiết kiệm đủ để bỏ chiếc xe thứ hai.|If trains are already crowded, extra services may be a better investment first.|Nếu tàu đã chật thì tăng chuyến trước có thể là khoản đầu tư tốt hơn.",
      "Does travel always help people understand other cultures?|Du lịch có luôn giúp hiểu văn hóa khác không?|It depends on how people spend their time.|Tùy họ dành thời gian làm gì.|It is possible to travel abroad and meet very few local people.|Có thể đi nước ngoài mà gặp rất ít người bản địa.|Taking a cooking class with a family can reveal more about daily life than a tour of famous buildings.|Học nấu ăn cùng gia đình bản địa có thể cho biết nhiều về đời sống hơn đi xem công trình nổi tiếng.|Even then, one household can only offer a glimpse of a much wider culture.|Dù vậy, một gia đình chỉ cho thấy một phần nhỏ của nền văn hóa rộng lớn.",
    ],
  },
  {
    topic: 1,
    phrases: [
      ["pass a recipe down", "truyền lại công thức"],
      ["set aside time", "dành riêng thời gian"],
    ],
    cue: [
      "Describe a family tradition you would like to keep.",
      "Mô tả một truyền thống gia đình bạn muốn gìn giữ.",
    ],
    points: [
      "What the tradition is|Truyền thống gì",
      "When it takes place|Diễn ra khi nào",
      "What you do|Bạn làm những gì",
      "Why you value it|Tại sao bạn trân trọng điều đó",
    ],
    story: [
      "Every year just before the new year my family gets together to make a special rice cake at my grandmother's house.|Mỗi năm ngay trước Tết, gia đình mình lại tụ họp làm bánh gạo đặc biệt ở nhà bà.",
      "We set aside a whole Sunday for it because preparing the leaves and cooking the rice takes most of the day.|Nhà mình dành hẳn một ngày chủ nhật vì chuẩn bị lá và nấu gạo mất gần cả ngày.",
      "When I was little my only job was to wipe the leaves dry, which seemed terribly boring at the time.|Hồi bé mình chỉ được giao lau khô lá, lúc ấy thấy chán vô cùng.",
      "Now I sit beside my grandmother and help her fold the leaves into squares before we add the filling.|Giờ mình ngồi cạnh bà, giúp bà gấp lá thành hình vuông trước khi cho nhân.",
      "She never measures anything, so last year I filmed her hands to see exactly how much rice she used.|Bà chẳng bao giờ đong đếm nên năm ngoái mình quay lại tay bà để xem chính xác bà dùng bao nhiêu gạo.",
      "While the cakes are cooking, everyone stays up talking and telling stories about relatives who live far away.|Trong lúc nấu bánh, mọi người thức trò chuyện và kể chuyện những người họ hàng sống xa.",
      "My sister lives abroad now, and we often call her so she can join in for a little while.|Chị mình giờ sống ở nước ngoài nên nhà mình hay gọi để chị cùng tham gia một lát.",
      "I would love to pass the recipe down because making it gives us a reason to spend an entire day together.|Mình muốn truyền lại công thức vì làm bánh cho cả nhà một lý do để ở bên nhau trọn ngày.",
    ],
    discussion: [
      "Why are family traditions important to children?|Vì sao truyền thống gia đình quan trọng với trẻ em?|They give children a sense of belonging.|Chúng giúp trẻ cảm thấy mình thuộc về gia đình.|A familiar event gives everyone a role.|Một dịp quen thuộc cho mỗi người một vai trò.|Even a small child can help lay the table for a family meal.|Ngay cả trẻ nhỏ cũng có thể giúp dọn bàn ăn gia đình.|What matters is being included, even if the celebration itself is quite simple.|Điều quan trọng là được tham gia, dù lễ mừng rất giản dị.",
      "How have working hours affected family life?|Giờ làm ảnh hưởng thế nào tới đời sống gia đình?|Shared meals can be harder to arrange.|Bữa ăn chung có thể khó sắp xếp hơn.|People in the same household often work different shifts.|Người cùng nhà thường làm khác ca.|A nurse coming home in the morning may see the children only briefly before school.|Y tá về nhà buổi sáng có thể chỉ gặp con một lát trước giờ đi học.|Predictable hours can make as much difference as shorter ones because families can plan ahead.|Giờ giấc ổn định có thể hữu ích ngang việc giảm giờ làm vì gia đình có thể lên kế hoạch trước.",
      "Can video calls keep families close?|Gọi video có thể giúp gia đình gắn bó không?|They can help a great deal.|Chúng giúp ích rất nhiều.|People get to share ordinary moments across long distances.|Mọi người có thể chia sẻ khoảnh khắc đời thường dù ở xa.|A grandparent can listen to a child reading a story before bed.|Ông bà có thể nghe cháu đọc truyện trước khi ngủ.|It is still difficult to offer practical help from a distance when somebody falls ill.|Tuy vậy vẫn khó hỗ trợ thiết thực từ xa khi có người bị ốm.",
      "Should younger people adapt old customs?|Người trẻ có nên thay đổi phong tục cũ không?|I think they should have that choice.|Mình nghĩ họ nên có quyền lựa chọn.|Customs survive when they fit people's lives.|Phong tục tồn tại khi phù hợp với đời sống.|A family might move a celebration to the weekend so that everyone can attend.|Gia đình có thể chuyển lễ mừng sang cuối tuần để mọi người đều dự được.|Asking older relatives which parts matter most can prevent a practical change from causing offence.|Hỏi người lớn tuổi xem phần nào quan trọng nhất có thể tránh gây phật lòng khi thay đổi vì lý do thực tế.",
    ],
  },
];

// A worked example for the first Work question. Each line is a separate shadowing unit.
const developerAnswers = [
  [
    "I work as an Android developer.|Mình làm lập trình viên Android.",
    "I make apps for phones.|Mình làm ứng dụng điện thoại.",
  ],
  [
    "I work full time as an Android developer.|Mình làm lập trình viên Android toàn thời gian.",
    "I enjoy making apps because I like solving problems.|Mình thích làm ứng dụng vì thích giải quyết vấn đề.",
  ],
  [
    "I'm an Android developer at a small software company.|Mình là lập trình viên Android tại một công ty phần mềm nhỏ.",
    "I spend most of my time building new features and fixing bugs in our apps.|Mình dành phần lớn thời gian phát triển tính năng và sửa lỗi ứng dụng.",
  ],
  [
    "I work on Android apps, mostly using Kotlin.|Mình làm ứng dụng Android, chủ yếu dùng Kotlin.",
    "At the moment I'm improving a drawing app so that it runs smoothly on older phones.|Hiện mình đang cải thiện ứng dụng vẽ để nó chạy mượt trên điện thoại đời cũ.",
  ],
  [
    "I'm an Android developer, and I mainly build mobile apps using Kotlin.|Mình là lập trình viên Android và chủ yếu xây dựng ứng dụng di động bằng Kotlin.",
    "What I particularly enjoy is figuring out why a feature works perfectly on one phone but crashes on another.|Mình đặc biệt thích tìm hiểu vì sao một tính năng chạy tốt trên máy này nhưng lại bị lỗi trên máy khác.",
  ],
  [
    "I build Android apps for a living.|Công việc của mình là phát triển ứng dụng Android.",
    "Lately I've been trying to cut down the time it takes to save a drawing, which is trickier than it sounds on older devices.|Gần đây mình đang cố rút ngắn thời gian lưu tranh, một việc phức tạp hơn tưởng tượng trên thiết bị cũ.",
  ],
  [
    "I'm an Android developer on a small team that makes drawing apps.|Mình là lập trình viên Android trong một nhóm nhỏ làm ứng dụng vẽ.",
    "My favourite part is tracking down those elusive bugs that only crop up when someone uses the app in a way we hadn't anticipated.|Mình thích nhất việc truy tìm những lỗi khó nắm bắt chỉ xuất hiện khi ai đó dùng ứng dụng theo cách bọn mình không lường trước.",
  ],
].map((answer) => answer.map((line) => line.split("|")));

// Two expressions per discussion question, in the order used by each set.
const discussionPhrases = {
  10: [
    ["shared goals|mục tiêu chung", "individual output|kết quả làm việc của cá nhân"],
    ["in an emergency|trong tình huống khẩn cấp", "avoidable mistakes|lỗi có thể tránh được"],
    ["routine tasks|việc thường lệ", "practical experience|kinh nghiệm thực tế"],
    ["during paid hours|trong giờ hưởng lương", "opens doors|mở ra cơ hội"],
  ],
  50: [
    ["paying attention to|chú ý đến", "limited vision|thị lực hạn chế"],
    ["break a student's concentration|khiến học sinh mất tập trung", "a complete ban|lệnh cấm hoàn toàn"],
    ["sign-up process|quy trình đăng ký", "reliable connection|kết nối ổn định"],
    ["seem dated|có vẻ lỗi thời", "security updates|bản cập nhật bảo mật"],
  ],
  11: [
    ["straight away|ngay lập tức", "under supervision|dưới sự giám sát"],
    ["personal attention|sự quan tâm riêng", "practise in pairs|luyện tập theo cặp"],
    ["share responsibility|chia sẻ trách nhiệm", "receive credit|được ghi nhận"],
    ["a puzzled expression|vẻ mặt bối rối", "independent study|tự học"],
  ],
  20: [
    ["original brick walls|tường gạch nguyên bản", "depends partly on|phụ thuộc một phần vào"],
    ["of little use|ít có ích", "a safe crossing|lối sang đường an toàn"],
    ["have a say|có tiếng nói", "attend meetings|tham dự các cuộc họp"],
    ["push up rents|đẩy giá thuê lên", "renew its lease|gia hạn hợp đồng thuê"],
  ],
  70: [
    ["a fixed schedule|lịch trình cố định", "by chance|tình cờ"],
    ["local businesses|doanh nghiệp địa phương", "a bus route|một tuyến xe buýt"],
    ["commuter routes|tuyến đi làm", "a monthly pass|vé tháng"],
    ["daily life|đời sống thường ngày", "a glimpse of|một góc nhìn thoáng qua về"],
  ],
  1: [
    ["a sense of belonging|cảm giác thuộc về", "lay the table|dọn bàn ăn"],
    ["work different shifts|làm việc khác ca", "plan ahead|lên kế hoạch trước"],
    ["across long distances|dù cách xa nhau", "offer practical help|hỗ trợ thiết thực"],
    ["fit people's lives|phù hợp với đời sống", "causing offence|gây phật lòng"],
  ],
};

// For each follow-up, alternate openings and details keep the same speaker throughout Work.
const developerFollowups = [
  [
    "I like fixing bugs.|Mình thích sửa lỗi.",
    "I enjoy finding out why an app has stopped working.|Mình thích tìm hiểu nguyên nhân ứng dụng ngừng chạy.",
    "It feels good when the app works again.|Khi ứng dụng chạy lại được mình thấy rất vui.",
    "Last week I finally fixed a crash that had been bothering us for days.|Tuần trước mình đã sửa được lỗi làm ứng dụng bị văng khiến cả nhóm đau đầu mấy ngày.",
    "I get a real sense of achievement from solving a problem nobody can reproduce at first.|Mình thấy rất thỏa mãn khi giải quyết được vấn đề ban đầu không ai tái hiện được.",
    "Often a tiny detail in a user's description is what gives the whole thing away.|Thường chính một chi tiết nhỏ trong lời kể của người dùng lại tiết lộ nguyên nhân.",
    "For me, the most rewarding part is piecing together the clues behind an intermittent crash.|Với mình, điều đáng công nhất là ghép các manh mối để tìm nguyên nhân lỗi văng ứng dụng lúc có lúc không.",
  ],
  [
    "About three years.|Khoảng ba năm.",
    "I've been developing Android apps for about three years.|Mình phát triển ứng dụng Android khoảng ba năm rồi.",
    "I started with a small team.|Mình bắt đầu ở một nhóm nhỏ.",
    "When I joined, I mostly fixed small problems with the layout.|Lúc mới vào mình chủ yếu sửa những lỗi nhỏ về bố cục.",
    "It's been just over three years since I landed my first Android job.|Đã hơn ba năm một chút kể từ lúc mình có công việc Android đầu tiên.",
    "These days I see features through from the initial sketch to the final release.|Giờ mình phụ trách tính năng từ bản phác thảo đầu tiên đến lúc phát hành.",
    "I joined the team a little over three years ago, initially to help with minor interface changes.|Mình vào nhóm hơn ba năm trước, ban đầu để hỗ trợ những thay đổi nhỏ về giao diện.",
  ],
  [
    "I liked making things.|Mình thích tạo ra sản phẩm.",
    "I chose this career because I liked building things people could use.|Mình chọn nghề này vì thích làm ra thứ mọi người dùng được.",
    "My first project was a simple game.|Dự án đầu tiên của mình là một trò chơi đơn giản.",
    "At university I built a little game and watched my friends play it between classes.|Ở đại học mình làm một trò chơi nhỏ và thấy bạn bè chơi giữa giờ.",
    "I was drawn to mobile development because I could see the results of my work almost immediately.|Mình bị thu hút bởi lập trình di động vì gần như thấy ngay kết quả công việc.",
    "Seeing friends use something I had made in my spare time convinced me to pursue it professionally.|Thấy bạn bè dùng sản phẩm mình làm lúc rảnh đã thuyết phục mình theo nghề.",
    "What drew me in was the short gap between having an idea and putting a working version in someone's hands.|Điều hấp dẫn mình là khoảng thời gian ngắn từ lúc có ý tưởng đến khi đưa được sản phẩm chạy được cho người khác.",
  ],
  [
    "I'd like fewer meetings.|Mình muốn ít cuộc họp hơn.",
    "I'd move our meetings to the afternoon.|Mình muốn chuyển các cuộc họp sang buổi chiều.",
    "I work better in the morning.|Mình làm việc tốt hơn vào buổi sáng.",
    "I find it hard to concentrate when I have to keep stopping for a call.|Mình khó tập trung khi cứ phải dừng lại để nghe gọi.",
    "I'd set aside a couple of hours every morning for uninterrupted work.|Mình muốn dành vài tiếng mỗi sáng để làm việc liền mạch.",
    "Once I lose my train of thought, it can take ages to work out where I left off.|Một khi mất mạch suy nghĩ thì mình mất rất lâu mới nhớ đang làm đến đâu.",
    "If it were up to me, mornings would be kept free of meetings, particularly when we're debugging.|Nếu được quyết định thì mình sẽ để buổi sáng không có lịch họp, nhất là khi đang sửa lỗi.",
  ],
  [
    "I work with a designer.|Mình làm cùng một bạn thiết kế.",
    "I work most closely with our product designer.|Mình phối hợp nhiều nhất với bạn thiết kế sản phẩm.",
    "We check each screen together.|Bọn mình cùng kiểm tra từng màn hình.",
    "We often compare the design with what actually appears on my phone.|Bọn mình hay so sánh thiết kế với những gì thực sự hiện trên điện thoại.",
    "Our designer and I work side by side whenever we build a new screen.|Mình và bạn thiết kế làm sát nhau mỗi khi xây dựng màn hình mới.",
    "We can usually spot a layout issue in minutes if we try the design on a smaller device.|Thử thiết kế trên máy nhỏ hơn thường giúp bọn mình thấy lỗi bố cục chỉ trong vài phút.",
    "I spend a fair amount of time with our designer, working out how a layout will adapt to different screens.|Mình dành khá nhiều thời gian cùng bạn thiết kế tìm cách điều chỉnh bố cục cho nhiều màn hình.",
  ],
  [
    "Yes, it gets busy.|Có, đôi lúc rất bận.",
    "We're usually busy just before a release.|Bọn mình thường bận ngay trước khi phát hành.",
    "We have a lot of testing to do.|Bọn mình có nhiều thứ phải kiểm thử.",
    "Everyone wants to check that the latest changes work on older phones.|Ai cũng muốn chắc rằng thay đổi mới nhất chạy được trên máy đời cũ.",
    "It's fairly quiet most days, but things get hectic as a deadline approaches.|Thường thì khá yên tĩnh nhưng gần hạn chót lại rất bận.",
    "A last-minute change can mean running through the same checks on a dozen devices all over again.|Một thay đổi phút chót có thể khiến bọn mình phải kiểm tra lại từ đầu trên cả chục thiết bị.",
    "The pace varies considerably depending on how close we are to shipping an update.|Nhịp độ công việc thay đổi khá nhiều tùy vào việc sắp phát hành bản cập nhật hay chưa.",
  ],
  [
    "I prefer the office.|Mình thích văn phòng hơn.",
    "I usually prefer going into the office.|Mình thường thích đến văn phòng hơn.",
    "I can talk to my team there.|Ở đó mình có thể trao đổi với nhóm.",
    "It's easier to show someone a problem on my phone than to describe it in a message.|Cho ai đó xem lỗi trên điện thoại dễ hơn mô tả bằng tin nhắn.",
    "I'd pick the office most days, especially when we're testing a new feature.|Hầu hết các ngày mình chọn văn phòng, nhất là khi đang thử tính năng mới.",
    "A two-minute chat with a colleague can save me an entire afternoon of guessing.|Trao đổi hai phút với đồng nghiệp có thể giúp mình khỏi đoán mò cả chiều.",
    "Much as I enjoy the peace and quiet at home, I tend to get more out of being in the office.|Dù thích sự yên tĩnh ở nhà, mình thường thấy làm ở văn phòng có lợi hơn.",
  ],
  [
    "I was very nervous.|Mình rất hồi hộp.",
    "I was worried about making a mistake on my first day.|Ngày đầu mình lo sẽ mắc lỗi.",
    "My first task was to change a button.|Việc đầu tiên của mình là sửa một nút bấm.",
    "I checked a tiny change to a button several times before showing anyone.|Mình kiểm tra thay đổi nhỏ ở nút bấm mấy lần trước khi cho ai xem.",
    "I remember being terrified of breaking something that already worked.|Mình nhớ là đã rất sợ làm hỏng thứ vốn đang chạy tốt.",
    "Luckily a senior developer sat down with me and walked me through my first change.|May là một lập trình viên lâu năm đã ngồi cùng và hướng dẫn mình thay đổi đầu tiên.",
    "I felt completely out of my depth when I first opened a project that dozens of people had worked on.|Mình thấy hoàn toàn quá sức khi lần đầu mở dự án mà hàng chục người đã cùng làm.",
  ],
  [
    "I'd like to keep making apps.|Mình muốn tiếp tục làm ứng dụng.",
    "I think I'll still be developing software.|Mình nghĩ mình vẫn sẽ phát triển phần mềm.",
    "I really enjoy it.|Mình rất thích công việc này.",
    "I'd also like to help new developers learn the job.|Mình cũng muốn giúp các lập trình viên mới học nghề.",
    "I can see myself staying in software, although my role will probably change.|Mình nghĩ mình sẽ tiếp tục theo ngành phần mềm dù vai trò có thể thay đổi.",
    "Even if I end up managing a team, I'd still want to spend part of the week writing code.|Ngay cả khi sau này quản lý nhóm, mình vẫn muốn dành một phần thời gian mỗi tuần để lập trình.",
    "I'd be surprised if I were still doing exactly the same job, given how quickly mobile development evolves.|Với tốc độ phát triển của lập trình di động, mình sẽ ngạc nhiên nếu vẫn làm y hệt công việc hiện nay.",
  ],
].map((lines) => {
  const pairs = lines.map((line) => line.split("|"));
  return [[0], [0, 2], [1, 2], [1, 3], [4, 3], [4, 5], [6, 5]].map((indices) => indices.map((i) => pairs[i]));
});
const developerWork = [developerAnswers, ...developerFollowups];
