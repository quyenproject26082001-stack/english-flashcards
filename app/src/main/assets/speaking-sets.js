// Topic numbers link these tasks to the original Part 1 catalogue.
// Each discussion row contains a question, a position, a reason, an example, an implication, a qualification and a closing thought.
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
      "The first time I tried that, I saw the thumbnail in the gallery, but tapping it brought up a blank page.|Lần đầu làm thử, mình thấy ảnh thu nhỏ trong thư viện, nhưng chạm vào thì chỉ hiện ra một trang trắng.",
      "Once I could reproduce the problem, I changed the way we saved files and asked a colleague to test the fix.|Khi tái hiện được lỗi, mình đổi cách lưu tệp và nhờ đồng nghiệp kiểm tra bản sửa.",
      "We even tried answering a call halfway through a save, which was something our usual tests had missed.|Bọn mình còn thử nhận cuộc gọi giữa lúc lưu, tình huống mà bộ kiểm thử thường ngày đã bỏ sót.",
      "A week after we released the fix, she sent us a screenshot of the finished portrait, with a little thank you in the corner.|Một tuần sau khi bọn mình phát hành bản sửa, cô ấy gửi ảnh chụp màn hình bức chân dung đã hoàn thành, kèm một lời cảm ơn nhỏ ở góc tranh.",
      "I was relieved when it worked, but what really stayed with me was how much I learnt just by listening to a user.|Mình nhẹ cả người khi sửa được, nhưng điều mình nhớ nhất là đã học được rất nhiều chỉ nhờ lắng nghe người dùng.",
      "These days, whenever a report just says something went wrong, my first question is what the person was doing a moment earlier.|Giờ mỗi khi nhận thông báo chung chung rằng có lỗi, điều đầu tiên mình hỏi là ngay trước đó người dùng đang làm gì.",
    ],
    discussion: [
      "Should employers reward teamwork or individual performance?|Nên thưởng cho tập thể hay cá nhân?|I think both matter.|Mình nghĩ cả hai đều quan trọng.|Shared goals give people a reason to help each other.|Mục tiêu chung khuyến khích mọi người giúp nhau.|A developer who spends a day helping a colleague may save the whole team a week.|Một lập trình viên dành một ngày giúp đồng nghiệp có thể tiết kiệm cả tuần cho nhóm.|On paper that developer might look less productive than someone who spent the day finishing a long list of small jobs.|Nếu chỉ nhìn vào báo cáo, người đó có vẻ kém năng suất hơn một người cả ngày hoàn thành hàng loạt việc nhỏ.|Unless managers notice that contribution, a reward based on individual output can actually discourage cooperation.|Nếu quản lý bỏ qua đóng góp đó, thưởng theo sản lượng cá nhân có thể làm mọi người ngại hợp tác.|I'd give the team a shared bonus and ask colleagues to name someone whose help made a real difference.|Mình sẽ thưởng chung cho nhóm và nhờ đồng nghiệp đề cử người đã thực sự giúp ích cho họ.",
      "Is working under pressure a useful skill?|Làm việc dưới áp lực có phải kỹ năng hữu ích không?|It helps in an emergency.|Kỹ năng này hữu ích lúc khẩn cấp.|People need to decide what can wait.|Mọi người cần biết việc nào có thể để sau.|When an online shop stops working, restoring access matters more than updating the design.|Khi cửa hàng trực tuyến bị lỗi, khôi phục truy cập quan trọng hơn cập nhật thiết kế.|A calm colleague who takes over customer enquiries can buy the engineers enough time to work out what actually failed.|Một đồng nghiệp bình tĩnh đảm nhiệm việc trả lời khách hàng có thể giúp kỹ sư có đủ thời gian tìm nguyên nhân sự cố.|If every task is treated as urgent, though, even experienced staff start making avoidable mistakes.|Tuy vậy, nếu việc gì cũng gấp thì ngay cả người có kinh nghiệm cũng bắt đầu mắc lỗi có thể tránh được.|I'd be wary of a company that listed working under pressure as the main attraction of the job.|Mình sẽ dè chừng công ty nào coi làm việc dưới áp lực là điểm hấp dẫn nhất của vị trí tuyển dụng.",
      "How might automation affect people starting their careers?|Tự động hóa có thể ảnh hưởng thế nào tới người mới đi làm?|It could make the first job harder to find.|Công việc đầu tiên có thể khó tìm hơn.|Many routine tasks used to be given to beginners.|Nhiều việc thường lệ trước đây được giao cho người mới.|A junior designer might once have spent days preparing different sizes of the same image.|Trước đây một nhân viên thiết kế mới có thể dành nhiều ngày chỉnh kích thước cùng một ảnh.|Doing that by hand taught them to spot when a face was cropped awkwardly or a headline was too small to read.|Làm thủ công giúp họ nhận ra khi một khuôn mặt bị cắt vụng hoặc tiêu đề quá nhỏ để đọc.|If that work disappears, companies will need other ways to give new staff practical experience.|Nếu công việc đó biến mất, doanh nghiệp sẽ cần cách khác để nhân viên mới tích lũy kinh nghiệm.|One option would be to let beginners review what the software produces and explain which versions they'd send to a client.|Một cách là cho người mới xem lại sản phẩm phần mềm tạo ra rồi giải thích họ sẽ gửi phiên bản nào cho khách.",
      "Who should pay for professional training?|Ai nên trả chi phí đào tạo nghề nghiệp?|It depends on who benefits.|Còn tùy vào bên hưởng lợi.|Companies should cover the skills they require for a job.|Công ty nên chi trả cho các kỹ năng họ yêu cầu.|If a hospital adopts a new booking system, staff should learn it during paid hours.|Nếu bệnh viện dùng hệ thống đặt lịch mới thì nhân viên nên được học trong giờ hưởng lương.|Otherwise, the people who can least afford to give up an evening might be the last to learn a system everyone has to use.|Nếu không, những người khó thu xếp buổi tối nhất có thể lại là người cuối cùng học một hệ thống ai cũng phải dùng.|For a qualification that opens doors elsewhere, sharing the cost might be fairer.|Với bằng cấp mở ra cơ hội ở nơi khác, chia sẻ chi phí có thể công bằng hơn.|Even then, I'd be reluctant to ask someone on a starting salary to pay the whole fee up front.|Dù vậy, mình vẫn ngại yêu cầu người hưởng lương khởi điểm trả trước toàn bộ học phí.",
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
      "I remember standing outside a bakery, watching my bus disappear round the corner and wondering how to explain being late on my very first day.|Mình nhớ lúc đứng trước một tiệm bánh, nhìn xe buýt khuất sau góc phố và nghĩ xem phải giải thích thế nào nếu đi muộn ngay ngày đầu tiên.",
      "Luckily I had downloaded a map the night before, so I found a shortcut and got there just in time.|May là mình đã tải bản đồ từ tối hôm trước nên tìm được đường tắt và đến vừa kịp.",
      "These days I save places that look interesting and try a different route home every Friday.|Giờ mình lưu những chỗ thú vị và thử đường về khác mỗi thứ Sáu.",
      "That's how I found a little bookshop tucked away behind the station, which is now where I spend most of my lunch breaks.|Nhờ thế mình tìm được một hiệu sách nhỏ khuất sau nhà ga, giờ mình thường dành giờ nghỉ trưa ở đó.",
      "What I appreciate most is the confidence it gives me to explore somewhere unfamiliar on my own.|Điều mình quý nhất là nó giúp mình tự tin khám phá nơi xa lạ một mình.",
      "Funnily enough, I hardly look at the map on my way to work any more, but I still stop at that bakery.|Buồn cười là giờ đi làm mình gần như chẳng xem bản đồ nữa, nhưng vẫn ghé tiệm bánh ấy.",
    ],
    discussion: [
      "Do people rely too heavily on their phones?|Mọi người có quá phụ thuộc điện thoại không?|In some situations they do.|Trong một số tình huống thì có.|It is easy to follow directions without paying attention to your surroundings.|Rất dễ làm theo chỉ dẫn mà không để ý xung quanh.|Someone might take the same route every day and still struggle if their battery dies.|Có người ngày nào cũng đi cùng tuyến mà vẫn lúng túng khi hết pin.|I've caught myself doing that, and I only realised how little I'd taken in when a visitor asked me for directions.|Chính mình cũng từng như vậy, tới khi có khách hỏi đường mình mới nhận ra mình để ý được ít đến thế nào.|For someone with limited vision, though, spoken directions can actually mean greater independence.|Tuy nhiên với người thị lực kém, chỉ dẫn bằng giọng nói lại có thể giúp họ tự lập hơn.|For me, the useful question is whether the phone gives you an extra option or leaves you completely stuck without it.|Với mình, điều đáng hỏi là điện thoại cho ta thêm lựa chọn hay khiến ta hoàn toàn bế tắc khi thiếu nó.",
      "Should schools restrict phone use?|Trường học có nên hạn chế điện thoại không?|I would limit it during lessons.|Mình sẽ hạn chế trong tiết học.|Even a short message can break a student's concentration.|Một tin nhắn ngắn cũng có thể làm học sinh mất tập trung.|A teacher could ask everyone to put their phones away during a discussion.|Giáo viên có thể yêu cầu cả lớp cất điện thoại khi thảo luận.|That also takes the pressure off the one child who would otherwise feel obliged to reply to a group chat.|Như vậy em học sinh vốn cảm thấy mình buộc phải trả lời tin nhắn nhóm cũng đỡ áp lực.|A complete ban seems excessive when the same device can record a science experiment or help with pronunciation.|Cấm hoàn toàn có vẻ quá mức khi chính thiết bị ấy có thể ghi lại thí nghiệm hoặc hỗ trợ phát âm.|I'd let the teacher decide when there's a genuine reason to get the phones back out.|Mình sẽ để giáo viên quyết định khi nào thực sự cần lấy điện thoại ra dùng.",
      "How can cities make digital services more accessible?|Thành phố có thể giúp người dân tiếp cận dịch vụ số bằng cách nào?|They could simplify the first few steps.|Họ có thể đơn giản hóa vài bước đầu.|A complicated sign-up process puts people off.|Thủ tục đăng ký phức tạp khiến người ta ngại dùng.|Libraries could offer short sessions where residents practise making appointments online.|Thư viện có thể tổ chức buổi ngắn để người dân thực hành đặt lịch trực tuyến.|The best test would be to watch a first-time user try to book an appointment without anyone telling them where to click.|Cách kiểm tra tốt nhất là quan sát người dùng lần đầu thử đặt lịch mà không ai chỉ chỗ bấm.|Keeping a phone line open would also help anyone who cannot afford a reliable connection.|Duy trì đường dây điện thoại cũng giúp người không đủ tiền trả cho kết nối ổn định.|There's little point in making the website easier to use if getting online is still the biggest obstacle.|Trang web dễ dùng hơn cũng chẳng ích gì mấy nếu trở ngại lớn nhất vẫn là kết nối mạng.",
      "Why do people replace devices that still work?|Vì sao mọi người thay thiết bị vẫn còn dùng được?|Advertising plays a part.|Quảng cáo có một phần ảnh hưởng.|A new camera can make an older model seem dated.|Camera mới có thể làm mẫu cũ trông lỗi thời.|Someone who rarely takes photos might still be tempted by a better lens.|Người ít chụp ảnh vẫn có thể bị thu hút bởi ống kính tốt hơn.|It doesn't help that adverts show the two cameras side by side in conditions most of us would rarely encounter.|Quảng cáo còn so sánh hai máy ảnh trong những điều kiện mà đa số chúng ta hiếm khi gặp.|Sometimes the choice is practical, though, especially when a device stops receiving security updates.|Đôi khi đó là lựa chọn thiết thực, nhất là khi thiết bị ngừng nhận cập nhật bảo mật.|I'd be much more inclined to keep an old phone if I knew exactly how long it would still be supported.|Mình sẽ muốn giữ điện thoại cũ hơn nhiều nếu biết chính xác nó còn được hỗ trợ bao lâu.",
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
      "Without thinking, I pointed to the cheapest neighbourhood and explained that the longer bus journey would eat up most of the savings.|Chẳng cần nghĩ nhiều, mình chỉ vào khu rẻ nhất và giải thích rằng quãng đường đi xe buýt xa hơn sẽ ngốn gần hết số tiền tiết kiệm được.",
      "We practised like that every afternoon for a week, using a single picture to remind us of each point.|Suốt một tuần, chiều nào bọn mình cũng tập như vậy, mỗi ý chỉ dùng một hình để gợi nhớ.",
      "By Friday I could explain why rents had gone up without having to remember a single line of my script.|Đến thứ Sáu mình giải thích được vì sao tiền thuê tăng mà chẳng cần thuộc một dòng nào.",
      "During the actual talk a student asked whether living near campus was worth the extra money, and I found myself enjoying the discussion.|Lúc thuyết trình thật, một bạn hỏi ở gần trường có đáng trả thêm tiền không, và mình thấy mình thực sự thích phần trao đổi ấy.",
      "I still use her method in meetings because it leaves me free to notice when someone looks confused.|Mình vẫn dùng cách đó khi họp vì nhờ vậy mình có thể nhận ra lúc người nghe chưa hiểu.",
      "If I catch myself writing out a speech, I still hear Linh asking me what I'd say to a friend over coffee.|Mỗi khi thấy mình định viết sẵn cả bài nói, mình lại nhớ Linh hỏi sẽ nói thế nào với một người bạn khi ngồi uống cà phê.",
    ],
    discussion: [
      "When is it better to learn by doing?|Khi nào học qua thực hành hiệu quả hơn?|It works well for practical skills.|Cách này hợp với kỹ năng thực tế.|You get feedback straight away.|Bạn nhận phản hồi ngay.|A cook can taste a sauce and adjust the seasoning as it simmers.|Đầu bếp có thể nếm và chỉnh gia vị khi sốt đang sôi nhẹ.|Someone could describe the right balance of flavours to you for an hour and you'd still learn something from that first spoonful.|Dù có người giảng cả tiếng về cách cân bằng hương vị, thìa đầu tiên vẫn dạy bạn thêm một điều gì đó.|Where mistakes are costly, it makes sense to practise under supervision first.|Khi sai sót gây hậu quả lớn, nên thực hành có giám sát trước.|A trainee pilot can afford to get a landing wrong in a simulator and then work out why it happened.|Một phi công tập sự có thể hạ cánh sai trên máy mô phỏng rồi tìm hiểu nguyên nhân.",
      "What makes a teacher memorable?|Điều gì làm học sinh nhớ mãi một giáo viên?|I think personal attention matters.|Mình nghĩ sự quan tâm riêng rất quan trọng.|Students remember feeling understood.|Học sinh nhớ cảm giác được thấu hiểu.|A quiet child might remember the teacher who let them practise in pairs before addressing the class.|Một em ít nói có thể nhớ người thầy cho em tập theo cặp trước khi nói trước lớp.|From the outside that might look like a minor change, but for the child it could be the first time anyone has heard their ideas.|Nhìn từ ngoài có vẻ chỉ là thay đổi nhỏ, nhưng với đứa trẻ đó có thể là lần đầu tiên ý kiến của mình được lắng nghe.|That small adjustment can change how willing someone is to participate for years afterwards.|Thay đổi nhỏ đó có thể ảnh hưởng tới sự chủ động tham gia của một người trong nhiều năm.|I can still remember the teacher who waited a few extra seconds when everyone else had their hands up.|Mình vẫn nhớ cô giáo đã đợi mình thêm vài giây khi những bạn khác đều đã giơ tay.",
      "Should exams include more group projects?|Các kỳ thi có nên có thêm dự án nhóm không?|I would include some.|Mình sẽ đưa vào một số dự án.|They show how well students share responsibility.|Chúng cho thấy học sinh biết chia sẻ trách nhiệm đến đâu.|A class could design a garden together and explain how they divided the work.|Một lớp có thể cùng thiết kế khu vườn và giải thích cách chia việc.|You'd learn quite a lot by asking what they did when two people wanted to use the same patch of land for different things.|Chỉ cần hỏi nhóm xử lý ra sao khi hai bạn muốn dùng cùng một khoảnh đất vào hai việc khác nhau là đã biết được khá nhiều.|I would still ask each student to defend a decision so that quieter members receive credit.|Mình vẫn sẽ yêu cầu từng em giải thích một quyết định để cả những em ít nói cũng được ghi nhận.|Otherwise there's a risk that the most confident speaker ends up getting the best mark for everyone else's work.|Nếu không, người nói tự tin nhất có thể lại được điểm cao nhất nhờ công sức của cả nhóm.",
      "Will online courses replace classrooms?|Khóa học trực tuyến sẽ thay thế lớp học chứ?|I doubt they will replace them completely.|Mình không nghĩ chúng sẽ thay thế hoàn toàn.|Some learners need regular personal contact.|Một số người học cần thường xuyên gặp người khác.|A recorded lecture is easy to replay, but it cannot notice a puzzled expression.|Bài giảng ghi hình dễ xem lại nhưng không thể nhận ra nét mặt bối rối.|In a classroom a teacher can stop halfway through an explanation and draw a completely different example on the board.|Trong lớp, giáo viên có thể dừng giữa chừng rồi vẽ lên bảng một ví dụ hoàn toàn khác.|A mixture of independent study and small workshops could suit people who need both flexibility and support.|Kết hợp tự học và các buổi thực hành nhóm nhỏ có thể hợp với người cần cả sự linh hoạt lẫn hỗ trợ.|I'd happily watch a lecture on my own if it meant we could spend the next class working through our mistakes together.|Mình sẵn lòng tự xem bài giảng nếu nhờ đó buổi học sau cả lớp có thể cùng phân tích lỗi sai.",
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
      "I honestly thought the place would lose its character once the sheds came down, because every family I knew had a story about them.|Thật lòng mình từng nghĩ phá những căn lán đi thì nơi ấy sẽ mất nét riêng, vì gia đình nào mình quen cũng có một kỷ niệm gắn với chúng.",
      "Now families go there after dinner, and on Sunday mornings a group of older residents teach children to fish.|Giờ các gia đình đến đó sau bữa tối, còn sáng chủ nhật một nhóm người lớn tuổi dạy trẻ câu cá.",
      "Last time I went, I spotted my uncle in one of the photographs and sent him a picture of it.|Lần gần nhất mình nhận ra bác trong một bức ảnh và chụp gửi bác xem.",
      "He rang me straight back, laughing, and told me the little boy in the background with his trousers rolled up was actually me.|Chú gọi lại ngay, cười bảo cậu bé xắn quần đứng ở phía sau trong ảnh chính là mình.",
      "Although I miss the noise of the boats, I love the way the new space brings people together.|Dù nhớ tiếng thuyền, mình thích cách không gian mới gắn kết mọi người.",
      "I've promised to take him there next Sunday, partly because I want to hear the stories behind the other photographs.|Mình đã hứa chủ nhật tới sẽ đưa chú ra đó, một phần vì muốn nghe chuyện đằng sau những tấm ảnh còn lại.",
    ],
    discussion: [
      "Should towns preserve old buildings?|Các thị trấn có nên giữ công trình cũ không?|I would keep buildings with a local story.|Mình sẽ giữ những nơi gắn với câu chuyện địa phương.|They help residents understand how their town grew.|Chúng giúp dân hiểu thị trấn phát triển ra sao.|An old factory could house a market while keeping its original brick walls.|Nhà máy cũ có thể trở thành chợ mà vẫn giữ tường gạch ban đầu.|People who once worked there could still point out where their machines stood when they brought their grandchildren shopping.|Những người từng làm ở đó vẫn có thể chỉ cho cháu nơi máy móc của mình từng đặt khi dẫn cháu đi mua sắm.|Whether that is worthwhile depends partly on how much it would cost to make the building safe.|Việc đó có đáng làm hay không một phần tùy vào chi phí bảo đảm an toàn công trình.|If money were tight, I'd save one well-used building before spending the budget on a whole street of empty ones.|Nếu kinh phí hạn hẹp, mình sẽ ưu tiên giữ một tòa nhà được dùng thường xuyên trước khi chi tiền cho cả dãy nhà bỏ trống.",
      "How can planners encourage people to walk?|Nhà quy hoạch có thể khuyến khích đi bộ thế nào?|They should connect places people actually use.|Họ nên kết nối những nơi mọi người thực sự lui tới.|A pleasant path is of little use if it ends at a busy road.|Đường đi đẹp cũng ít ích lợi nếu kết thúc ở con đường đông xe.|A safe crossing between a school and a park could change a family's daily routine.|Lối sang đường an toàn giữa trường và công viên có thể thay đổi thói quen hằng ngày của một gia đình.|Parents might let an older child walk there alone, which could save them two short car trips a day.|Bố mẹ có thể để con lớn tự đi bộ tới đó, nhờ vậy mỗi ngày bớt được hai chuyến xe ngắn.|In hotter cities, shade along the route might matter just as much as distance.|Ở thành phố nóng hơn, bóng mát trên đường có thể quan trọng ngang khoảng cách.|I'd ask the planners to try the route themselves at three in the afternoon with a pushchair.|Mình sẽ đề nghị người quy hoạch tự thử đẩy xe nôi đi tuyến đường đó lúc ba giờ chiều.",
      "Who should decide how public spaces are used?|Ai nên quyết định cách sử dụng không gian công cộng?|Local residents should have a say.|Cư dân địa phương nên có tiếng nói.|They know what happens there at different times.|Họ biết nơi đó diễn ra hoạt động gì ở từng thời điểm.|A square that looks empty at noon might host a busy evening market.|Quảng trường trông vắng lúc trưa có thể có chợ tối nhộn nhịp.|If a designer visited only during office hours, they might put permanent benches right where the stalls need to go.|Nếu chỉ đến trong giờ hành chính, người thiết kế có thể đặt ghế cố định ngay chỗ cần dựng quầy hàng.|Planners still need to consider people who rarely attend meetings, including children.|Nhà quy hoạch vẫn cần xét tới những người ít dự họp, kể cả trẻ em.|A walk around the square with a school class might reveal more than another formal survey.|Cùng một lớp học đi quanh quảng trường có thể giúp phát hiện nhiều điều hơn cả một cuộc khảo sát chính thức nữa.",
      "Can improving a neighbourhood cause problems?|Cải tạo khu phố có thể gây vấn đề gì không?|Yes, it can push up rents.|Có, việc này có thể làm tăng tiền thuê.|More people want to move in when facilities improve.|Khi tiện ích tốt hơn, nhiều người muốn chuyển đến.|A family shop may struggle to renew its lease after a popular park opens nearby.|Một cửa hàng gia đình có thể khó gia hạn thuê sau khi công viên nổi tiếng mở gần đó.|The irony is that the shop may have been one of the reasons people liked the area in the first place.|Trớ trêu là chính cửa hàng đó có thể từng là một trong những lý do ban đầu khiến người ta thích khu này.|Unless existing residents can afford to stay, the benefits may go mainly to newcomers.|Nếu cư dân cũ không đủ tiền ở lại, phần lớn lợi ích có thể thuộc về người mới đến.|I'd look at how many of the original tenants are still there a year later before calling the project a success.|Trước khi gọi dự án là thành công, mình sẽ xem sau một năm còn bao nhiêu người thuê cũ ở lại.",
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
      "For a minute we actually considered putting those cards in a taxi, just to make sure at least the cards got there on time.|Có lúc bọn mình còn tính gửi hộp thiệp theo taxi, để ít nhất thì hộp thiệp cũng đến kịp giờ.",
      "A woman at the ticket office suggested taking a local bus, which meant making a detour through the hills.|Một cô ở quầy vé gợi ý đi xe buýt địa phương, tức là phải vòng qua vùng đồi.",
      "We arrived just as the first guests were walking in and handed out the cards ourselves.|Bọn mình đến đúng lúc những vị khách đầu tiên bước vào và tự tay phát thẻ.",
      "The bride took one look at our dusty shoes and burst out laughing, which was a huge relief after such a stressful morning.|Cô dâu vừa nhìn đôi giày bụi bặm của hai đứa đã bật cười, khiến mình nhẹ cả người sau một buổi sáng căng thẳng.",
      "Ever since that trip I have allowed an extra day whenever I travel for something I cannot afford to miss.|Từ chuyến đó mình luôn dành dư một ngày khi đi dự sự kiện quan trọng không thể bỏ lỡ.",
      "It sounds a bit excessive until you realise how little of the journey is actually within your control.|Nghe có vẻ hơi quá cho tới khi bạn nhận ra mình thực sự kiểm soát được rất ít việc trên đường đi.",
    ],
    discussion: [
      "Why do some travellers avoid detailed plans?|Vì sao một số du khách tránh lên kế hoạch chi tiết?|They enjoy having a choice each morning.|Họ thích được lựa chọn mỗi sáng.|A fixed schedule can make a holiday feel like work.|Lịch cố định có thể khiến kỳ nghỉ giống như đi làm.|Someone might want to spend an extra day in a village they discover by chance.|Có người muốn ở thêm một ngày tại ngôi làng tình cờ khám phá.|If they've already paid for a hotel in the next town, moving on can feel like an obligation even when they'd rather stay.|Nếu đã trả tiền khách sạn ở thị trấn kế tiếp, họ có thể thấy buộc phải đi dù muốn ở lại.|That freedom is easier to enjoy outside the busy season, when rooms are still available.|Sự tự do đó dễ tận hưởng hơn ngoài mùa cao điểm khi vẫn còn phòng.|Personally, I like to book the first night and the journey home and leave the days in between open.|Riêng mình thích đặt đêm đầu và chuyến về, còn những ngày ở giữa thì để ngỏ.",
      "How can tourism benefit small towns?|Du lịch có thể giúp thị trấn nhỏ ra sao?|It can support local businesses.|Du lịch có thể hỗ trợ kinh doanh địa phương.|Visitors spend money on services that residents also use.|Khách chi tiền cho những dịch vụ người dân cũng dùng.|A bus route might survive because tourists fill the empty seats in summer.|Một tuyến xe buýt có thể duy trì nhờ khách du lịch lấp chỗ trống mùa hè.|That could mean an older resident can still get to the hospital in winter, long after the visitors have gone home.|Nhờ vậy một người cao tuổi vẫn có thể đến bệnh viện vào mùa đông, khi khách đã về từ lâu.|More of that income stays in the town when local people own the businesses.|Nhiều thu nhập hơn được giữ lại khi doanh nghiệp thuộc người địa phương.|A guesthouse that buys breakfast ingredients from the bakery next door spreads the benefits a little further.|Nhà nghỉ mua nguyên liệu làm bữa sáng ở tiệm bánh bên cạnh còn giúp lợi ích lan rộng hơn.",
      "Should governments make train travel cheaper?|Chính phủ có nên giảm giá đi tàu không?|I would start with busy commuter routes.|Mình sẽ bắt đầu với tuyến đi làm đông khách.|Lower fares could persuade drivers to leave their cars at home.|Vé rẻ hơn có thể thuyết phục tài xế để xe ở nhà.|A monthly pass might save a family enough to give up a second car.|Vé tháng có thể giúp gia đình tiết kiệm đủ để bỏ chiếc xe thứ hai.|The saving would have to be predictable, though, because people tend to make that decision months in advance.|Nhưng khoản tiết kiệm phải dự tính được vì người ta thường quyết định chuyện đó trước nhiều tháng.|If trains are already crowded, extra services may be a better investment first.|Nếu tàu đã chật thì tăng chuyến trước có thể là khoản đầu tư tốt hơn.|A cheap ticket is of very little use to a parent who can't get home in time to pick up a child.|Vé rẻ chẳng giúp được bao nhiêu cho người không thể về kịp giờ đón con.",
      "Does travel always help people understand other cultures?|Du lịch có luôn giúp hiểu văn hóa khác không?|It depends on how people spend their time.|Tùy họ dành thời gian làm gì.|It is possible to travel abroad and meet very few local people.|Có thể đi nước ngoài mà gặp rất ít người bản địa.|Taking a cooking class with a family can reveal more about daily life than a tour of famous buildings.|Học nấu ăn cùng gia đình bản địa có thể cho biết nhiều về đời sống hơn đi xem công trình nổi tiếng.|You get to ask who normally does the shopping and why a particular dish is saved for special occasions.|Bạn có thể hỏi ai thường đi chợ và vì sao một món nhất định chỉ được nấu vào dịp đặc biệt.|Even then, one household can only offer a glimpse of a much wider culture.|Dù vậy, một gia đình chỉ cho thấy một phần nhỏ của nền văn hóa rộng lớn.|I'd be careful about coming home after a week and assuming everyone in the country lives that way.|Mình sẽ tránh đi một tuần về rồi mặc định cả nước ấy ai cũng sống như thế.",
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
      "Just before the Lunar New Year my family gets together to make a special rice cake at my grandmother's house.|Mỗi năm ngay trước Tết, gia đình mình lại tụ họp làm bánh gạo đặc biệt ở nhà bà.",
      "We set aside a whole Sunday for it because preparing the leaves and cooking the rice takes most of the day.|Nhà mình dành hẳn một ngày chủ nhật vì chuẩn bị lá và nấu gạo mất gần cả ngày.",
      "When I was little my only job was to wipe the leaves dry, which seemed terribly boring at the time.|Hồi bé mình chỉ được giao lau khô lá, lúc ấy thấy chán vô cùng.",
      "Now I sit beside my grandmother and help her fold the leaves into squares before we add the filling.|Giờ mình ngồi cạnh bà, giúp bà gấp lá thành hình vuông trước khi cho nhân.",
      "She never measures anything, so last year I filmed her hands to see exactly how much rice she used.|Bà chẳng bao giờ đong đếm nên năm ngoái mình quay lại tay bà để xem chính xác bà dùng bao nhiêu gạo.",
      "When I tried copying her, mine came out so lopsided that she tied a different coloured string round it so we could find it later.|Lúc mình làm theo, bánh méo đến mức bà phải buộc dây màu khác để lát nữa cả nhà nhận ra.",
      "While the cakes are cooking, everyone stays up talking and telling stories about relatives who live far away.|Trong lúc nấu bánh, mọi người thức trò chuyện và kể chuyện những người họ hàng sống xa.",
      "My sister lives abroad now, and we often call her so she can join in for a little while.|Chị mình giờ sống ở nước ngoài nên nhà mình hay gọi để chị cùng tham gia một lát.",
      "That evening we let her choose which cake to open first, and of course she picked the one with the odd string.|Tối đó cả nhà để chị chọn chiếc bánh được bóc đầu tiên, và tất nhiên chị chọn ngay chiếc có dây khác màu.",
      "I would love to pass the recipe down because making it gives us a reason to spend an entire day together.|Mình muốn truyền lại công thức vì làm bánh cho cả nhà một lý do để ở bên nhau trọn ngày.",
      "I used to think the hardest part would be getting the shape right, but now I think it's keeping that Sunday free every year.|Hồi trước mình tưởng khó nhất là gói cho vuông, giờ lại thấy khó nhất là năm nào cũng dành trọn được ngày chủ nhật ấy.",
    ],
    discussion: [
      "Why are family traditions important to children?|Vì sao truyền thống gia đình quan trọng với trẻ em?|They give children a sense of belonging.|Chúng giúp trẻ cảm thấy mình thuộc về gia đình.|A familiar event gives everyone a role.|Một dịp quen thuộc cho mỗi người một vai trò.|Even a small child can help lay the table for a family meal.|Ngay cả trẻ nhỏ cũng có thể giúp dọn bàn ăn gia đình.|If the family leaves that job for them every year, they start to feel that the occasion wouldn't be quite the same without them.|Nếu năm nào cả nhà cũng dành việc đó cho bé, bé sẽ cảm thấy thiếu mình thì dịp ấy sẽ không còn trọn vẹn.|What matters is being included, even if the celebration itself is quite simple.|Điều quan trọng là được tham gia, dù lễ mừng rất giản dị.|I suspect that's why people often remember who they sat next to more vividly than what they ate.|Mình nghĩ vì thế mà người ta thường nhớ rõ mình ngồi cạnh ai hơn là đã ăn món gì.",
      "How have working hours affected family life?|Giờ làm ảnh hưởng thế nào tới đời sống gia đình?|Shared meals can be harder to arrange.|Bữa ăn chung có thể khó sắp xếp hơn.|People in the same household often work different shifts.|Người cùng nhà thường làm khác ca.|A nurse coming home in the morning may see the children only briefly before school.|Y tá về nhà buổi sáng có thể chỉ gặp con một lát trước giờ đi học.|In that household, breakfast might be the only chance to hear about a school trip or settle plans for the weekend.|Trong gia đình đó, bữa sáng có thể là dịp duy nhất để nghe con kể chuyện đi chơi với trường hay chốt kế hoạch cuối tuần.|Predictable hours can make as much difference as shorter ones because families can plan ahead.|Giờ giấc ổn định có thể hữu ích ngang việc giảm giờ làm vì gia đình có thể lên kế hoạch trước.|Even a short breakfast together is hard to protect if next week's shifts aren't announced until Sunday night.|Đến một bữa sáng ngắn cùng nhau cũng khó giữ được nếu tối chủ nhật mới biết lịch làm tuần sau.",
      "Can video calls keep families close?|Gọi video có thể giúp gia đình gắn bó không?|They can help a great deal.|Chúng giúp ích rất nhiều.|People get to share ordinary moments across long distances.|Mọi người có thể chia sẻ khoảnh khắc đời thường dù ở xa.|A grandparent can listen to a child reading a story before bed.|Ông bà có thể nghe cháu đọc truyện trước khi ngủ.|If they do it regularly, the grandparent gets to hear the child gradually tackling harder words, which a birthday call would never capture.|Nếu làm đều đặn, ông bà sẽ được nghe cháu dần đọc những từ khó hơn, điều mà một cuộc gọi dịp sinh nhật khó thể hiện được.|It is still difficult to offer practical help from a distance when somebody falls ill.|Tuy vậy vẫn khó hỗ trợ thiết thực từ xa khi có người bị ốm.|So I'd use calls to keep up with daily life and save some time for visits when people really need a hand.|Vì thế mình sẽ gọi để theo sát cuộc sống hằng ngày và dành thời gian đến thăm khi người thân thực sự cần giúp.",
      "Should younger people adapt old customs?|Người trẻ có nên thay đổi phong tục cũ không?|I think they should have that choice.|Mình nghĩ họ nên có quyền lựa chọn.|Customs survive when they fit people's lives.|Phong tục tồn tại khi phù hợp với đời sống.|A family might move a celebration to the weekend so that everyone can attend.|Gia đình có thể chuyển lễ mừng sang cuối tuần để mọi người đều dự được.|Insisting on the original date might leave half the family watching the occasion through a phone screen.|Cứ nhất quyết giữ đúng ngày có thể khiến nửa gia đình chỉ được dự qua màn hình điện thoại.|Asking older relatives which parts matter most can prevent a practical change from causing offence.|Hỏi người lớn tuổi xem phần nào quan trọng nhất có thể tránh gây phật lòng khi thay đổi vì lý do thực tế.|My grandmother, for instance, cares far more about everyone cooking together than about which day we do it.|Chẳng hạn bà mình quan tâm việc cả nhà cùng nấu ăn hơn nhiều so với chuyện nấu vào ngày nào.",
    ],
  },
];

// A worked example for the first Work question. Each line is a separate shadowing unit.
const developerAnswers = [
  [
    "I work on Android apps, mostly using Kotlin.|Mình làm ứng dụng Android, chủ yếu dùng Kotlin.",
    "A lot of my time goes into making sure they run smoothly on older phones.|Mình dành khá nhiều thời gian để đảm bảo ứng dụng chạy mượt trên điện thoại đời cũ.",
  ],
  [
    "I'm an Android developer, and I mainly build mobile apps using Kotlin.|Mình là lập trình viên Android và chủ yếu xây dựng ứng dụng di động bằng Kotlin.",
    "What I particularly enjoy is figuring out why a feature works perfectly on one phone but crashes on another.|Mình đặc biệt thích tìm hiểu vì sao một tính năng chạy tốt trên máy này nhưng lại bị lỗi trên máy khác.",
  ],
  [
    "I build Android apps for a living.|Công việc của mình là phát triển ứng dụng Android.",
    "Lately I've been looking into a problem that only seems to affect people who use an older version of Android.|Gần đây mình đang tìm hiểu một lỗi dường như chỉ ảnh hưởng đến những người dùng phiên bản Android cũ.",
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
    "I enjoy finding out why an app has stopped working.|Mình thích tìm hiểu nguyên nhân ứng dụng ngừng chạy.",
    "Last week I finally fixed a crash that had been bothering us for days.|Tuần trước mình đã sửa được lỗi làm ứng dụng bị văng khiến cả nhóm đau đầu mấy ngày.",
    "I get a real sense of achievement from solving a problem nobody can reproduce at first.|Mình thấy rất thỏa mãn khi giải quyết được vấn đề ban đầu không ai tái hiện được.",
    "Often a tiny detail in a user's description is what gives the whole thing away.|Thường chính một chi tiết nhỏ trong lời kể của người dùng lại tiết lộ nguyên nhân.",
    "For me, the most rewarding part is piecing together the clues behind an intermittent crash.|Với mình, điều đáng công nhất là ghép các manh mối để tìm nguyên nhân lỗi văng ứng dụng lúc có lúc không.",
  ],
  [
    "I've been developing Android apps for about three years.|Mình phát triển ứng dụng Android khoảng ba năm rồi.",
    "When I joined, I mostly fixed small problems with the layout.|Lúc mới vào mình chủ yếu sửa những lỗi nhỏ về bố cục.",
    "It's been just over three years since I landed my first Android job.|Đã hơn ba năm một chút kể từ lúc mình có công việc Android đầu tiên.",
    "These days I see features through from the initial sketch to the final release.|Giờ mình phụ trách tính năng từ bản phác thảo đầu tiên đến lúc phát hành.",
    "I joined the team a little over three years ago, initially to help with minor interface changes.|Mình vào nhóm hơn ba năm trước, ban đầu để hỗ trợ những thay đổi nhỏ về giao diện.",
  ],
  [
    "I chose this career because I liked building things people could use.|Mình chọn nghề này vì thích làm ra thứ mọi người dùng được.",
    "At university I built a little game and watched my friends play it between classes.|Ở đại học mình làm một trò chơi nhỏ và thấy bạn bè chơi giữa giờ.",
    "I was drawn to mobile development because I could see the results of my work almost immediately.|Mình bị thu hút bởi lập trình di động vì gần như thấy ngay kết quả công việc.",
    "Seeing friends use something I had made in my spare time convinced me to pursue it professionally.|Thấy bạn bè dùng sản phẩm mình làm lúc rảnh đã thuyết phục mình theo nghề.",
    "What drew me in was the short gap between having an idea and putting a working version in someone's hands.|Điều hấp dẫn mình là khoảng thời gian ngắn từ lúc có ý tưởng đến khi đưa được sản phẩm chạy được cho người khác.",
  ],
  [
    "I'd move our meetings to the afternoon.|Mình muốn chuyển các cuộc họp sang buổi chiều.",
    "I find it hard to concentrate when I have to keep stopping for a call.|Mình khó tập trung khi cứ phải dừng lại để nghe gọi.",
    "I'd set aside a couple of hours every morning for uninterrupted work.|Mình muốn dành vài tiếng mỗi sáng để làm việc liền mạch.",
    "Once I lose my train of thought, it can take ages to work out where I left off.|Một khi mất mạch suy nghĩ thì mình mất rất lâu mới nhớ đang làm đến đâu.",
    "If it were up to me, mornings would be kept free of meetings, particularly when we're debugging.|Nếu được quyết định thì mình sẽ để buổi sáng không có lịch họp, nhất là khi đang sửa lỗi.",
  ],
  [
    "I work most closely with our product designer.|Mình phối hợp nhiều nhất với bạn thiết kế sản phẩm.",
    "We often compare the design with what actually appears on my phone.|Bọn mình hay so sánh thiết kế với những gì thực sự hiện trên điện thoại.",
    "Our designer and I work side by side whenever we build a new screen.|Mình và bạn thiết kế làm sát nhau mỗi khi xây dựng màn hình mới.",
    "We can usually spot a layout issue in minutes if we try the design on a smaller device.|Thử thiết kế trên máy nhỏ hơn thường giúp bọn mình thấy lỗi bố cục chỉ trong vài phút.",
    "I spend a fair amount of time with our designer, working out how a layout will adapt to different screens.|Mình dành khá nhiều thời gian cùng bạn thiết kế tìm cách điều chỉnh bố cục cho nhiều màn hình.",
  ],
  [
    "We're usually busy just before a release.|Bọn mình thường bận ngay trước khi phát hành.",
    "Everyone wants to check that the latest changes work on older phones.|Ai cũng muốn chắc rằng thay đổi mới nhất chạy được trên máy đời cũ.",
    "It's fairly quiet most days, but things get hectic as a deadline approaches.|Thường thì khá yên tĩnh nhưng gần hạn chót lại rất bận.",
    "A last-minute change can mean running through the same checks on a dozen devices all over again.|Một thay đổi phút chót có thể khiến bọn mình phải kiểm tra lại từ đầu trên cả chục thiết bị.",
    "The pace varies considerably depending on how close we are to shipping an update.|Nhịp độ công việc thay đổi khá nhiều tùy vào việc sắp phát hành bản cập nhật hay chưa.",
  ],
  [
    "I usually prefer going into the office.|Mình thường thích đến văn phòng hơn.",
    "It's easier to show someone a problem on my phone than to describe it in a message.|Cho ai đó xem lỗi trên điện thoại dễ hơn mô tả bằng tin nhắn.",
    "I'd pick the office most days, especially when we're testing a new feature.|Hầu hết các ngày mình chọn văn phòng, nhất là khi đang thử tính năng mới.",
    "A two-minute chat with a colleague can save me an entire afternoon of guessing.|Trao đổi hai phút với đồng nghiệp có thể giúp mình khỏi đoán mò cả chiều.",
    "Much as I enjoy the peace and quiet at home, I tend to get more out of being in the office.|Dù thích sự yên tĩnh ở nhà, mình thường thấy làm ở văn phòng có lợi hơn.",
  ],
  [
    "I was worried about making a mistake on my first day.|Ngày đầu mình lo sẽ mắc lỗi.",
    "I checked a tiny change to a button several times before showing anyone.|Mình kiểm tra thay đổi nhỏ ở nút bấm mấy lần trước khi cho ai xem.",
    "I remember being terrified of breaking something that already worked.|Mình nhớ là đã rất sợ làm hỏng thứ vốn đang chạy tốt.",
    "Luckily a senior developer sat down with me and walked me through my first change.|May là một lập trình viên lâu năm đã ngồi cùng và hướng dẫn mình thay đổi đầu tiên.",
    "I felt completely out of my depth when I first opened a project that dozens of people had worked on.|Mình thấy hoàn toàn quá sức khi lần đầu mở dự án mà hàng chục người đã cùng làm.",
  ],
  [
    "I think I'll still be developing software.|Mình nghĩ mình vẫn sẽ phát triển phần mềm.",
    "I'd also like to help new developers learn the job.|Mình cũng muốn giúp các lập trình viên mới học nghề.",
    "I can see myself staying in software, although my role will probably change.|Mình nghĩ mình sẽ tiếp tục theo ngành phần mềm dù vai trò có thể thay đổi.",
    "Even if I end up managing a team, I'd still want to spend part of the week writing code.|Ngay cả khi sau này quản lý nhóm, mình vẫn muốn dành một phần thời gian mỗi tuần để lập trình.",
    "I'd be surprised if I were still doing exactly the same job, given how quickly mobile development evolves.|Với tốc độ phát triển của lập trình di động, mình sẽ ngạc nhiên nếu vẫn làm y hệt công việc hiện nay.",
  ],
].map((lines) => {
  const pairs = lines.map((line) => line.split("|"));
  return [[0, 1], [2, 1], [2, 3], [4, 3]].map((indices) => indices.map((i) => pairs[i]));
});
// Details shared by related versions of the same answer. The work samples have
// four levels, independent of the two general answer lengths.
const developerDetails = [
  [
    "Right now I'm working on a drawing app for children.|Hiện mình đang làm một ứng dụng vẽ cho trẻ em.",
    "Just yesterday, my mum managed to freeze our drawing app on her old phone simply by changing the colour of a brush.|Mới hôm qua, mẹ mình chỉ đổi màu cọ thôi mà ứng dụng vẽ của nhóm mình đã bị đơ trên điện thoại cũ của mẹ.",
    "A child who taps save twice, for instance, can teach you more about your app than a whole morning of testing it yourself.|Chẳng hạn, một em bé bấm lưu hai lần có thể giúp mình hiểu ứng dụng hơn cả một buổi sáng tự kiểm thử.",
  ],
  [
    "It's a bit like solving a puzzle, and I love that moment when everything makes sense.|Cảm giác hơi giống giải đố, và mình thích khoảnh khắc mọi thứ bỗng trở nên rõ ràng.",
    "It turned out that switching the phone to landscape was all it took to trigger it.|Hóa ra chỉ cần xoay ngang điện thoại là lỗi xuất hiện.",
    "A user once mentioned that she always drew on the bus, and that got me thinking about what happened when the signal dropped.|Một người dùng từng kể cô ấy luôn vẽ trên xe buýt, khiến mình nghĩ đến chuyện gì xảy ra khi mất sóng.",
  ],
  [
    "I still remember the first time I saw my work on someone else's phone.|Mình vẫn nhớ lần đầu thấy sản phẩm mình làm trên điện thoại của người khác.",
    "Now I get to sit down with the designer and work out how a feature should behave before either of us starts building it.|Giờ mình được ngồi cùng nhà thiết kế để bàn cách một tính năng nên hoạt động trước khi bắt tay vào làm.",
    "It only really hit me how far I'd come when a new colleague asked me to walk her through her first release.|Mãi đến khi một đồng nghiệp mới nhờ mình hướng dẫn lần phát hành đầu tiên, mình mới thấy mình đã tiến xa thế nào.",
  ],
  [
    "I still remember how nervous I was the first time someone else tried one of my games.|Mình vẫn nhớ cảm giác hồi hộp khi có người lần đầu chơi thử trò mình viết.",
    "One of them missed the start of a lecture trying to beat my score, which I took as a compliment.|Một bạn mải phá điểm của mình đến mức lỡ đầu giờ học, và mình coi đó là lời khen.",
    "On the train home, I still get that same little thrill if I spot someone using a feature I built.|Trên tàu về nhà, mình vẫn thấy vui như thế mỗi khi bắt gặp ai đó dùng một tính năng mình làm.",
  ],
  [
    "I'd rather finish one job properly before I start talking about the next one.|Mình muốn làm xong hẳn một việc rồi mới bàn sang việc tiếp theo.",
    "Yesterday I spent longer remembering what I'd been testing than I did on the call itself.|Hôm qua thời gian mình ngồi nhớ xem đang kiểm thử gì còn lâu hơn cả cuộc gọi.",
    "We tried moving our daily catch-up to just after lunch for a week, and I got through twice as much before noon.|Cả nhóm thử chuyển buổi trao đổi hằng ngày sang ngay sau bữa trưa trong một tuần, thế là trước trưa mình làm được gấp đôi.",
  ],
  [
    "She often notices small things that I miss, like a button that's hard to reach.|Bạn ấy thường để ý những chi tiết mình bỏ qua, như nút bấm khó với tới.",
    "Last week we moved the undo button down so people could reach it with one thumb while holding the phone.|Tuần trước bọn mình đưa nút hoàn tác xuống dưới để người dùng cầm điện thoại bằng một tay vẫn bấm được bằng ngón cái.",
    "We once spent an afternoon trying to fit a German label onto a button, only to find that a simple icon worked better.|Có lần cả buổi chiều bọn mình loay hoay nhét chữ tiếng Đức vào một nút rồi mới thấy dùng biểu tượng đơn giản lại hay hơn.",
  ],
  [
    "Sometimes I have three phones on my desk and I'm testing the same thing on each one.|Có lúc trên bàn mình có ba chiếc điện thoại và mình đang thử cùng một tính năng trên từng máy.",
    "By Friday afternoon my desk usually looks like a second-hand phone shop, with cables running in every direction.|Đến chiều thứ sáu, bàn mình thường trông như cửa hàng điện thoại cũ, dây cáp chằng chịt khắp nơi.",
    "That's when you'll find the whole team gathered round one phone, waiting to see whether a drawing survives the update.|Lúc đó cả nhóm sẽ túm tụm quanh một chiếc điện thoại, đợi xem cập nhật xong bức vẽ có còn nguyên không.",
  ],
  [
    "At home I sometimes have to wait quite a while for a reply.|Ở nhà đôi khi mình phải chờ khá lâu mới có người trả lời.",
    "I can just hand them the device and let them try it, which is often enough for us to spot what's wrong.|Mình chỉ cần đưa máy để họ thử, thế là nhiều khi cả hai đã nhận ra vấn đề.",
    "That said, if I've got a long stretch of code to write, I'll often stay home and put my phone away.|Dù vậy, nếu có một đoạn mã dài cần viết, mình thường ở nhà và cất điện thoại đi.",
  ],
  [
    "It was a small job, but I wanted to get it right the first time.|Việc nhỏ thôi nhưng mình muốn làm đúng ngay lần đầu.",
    "When the change finally went live, I sent a screenshot to my family, who couldn't tell what was different.|Khi bản sửa được phát hành, mình gửi ảnh màn hình cho gia đình mà chẳng ai nhận ra có gì khác.",
    "What put me at ease was seeing him look things up too. Until then I'd assumed experienced developers knew it all by heart.|Điều khiến mình yên tâm là thấy anh ấy cũng phải tra cứu. Trước đó mình cứ tưởng lập trình viên lâu năm nhớ hết mọi thứ.",
  ],
  [
    "I'd love to work on an app of my own one day, even if it's only a small one.|Mình muốn có ngày được làm một ứng dụng riêng, dù chỉ là một ứng dụng nhỏ.",
    "Someone took the time to explain things to me when I was starting out, and I'd quite like to return the favour.|Hồi mới vào nghề từng có người dành thời gian chỉ bảo mình, và mình muốn giúp lại người khác như vậy.",
    "I'd miss the satisfaction of going home on Friday with something working that hadn't even existed on Monday.|Mình sẽ nhớ cảm giác thỏa mãn khi chiều thứ sáu ra về với một sản phẩm đã chạy được mà thứ hai còn chưa tồn tại.",
  ],
].map((lines) => lines.map((line) => line.split("|")));

const developerWork = [developerAnswers, ...developerFollowups].map((versions, question) => {
  const [simple, example, reflection] = developerDetails[question];
  return [
    [...versions[0], simple],
    [...versions[1], example],
    [...versions[2], question === 0 ? example : reflection],
    [...versions[3], reflection],
  ];
});

// Independent speaking tasks. Topic IDs also connect each cue to Part 1.
// Header = topic ID, outline, bilingual cue. Then one specific cue point and four follow-ups.
const speakingOutlines = {
  person: ["Who this person is|Đó là ai", "How you met|Bạn quen họ thế nào", "Why you remember them|Vì sao bạn nhớ họ"],
  place: ["Where it is|Nơi đó ở đâu", "When you went there|Bạn đến đó khi nào", "How you felt there|Cảm nhận của bạn khi ở đó"],
  object: ["What it is|Đó là gì", "Where it came from|Nguồn gốc của nó", "Why it matters to you|Vì sao nó có ý nghĩa với bạn"],
  event: ["When and where it happened|Thời gian và địa điểm", "Who was involved|Những người tham gia", "Why it stayed with you|Vì sao bạn vẫn nhớ chuyện đó"],
  skill: ["When you started|Bạn bắt đầu khi nào", "How you learnt|Bạn đã học thế nào", "How you use this skill now|Hiện giờ bạn dùng kỹ năng này ra sao"],
  change: ["What you used to do|Trước đây bạn thường làm gì", "What prompted the change|Điều gì khiến bạn thay đổi", "How it affected your life|Thay đổi đó ảnh hưởng ra sao"],
};
const speakingPractice = `2 person Describe a friend who introduced you to a new hobby.|Kể về người bạn đã giúp bạn biết đến một sở thích mới.
What you tried together|Hai bạn đã thử làm gì cùng nhau
Why do shared interests bring people closer?|Vì sao cùng sở thích giúp mọi người thân nhau hơn?
Can a friendship survive a long period apart?|Tình bạn có thể bền lâu khi xa nhau không?
How do friendships at work differ from those at school?|Tình bạn ở chỗ làm khác ở trường thế nào?
Should schools help shy children make friends?|Trường có nên giúp trẻ nhút nhát kết bạn?

5 object Describe a handmade gift you received.|Tả món quà thủ công bạn từng nhận.
How long it took to make|Mất bao lâu để làm món quà
Why do some people prefer handmade gifts?|Vì sao có người thích quà tự làm?
Is giving money a good way to celebrate a birthday?|Tặng tiền vào sinh nhật có phù hợp không?
How does advertising influence gift giving?|Quảng cáo ảnh hưởng đến việc tặng quà thế nào?
When can a gift make someone uncomfortable?|Khi nào món quà khiến người nhận khó xử?

8 person Describe a neighbour who made you feel welcome.|Kể về người hàng xóm khiến bạn cảm thấy được chào đón.
What they did for you|Họ đã làm gì cho bạn
Why do some neighbours rarely speak to each other?|Vì sao có hàng xóm hiếm khi nói chuyện với nhau?
What makes a neighbourhood safe for children?|Điều gì giúp khu phố an toàn cho trẻ?
Can online groups replace neighbourhood meetings?|Nhóm trực tuyến thay được họp tổ dân phố không?
Who should settle disputes between neighbours?|Ai nên giải quyết bất hòa giữa hàng xóm?

13 person Describe a teacher who changed your mind about a subject.|Kể về giáo viên khiến bạn thay đổi cách nhìn về một môn học.
What happened in one particular lesson|Chuyện xảy ra trong một tiết học cụ thể
What makes a difficult subject interesting?|Điều gì khiến môn khó trở nên thú vị?
How much freedom should teachers have in class?|Giáo viên nên có bao nhiêu quyền tự chủ trong lớp?
Should students help evaluate teachers?|Học sinh có nên tham gia đánh giá giáo viên?
Why do some experienced teachers leave the profession?|Vì sao một số giáo viên lâu năm bỏ nghề?

16 place Describe a library where you found something unexpected.|Tả thư viện nơi bạn tìm thấy một điều bất ngờ.
What caught your attention|Điều gì làm bạn chú ý
Who benefits most from public libraries?|Ai hưởng lợi nhiều nhất từ thư viện công?
Should libraries have areas for conversation?|Thư viện nên có khu trò chuyện không?
How could libraries attract teenagers?|Thư viện có thể thu hút thanh thiếu niên thế nào?
Is it worth preserving printed copies of local newspapers?|Có đáng lưu giữ báo in địa phương không?

19 skill Describe a practical skill you picked up online.|Kể về kỹ năng thực tế bạn học trên mạng.
Which part required the most practice|Phần nào cần luyện nhiều nhất
Which skills are hard to teach through videos?|Kỹ năng nào khó dạy qua video?
How can learners judge an online course before paying?|Người học đánh giá khóa học thế nào trước khi trả tiền?
Why do people abandon online courses halfway through?|Vì sao mọi người bỏ dở khóa học trực tuyến?
Should employers recognise online qualifications?|Nhà tuyển dụng có nên công nhận bằng cấp trực tuyến?

21 change Describe a time you moved to a different home.|Kể về lần bạn chuyển nhà.
What you had to get used to|Bạn phải làm quen với điều gì
Why do young adults share accommodation?|Vì sao người trẻ ở ghép?
How can moving often affect children?|Chuyển nhà thường xuyên ảnh hưởng tới trẻ thế nào?
Should tenants be free to decorate rented homes?|Người thuê có nên được tự do trang trí nhà?
What can cities do about rising rents?|Thành phố có thể làm gì khi giá thuê tăng?

24 place Describe a public square where people gather.|Tả quảng trường nơi mọi người thường tụ tập.
What different visitors were doing|Các nhóm khách đã làm gì
What encourages people to spend time outdoors in cities?|Điều gì khuyến khích dân thành thị ra ngoài?
Should public squares allow street vendors?|Quảng trường có nên cho phép bán hàng rong?
How can planners include older residents in public life?|Người làm quy hoạch có thể giúp người cao tuổi tham gia sinh hoạt cộng đồng thế nào?
When should public events take priority over quiet surroundings?|Khi nào nên ưu tiên sự kiện cộng đồng hơn sự yên tĩnh?

26 place Describe a village you visited for the first time.|Tả một ngôi làng bạn đến lần đầu.
What surprised you about daily life|Điều gì trong sinh hoạt hằng ngày làm bạn bất ngờ
Why do some families leave cities for villages?|Vì sao có gia đình rời thành phố về làng?
How does tourism change village life?|Du lịch làm thay đổi đời sống làng quê ra sao?
Can remote work slow migration to cities?|Làm việc từ xa có thể giảm di cư ra thành phố không?
Should rural schools offer the same subjects as urban schools?|Trường nông thôn có nên dạy cùng các môn như trường thành thị?

33 change Describe a change you made to your evening routine to sleep better.|Kể về thay đổi trong sinh hoạt buổi tối giúp bạn ngủ ngon hơn.
What you did before bed instead|Bạn đã làm gì để thay thế trước giờ ngủ
Why do people stay up when they feel tired?|Vì sao người ta vẫn thức khuya dù mệt?
Should secondary schools start later in the morning?|Trường trung học nên vào học muộn hơn không?
What problems do night workers face at home?|Người làm ca đêm gặp khó khăn gì ở nhà?
How might flexible working hours affect sleep habits?|Giờ làm linh hoạt có thể ảnh hưởng thói quen ngủ thế nào?

34 event Describe a day when you had to change your plans at short notice.|Kể về ngày bạn phải đổi kế hoạch gấp.
How you decided what to do first|Cách bạn chọn việc cần làm trước
Why are some people always late?|Vì sao có người luôn đến muộn?
Do strict deadlines improve the quality of work?|Hạn chót nghiêm ngặt có nâng chất lượng công việc?
How can parents teach children to manage time?|Cha mẹ dạy con quản lý thời gian thế nào?
Why do attitudes to punctuality vary across cultures?|Vì sao quan niệm về đúng giờ khác nhau giữa các nền văn hóa?

36 object Describe an item of clothing you have kept for years.|Tả một món đồ bạn đã giữ nhiều năm trong tủ quần áo.
When you last wore it|Lần cuối bạn mặc nó
Why do fashion trends change so quickly?|Vì sao xu hướng thời trang thay đổi nhanh?
What are the benefits of a school uniform?|Đồng phục học sinh có ích gì?
How can shops encourage people to repair clothes?|Cửa hàng có thể khuyến khích khách sửa quần áo thế nào?
Who should pay to recycle unwanted clothing?|Ai nên trả chi phí tái chế quần áo bỏ đi?

42 event Describe a live performance that sounded different from the recording.|Kể về buổi diễn trực tiếp nghe khác với bản thu.
How the audience reacted|Khán giả phản ứng ra sao
Why do fans travel far to see a concert?|Vì sao người hâm mộ đi xa để xem hòa nhạc?
Are small venues better for new musicians?|Địa điểm nhỏ có tốt hơn cho nhạc sĩ mới?
How have phones changed the concert experience?|Điện thoại đã thay đổi trải nghiệm xem hòa nhạc ra sao?
Should cities limit noise from outdoor concerts?|Thành phố có nên giới hạn tiếng ồn từ buổi diễn ngoài trời?

44 object Describe a book you have read more than once.|Tả một cuốn sách bạn đã đọc nhiều lần.
What you noticed the second time|Lần đọc thứ hai bạn để ý thấy điều gì
Why do readers return to familiar stories?|Vì sao độc giả đọc lại truyện quen thuộc?
How do children choose books on their own?|Trẻ tự chọn sách thế nào?
Should schools teach recently published novels?|Trường học có nên dạy tiểu thuyết mới xuất bản?
Can a film adaptation change the way people read a book?|Phim chuyển thể có thể thay đổi cách người ta đọc sách không?

47 object Describe a photograph that tells a family story.|Tả bức ảnh kể một câu chuyện gia đình.
What happened just before it was taken|Chuyện xảy ra ngay trước khi chụp
Why do people take photos of ordinary moments?|Vì sao người ta chụp những khoảnh khắc bình thường?
Do digital albums make memories easier to share?|Album số có giúp chia sẻ kỷ niệm dễ hơn?
Should parents ask before posting photos of their children?|Cha mẹ nên hỏi ý con trước khi đăng ảnh con không?
How can edited images affect public trust in the news?|Ảnh chỉnh sửa ảnh hưởng thế nào tới niềm tin vào tin tức?

52 skill Describe a small program you learnt to write.|Kể về một chương trình nhỏ bạn đã học cách viết.
Which problem it solved|Chương trình giải quyết vấn đề gì
Should all children learn to code?|Mọi trẻ em có nên học lập trình?
Why do programmers share their work for free?|Vì sao lập trình viên chia sẻ sản phẩm miễn phí?
How might automated tools change the skills developers need?|Công cụ tự động có thể thay đổi yêu cầu kỹ năng của lập trình viên thế nào?
Who is responsible when software makes a costly mistake?|Ai chịu trách nhiệm khi phần mềm gây thiệt hại lớn?

54 change Describe a time you decided to use social media less.|Kể về lần bạn quyết định giảm dùng mạng xã hội.
How you spent the extra time|Bạn dùng thời gian dư ra thế nào
Why do people check their feeds so often?|Vì sao người ta thường xuyên xem bảng tin?
Can online communities reduce loneliness?|Cộng đồng mạng có thể giảm cô đơn không?
How do influencers affect what teenagers buy?|Người có ảnh hưởng tác động thế nào đến mua sắm của tuổi teen?
Should platforms let users choose how posts are ranked?|Nền tảng có nên cho người dùng chọn cách xếp bài đăng?

58 event Describe a time you discovered that a news story was misleading.|Kể về lần bạn phát hiện một bản tin gây hiểu lầm.
How you checked the facts|Cách bạn kiểm chứng thông tin
Why do dramatic headlines attract readers?|Vì sao tiêu đề giật gân thu hút độc giả?
How can schools teach students to check sources?|Trường dạy học sinh kiểm tra nguồn tin thế nào?
Should news sites charge for in-depth reporting?|Trang tin có nên thu phí phóng sự chuyên sâu?
What should a newspaper do after publishing an error?|Tòa soạn nên làm gì sau khi đăng tin sai?

60 skill Describe a dish you learnt to cook from a relative.|Kể về món ăn bạn học nấu từ người thân.
Which ingredient was hard to get right|Nguyên liệu nào khó dùng cho đúng
Why do families keep recipes secret?|Vì sao các gia đình giữ bí mật công thức nấu ăn?
What can children learn from cooking together?|Trẻ có thể học gì khi cùng nấu ăn?
Do cooking shows change what people eat at home?|Chương trình nấu ăn có thay đổi bữa ăn ở nhà?
How do traditional dishes evolve when families move abroad?|Món truyền thống thay đổi thế nào khi gia đình ra nước ngoài?

63 place Describe a street market where you tried an unfamiliar snack.|Tả khu chợ đường phố nơi bạn thử một món ăn vặt lạ.
How the vendor prepared it|Người bán chế biến món đó ra sao
Why is street food popular with office workers?|Vì sao dân văn phòng thích đồ ăn đường phố?
What makes a food market attractive to tourists?|Điều gì khiến chợ ẩm thực hấp dẫn du khách?
Should cities set aside areas for food stalls?|Thành phố có nên dành khu riêng cho quầy đồ ăn?
How can small vendors compete with restaurant chains?|Người bán nhỏ lẻ cạnh tranh với chuỗi nhà hàng thế nào?

69 event Describe a meal that brought your family together after a long time apart.|Kể về bữa cơm gia đình sau thời gian dài xa cách.
What you talked about over dinner|Mọi người trò chuyện gì trong bữa tối
Why is it hard for families to eat together regularly?|Vì sao các gia đình khó ăn chung thường xuyên?
How do shared meals help different generations connect?|Bữa cơm chung giúp các thế hệ kết nối ra sao?
Who usually decides what a family eats?|Ai thường quyết định cả nhà ăn gì?
Should phones be put away during meals?|Có nên cất điện thoại khi ăn không?

72 event Describe a bus journey that did not go as planned.|Kể về chuyến xe buýt không như dự định.
How you reached your destination|Bạn đến đích bằng cách nào
What would persuade drivers to take the bus?|Điều gì thuyết phục người lái xe chuyển sang xe buýt?
Should buses be free for students?|Xe buýt có nên miễn phí cho học sinh sinh viên?
How can transport services reach isolated villages?|Dịch vụ vận tải tiếp cận làng xa thế nào?
Should buses have priority over cars at busy junctions?|Ở giao lộ đông xe có nên ưu tiên xe buýt hơn ô tô?

74 skill Describe how you learnt to ride a bicycle.|Kể về quá trình bạn học đi xe đạp.
What helped you keep your balance|Điều gì giúp bạn giữ thăng bằng
Why do children enjoy cycling with friends?|Vì sao trẻ thích đạp xe cùng bạn?
How can workplaces support cyclists?|Nơi làm việc có thể hỗ trợ người đi xe đạp thế nào?
Are shared bicycles useful outside city centres?|Xe đạp công cộng có hữu ích ngoài trung tâm không?
Should parking spaces be replaced with cycle lanes?|Có nên thay chỗ đỗ xe bằng làn xe đạp?

79 object Describe a souvenir that reminds you of a particular place.|Tả món quà lưu niệm gợi nhớ một nơi cụ thể.
How you chose it|Bạn đã chọn nó thế nào
Why do travellers collect souvenirs?|Vì sao du khách sưu tầm đồ lưu niệm?
What makes a local craft distinctive?|Điều gì tạo nét riêng cho nghề thủ công địa phương?
How does mass production affect traditional crafts?|Sản xuất hàng loạt ảnh hưởng nghề thủ công truyền thống thế nào?
Can tourism keep an old craft alive?|Du lịch có thể giúp duy trì một nghề xưa không?

81 event Describe a time you used English to help a stranger.|Kể về lần bạn dùng tiếng Anh giúp người lạ.
How you made yourself understood|Cách bạn giúp họ hiểu ý mình
Why are some learners afraid of speaking English?|Vì sao một số người học sợ nói tiếng Anh?
How important is pronunciation in international workplaces?|Phát âm quan trọng thế nào ở nơi làm việc quốc tế?
Can translation apps replace language lessons?|Ứng dụng dịch có thể thay thế lớp ngoại ngữ không?
How does the spread of English affect smaller languages?|Sự phổ biến của tiếng Anh ảnh hưởng các ngôn ngữ ít người dùng ra sao?

88 skill Describe how you learnt to speak in front of a group.|Kể về cách bạn học nói trước đám đông.
How you dealt with nerves|Bạn xử lý căng thẳng thế nào
What makes a speaker easy to follow?|Điều gì giúp người nghe dễ theo dõi diễn giả?
Should schools require students to give presentations?|Trường có nên yêu cầu học sinh thuyết trình?
When do slides distract an audience?|Khi nào trang trình chiếu khiến khán giả phân tâm?
Why do confident speakers sometimes persuade people more than experts do?|Vì sao người nói tự tin đôi khi thuyết phục hơn chuyên gia?

89 person Describe someone whose advice helped you make a difficult choice.|Kể về người đã cho bạn lời khuyên để chọn lựa khi khó xử.
Which options you were considering|Bạn đã cân nhắc những lựa chọn nào
Why do people ask for advice they never follow?|Vì sao người ta xin lời khuyên rồi không làm theo?
When is advice from a stranger useful?|Khi nào lời khuyên từ người lạ hữu ích?
How should parents respond to choices they disagree with?|Cha mẹ nên phản ứng thế nào khi không đồng tình với lựa chọn của con?
What makes professional advice worth paying for?|Điều gì khiến tư vấn chuyên môn đáng trả tiền?

91 place Describe a park where you spent a peaceful afternoon.|Tả công viên nơi bạn có một buổi chiều yên bình.
What you could see and hear|Bạn nhìn và nghe thấy gì
Why do people need quiet places in cities?|Vì sao người dân cần nơi yên tĩnh trong thành phố?
Should dogs be allowed in all parts of a park?|Có nên cho chó vào mọi khu vực công viên?
How can parks serve both athletes and families?|Công viên có thể phục vụ cả người tập thể thao lẫn gia đình thế nào?
Should developers pay for new green spaces?|Chủ đầu tư có nên chi trả cho không gian xanh mới?

94 event Describe an occasion when you saw a wild animal up close.|Kể về lần bạn thấy động vật hoang dã ở cự ly gần.
How the animal behaved|Con vật đã hành động thế nào
What can children learn from watching animals in the wild?|Trẻ học được gì khi quan sát động vật ngoài tự nhiên?
Why do wild animals move into cities?|Vì sao động vật hoang dã vào thành phố?
Can wildlife tourism protect endangered species?|Du lịch quan sát động vật có thể bảo vệ loài nguy cấp không?
Who should cover the cost of protecting animal habitats?|Ai nên chi trả cho việc bảo vệ nơi sống của động vật?

98 change Describe a change you made to reduce household waste.|Kể về thay đổi giúp bạn giảm rác sinh hoạt.
Which items you stopped throwing away|Những thứ bạn không còn vứt đi
Why do people find sorting waste confusing?|Vì sao nhiều người thấy khó phân loại rác?
Should shops charge extra for disposable packaging?|Cửa hàng nên thu thêm phí bao bì dùng một lần không?
How can manufacturers make products easier to reuse?|Nhà sản xuất có thể giúp sản phẩm dễ tái sử dụng thế nào?
Would collecting less rubbish encourage people to waste less?|Giảm tần suất thu gom rác có khuyến khích mọi người giảm rác không?

100 event Describe a small surprise that made you happy.|Kể về một bất ngờ nhỏ khiến bạn vui.
What made the moment special|Điều gì làm khoảnh khắc ấy đặc biệt
Why do small gestures sometimes mean so much?|Vì sao cử chỉ nhỏ đôi khi có ý nghĩa lớn?
How does the meaning of happiness change with age?|Ý nghĩa của hạnh phúc thay đổi theo tuổi thế nào?
Can companies measure how happy their staff are?|Công ty có đo được mức độ hạnh phúc của nhân viên không?
Should governments consider happiness when making policy?|Chính phủ nên cân nhắc hạnh phúc khi xây dựng chính sách không?

103 person Describe a patient person who helped you overcome a difficulty.|Kể về một người kiên nhẫn đã giúp bạn vượt qua khó khăn.
How they reacted when you made a mistake|Họ phản ứng thế nào khi bạn mắc lỗi
Why is waiting harder for young children?|Vì sao trẻ nhỏ khó chờ đợi hơn?
Which jobs demand the most patience?|Nghề nào cần kiên nhẫn nhất?
Has instant delivery changed what customers expect?|Giao hàng tức thời đã thay đổi kỳ vọng của khách ra sao?
When is impatience useful in solving problems?|Khi nào sự nóng ruột giúp ích cho việc giải quyết vấn đề?

106 change Describe a habit you changed to reach a personal goal.|Kể về thói quen bạn thay đổi để đạt mục tiêu cá nhân.
How you tracked your progress|Cách bạn theo dõi tiến bộ
Why do people give up on their plans for the new year?|Vì sao người ta từ bỏ kế hoạch đầu năm?
Does telling others about a goal make success more likely?|Chia sẻ mục tiêu có giúp dễ thành công hơn không?
Should managers set targets for individuals or teams?|Quản lý nên đặt chỉ tiêu cho cá nhân hay tập thể?
How can ambitious targets lead to poor decisions?|Chỉ tiêu quá tham vọng có thể dẫn đến quyết định sai thế nào?

112 event Describe a local festival you attended with someone from another place.|Kể về lễ hội địa phương bạn tham dự cùng người từ nơi khác.
Which tradition you explained to your guest|Bạn đã giải thích phong tục nào cho khách
Why do communities hold festivals every year?|Vì sao cộng đồng tổ chức lễ hội hằng năm?
How can festivals appeal to younger generations?|Lễ hội có thể thu hút thế hệ trẻ thế nào?
Does commercial sponsorship change the meaning of a festival?|Tài trợ thương mại có thay đổi ý nghĩa lễ hội?
How should towns deal with crowds during celebrations?|Thị trấn nên xử lý tình trạng đông đúc dịp lễ thế nào?

115 object Describe something you saved up to buy.|Tả một món đồ bạn đã tiết kiệm tiền để mua.
What you gave up to afford it|Bạn đã bớt chi tiêu vào việc gì
How do children learn the value of money?|Trẻ học về giá trị đồng tiền thế nào?
Why do people buy things they rarely use?|Vì sao người ta mua đồ ít khi dùng?
Do cashless payments make budgeting harder?|Thanh toán không tiền mặt có khiến việc quản lý chi tiêu khó hơn?
Should schools teach students how to compare loans?|Trường có nên dạy học sinh cách so sánh các khoản vay?

116 person Describe a volunteer who inspired you to get involved.|Kể về tình nguyện viên truyền cảm hứng cho bạn tham gia.
What you saw them doing|Bạn thấy họ làm gì
Why do busy people make time to volunteer?|Vì sao người bận rộn vẫn dành thời gian làm tình nguyện?
What skills can volunteers bring to a community?|Tình nguyện viên có thể đóng góp kỹ năng gì cho cộng đồng?
Should volunteering be part of the school curriculum?|Hoạt động tình nguyện nên có trong chương trình học không?
When should charities employ paid staff instead of relying on volunteers?|Khi nào tổ chức từ thiện nên thuê nhân viên thay vì dựa vào tình nguyện viên?`
  .split("\n\n")
  .map((block) => {
    const [header, detail, ...discussion] = block.split("\n");
    const [, topic, type, cue] = header.match(/^(\d+) (\w+) (.+)$/);
    const [first, second, last] = speakingOutlines[type];
    return { topic: Number(topic), cue: cue.split("|"), points: [first, second, detail, last], discussion };
  });

// New linked tasks. Each line pairs the English cue, obstacle, action and outcome
// with Vietnamese. The cue uses the second person, the narrative the first.
const speakingScenes = `0|met someone at a wedding|làm quen ở đám cưới|I knew nobody at my table|mình chẳng quen ai cùng bàn|I asked the man beside me how he knew the bride|mình hỏi người bên cạnh quen cô dâu thế nào|we discovered we had played for the same football club|bọn mình phát hiện từng chơi cho cùng câu lạc bộ bóng đá
3|found an old childhood photo|tìm thấy ảnh thời thơ ấu|I couldn't place the garden in the picture|mình không nhận ra khu vườn trong ảnh|I showed my aunt the little blue gate in the corner|mình chỉ cho dì chiếc cổng xanh nhỏ ở góc ảnh|she identified the house where I took my first steps|dì nhận ra ngôi nhà nơi mình chập chững bước đi
4|organised a surprise birthday|tổ chức sinh nhật bất ngờ|my sister hated big parties|chị mình không thích tiệc đông|I collected birthday messages from her old classmates|mình gom lời chúc từ bạn học cũ của chị|she spent the evening calling friends she had missed for years|chị dành cả tối gọi cho những người bạn đã nhớ suốt nhiều năm
6|learnt the meaning of a name|biết ý nghĩa một cái tên|two new colleagues shared the same name|hai đồng nghiệp mới trùng tên|I asked each of them why their parents had chosen it|mình hỏi từng người vì sao bố mẹ chọn tên đó|one was named after a river and the other after a poet|một người được đặt theo tên sông còn người kia theo tên nhà thơ
7|visited a relative after a long absence|thăm họ hàng sau thời gian dài|my uncle barely recognised me|chú gần như không nhận ra mình|I brought out the wooden boat he had carved for me|mình lấy chiếc thuyền gỗ chú từng đẽo cho mình|he took me to his workshop and showed me how to make another one|chú đưa mình vào xưởng và chỉ cách làm chiếc nữa
9|revived a family tradition|khôi phục một nếp nhà|nobody remembered the exact recipe for our holiday cakes|không ai nhớ rõ công thức bánh ngày lễ|I filmed my grandmother measuring rice with a teacup|mình quay cảnh bà đong gạo bằng tách trà|my cousins abroad managed to make the cakes that same week|anh chị em họ ở nước ngoài làm được bánh ngay tuần đó
12|went to a university lecture|đến nghe bài giảng đại học|the speaker used technical terms I had never heard|diễn giả dùng thuật ngữ mình chưa nghe bao giờ|I asked her to explain the idea using a familiar example|mình nhờ cô giải thích bằng ví dụ quen thuộc|she used a queue at a bakery to explain how networks get overloaded|cô dùng hàng người ở tiệm bánh để giải thích hiện tượng quá tải mạng
14|tried a science experiment|thử làm thí nghiệm khoa học|our paper bridge collapsed under a single coin|cầu giấy sập chỉ vì một đồng xu|I folded the paper into a series of ridges|mình gấp giấy thành nhiều nếp nổi|the same sheet held a whole pile of coins|cũng tờ giấy đó đỡ được cả chồng xu
15|changed how you did homework|đổi cách làm bài tập|I kept making the same mistakes in maths|mình cứ lặp lại lỗi toán|I wrote a reason beside each wrong answer|mình ghi lý do bên cạnh mỗi đáp án sai|I spotted a pattern of missing minus signs|mình phát hiện thường xuyên bỏ sót dấu trừ
17|explored a possible career|tìm hiểu một nghề|I had no idea what an architect actually did all day|mình không rõ kiến trúc sư làm gì cả ngày|I spent a morning following one around a building site|mình theo một kiến trúc sư đi công trường cả buổi sáng|I realised I preferred solving layout problems to drawing beautiful houses|mình nhận ra thích giải bài toán bố trí hơn vẽ nhà đẹp
18|suggested a change in a meeting|đề xuất thay đổi trong cuộc họp|the same two people dominated every discussion|hai người luôn chi phối mọi cuộc thảo luận|I handed out blank cards for anonymous suggestions|mình phát thẻ trắng để mọi người góp ý ẩn danh|a quiet intern came up with the idea we eventually adopted|một thực tập sinh ít nói đưa ra ý tưởng cuối cùng được áp dụng
22|rearranged a room|sắp xếp lại một căn phòng|my desk blocked the only window|bàn làm việc chắn mất cửa sổ duy nhất|I marked out the furniture on the floor with tape|mình dùng băng dính đánh dấu vị trí nội thất trên sàn|I found space for a reading chair by the window|mình tìm được chỗ kê ghế đọc sách cạnh cửa sổ
23|explored a street near home|khám phá con phố gần nhà|roadworks blocked my usual route|đường thường đi đang sửa|I followed a narrow lane behind the post office|mình đi theo ngõ nhỏ sau bưu điện|I discovered a courtyard where neighbours grew vegetables together|mình phát hiện khoảng sân hàng xóm cùng trồng rau
25|photographed a historic building|chụp ảnh công trình cổ|scaffolding hid most of the front|giàn giáo che gần hết mặt tiền|I walked round to the back and looked up|mình vòng ra sau và nhìn lên|I spotted a tiny stone bird carved above every window|mình thấy trên mỗi cửa sổ đều khắc một chú chim đá nhỏ
27|explored an unfamiliar city|khám phá thành phố xa lạ|the main streets were packed with tour groups|đường chính chật kín đoàn du lịch|I took a local bus to the last stop|mình đi xe buýt địa phương đến bến cuối|I found a riverside market just as the fishing boats came in|mình tìm thấy chợ ven sông đúng lúc thuyền cá cập bến
28|shared household chores|chia sẻ việc nhà|my flatmate and I argued about the dirty kitchen|mình và bạn cùng nhà cãi nhau vì bếp bẩn|I suggested swapping cooking and washing up every week|mình đề nghị mỗi tuần đổi lượt nấu ăn và rửa bát|we stopped keeping score and started eating together again|bọn mình thôi so đo và lại ăn chung
29|watched a sunset from home|ngắm hoàng hôn từ nhà|a new tower blocked most of the view|tòa tháp mới che gần hết tầm nhìn|I moved my chair to the other end of the balcony|mình chuyển ghế sang đầu kia ban công|I saw the entire sky reflected in the windows opposite|mình thấy cả bầu trời phản chiếu trên cửa kính đối diện
30|got up unusually early|dậy sớm hơn thường lệ|I had an interview across town at eight|mình có phỏng vấn ở đầu kia thành phố lúc tám giờ|I packed my bag the night before and caught the first bus|mình soạn túi từ tối trước rồi bắt chuyến xe đầu tiên|I had time for breakfast and a quiet look at my notes|mình có thời gian ăn sáng và bình tĩnh xem lại ghi chú
31|went for a memorable evening walk|đi dạo buổi tối đáng nhớ|I couldn't stop thinking about work|mình cứ nghĩ đến công việc|I left my phone at home and walked along the canal|mình để điện thoại ở nhà và đi dọc con kênh|I heard a choir rehearsing through an open window|mình nghe thấy dàn hợp xướng tập hát qua cửa sổ mở
32|planned a weekend outing|lên kế hoạch đi chơi cuối tuần|my friends had very different budgets|bạn bè mình có ngân sách rất khác nhau|I organised a picnic and asked everyone to bring one dish|mình tổ chức dã ngoại và nhờ mỗi người mang một món|everyone could come and we even had food left over|ai cũng tham gia được mà còn thừa đồ ăn
35|bought something at a local market|mua đồ ở chợ gần nhà|I couldn't tell which mangoes were ripe|mình không biết xoài nào đã chín|I asked a stallholder to show me how to choose|mình nhờ người bán chỉ cách chọn|I learnt to smell the stem instead of judging the colour|mình học cách ngửi cuống thay vì nhìn màu
37|tried exercising at home|thử tập thể dục tại nhà|my downstairs neighbour could hear every jump|hàng xóm tầng dưới nghe rõ mỗi lần mình nhảy|I switched to slow movements on a mat|mình chuyển sang động tác chậm trên thảm|I could finish a whole session without disturbing anyone|mình tập được trọn buổi mà không làm phiền ai
38|took a break that helped you|nghỉ giải lao hiệu quả|I had read the same paragraph five times|mình đã đọc một đoạn tới năm lần|I went outside and watered the plants|mình ra ngoài tưới cây|I spotted the missing sentence as soon as I sat down again|mình nhận ra câu bị thiếu ngay khi ngồi xuống lại
39|started keeping a diary|bắt đầu viết nhật ký|a blank page made me feel under pressure|trang giấy trắng khiến mình áp lực|I wrote down just one conversation from each day|mình chỉ ghi lại một cuộc trò chuyện mỗi ngày|I began noticing how often small kindnesses changed my mood|mình bắt đầu nhận ra những việc tử tế nhỏ thường làm tâm trạng mình thay đổi
40|used music to relax|dùng âm nhạc để thư giãn|I was still answering work emails at dinner|mình vẫn trả lời thư công việc lúc ăn tối|I put on a favourite album and left my laptop in another room|mình mở album yêu thích và để laptop ở phòng khác|I finished cooking without checking a single notification|mình nấu xong mà không xem thông báo nào
41|played an instrument for someone|chơi nhạc cụ cho người khác nghe|my hands shook whenever anyone watched me play|tay mình run mỗi khi có người xem mình chơi|I played the piano with my little niece sitting beside me|mình chơi piano khi cháu gái nhỏ ngồi cạnh|she started tapping along and I forgot to be nervous|cháu gõ theo nhịp khiến mình quên cả hồi hộp
43|watched a film that changed your opinion|xem bộ phim khiến bạn đổi quan điểm|I found the main character incredibly selfish|mình thấy nhân vật chính vô cùng ích kỷ|I watched the opening scene again after the ending|mình xem lại cảnh mở đầu sau khi phim kết thúc|I realised he had been protecting his younger brother all along|mình nhận ra anh ấy vẫn luôn bảo vệ em trai
45|visited an unusual art exhibition|xem một triển lãm lạ|the paintings had no titles|tranh không có tiêu đề|I asked the artist about a recurring red line|mình hỏi họa sĩ về đường màu đỏ lặp lại|I learnt it traced her journey from home to school|mình biết đó là đường cô đi từ nhà đến trường
46|drew something outdoors|vẽ ngoài trời|the shadows kept moving across the square|bóng nắng liên tục di chuyển trên quảng trường|I made three quick sketches ten minutes apart|mình vẽ ba bản phác nhanh cách nhau mười phút|the drawings showed the passage of time better than a single picture could|loạt tranh thể hiện thời gian trôi rõ hơn một bức riêng lẻ
48|watched a documentary with someone|xem phim tài liệu cùng người khác|I knew very little about life on an island|mình biết rất ít về cuộc sống trên đảo|I watched a documentary with a friend who grew up there|mình xem phim tài liệu cùng người bạn lớn lên ở đó|she explained how families shared supplies when storms stopped the ferries|bạn giải thích cách các gia đình chia đồ dự trữ khi bão làm phà ngừng chạy
49|taught someone a board game|dạy ai đó chơi trò chơi bàn cờ|my nephew lost interest during the explanation|cháu trai mất hứng khi mình giải thích|I put the instructions away and played one round face up|mình cất hướng dẫn và chơi thử một lượt ngửa bài|he spotted a winning move before I did|cháu nhận ra nước đi thắng trước cả mình
51|learnt a useful computer trick|học mẹo máy tính hữu ích|I had to rename hundreds of photos|mình phải đổi tên hàng trăm ảnh|I tried a shortcut a colleague had written on a sticky note|mình thử phím tắt đồng nghiệp ghi trên giấy nhớ|the entire folder was organised before my coffee went cold|cả thư mục được sắp xếp xong trước khi cà phê nguội
53|used the internet to solve a problem|dùng mạng để giải quyết vấn đề|my printer flashed an unfamiliar symbol|máy in nhấp nháy biểu tượng lạ|I searched for the model number and found a repair video|mình tìm mã máy và thấy video sửa chữa|I found a tiny scrap of paper behind a roller|mình tìm thấy mẩu giấy nhỏ sau trục lăn
55|sent an important voice message|gửi tin nhắn thoại quan trọng|my written apology sounded rather cold|lời xin lỗi viết ra nghe khá lạnh lùng|I recorded a short message explaining what had happened|mình thu âm lời giải thích ngắn về chuyện đã xảy ra|my friend heard how sorry I was and called me back|bạn nghe ra mình rất áy náy và gọi lại
56|organised your email|sắp xếp thư điện tử|a job offer nearly got lost among adverts|thư mời làm việc suýt lẫn trong quảng cáo|I set up a separate folder for applications|mình tạo thư mục riêng cho hồ sơ ứng tuyển|I could see every interview date in one place|mình xem được mọi ngày phỏng vấn ở cùng một chỗ
57|made a video call to someone far away|gọi video cho người ở xa|my grandmother struggled to follow our family group chat|bà mình khó theo kịp nhóm trò chuyện gia đình|I arranged a video call while we were making dumplings|mình sắp xếp gọi video khi cả nhà làm bánh hấp|she spotted my uneven folds and showed me how to fix them|bà thấy nếp gấp không đều và chỉ mình cách sửa
59|compared two products online|so sánh hai sản phẩm trên mạng|two backpacks looked identical in the adverts|hai chiếc ba lô trông giống hệt trên quảng cáo|I checked photos uploaded by actual buyers|mình xem ảnh người mua đăng|I found that only the cheaper one would fit my laptop|mình phát hiện chỉ chiếc rẻ hơn mới đựng vừa máy tính
61|made breakfast for somebody else|làm bữa sáng cho người khác|my brother had ten minutes before his exam bus left|em mình chỉ còn mười phút trước khi xe đi thi khởi hành|I wrapped an omelette in warm bread|mình kẹp trứng rán vào bánh mì nóng|he ate on the way and still arrived early|em ăn trên đường mà vẫn đến sớm
62|tried a new restaurant|thử một nhà hàng mới|I couldn't read the handwritten menu|mình không đọc được thực đơn viết tay|I asked what the family at the next table was sharing|mình hỏi gia đình bàn bên đang ăn chung món gì|I discovered a delicious soup made with roasted tomatoes|mình biết thêm món súp cà chua nướng ngon tuyệt
64|made coffee in a different way|pha cà phê theo cách khác|my coffee always tasted bitter|cà phê mình pha luôn đắng|I borrowed a hand grinder and tried a coarser setting|mình mượn máy xay tay và thử xay thô hơn|I could finally taste the sweetness of the beans|cuối cùng mình cảm nhận được vị ngọt của hạt
65|shared a pot of tea|cùng ai đó uống trà|my new flatmate and I hardly spoke|mình và bạn cùng nhà mới gần như không nói chuyện|I brewed some jasmine tea and put two cups on the table|mình pha trà nhài và đặt hai tách lên bàn|we talked about our hometowns until the tea went cold|bọn mình kể về quê nhà đến khi trà nguội
66|bought fruit straight from a grower|mua trái cây trực tiếp từ người trồng|the peaches looked too small to be sweet|đào trông nhỏ quá nên mình nghĩ không ngọt|I tried a slice the farmer offered me|mình thử miếng đào bác nông dân mời|I ended up carrying a whole basket back to the bus|cuối cùng mình xách cả giỏ về xe buýt
67|baked bread for the first time|lần đầu nướng bánh mì|the dough refused to rise in our cold kitchen|bột không nở trong căn bếp lạnh|I moved the bowl to a sunny windowsill|mình chuyển bát bột ra bậu cửa có nắng|the dough doubled in size and filled the tin perfectly|bột nở gấp đôi vừa khít khuôn
68|prepared snacks for a trip|chuẩn bị đồ ăn nhẹ cho chuyến đi|everything in the station shop was expensive|đồ trong cửa hàng nhà ga đều đắt|I packed roasted nuts and dried mango in small jars|mình chia hạt rang và xoài sấy vào lọ nhỏ|we had enough to share with the family opposite us|bọn mình có đủ để chia cho gia đình ngồi đối diện
71|took a short holiday near home|đi nghỉ ngắn ngày gần nhà|I could only take one day off|mình chỉ xin nghỉ được một ngày|I booked a tiny room beside a lake an hour away|mình đặt căn phòng nhỏ cạnh hồ cách nhà một giờ|I got to watch the mist lift off the water before breakfast|mình được ngắm sương tan trên mặt nước trước bữa sáng
73|took a memorable train journey|có chuyến tàu đáng nhớ|all the window seats were taken|ghế cạnh cửa sổ đã kín|I took my breakfast to the dining carriage|mình mang bữa sáng đến toa ăn|I had a clear view of the coast for almost an hour|mình ngắm trọn cảnh bờ biển suốt gần một giờ
75|walked somewhere instead of driving|đi bộ thay vì lái xe|there was nowhere to park near the station|gần ga không có chỗ đỗ xe|I left the car at home and cut through the park|mình để xe ở nhà và đi tắt qua công viên|I reached the platform faster than usual|mình đến sân ga nhanh hơn thường lệ
76|made an unexpected stop on a road trip|dừng bất ngờ trong chuyến đi ô tô|a fallen tree blocked the main road|cây đổ chắn đường chính|we pulled into a small village to wait|bọn mình ghé làng nhỏ chờ|we stumbled across a pottery fair and made our own cups|bọn mình tình cờ gặp hội chợ gốm và tự làm cốc
77|used a paper map to find your way|dùng bản đồ giấy tìm đường|my phone battery died in the old town|điện thoại mình hết pin trong phố cổ|I lined up a tourist map with the river and the clock tower|mình xoay bản đồ du lịch theo con sông và tháp đồng hồ|I found a footbridge leading straight to my hotel|mình tìm thấy cầu đi bộ dẫn thẳng về khách sạn
78|caught a flight against the odds|kịp chuyến bay dù gặp trở ngại|my connecting flight was boarding in another terminal|chuyến bay nối tiếp đang đón khách ở nhà ga khác|I asked a member of staff about the shuttle|mình hỏi nhân viên về xe trung chuyển|I reached the gate just as they called my name|mình đến cửa đúng lúc họ gọi tên
80|used a new language abroad|dùng ngôn ngữ mới ở nước ngoài|I only knew a few words of Japanese|mình chỉ biết vài từ tiếng Nhật|I practised asking for directions before leaving the hostel|mình tập hỏi đường trước khi rời nhà trọ|a shopkeeper understood me and walked me to the station|chủ cửa hàng hiểu và dẫn mình đến ga
82|worked on a difficult sound|luyện một âm khó|people kept confusing my pronunciation of rice and ice|mọi người hay nghe nhầm hai từ rice và ice khi mình nói|I recorded both words and compared them with a dictionary recording|mình thu âm hai từ rồi so với bản đọc trong từ điển|my study partner could identify every word without looking at me|bạn học phân biệt được từng từ mà không cần nhìn mình
83|learnt a useful expression|học một cách diễn đạt hữu ích|I sounded too direct when asking for help|mình nghe quá thẳng khi nhờ giúp|I noticed how a colleague used the phrase would you mind|mình để ý đồng nghiệp dùng cụm would you mind|I felt more comfortable asking a stranger to move a bag|mình thấy thoải mái hơn khi nhờ người lạ dịch túi
84|listened to a challenging podcast|nghe một podcast khó|the guest spoke with an accent I barely understood|khách mời nói giọng mình hầu như không hiểu|I followed the transcript for the first five minutes|mình đọc theo bản chép lời năm phút đầu|I could follow the rest of the interview without reading|mình theo kịp phần phỏng vấn còn lại mà không cần đọc
85|had a conversation that surprised you|có cuộc trò chuyện bất ngờ|I thought my father disliked my career choice|mình tưởng bố không thích nghề mình chọn|I asked him what worried him most|mình hỏi điều gì khiến bố lo nhất|I discovered he was simply worried about the long commute|mình phát hiện bố chỉ lo quãng đường đi làm xa
86|told a story to children|kể chuyện cho trẻ|the children were too restless to sit still|lũ trẻ quá hiếu động nên không ngồi yên|I asked them to make the sounds of the animals in the story|mình nhờ các bé bắt chước tiếng động vật trong truyện|even the quietest child joined in as a rather loud lion|ngay cả bé ít nói nhất cũng nhập vai sư tử gầm vang
87|wrote something important by hand|viết tay điều quan trọng|I couldn't remember the main points of a presentation|mình không nhớ được ý chính bài thuyết trình|I drew a small diagram on the back of a ticket|mình vẽ sơ đồ nhỏ sau tấm vé|I delivered the talk without opening my notes|mình trình bày mà không cần mở ghi chú
90|changed a plan because of the weather|đổi kế hoạch vì thời tiết|heavy rain was forecast for our sports day|dự báo mưa lớn vào ngày hội thể thao|I called the school to reserve the indoor hall|mình gọi đến trường để đặt nhà thi đấu|the games started on time despite the storm|các trò chơi bắt đầu đúng giờ dù có bão
92|grew flowers in a small space|trồng hoa trong không gian nhỏ|our balcony only got an hour of sunlight|ban công chỉ có nắng một giờ|I asked a gardener for flowers that liked shade|mình hỏi người làm vườn về hoa ưa bóng|pink flowers soon covered the entire railing|hoa hồng phấn sớm phủ kín lan can
93|grew something you could eat|trồng cây ăn được|fresh herbs kept going bad in the fridge|rau thơm cứ hỏng trong tủ lạnh|I planted mint in an old teapot|mình trồng bạc hà trong ấm trà cũ|I could pick exactly what I needed for each meal|mình hái được vừa đủ cho từng bữa
95|looked after another person's pet|chăm thú cưng của người khác|my neighbour's cat hid under the sofa|mèo nhà hàng xóm trốn dưới ghế|I sat on the floor reading quietly|mình ngồi dưới sàn và đọc sách yên lặng|the cat eventually curled up beside my feet|cuối cùng chú mèo cuộn tròn bên chân mình
96|visited a beach early in the morning|đi biển vào sáng sớm|the beach was covered in plastic after a storm|bãi biển đầy nhựa sau bão|I joined a group of walkers collecting bottles|mình tham gia nhóm đi bộ nhặt chai|we filled six bags before the first swimmers arrived|bọn mình gom đầy sáu túi trước khi người đi bơi đầu tiên tới
97|completed a difficult mountain walk|hoàn thành chuyến đi bộ đường núi khó|the steep final climb looked impossible|đoạn dốc cuối trông không thể vượt qua|I focused on reaching one trail marker at a time|mình tập trung đi tới từng cột mốc|I reached the ridge in time to see the clouds clear|mình đến sống núi kịp lúc mây tan
99|saw something unusual in the night sky|thấy điều lạ trên trời đêm|the street lights made it hard to see any stars|đèn đường khiến mình khó thấy sao|we drove out to a field beyond the last houses|bọn mình lái xe đến cánh đồng cuối khu dân cư|we saw several shooting stars within a minute|bọn mình thấy vài ngôi sao băng chỉ trong một phút
101|spent time alone to make a decision|dành thời gian một mình để quyết định|everyone had a different opinion about my job offer|mỗi người có ý kiến khác về lời mời làm việc của mình|I spent an hour alone listing what mattered to me|mình dành một giờ một mình liệt kê điều quan trọng|I chose the job that let me stay near my family|mình chọn công việc cho phép ở gần gia đình
102|made people laugh in an awkward situation|làm mọi người cười trong tình huống khó xử|I introduced myself twice to the same group|mình giới thiệu bản thân hai lần với cùng một nhóm|I joked that they had just met my twin|mình đùa rằng họ vừa gặp người anh em sinh đôi của mình|everyone laughed and started sharing their own embarrassing stories|mọi người cười rồi kể chuyện xấu hổ của chính họ
104|shared a childhood memory with a friend|ôn kỷ niệm thời thơ ấu với bạn|we disagreed about who had won our school race|bọn mình không thống nhất ai thắng cuộc đua ở trường|I dug out an old school newsletter|mình tìm lại bản tin cũ của trường|we discovered we had both finished behind the same girl|bọn mình phát hiện cả hai đều về sau cùng một bạn nữ
105|tried something outside your comfort zone|thử một điều ngoài vùng an toàn|I was afraid of speaking to a large audience|mình sợ nói trước đám đông|I volunteered to introduce one guest at a local event|mình xung phong giới thiệu một khách mời ở sự kiện địa phương|I enjoyed it enough to offer to host the next meeting|mình thích đến mức đề nghị dẫn buổi họp tới
107|found a way to relax before an important event|tìm cách thư giãn trước sự kiện quan trọng|I felt tense before a piano recital|mình căng thẳng trước buổi diễn piano|I counted each breath while waiting backstage|mình đếm từng nhịp thở khi chờ sau sân khấu|my hands felt steady by the time I sat down to play|tay mình đã vững khi ngồi xuống chơi
108|came up with a useful idea|nghĩ ra ý tưởng hữu ích|customers kept asking where to collect their orders|khách cứ hỏi nơi nhận đơn|I sketched a trail of coloured footprints on a receipt|mình phác đường dấu chân màu trên hóa đơn|the shop put similar stickers on the floor and the queue moved faster|cửa hàng dán hình tương tự trên sàn và hàng người di chuyển nhanh hơn
109|thanked someone in writing|viết lời cảm ơn ai đó|my former teacher retired before I could visit|cô giáo cũ nghỉ hưu trước khi mình kịp thăm|I wrote about the day she entered my poem in a competition|mình viết về ngày cô gửi bài thơ của mình đi thi|she replied with a copy of the original poem|cô gửi lại bản sao bài thơ gốc
110|tried a hobby in your spare time|thử sở thích lúc rảnh|I wanted a hobby that didn't involve a screen|mình muốn sở thích không cần màn hình|I borrowed some clay from a friend|mình xin bạn ít đất sét|I made a slightly crooked bowl that still holds my keys|mình làm chiếc bát hơi méo đến giờ vẫn dùng đựng chìa khóa
111|helped someone with a practical task|giúp ai đó làm một việc cụ thể|an elderly passenger couldn't work the ticket machine|một hành khách lớn tuổi không biết dùng máy bán vé|I talked him through the buttons without taking over|mình hướng dẫn từng nút mà không làm thay|he bought his return ticket entirely on his own|ông tự mua được vé về
113|visited a museum that surprised you|thăm bảo tàng khiến bạn bất ngờ|I found the dates on the walls hard to follow|mình khó theo dõi các mốc thời gian trên tường|I listened to a recording of a factory worker describing her day|mình nghe bản thu một nữ công nhân kể về ngày làm việc|the machines in the next room suddenly made sense to me|mình bỗng hiểu công dụng những cỗ máy ở phòng bên
114|helped a sports team work together|giúp đội thể thao phối hợp|our best players rarely passed the ball|những cầu thủ giỏi nhất đội ít chuyền bóng|I suggested a practice match where everyone had to touch the ball before a goal|mình đề nghị trận tập trong đó mọi người đều phải chạm bóng trước khi ghi bàn|our newest player scored twice|thành viên mới nhất ghi hai bàn
117|listened to a friend who needed support|lắng nghe người bạn cần hỗ trợ|my friend went quiet whenever I offered advice|bạn mình im lặng mỗi khi mình khuyên|I asked whether she wanted ideas or just someone to listen|mình hỏi bạn muốn nghe gợi ý hay chỉ cần người lắng nghe|she finally told me what had been bothering her|cuối cùng bạn kể điều khiến bạn bận lòng
118|read something that challenged your beliefs|đọc điều khiến bạn xem lại niềm tin|I assumed fairness meant treating everyone exactly alike|mình từng nghĩ công bằng là đối xử với mọi người y hệt nhau|I read an essay about pupils who needed extra time in exams|mình đọc bài luận về học sinh cần thêm giờ thi|I began to see how identical rules could put some children at a disadvantage|mình bắt đầu hiểu cùng một quy tắc có thể khiến vài em thiệt thòi
119|set a boundary between work and home|đặt giới hạn giữa công việc và gia đình|late messages kept interrupting family dinners|tin nhắn muộn liên tục làm gián đoạn bữa tối gia đình|I agreed on a separate channel for emergencies with my team|mình thống nhất với nhóm một kênh riêng cho việc khẩn|I could leave routine requests until morning without worrying|mình có thể để việc thường đến sáng mà không lo`;

// Existing cues keep their exact prompts and IDs. Three narrative beats followed by
// four positions, each with a concrete reason or example in the same order as the prompts.
const speakingExamples = `2
my classmate Lan invited me to her pottery club|bạn cùng lớp Lan rủ mình đến câu lạc bộ gốm
she showed me how to centre a lump of clay on the wheel|bạn chỉ mình đặt đất sét vào giữa bàn xoay
my first cup was crooked but we still use it for brushes|chiếc cốc đầu tay bị méo nhưng bọn mình vẫn dùng đựng cọ
shared interests give people a reason to meet again|sở thích chung tạo lý do gặp lại
a friendship can survive distance if both people share ordinary news|tình bạn vượt được khoảng cách nếu cả hai chia sẻ chuyện thường ngày
colleagues often bond over deadlines while school friends grow up together|đồng nghiệp hay gắn bó qua hạn công việc còn bạn học lớn lên cùng nhau
small clubs let shy pupils make friends without having to start a conversation|câu lạc bộ nhỏ giúp học sinh nhút nhát kết bạn mà không phải bắt chuyện

5
my cousin gave me a notebook she had bound by hand|chị họ tặng mình cuốn sổ chị tự đóng
she spent three evenings stitching the pages with blue thread|chị dành ba tối khâu các trang bằng chỉ xanh
I found a tiny drawing of our old house inside the cover|mình tìm thấy hình vẽ nhỏ ngôi nhà cũ bên trong bìa
handmade gifts show how much time someone was willing to give|quà tự làm cho thấy người tặng sẵn lòng dành bao nhiêu thời gian
money works well when someone is saving for a specific purchase|tiền phù hợp khi người nhận đang tiết kiệm mua món cụ thể
adverts can make an ordinary present seem inadequate by showing luxury gifts|quảng cáo quà xa xỉ có thể khiến món quà thường trông thiếu giá trị
expensive gifts can put pressure on people to return the favour|quà đắt tiền có thể khiến người nhận thấy áp lực đáp lễ

8
I met my neighbour Mai on the stairs when I moved in|mình gặp hàng xóm Mai trên cầu thang khi chuyển đến
she drew a map of the local shops on a cardboard box|chị vẽ bản đồ cửa hàng quanh nhà lên thùng giấy
I kept that map because it made an unfamiliar street feel like home|mình giữ bản đồ vì nó khiến phố lạ trở nên thân quen
opposite work schedules leave neighbours few chances to meet|giờ làm trái nhau khiến hàng xóm ít dịp gặp
slow traffic and visible crossings give children room to move safely|xe chạy chậm và vạch qua đường dễ thấy giúp trẻ đi lại an toàn
online groups handle notices well but arguments are easier to resolve face to face|nhóm mạng tiện thông báo nhưng tranh cãi dễ giải quyết trực tiếp hơn
neighbours should talk first and involve a neutral mediator if that fails|hàng xóm nên trao đổi trước rồi nhờ người trung lập hòa giải nếu cần

13
I met my science teacher when I was struggling with physics|mình gặp cô giáo khoa học khi đang chật vật với vật lý
she asked us to build a boat out of kitchen foil|cô yêu cầu bọn mình làm thuyền từ giấy bạc
I still remember how changing its shape kept it afloat|mình vẫn nhớ việc đổi hình dạng đã giúp thuyền nổi thế nào
a visible result makes an abstract formula worth understanding|kết quả nhìn thấy được khiến công thức trừu tượng đáng tìm hiểu
teachers need freedom to change examples while keeping common learning goals|giáo viên cần tự do đổi ví dụ nhưng giữ mục tiêu học tập chung
pupils can judge whether explanations are clear even if they cannot assess subject expertise|học sinh đánh giá được lời giảng có rõ dù không đánh giá được chuyên môn
experienced teachers may leave when paperwork takes over their evenings|giáo viên lâu năm có thể bỏ nghề khi giấy tờ chiếm hết buổi tối

16
I visited the library beside our town hall during the summer holidays|mình đến thư viện cạnh tòa thị chính dịp nghỉ hè
a librarian showed me a box of old street maps|thủ thư cho mình xem hộp bản đồ đường phố cũ
I was amazed to find a stream where my school stands today|mình kinh ngạc thấy con suối ở vị trí trường mình ngày nay
students without a quiet desk at home gain the most from public libraries|học sinh thiếu góc học yên tĩnh ở nhà hưởng lợi nhiều nhất từ thư viện
separate discussion rooms let groups work without disturbing readers|phòng thảo luận riêng cho phép làm việc nhóm mà không phiền người đọc
teenagers might come for workshops where they can produce their own comics|thiếu niên có thể đến dự buổi tự làm truyện tranh
printed papers preserve details like local adverts that digital archives sometimes omit|báo in giữ chi tiết như quảng cáo địa phương mà kho số đôi khi bỏ sót

19
I started learning to mend clothes online last winter|mình bắt đầu học vá quần áo trên mạng mùa đông trước
I replayed a close-up video until I could sew an invisible seam|mình xem lại video cận cảnh đến khi may được đường chỉ ẩn
I now repair my own shirts instead of replacing them|giờ mình tự sửa áo thay vì mua mới
skills involving touch are difficult to demonstrate on screen|kỹ năng cần cảm nhận bằng tay khó minh họa qua màn hình
a sample lesson reveals more about teaching quality than a polished advert|bài học thử thể hiện chất lượng dạy rõ hơn quảng cáo trau chuốt
learners often drop out when nobody notices their progress|người học hay bỏ cuộc khi không ai ghi nhận tiến bộ
employers should accept online certificates backed by practical assessments|nhà tuyển dụng nên chấp nhận chứng chỉ trực tuyến có đánh giá thực hành

21
I used to live with my parents across town|mình từng sống với bố mẹ bên kia thành phố
I rented a room near work to avoid two long bus rides a day|mình thuê phòng gần nơi làm để tránh hai lượt xe buýt dài mỗi ngày
I learnt to cook for myself and gained an hour every evening|mình học tự nấu ăn và có thêm một giờ mỗi tối
sharing rent lets young workers live closer to their jobs|chia tiền thuê giúp người trẻ sống gần chỗ làm
moving repeatedly can interrupt friendships just as children begin to settle|chuyển nhà liên tục có thể làm gián đoạn tình bạn khi trẻ vừa quen chỗ
tenants should be able to make changes they can easily undo|người thuê nên được thay đổi những thứ dễ hoàn nguyên
cities could convert empty offices into affordable flats near public transport|thành phố có thể cải tạo văn phòng trống thành căn hộ vừa túi tiền gần giao thông công cộng

24
I visited the square outside our opera house one Sunday morning|mình đến quảng trường trước nhà hát thành phố sáng chủ nhật
children chased bubbles while older couples danced nearby|trẻ đuổi theo bong bóng còn các đôi lớn tuổi khiêu vũ gần đó
I felt surprisingly at ease among complete strangers|mình thấy thoải mái bất ngờ giữa những người xa lạ
shade and benches make it possible to stay outside even on hot days|bóng râm và ghế giúp mọi người ở ngoài ngay cả ngày nóng
vendors bring life to squares provided they leave clear walking routes|người bán tạo sức sống cho quảng trường nếu chừa lối đi thông thoáng
frequent resting places allow older residents to attend events independently|nhiều điểm nghỉ giúp người cao tuổi tự tham dự sự kiện
an occasional celebration justifies some noise if residents know when it will end|lễ hội thỉnh thoảng có thể ồn nếu dân biết giờ kết thúc

26
I spent a spring weekend in a fishing village north of the city|mình nghỉ cuối tuần mùa xuân ở làng chài phía bắc thành phố
the entire market was already busy before sunrise|cả chợ đã tấp nập trước bình minh
I was fascinated by how closely daily routines followed the tide|mình thích thú khi thấy sinh hoạt gắn chặt với thủy triều
families may trade a short commute for a garden and more living space|gia đình có thể đổi quãng đi làm ngắn lấy khu vườn và nhà rộng
tourism creates jobs but can price villagers out of their own homes|du lịch tạo việc làm nhưng có thể đẩy giá nhà vượt khả năng dân làng
reliable internet allows some professionals to keep city jobs while living in villages|mạng ổn định cho phép một số người giữ việc thành phố khi sống ở làng
rural pupils deserve the same core subjects plus options linked to local industries|học sinh nông thôn cần môn cốt lõi như nhau và môn tự chọn gắn với ngành địa phương

33
I used to scroll through news in bed until midnight|mình từng lướt tin trên giường đến nửa đêm
I started leaving my phone outside after sleeping through an alarm|mình bắt đầu để điện thoại bên ngoài sau lần ngủ quên báo thức
reading a few pages of a novel helped me wind down|đọc vài trang tiểu thuyết giúp mình thư giãn
late evening may be the only time parents have to themselves|tối muộn có thể là lúc duy nhất cha mẹ có thời gian riêng
a later start could help tired teenagers concentrate in their first lesson|vào học muộn hơn có thể giúp thiếu niên mệt mỏi tập trung tiết đầu
night workers often need quiet just when everyone else is getting ready for school|người làm ca đêm thường cần yên tĩnh đúng lúc cả nhà chuẩn bị đi học
flexible hours can protect sleep if workers choose a consistent starting time|giờ linh hoạt có thể giúp giữ giấc ngủ nếu người làm chọn giờ bắt đầu ổn định

34
my sister called from the station while I was preparing a report at home|chị gọi từ ga khi mình đang làm báo cáo ở nhà
her train was early so I sent the urgent figures first and left to meet her|tàu đến sớm nên mình gửi số liệu gấp trước rồi đi đón chị
I finished the rest later without missing the deadline|mình hoàn thành phần còn lại sau đó mà vẫn kịp hạn
people often allow for travel but forget the time spent finding parking|mọi người thường tính thời gian đi đường nhưng quên thời gian tìm chỗ đỗ
deadlines help people focus until they start skipping essential checks|hạn chót giúp tập trung đến khi người ta bắt đầu bỏ bước kiểm tra thiết yếu
children can learn timing by planning when to leave for a favourite activity|trẻ có thể học quản lý giờ qua việc tính lúc xuất phát đi chơi
expectations vary with how much a delay disrupts other people's plans|kỳ vọng khác nhau tùy việc đến muộn ảnh hưởng kế hoạch người khác thế nào

36
my grandfather gave me his old denim jacket when I left school|ông cho mình áo khoác bò cũ khi mình tốt nghiệp
I wore it on a train journey last month and found his initials inside|tháng trước mình mặc trên tàu và thấy chữ viết tắt tên ông bên trong
it still makes me feel close to him years later|nhiều năm sau chiếc áo vẫn khiến mình thấy gần ông
online shops can copy a popular look within days|cửa hàng trực tuyến có thể sao chép kiểu thịnh hành trong vài ngày
uniforms reduce the pressure to wear expensive brands to school|đồng phục giảm áp lực mặc hàng hiệu đến trường
free alterations could make repairing trousers easier than buying another pair|sửa miễn phí có thể khiến sửa quần dễ hơn mua mới
brands should fund recycling because they control the choice of fabric|nhãn hàng nên tài trợ tái chế vì họ quyết định loại vải

42
I went to a small concert with my cousin last summer|mình đi nghe hòa nhạc nhỏ với em họ mùa hè trước
the singer performed a familiar song with just a guitar|ca sĩ hát bài quen chỉ với một cây đàn
the audience fell silent and I heard details missing from the recording|khán giả im phăng phắc và mình nghe rõ chi tiết không có trong bản thu
fans travel because a favourite band may only visit once in a decade|người hâm mộ đi xa vì ban nhạc yêu thích có khi mười năm mới ghé một lần
small venues let new musicians see exactly how listeners react|sân khấu nhỏ giúp nghệ sĩ mới thấy rõ phản ứng người nghe
phones preserve memories but a row of bright screens can block the view|điện thoại lưu kỷ niệm nhưng hàng màn hình sáng có thể che tầm nhìn
cities should set finishing times so nearby residents can sleep|thành phố nên quy định giờ kết thúc để dân gần đó ngủ được

44
I borrowed a detective novel from my sister and later bought my own copy|mình mượn truyện trinh thám của chị rồi mua một bản riêng
on my second reading I noticed a clue hidden in the very first conversation|lần đọc thứ hai mình thấy manh mối ẩn ngay trong cuộc trò chuyện đầu tiên
the book taught me to pay attention to what characters leave unsaid|cuốn sách dạy mình để ý điều nhân vật không nói ra
familiar stories can be comforting when real life feels unpredictable|truyện quen có thể an ủi khi cuộc sống khó đoán
children often follow a favourite character from one book to the next|trẻ thường theo nhân vật yêu thích từ cuốn này sang cuốn khác
recent novels can introduce classroom debates about issues pupils face today|tiểu thuyết mới có thể mở thảo luận về vấn đề học sinh gặp hôm nay
a memorable actor can replace the face a reader originally imagined|diễn viên ấn tượng có thể thay thế gương mặt độc giả từng tưởng tượng

47
I found a photo of my parents laughing outside their first shop|mình tìm thấy ảnh bố mẹ cười trước cửa hàng đầu tiên
the sign had fallen down just seconds before my uncle took the picture|biển hiệu rơi ngay trước khi chú chụp ảnh vài giây
it reminds me how they used humour to get through difficult days|ảnh nhắc mình cách bố mẹ dùng tiếng cười vượt qua ngày khó khăn
ordinary photos preserve details that disappear when people move house|ảnh đời thường giữ chi tiết dễ biến mất khi chuyển nhà
shared albums let relatives abroad see a child grow up almost daily|album chung giúp họ hàng xa thấy trẻ lớn lên gần như mỗi ngày
asking children first teaches them that their privacy matters|hỏi trẻ trước dạy các em rằng quyền riêng tư quan trọng
one misleading edit can make readers doubt even genuine photographs|một chỉnh sửa gây hiểu nhầm có thể khiến độc giả nghi ngờ cả ảnh thật

52
I started learning Python when our club needed to organise hundreds of photos|mình bắt đầu học Python khi câu lạc bộ cần sắp xếp hàng trăm ảnh
I followed a tutorial and tested a script on copies of ten files|mình làm theo hướng dẫn và thử chương trình trên bản sao mười tệp
I now sort a whole trip into folders by date in seconds|giờ mình phân ảnh cả chuyến đi vào thư mục theo ngày trong vài giây
every child deserves a chance to try coding because it teaches logical thinking|mọi trẻ nên có cơ hội thử lập trình vì nó dạy tư duy logic
sharing code invites other developers to find mistakes and suggest improvements|chia sẻ mã giúp lập trình viên khác tìm lỗi và đề xuất cải tiến
automated tools make checking assumptions more valuable than memorising syntax|công cụ tự động khiến kiểm tra giả định quan trọng hơn nhớ cú pháp
the organisation releasing software should take responsibility for adequate testing|đơn vị phát hành phần mềm phải chịu trách nhiệm kiểm thử đầy đủ

54
I used to check social media throughout my commute|mình từng xem mạng xã hội suốt đường đi làm
a weekly screen report persuaded me to remove two apps|báo cáo thời gian dùng máy hằng tuần khiến mình xóa hai ứng dụng
I finished a novel on the bus for the first time in years|lần đầu sau nhiều năm mình đọc xong tiểu thuyết trên xe buýt
unpredictable updates give people a reason to check again within minutes|cập nhật khó đoán khiến người dùng muốn xem lại sau vài phút
online groups help isolated people find others who share unusual interests|nhóm mạng giúp người cô đơn tìm người chung sở thích hiếm
teenagers may copy purchases that look like personal recommendations|thiếu niên có thể mua theo lời giới thiệu có vẻ chân thành
a chronological feed gives users control over whose updates they see|bảng tin theo thời gian giúp người dùng chủ động xem cập nhật

58
a friend sent me a report about flooding near our office last autumn|mùa thu trước bạn gửi tin ngập gần văn phòng
I checked the date of the original footage against local reports|mình đối chiếu ngày đoạn phim gốc với tin địa phương
the video turned out to be three years old and I warned my colleagues|hóa ra video đã ba năm và mình báo cho đồng nghiệp
dramatic headlines create curiosity by leaving out a crucial detail|tiêu đề giật gân gây tò mò bằng cách giấu chi tiết chính
pupils could trace a viral claim back to the original interview|học sinh có thể truy một tin lan truyền về cuộc phỏng vấn gốc
subscriptions can fund months of reporting that advertising alone rarely covers|phí thuê bao có thể tài trợ nhiều tháng đưa tin mà quảng cáo khó trang trải
a correction should be as visible as the original mistake|đính chính cần dễ thấy như tin sai ban đầu

60
I started making noodle soup with my aunt during a school holiday|mình bắt đầu nấu phở cùng dì dịp nghỉ học
she taught me to add fish sauce a spoonful at a time|dì dạy mình thêm nước mắm từng thìa
I now cook it for friends whenever someone misses home|giờ mình nấu cho bạn bè mỗi khi có người nhớ nhà
a secret recipe can give a family business an advantage|công thức bí mật có thể tạo lợi thế cho quán gia đình
cooking together teaches children how to share tools and take turns|nấu chung dạy trẻ chia sẻ dụng cụ và luân phiên
viewers are more willing to try ingredients they have seen prepared on television|người xem dễ thử nguyên liệu đã thấy chế biến trên truyền hình hơn
families abroad often substitute local vegetables for ingredients they cannot find|gia đình ở nước ngoài thường thay nguyên liệu khó tìm bằng rau địa phương

63
I visited a night market beside the river last April|mình đến chợ đêm ven sông tháng tư trước
a vendor poured rice batter into little clay dishes over hot coals|người bán đổ bột gạo vào đĩa đất nhỏ trên than nóng
I loved the contrast between the crisp edges and the soft centre|mình rất thích sự tương phản giữa viền giòn và ruột mềm
street stalls serve affordable meals within a short lunch break|quầy đường phố phục vụ món vừa tiền trong giờ trưa ngắn
watching local dishes being made gives visitors a story to take home|xem chế biến món địa phương cho du khách câu chuyện mang về
designated areas can provide clean water and keep pavements clear|khu riêng có thể cung cấp nước sạch và giữ vỉa hè thông thoáng
small vendors can adapt each order to a regular customer's taste|người bán nhỏ có thể điều chỉnh từng món theo khẩu vị khách quen

69
my cousins returned from overseas for dinner at our grandparents' house|anh chị em họ từ nước ngoài về ăn tối nhà ông bà
we compared our memories of holidays around that same table|bọn mình đối chiếu kỷ niệm ngày lễ quanh chính chiếc bàn đó
I realised how much family history had never been written down|mình nhận ra rất nhiều chuyện gia đình chưa từng được ghi lại
different shifts and school activities rarely leave everyone free at once|ca làm và hoạt động học đường khác nhau khiến cả nhà ít khi cùng rảnh
recipes give grandparents a natural opening to tell childhood stories|công thức nấu ăn cho ông bà dịp tự nhiên kể chuyện thơ ấu
whoever does the shopping usually shapes the menu through small choices|người đi chợ thường quyết định thực đơn qua lựa chọn nhỏ
putting phones away helps quieter relatives get a chance to speak|cất điện thoại giúp người thân ít nói có dịp lên tiếng

72
my bus broke down halfway to a job interview last spring|xe buýt hỏng giữa đường đi phỏng vấn mùa xuân trước
another passenger showed me a shortcut to a railway station|hành khách khác chỉ mình đường tắt đến ga
I caught a local train and reached the office with minutes to spare|mình bắt tàu địa phương và đến văn phòng trước giờ vài phút
drivers are likely to switch if buses arrive reliably during rush hour|người lái xe dễ chuyển sang xe buýt nếu xe đến đúng giờ cao điểm
free passes can keep transport costs from limiting access to education|vé miễn phí giúp chi phí đi lại không cản trở việc học
small buses booked in advance could serve villages with few daily passengers|xe nhỏ đặt trước có thể phục vụ làng ít khách mỗi ngày
giving one full bus priority can save time for dozens of commuters|ưu tiên một xe buýt đầy có thể tiết kiệm giờ cho hàng chục người

74
I learnt to cycle in an empty playground when I was eight|mình học đi xe ở sân chơi vắng lúc tám tuổi
my father lowered the seat so I could push off with both feet|bố hạ yên để mình đạp chân xuống đất lấy đà
I still look ahead to keep my balance when I ride to work|mình vẫn nhìn về trước để giữ thăng bằng khi đạp xe đi làm
cycling gives children a chance to explore together without a parent leading|đạp xe cho trẻ cơ hội cùng khám phá mà không cần bố mẹ dẫn
secure parking and showers make cycling to work more practical|chỗ đỗ an toàn và phòng tắm giúp đi làm bằng xe đạp tiện hơn
shared bikes can connect suburban homes to distant train stations|xe đạp chung có thể nối nhà ngoại ô với ga xa
a protected lane is worth losing parking where cyclists face heavy traffic|làn riêng đáng để bớt chỗ đỗ ở nơi xe cộ đông

79
I bought a tiny ceramic boat in a coastal village|mình mua chiếc thuyền gốm nhỏ ở làng ven biển
I chose it because the painted stripes matched the boats in the harbour|mình chọn vì sọc sơn giống thuyền trong cảng
it brings back the sound of the harbour whenever I see it on my desk|mỗi lần thấy trên bàn mình lại nhớ âm thanh bến cảng
souvenirs give people a physical reminder of a trip long after it ends|đồ lưu niệm gợi lại chuyến đi rất lâu sau khi kết thúc
local materials and inherited techniques give crafts their identity|vật liệu bản địa và kỹ thuật truyền đời tạo bản sắc nghề
cheap copies make it difficult for artisans to charge for hours of work|bản sao rẻ khiến nghệ nhân khó tính đủ tiền công
visitor spending can pay for apprentices to learn traditional skills|tiền du khách chi có thể trang trải cho người học nghề truyền thống

81
a tourist stopped me outside the station on a rainy morning|một du khách gọi mình ngoài ga vào sáng mưa
I drew the route on his ticket and explained each turn in simple English|mình vẽ đường lên vé và giải thích từng chỗ rẽ bằng tiếng Anh đơn giản
he repeated the directions correctly and waved from the right bus|anh ấy nhắc lại đúng và vẫy tay từ đúng chuyến xe
fear of being laughed at can stop learners using words they already know|sợ bị cười khiến người học ngại dùng từ đã biết
clear pronunciation matters most when colleagues exchange names and numbers|phát âm rõ đặc biệt quan trọng khi đồng nghiệp trao đổi tên và số
translation apps handle menus well but rarely teach people to negotiate|ứng dụng dịch xử lý thực đơn tốt nhưng hiếm khi dạy cách thương lượng
smaller languages may lose ground when schools use English for every subject|ngôn ngữ ít người dùng có thể mai một khi trường dạy mọi môn bằng tiếng Anh

88
I joined a speaking club in my first year at university|mình vào câu lạc bộ thuyết trình năm nhất đại học
I practised the opening with one friend until I stopped rushing|mình tập mở đầu với một người bạn đến khi hết nói vội
I now pause before explaining a difficult point in team meetings|giờ mình dừng một nhịp trước khi giải thích ý khó trong cuộc họp
signposting each new point helps listeners follow a complicated argument|báo hiệu mỗi ý mới giúp người nghe theo kịp lập luận phức tạp
short talks in small groups give nervous pupils manageable practice|bài nói ngắn trong nhóm nhỏ giúp học sinh hay lo tập vừa sức
dense slides force people to choose between reading and listening|trang chiếu dày chữ buộc người ta chọn đọc hoặc nghe
a confident delivery can make a simple claim sound more certain than the evidence warrants|cách nói tự tin có thể khiến nhận định nghe chắc hơn bằng chứng cho phép

89
I met my mentor at a careers fair while choosing between two jobs|mình gặp người hướng dẫn ở hội chợ nghề nghiệp khi chọn giữa hai việc
she asked me to describe a normal Tuesday in each role|chị bảo mình tả một ngày thứ ba bình thường ở từng vị trí
her question helped me choose interesting work over a grand title|câu hỏi giúp mình chọn việc thú vị thay vì chức danh oai
people sometimes want reassurance about a decision they have already made|đôi khi người ta muốn được trấn an về quyết định đã có
a stranger can offer a fresh view without worrying about family loyalties|người lạ có thể đưa góc nhìn mới mà không vướng tình cảm gia đình
parents should ask about the reasoning before explaining their concerns|cha mẹ nên hỏi lý do trước khi nói điều mình lo
specialist advice is worth paying for when a mistake would be difficult to reverse|tư vấn chuyên môn đáng tiền khi sai lầm khó sửa

91
I visited the park behind our town library after my final exam|mình đến công viên sau thư viện thị trấn sau kỳ thi cuối
I sat beside the pond listening to leaves rustling above me|mình ngồi bên ao nghe lá xào xạc phía trên
I felt relaxed enough to forget about my results for the afternoon|mình thư thái đến mức quên kết quả thi cả chiều
a quiet corner gives office workers a break from constant traffic noise|góc yên tĩnh giúp dân văn phòng tạm tránh tiếng xe liên tục
separate areas let dogs run freely without frightening small children|khu riêng cho chó chạy tự do mà không làm trẻ nhỏ sợ
a running path around a central lawn leaves families space to play|đường chạy quanh bãi cỏ trung tâm chừa chỗ cho gia đình vui chơi
developers should contribute when new housing increases demand for parks|chủ đầu tư nên đóng góp khi nhà mới làm tăng nhu cầu công viên

94
I was walking with a cousin near a forest when a deer stepped onto the path|mình đi cùng anh họ gần rừng thì con hươu bước ra đường
we stood still as it raised its ears and sniffed the air|bọn mình đứng yên khi nó dựng tai và hít không khí
I was struck by how quietly it disappeared into the trees|mình ấn tượng vì nó biến vào rừng thật khẽ
children can see how animals find food without human help|trẻ có thể thấy động vật tự tìm thức ăn
accessible rubbish provides an easy meal for animals in cities|rác dễ tiếp cận cung cấp bữa ăn dễ dàng cho động vật đô thị
visitor fees can fund conservation if numbers are limited to avoid disturbance|phí tham quan có thể tài trợ bảo tồn nếu hạn chế khách để tránh gây nhiễu
companies that damage habitats should pay towards restoring them|doanh nghiệp làm hại môi trường sống nên góp tiền phục hồi

98
I used to throw away jars after finishing a sauce|mình từng vứt lọ khi dùng hết nước sốt
a crowded recycling bin prompted me to wash and label them instead|thùng tái chế đầy khiến mình chuyển sang rửa và dán nhãn lọ
I now use them for dry food and buy fewer plastic containers|giờ mình đựng đồ khô và mua ít hộp nhựa hơn
different rules in neighbouring districts make recycling labels hard to interpret|quy định khác nhau giữa quận lân cận khiến nhãn tái chế khó hiểu
a small charge can encourage reuse if shoppers have a practical alternative|phí nhỏ có thể khuyến khích dùng lại nếu khách có lựa chọn khả thi
standard parts allow owners to replace a broken lid instead of the whole container|linh kiện chuẩn giúp thay nắp hỏng thay vì cả hộp
less frequent collection may simply leave families with overflowing bins|thu gom thưa hơn có thể chỉ khiến thùng rác gia đình tràn đầy

100
I arrived at work on a wet Monday after a difficult weekend|mình đến chỗ làm sáng thứ hai mưa sau cuối tuần khó khăn
a colleague had left my favourite pastry and a handwritten note on my desk|đồng nghiệp để bánh mình thích và lời nhắn viết tay trên bàn
I felt happy because she had remembered a passing remark from weeks earlier|mình vui vì bạn nhớ lời nói thoáng qua nhiều tuần trước
small gestures show that someone has been paying attention|cử chỉ nhỏ cho thấy ai đó đã để tâm
excitement may give way to a preference for stability as responsibilities grow|sự hào hứng có thể nhường chỗ cho mong muốn ổn định khi trách nhiệm tăng
anonymous surveys reveal trends but cannot capture every employee's feelings|khảo sát ẩn danh cho thấy xu hướng nhưng không phản ánh hết cảm xúc từng người
policy makers should consider how longer commutes affect family life alongside economic growth|người làm chính sách nên xét tác động của đường đi làm xa tới gia đình bên cạnh tăng trưởng

103
I met my driving instructor after failing a parking test|mình gặp thầy lái xe sau khi trượt phần đỗ xe
he calmly put the cones back every time I hit one|thầy bình tĩnh đặt lại cọc mỗi lần mình đụng
his patience gave me the confidence to try without constant instructions|sự kiên nhẫn của thầy giúp mình tự tin thử mà không cần nhắc liên tục
young children find it difficult to imagine how long ten minutes will last|trẻ nhỏ khó hình dung mười phút dài bao lâu
teachers of beginners need patience because basic skills take repeated attempts|giáo viên dạy người mới cần kiên nhẫn vì kỹ năng cơ bản cần thử nhiều lần
same day delivery can make a normal wait of two days seem excessive|giao trong ngày có thể khiến chờ hai ngày bình thường thành quá lâu
impatience helps when it pushes a team to question an unnecessary delay|sốt ruột hữu ích khi thúc đẩy nhóm xem lại sự trì hoãn không cần thiết

106
I used to study English only at weekends|mình từng chỉ học tiếng Anh cuối tuần
a disappointing speaking test made me record a short answer every morning|bài thi nói không như ý khiến mình thu câu trả lời ngắn mỗi sáng
comparing the weekly recordings showed me how much less I hesitated|so sánh bản thu hằng tuần cho thấy mình bớt ngập ngừng rõ rệt
an ambitious plan often fails because it leaves no room for busy days|kế hoạch tham vọng hay thất bại vì không tính ngày bận
telling a supportive friend can create a useful sense of accountability|nói với người bạn biết động viên giúp mình có trách nhiệm hơn
team targets suit work where several people depend on each other|mục tiêu nhóm hợp công việc nhiều người phụ thuộc nhau
unrealistic sales targets can tempt staff to promise things they cannot deliver|chỉ tiêu bán hàng phi thực tế có thể khiến nhân viên hứa điều không làm được

112
I took a visiting classmate to our lantern festival last autumn|mình dẫn bạn học từ xa đến lễ hội đèn lồng mùa thu trước
I explained why families wrote wishes on paper lanterns|mình giải thích vì sao các gia đình viết điều ước lên đèn giấy
seeing my friend join in made a familiar tradition feel special again|thấy bạn tham gia khiến phong tục quen trở nên đặc biệt lần nữa
annual festivals give people who moved away a reason to come home|lễ hội hằng năm tạo dịp về nhà cho người đi xa
young people are more likely to attend when they help plan performances|người trẻ dễ tham dự hơn khi được góp phần lên kế hoạch biểu diễn
sponsorship can distort a festival when adverts overshadow local performers|tài trợ có thể làm biến chất lễ hội khi quảng cáo lấn át nghệ sĩ địa phương
staggered entry times reduce pressure on narrow streets|chia giờ vào giảm áp lực lên đường hẹp

115
I saved for a second hand camera from a local shop|mình tiết kiệm mua máy ảnh cũ ở cửa hàng gần nhà
I packed lunch for three months instead of eating out|mình mang cơm suốt ba tháng thay vì ăn ngoài
the camera means more to me because I remember every small sacrifice|máy ảnh có ý nghĩa hơn vì mình nhớ từng lần tiết kiệm nhỏ
a fixed allowance teaches children that buying one thing means postponing another|tiền tiêu vặt cố định dạy trẻ mua thứ này phải hoãn thứ khác
limited offers can make people fear missing a bargain|ưu đãi có hạn có thể khiến người ta sợ lỡ giá hời
tapping a card can hide how quickly small purchases add up|chạm thẻ có thể che đi việc khoản mua nhỏ cộng lại nhanh thế nào
comparing total repayments helps pupils look beyond attractive monthly payments|so sánh tổng tiền trả giúp học sinh nhìn xa hơn khoản trả tháng hấp dẫn

116
I met a volunteer at a weekend book collection near my school|mình gặp tình nguyện viên ở buổi quyên góp sách cuối tuần gần trường
she sorted donations by reading level and matched them to individual children|chị phân loại sách theo trình độ và ghép với từng em
her attention to each child persuaded me to join the next collection|sự quan tâm từng em khiến mình tham gia đợt quyên góp sau
busy people make time when they can see exactly who benefits|người bận vẫn dành thời gian khi thấy rõ ai hưởng lợi
volunteers can bring professional skills such as bookkeeping to small charities|tình nguyện viên có thể mang kỹ năng như kế toán đến tổ chức nhỏ
schools could offer community projects while letting pupils choose a cause|trường có thể tổ chức dự án cộng đồng và cho học sinh chọn mục tiêu
charities need paid staff when continuity and specialist training are essential|tổ chức từ thiện cần nhân viên hưởng lương khi cần tính liên tục và đào tạo chuyên môn`;

// A proposal, its intended benefit and a trade-off for each new discussion.
const speakingDebates = `0|hosts introduce guests in pairs|chủ tiệc giới thiệu khách theo cặp|a personal introduction gives strangers a starting point|lời giới thiệu riêng giúp người lạ bắt chuyện|some guests prefer to choose their own company|một số khách thích tự chọn người trò chuyện
3|families digitise old photos|gia đình số hóa ảnh cũ|relatives abroad can identify forgotten faces|họ hàng ở xa có thể nhận ra gương mặt đã quên|a shared folder may expose private moments|thư mục chung có thể làm lộ khoảnh khắc riêng
4|parents limit spending on birthday parties|cha mẹ giới hạn chi phí sinh nhật|a simple party reduces competition between families|tiệc đơn giản giảm ganh đua giữa các nhà|large families may need a bigger venue|gia đình đông có thể cần địa điểm lớn
6|schools teach the origins of local names|trường dạy nguồn gốc tên địa phương|names reveal the history of a community|tên gọi hé lộ lịch sử cộng đồng|the same name may have several disputed origins|cùng tên có thể có nhiều nguồn gốc gây tranh cãi
7|families organise regular reunions|gia đình tổ chức họp mặt thường xuyên|younger cousins get to know each other|em nhỏ trong họ làm quen nhau|travel can be expensive for distant relatives|đi lại tốn kém với họ hàng xa
9|children learn traditional recipes at school|trẻ học công thức truyền thống ở trường|practical lessons preserve knowledge that books miss|thực hành giữ kiến thức sách bỏ sót|one official recipe can crowd out regional variations|một công thức chuẩn có thể lấn át biến thể vùng miền
12|universities open lectures to the public|đại học mở bài giảng cho công chúng|local residents gain access to specialist knowledge|dân địa phương tiếp cận kiến thức chuyên sâu|crowded halls can limit questions from enrolled students|giảng đường đông có thể hạn chế sinh viên đặt câu hỏi
14|schools replace some lectures with experiments|trường thay một số bài giảng bằng thí nghiệm|pupils can test their own predictions|học sinh tự kiểm chứng dự đoán|equipment takes time and money to maintain|bảo dưỡng thiết bị tốn thời gian và tiền
15|teachers set less homework|giáo viên giao ít bài tập hơn|students have more time to understand their mistakes|học sinh có thêm giờ hiểu lỗi sai|some skills require daily repetition|một số kỹ năng cần lặp lại hằng ngày
17|employers offer teenagers short work placements|doanh nghiệp cho thiếu niên thực tập ngắn|teenagers see the routine behind a job title|thiếu niên thấy công việc thực tế sau chức danh|unpaid placements exclude students who need an income|thực tập không lương loại trừ học sinh cần thu nhập
18|managers collect written ideas before meetings|quản lý thu ý kiến viết trước cuộc họp|quiet colleagues can contribute without interruption|đồng nghiệp ít nói góp ý không bị ngắt lời|written comments can be misunderstood without context|ý kiến viết dễ bị hiểu nhầm khi thiếu ngữ cảnh
22|landlords offer unfurnished rooms|chủ nhà cho thuê phòng trống|tenants can arrange furniture around their needs|người thuê bố trí nội thất theo nhu cầu|buying furniture is expensive for short stays|mua nội thất tốn kém khi ở ngắn hạn
23|cities create neighbourhood walking trails|thành phố tạo đường đi bộ trong khu dân cư|walkers discover small businesses off the main road|người đi bộ khám phá cửa hàng trong ngõ|extra foot traffic can disturb residents|thêm người qua lại có thể làm phiền cư dân
25|towns protect old buildings from demolition|thị trấn bảo vệ nhà cổ khỏi bị phá|historic streets give a town a recognisable identity|phố cổ tạo bản sắc dễ nhận ra|repairs can cost more than replacement|sửa chữa có thể tốn hơn xây mới
27|cities limit tourist numbers in busy districts|thành phố giới hạn du khách ở khu đông|residents regain access to crowded public spaces|cư dân lại dùng được không gian công cộng đông đúc|small shops depend on passing visitors|cửa hàng nhỏ phụ thuộc khách qua đường
28|children share household chores|trẻ chia sẻ việc nhà|children learn how much effort running a home takes|trẻ hiểu công sức chăm lo nhà cửa|older children may end up doing too much|con lớn có thể phải làm quá nhiều
29|planners protect public views of the skyline|nhà quy hoạch bảo vệ tầm nhìn công cộng ra đường chân trời|everyone can enjoy the view without paying for a hotel|ai cũng có thể ngắm cảnh mà không thuê khách sạn|height limits can restrict new housing|giới hạn chiều cao có thể giảm nguồn nhà mới
30|companies allow earlier starting times|công ty cho phép bắt đầu sớm hơn|commuters can avoid peak traffic|người đi làm tránh được cao điểm|early shifts clash with school drop-off times|ca sớm trùng giờ đưa con đi học
31|towns improve lighting on evening walking routes|thị trấn cải thiện đèn đường đi bộ buổi tối|more people feel comfortable walking home|nhiều người yên tâm đi bộ về nhà|bright lights can disturb nearby homes|đèn sáng có thể ảnh hưởng nhà gần đó
32|councils fund free weekend events|chính quyền tài trợ sự kiện cuối tuần miễn phí|families on modest incomes can take part|gia đình thu nhập thấp có thể tham gia|popular events can fill up before shift workers can book|sự kiện đông có thể kín chỗ trước khi người làm ca kịp đặt
35|markets require clear price labels|chợ yêu cầu niêm yết giá rõ ràng|shoppers can compare stalls fairly|khách so sánh các quầy công bằng|prices change quickly as fresh food ripens|giá thay đổi nhanh khi thực phẩm tươi chín dần
37|employers offer online fitness classes|doanh nghiệp tổ chức lớp thể dục trực tuyến|remote staff can join without commuting|nhân viên từ xa tham gia không cần đi lại|small flats leave little room for exercise|căn hộ nhỏ ít chỗ tập
38|companies schedule regular breaks|công ty bố trí nghỉ giải lao định kỳ|brief pauses help tired workers notice mistakes|nghỉ ngắn giúp người mệt nhận ra lỗi|a fixed timetable can interrupt deep concentration|lịch cố định có thể cắt mạch tập trung
39|schools encourage private journals|trường khuyến khích viết nhật ký riêng|writing regularly helps pupils express difficult feelings|viết đều giúp học sinh diễn tả cảm xúc khó nói|graded journals may discourage honesty|chấm điểm nhật ký có thể làm học sinh ngại nói thật
40|workplaces allow headphones|nơi làm việc cho phép dùng tai nghe|background music can mask distracting conversations|nhạc nền có thể át tiếng trò chuyện gây xao nhãng|colleagues may miss urgent requests|đồng nghiệp có thể bỏ lỡ yêu cầu gấp
41|schools lend instruments to pupils|trường cho học sinh mượn nhạc cụ|beginners can try music before buying equipment|người mới có thể thử trước khi mua nhạc cụ|fragile instruments need costly repairs|nhạc cụ dễ hỏng tốn tiền sửa
43|teachers use films to discuss moral choices|giáo viên dùng phim để bàn lựa chọn đạo đức|viewers can see several sides of a conflict|người xem thấy nhiều phía của xung đột|a dramatic ending can oversimplify a difficult choice|kết phim kịch tính có thể đơn giản hóa lựa chọn khó
45|galleries offer free admission|phòng tranh miễn phí vào cửa|first time visitors can explore without financial pressure|khách mới có thể khám phá không áp lực tiền bạc|smaller galleries rely on ticket sales|phòng tranh nhỏ phụ thuộc tiền vé
46|art teachers hold classes outdoors|giáo viên mỹ thuật dạy ngoài trời|students can observe changing light directly|học sinh trực tiếp quan sát ánh sáng thay đổi|bad weather can disrupt a whole lesson|thời tiết xấu có thể làm gián đoạn cả buổi
48|broadcasters fund local documentaries|đài truyền hình tài trợ phim tài liệu địa phương|communities can tell their own stories|cộng đồng có thể kể chuyện của chính mình|local stories may attract smaller audiences|chuyện địa phương có thể ít khán giả hơn
49|libraries lend board games|thư viện cho mượn trò chơi bàn cờ|families can try new games without buying them|gia đình thử trò mới mà không cần mua|one missing piece can spoil a game|thiếu một quân có thể làm hỏng trò chơi
51|employers provide computer training during work hours|công ty đào tạo máy tính trong giờ làm|staff save time on repetitive tasks|nhân viên tiết kiệm giờ làm việc lặp lại|experienced staff may already know the basics|người lâu năm có thể đã biết kiến thức cơ bản
53|schools teach online research skills|trường dạy kỹ năng tra cứu trực tuyến|pupils learn to check where claims come from|học sinh học kiểm tra nguồn nhận định|search tools change faster than textbooks|công cụ tìm kiếm thay đổi nhanh hơn sách
55|teams use voice messages for routine updates|nhóm dùng tin thoại để cập nhật thường ngày|listeners can hear hesitation or enthusiasm|người nghe cảm nhận sự do dự hoặc hào hứng|recordings are hard to search for a single detail|bản ghi khó tra cứu một chi tiết
56|offices limit internal emails|văn phòng hạn chế thư nội bộ|fewer messages make urgent requests stand out|ít thư giúp yêu cầu khẩn nổi bật|verbal agreements leave no written record|thỏa thuận miệng không để lại văn bản
57|families arrange weekly video calls|gia đình hẹn gọi video hằng tuần|grandparents can watch children grow from far away|ông bà có thể thấy cháu lớn lên từ xa|different time zones complicate scheduling|lệch múi giờ gây khó xếp lịch
59|online shops verify customer reviews|cửa hàng mạng xác minh đánh giá|buyers can trust feedback from real users|người mua có thể tin phản hồi từ người dùng thật|strict checks may exclude people who received gifts|kiểm tra chặt có thể loại người nhận quà
61|schools serve breakfast before classes|trường phục vụ bữa sáng trước giờ học|pupils who travel far can eat before lessons|học sinh ở xa được ăn trước buổi học|staff need extra time to prepare meals|nhân viên cần thêm giờ chuẩn bị đồ ăn
62|restaurants display pictures of every dish|nhà hàng đăng ảnh từng món|visitors can order across a language barrier|du khách có thể gọi món dù bất đồng ngôn ngữ|staged photographs can exaggerate portion sizes|ảnh dàn dựng có thể làm khẩu phần trông lớn hơn
64|cafes charge less for reusable cups|quán giảm giá khi dùng cốc tái sử dụng|regular customers have a reason to reduce waste|khách quen có động lực giảm rác|travellers may have nowhere to wash a cup|khách đi xa có thể không có chỗ rửa cốc
65|companies introduce a shared tea break|công ty tổ chức giờ trà chung|people from different departments can talk informally|người khác phòng có thể trò chuyện thân mật|some workers prefer a quiet break alone|một số người thích nghỉ yên tĩnh một mình
66|supermarkets prioritise seasonal fruit|siêu thị ưu tiên trái cây theo mùa|farmers can sell their harvest locally|nông dân có thể bán tại địa phương|customers have fewer choices in winter|khách có ít lựa chọn hơn vào mùa đông
67|schools teach children to bake|trường dạy trẻ làm bánh|measuring ingredients makes fractions meaningful|đong nguyên liệu giúp phân số có ý nghĩa thực tế|equipping a kitchen can be expensive|trang bị bếp có thể tốn kém
68|schools limit packaged snacks|trường hạn chế đồ ăn nhẹ đóng gói|less packaging ends up in playground bins|ít bao bì bị vứt ở sân trường|busy parents may struggle to prepare alternatives|cha mẹ bận có thể khó chuẩn bị món thay thế
71|employers allow several short holidays|công ty cho phép nhiều kỳ nghỉ ngắn|workers can rest between demanding projects|người lao động có thể nghỉ giữa dự án nặng|short breaks leave little time to visit distant relatives|nghỉ ngắn khó thăm họ hàng xa
73|governments invest in overnight trains|chính phủ đầu tư tàu đêm|passengers save the cost of a hotel room|hành khách tiết kiệm tiền phòng khách sạn|sleeper carriages carry fewer passengers|toa giường nằm chở ít hành khách hơn
75|cities close shopping streets to cars|thành phố cấm ô tô trên phố mua sắm|pedestrians have more room to walk safely|người đi bộ có thêm chỗ đi an toàn|deliveries become harder for local shops|cửa hàng địa phương khó nhận hàng hơn
76|towns build more roadside rest areas|thị trấn xây thêm trạm nghỉ ven đường|drivers can stop before they become exhausted|tài xế có thể dừng trước khi kiệt sức|unused facilities still need maintenance|cơ sở ít dùng vẫn cần bảo trì
77|schools teach map reading without phones|trường dạy đọc bản đồ không cần điện thoại|travellers can navigate without a signal|du khách có thể định hướng khi mất sóng|printed maps may show outdated routes|bản đồ in có thể ghi đường đã cũ
78|airlines offer longer connection times|hãng bay cho thêm thời gian nối chuyến|families have time to change terminals|gia đình có đủ giờ chuyển nhà ga|long waits make short trips less attractive|chờ lâu làm chuyến ngắn kém hấp dẫn
80|primary schools offer several foreign languages|trường tiểu học dạy nhiều ngoại ngữ|children can study a language spoken by relatives|trẻ có thể học tiếng người thân sử dụng|small schools may struggle to recruit teachers|trường nhỏ có thể khó tuyển giáo viên
82|teachers assess pronunciation through conversation|giáo viên đánh giá phát âm qua hội thoại|learners focus on being understood|người học tập trung nói cho người khác hiểu|nervous students may perform poorly under pressure|học sinh hay lo có thể thể hiện kém khi áp lực
83|classes teach phrases instead of isolated words|lớp dạy cụm thay vì từ riêng lẻ|learners see which words sound natural together|người học thấy từ nào đi cùng tự nhiên|long phrases can overwhelm beginners|cụm dài có thể khiến người mới quá tải
84|podcast producers provide transcripts|nhà sản xuất podcast cung cấp bản chép lời|listeners can check unfamiliar expressions|người nghe có thể tra cách diễn đạt lạ|accurate transcription takes time|chép lời chính xác mất thời gian
85|families set aside time for conversation|gia đình dành thời gian trò chuyện|children have a chance to mention small worries|trẻ có cơ hội nói điều lo lắng nhỏ|a rigid schedule can make conversation feel forced|lịch cứng nhắc có thể khiến trò chuyện gượng ép
86|schools invite local storytellers|trường mời người kể chuyện địa phương|children hear traditions in a local voice|trẻ nghe chuyện truyền thống bằng giọng địa phương|visitors may need help adapting stories for children|khách mời có thể cần giúp điều chỉnh truyện cho trẻ
87|schools retain handwriting lessons|trường duy trì tiết luyện viết tay|pupils can take notes without electronic devices|học sinh ghi chú không cần thiết bị|lengthy drills leave less time for creative writing|luyện quá lâu giảm thời gian viết sáng tạo
90|cities send local weather alerts|thành phố gửi cảnh báo thời tiết địa phương|organisers can change outdoor plans early|ban tổ chức có thể sớm đổi kế hoạch ngoài trời|frequent alerts may be ignored|cảnh báo thường xuyên dễ bị bỏ qua
92|residents plant flowers in shared courtyards|cư dân trồng hoa ở sân chung|colourful spaces invite neighbours to spend time outside|không gian nhiều màu mời gọi hàng xóm ra ngoài|watering can fall to a few volunteers|việc tưới có thể dồn vào vài tình nguyện viên
93|schools maintain vegetable gardens|trường duy trì vườn rau|pupils see where food comes from|học sinh thấy nguồn gốc thức ăn|gardens need care during school holidays|vườn cần chăm sóc cả khi nghỉ học
95|landlords allow pets in rented flats|chủ nhà cho nuôi thú cưng trong căn hộ thuê|families can move without giving up a pet|gia đình có thể chuyển nhà mà không phải bỏ thú cưng|noise can disturb neighbours|tiếng ồn có thể làm phiền hàng xóm
96|coastal towns organise beach cleanups|thị trấn ven biển tổ chức dọn bãi biển|volunteers see how household waste reaches the sea|tình nguyện viên thấy rác sinh hoạt ra biển thế nào|cleanups alone cannot prevent more litter arriving|chỉ dọn dẹp không ngăn được rác mới
97|parks limit access to popular mountain trails|công viên hạn chế người vào đường mòn nổi tiếng|damaged paths have time to recover|đường hư có thời gian phục hồi|permits can exclude spontaneous visitors|giấy phép có thể cản khách đi ngẫu hứng
99|towns dim lights late at night|thị trấn giảm đèn đêm khuya|residents can see more of the night sky|cư dân thấy rõ hơn bầu trời đêm|dark paths can worry people walking home|đường tối có thể khiến người đi bộ về nhà lo lắng
101|offices provide quiet rooms|văn phòng bố trí phòng yên tĩnh|staff can think through difficult decisions|nhân viên có thể suy xét quyết định khó|space is limited in small offices|văn phòng nhỏ có ít không gian
102|teachers use humour in class|giáo viên dùng sự hài hước trong lớp|a shared laugh helps nervous pupils relax|cùng cười giúp học sinh hay lo thư giãn|jokes can embarrass individual pupils|câu đùa có thể khiến một số em xấu hổ
104|communities record residents' memories|cộng đồng ghi lại ký ức cư dân|ordinary experiences become part of local history|trải nghiệm đời thường trở thành lịch sử địa phương|personal recollections can contradict each other|ký ức cá nhân có thể mâu thuẫn nhau
105|employers encourage staff to try unfamiliar roles|công ty khuyến khích thử vai trò mới|workers discover skills they rarely use|người lao động phát hiện kỹ năng ít dùng|sudden changes can undermine confidence|thay đổi đột ngột có thể làm giảm tự tin
107|schools make time for relaxation exercises|trường dành giờ tập thư giãn|a short pause can calm pupils before exams|nghỉ ngắn giúp học sinh bình tĩnh trước kỳ thi|some children find group exercises awkward|một số trẻ ngại tập theo nhóm
108|companies reward staff suggestions|công ty thưởng sáng kiến nhân viên|frontline workers can identify overlooked problems|người trực tiếp làm việc nhận ra vấn đề bị bỏ sót|individual prizes can discourage collaboration|giải cá nhân có thể cản trở hợp tác
109|schools encourage handwritten thank-you notes|trường khuyến khích viết tay lời cảm ơn|children notice the effort behind a favour|trẻ chú ý công sức đằng sau việc tốt|compulsory messages can sound insincere|lời nhắn bắt buộc dễ thiếu chân thành
110|community centres offer short hobby courses|trung tâm cộng đồng mở lớp sở thích ngắn|beginners can explore interests at little cost|người mới thử sở thích với chi phí thấp|a single session rarely teaches a complex skill|một buổi hiếm khi dạy được kỹ năng phức tạp
111|stations provide volunteer guides|nhà ga bố trí hướng dẫn viên tình nguyện|passengers get personal help with unfamiliar machines|hành khách được hướng dẫn dùng máy lạ|volunteers cannot cover every shift|tình nguyện viên không thể trực mọi ca
113|museums include recorded interviews|bảo tàng đưa vào phỏng vấn ghi âm|visitors hear history from people who lived through it|du khách nghe lịch sử qua người từng trải|a single voice may present a narrow view|một tiếng nói có thể cho góc nhìn hạn hẹp
114|coaches give every player equal time|huấn luyện viên chia đều thời gian thi đấu|new players get a chance to develop|người mới có cơ hội phát triển|competitive teams may need specialists in decisive moments|đội thi đấu có thể cần người chuyên môn lúc quyết định
117|schools teach active listening|trường dạy lắng nghe chủ động|pupils learn to ask before offering advice|học sinh học cách hỏi trước khi khuyên|classroom exercises may feel artificial|bài tập trên lớp có thể thiếu tự nhiên
118|book clubs discuss controversial essays|câu lạc bộ sách thảo luận bài luận gây tranh cãi|readers encounter views outside their usual circles|độc giả gặp quan điểm ngoài nhóm quen|heated arguments may silence quieter members|tranh luận gay gắt khiến người ít nói im lặng
119|companies restrict messages outside working hours|công ty hạn chế tin nhắn ngoài giờ|families can spend uninterrupted time together|gia đình có thể ở bên nhau không gián đoạn|international teams may share very few working hours|nhóm quốc tế có thể trùng rất ít giờ làm`;

// Expand bilingual notes into increasingly developed speaking examples.
// Keep optional detail between complete sentences so changing level never cuts an idea in half.
function buildSpeakingTasks() {
  const capital = (text) => text[0].toUpperCase() + text.slice(1);
  const sentence = ([en, vi]) => [capital(en) + ".", capital(vi) + "."];
  const line = (text) => text.split("|");
  const examples = new Map(speakingExamples.split("\n\n").map((block) => {
    const [id, ...parts] = block.split("\n");
    return [Number(id), parts.map(line)];
  }));
  const debates = new Map(speakingDebates.split("\n").map((text) => {
    const [id, ...parts] = line(text);
    return [Number(id), [parts.slice(0, 2), parts.slice(2, 4), parts.slice(4)]];
  }));
  const storyDetails = new Map(speakingStoryDetails.split("\n").map((text) => {
    const [id, beforeEn, beforeVi, afterEn, afterVi] = line(text);
    return [Number(id), [[beforeEn, beforeVi], [afterEn, afterVi]]];
  }));
  const storyPhrases = new Map(speakingStoryPhrases.split("\n").map((text) => {
    const [id, en, vi] = line(text);
    return [Number(id), [en, vi]];
  }));
  function story(topic, opening, action, ending, cue) {
    const [beforeAction, afterAction] = storyDetails.get(topic);
    const firstPersonCue = cue?.[0]
      .replace(/\b(helped|surprised) you\b/g, "$1 me")
      .replace(/\byour\b/g, "my")
      .replace(/\byou\b/g, "I");
    const lead = cue
      ? ["A while back, I " + firstPersonCue + ".", "Cách đây ít lâu, mình " + cue[1] + "."]
      : sentence(opening);
    const start = cue ? [lead, sentence(opening)] : [lead];
    const core = [sentence(action), sentence(ending)];
    return [
      [...start, sentence(beforeAction), ...core],
      [...start, sentence(beforeAction), ...core, sentence(afterAction)],
    ];
  }
  const impact = new Map(speakingImpact.split("\n").map((text) => {
    const [id, ...data] = line(text);
    return [Number(id), data];
  }));
  function discussion(topic, proposal, benefit, cost) {
    const [people, group, measure, indicator] = impact.get(topic);
    const [idea, vn] = proposal;
    const [plus, good] = benefit;
    const [minus, bad] = cost;
    const questions = [
      [
        ["Should " + idea + "?", "Theo bạn, có nên để " + vn + " không?"],
        ["What are the advantages of a policy under which " + idea + "?", "Chính sách để " + vn + " có lợi ích gì?"],
        ["Some people suggest that " + idea + ". Do you agree?", "Có ý kiến đề xuất " + vn + ". Bạn đồng ý không?"],
      ][topic % 3],
      topic % 2
        ? ["Who benefits most when " + idea + "?", "Ai hưởng lợi nhất nếu " + vn + "?"]
        : ["How might " + people + " benefit if " + idea + "?", "Nếu " + vn + " thì " + group + " có thể hưởng lợi gì?"],
      topic % 2
        ? ["What difficulties could arise if " + idea + "?", "Nếu " + vn + " thì có thể gặp khó khăn gì?"]
        : ["Why might some people object when " + idea + "?", "Vì sao có người phản đối việc " + vn + "?"],
      ["If " + idea + ", how can we judge whether the change works?", "Làm sao biết việc " + vn + " có thực sự hiệu quả?"],
    ];
    const pro = sentence(benefit), con = sentence(cost);
    const positions = [
      [
        pro,
        ["The main reservation I have is that " + minus + ".", "Điều mình băn khoăn nhất là " + bad + "."],
        ["To see whether that would really help, I’d look at " + measure + ".", "Để xem cách đó thực sự có ích không, mình sẽ xem " + indicator + "."],
        ["That would give us a better idea of whether it was worth doing.", "Kết quả đó sẽ giúp mình biết rõ hơn việc này có đáng làm không."],
      ],
      [
        ["I think " + people + " would gain a great deal.", "Mình nghĩ " + group + " sẽ hưởng lợi nhiều."],
        ["The biggest advantage for them is that " + plus + ".", "Lợi ích lớn nhất với họ là " + good + "."],
        ["For someone who already has plenty of options, the difference might be quite small.", "Với người vốn có nhiều lựa chọn, khác biệt có thể khá nhỏ."],
        ["Access matters here, especially when you consider that " + minus + ".", "Khả năng tiếp cận rất quan trọng, nhất là khi " + bad + "."],
      ],
      [
        ["One practical objection is that " + minus + ".", "Một trở ngại thực tế là " + bad + "."],
        ["That deserves attention even if the change works well for " + people + ".", "Điều này đáng lưu tâm dù thay đổi có ích cho " + group + "."],
        ["Supporters have a point when they say that " + plus + ".", "Người ủng hộ có lý khi nói " + good + "."],
        ["The difficulty is that the people who gain the most may not be the ones who have to make sacrifices.", "Điều khó là người được lợi nhiều nhất chưa chắc là người phải hy sinh."],
      ],
      [
        ["I'd start by looking at " + measure + ".", "Mình sẽ xem xét " + indicator + "."],
        ["The main argument in favour is that " + plus + ".", "Lý do ủng hộ chính là " + good + "."],
        ["I'd ask for actual examples of that happening, rather than just counting how many people approved.", "Mình sẽ hỏi ví dụ thực tế thay vì chỉ đếm người đồng ý."],
        ["I'd also check how often the following concern came up in practice.", "Mình cũng sẽ xem lo ngại sau xuất hiện thường xuyên đến đâu trong thực tế."], con,
      ],
    ];
    return questions.map((prompt, j) => {
      const full = positions[j];
      return { prompt, answers: [full.slice(0, 3), full] };
    });
  }
  const tasks = speakingScenes.split("\n").map((text) => {
    const [id, en, vi, ...pairs] = line(text);
    const topic = Number(id);
    const answers = story(topic, pairs.slice(0, 2), pairs.slice(2, 4), pairs.slice(4), [en, vi]);
    return {
      topic, answers,
      cue: ["Describe a time when you " + en + ".", "Kể về lần bạn " + vi + "."],
      points: [
        "When this happened|Chuyện xảy ra khi nào",
        "What made the situation unusual|Điều gì khiến tình huống này đặc biệt",
        "What you did|Bạn đã làm gì",
        "How things turned out and how you felt|Kết quả và cảm xúc của bạn",
      ],
      discussion: discussion(topic, ...debates.get(topic)),
    };
  });
  const illustrations = new Map(speakingIllustrations.split("\n").map((text) => {
    const [id, ...pairs] = line(text);
    return [Number(id), pairs];
  }));
  const extensions = new Map(speakingDiscussionExtensions.split("\n").map((text) => {
    const [id, ...pairs] = line(text);
    return [Number(id), pairs];
  }));
  const earlier = speakingPractice.map((set) => {
    const [opening, action, ending, ...positions] = examples.get(set.topic);
    return {
      ...set, answers: story(set.topic, opening, action, ending),
      discussion: set.discussion.map((text, j) => {
        const position = sentence(positions[j]);
        const [en, vi] = illustrations.get(set.topic).slice(j * 2, j * 2 + 2);
        const example = ["For instance, " + en + ".", "Chẳng hạn, " + vi + "."];
        const development = sentence(extensions.get(set.topic).slice(j * 2, j * 2 + 2));
        const regular = [position, example];
        return { prompt: line(text), answers: [regular, [...regular, development]] };
      }),
    };
  });
  return [...earlier, ...tasks].map((set) => {
    const phrase = storyPhrases.get(set.topic);
    return { ...set, phrases: phrase ? [phrase] : [] };
  });
}

// Concrete situations for the four existing follow-ups in each topic.
const speakingIllustrations = `2|a climbing partner soon becomes someone you trust|bạn leo núi sớm thành người mình tin|my closest friend sends me photos of her daily walk|bạn thân nhất gửi mình ảnh đi dạo mỗi ngày|a promotion can change a workplace friendship overnight|thăng chức có thể thay đổi tình bạn công sở sau một đêm|a chess match gives two strangers something to talk about|ván cờ cho hai người lạ chuyện để nói
5|a scarf in someone's favourite colours feels personal|khăn đúng màu yêu thích tạo cảm giác riêng|a student might prefer help buying a laptop|sinh viên có thể thích được góp tiền mua máy tính|a child may expect a new phone every birthday|trẻ có thể mong điện thoại mới mỗi sinh nhật|a junior colleague may struggle to match a manager's gift|nhân viên mới khó đáp món quà của quản lý
8|a nurse may arrive home as everyone else leaves|y tá có thể về khi mọi người đi|parked cars can hide children from drivers|xe đỗ có thể che trẻ khỏi tầm mắt tài xế|a short message about noise can sound hostile|tin ngắn về tiếng ồn dễ nghe thù địch|a building manager could agree quiet hours with both families|quản lý tòa nhà có thể thống nhất giờ yên tĩnh với hai nhà
13|a homemade bridge can illustrate forces|cầu tự làm có thể minh họa lực|a coastal school could teach geography on the beach|trường ven biển có thể dạy địa lý trên bãi biển|several anonymous comments might reveal that lessons move too fast|vài góp ý ẩn danh có thể cho thấy bài giảng quá nhanh|a gifted teacher might prefer tutoring to writing endless reports|giáo viên giỏi có thể thích dạy kèm hơn viết báo cáo triền miên
16|a shared bedroom is a difficult place to revise|phòng ngủ chung khó ôn bài|glass partitions can keep noise away from study desks|vách kính giúp ngăn tiếng ồn tới bàn học|a display of student work could bring their friends in too|trưng bày tác phẩm học sinh có thể thu hút cả bạn bè|old shop prices tell historians what families could afford|giá hàng cũ cho sử gia biết sức mua gia đình
19|a violin teacher can adjust a pupil's grip in person|giáo viên vĩ cầm trực tiếp sửa cách cầm đàn|I would try one exercise before buying a whole course|mình sẽ thử một bài trước khi mua cả khóa|a weekly call with a tutor can restore motivation|cuộc gọi hằng tuần với gia sư có thể khôi phục động lực|a working app tells an employer more than attendance alone|ứng dụng chạy được cho nhà tuyển dụng biết nhiều hơn điểm danh
21|splitting a deposit can make a central flat affordable|chia tiền cọc có thể giúp thuê được căn hộ trung tâm|joining a new class halfway through term can be lonely|vào lớp mới giữa kỳ có thể cô đơn|removable wallpaper rarely affects the next tenant|giấy dán tháo được ít ảnh hưởng người thuê sau|an empty building near a station already has good connections|tòa nhà trống gần ga đã có kết nối thuận tiện
24|parents can rest while children play|cha mẹ nghỉ khi trẻ chơi|a coffee cart can make an empty corner feel welcoming|xe cà phê làm góc vắng trở nên thân thiện|a bench halfway to the bus stop can make a trip possible|ghế giữa đường tới bến có thể giúp người già đi được|an annual parade is easier to accept than nightly concerts|diễu hành hằng năm dễ chấp nhận hơn hòa nhạc mỗi tối
26|children may finally have room to play outdoors|trẻ cuối cùng có chỗ chơi ngoài trời|a cottage can earn more as holiday accommodation|nhà nhỏ có thể kiếm nhiều hơn khi cho khách du lịch thuê|a designer could send finished work from home|nhà thiết kế có thể gửi sản phẩm từ nhà|agricultural science could complement standard biology lessons|khoa học nông nghiệp có thể bổ sung môn sinh học
33|a parent may start a film only after the children are asleep|cha mẹ có khi chỉ xem phim sau khi con ngủ|a later start might also mean missing the worst traffic|vào học muộn có thể tránh lúc tắc đường nhất|even a doorbell can interrupt daytime sleep|ngay tiếng chuông cửa cũng làm gián đoạn giấc ngủ ban ngày|changing shifts every week makes a routine difficult|đổi ca mỗi tuần khiến khó giữ nếp
34|a ten minute drive can easily become a half hour trip|lái xe mười phút dễ thành chuyến nửa giờ|a rushed designer might send the wrong file to print|nhà thiết kế vội có thể gửi nhầm tệp đi in|a child could work backwards from a cinema ticket time|trẻ có thể tính ngược từ giờ trên vé phim|a train departure leaves less flexibility than a family meal|tàu khởi hành ít linh hoạt hơn bữa ăn gia đình
36|one viral outfit can appear in dozens of shops|một bộ đồ nổi trên mạng có thể xuất hiện ở hàng chục tiệm|children need fewer decisions before leaving home|trẻ bớt phải quyết định trước khi ra khỏi nhà|a repair counter near the entrance makes the service visible|quầy sửa gần cửa giúp khách dễ thấy dịch vụ|a fee per garment might encourage more durable designs|phí theo sản phẩm có thể khuyến khích thiết kế bền hơn
42|friends may plan a whole holiday around one performance|bạn bè có thể lên kế hoạch cả kỳ nghỉ quanh một buổi diễn|a singer can hear which jokes work between songs|ca sĩ biết câu đùa nào có duyên giữa các bài|a short clip can help someone relive a special evening|đoạn phim ngắn giúp người ta sống lại buổi tối đặc biệt|an earlier finish matters to neighbours on early shifts|kết thúc sớm có ý nghĩa với hàng xóm làm ca sáng
44|I often reread a childhood favourite when moving house|mình thường đọc lại truyện yêu thích thuở nhỏ lúc chuyển nhà|a series removes the uncertainty of choosing a new author|truyện nhiều tập giúp khỏi băn khoăn chọn tác giả mới|a story about online rumours could open a useful discussion|truyện về tin đồn trên mạng có thể mở thảo luận hữu ích|even the rhythm of a character's speech may change in your imagination|ngay nhịp nói nhân vật trong tưởng tượng cũng có thể đổi
47|a kitchen photo can preserve a grandparent's handwriting on a shopping list|ảnh bếp có thể lưu nét chữ ông bà trên danh sách mua hàng|a single upload can reach three generations|một lần đăng có thể đến ba thế hệ|an amusing picture today might embarrass a teenager later|ảnh vui hôm nay có thể khiến trẻ ngượng khi lớn|cropping a peaceful crowd out of a photograph can change its meaning|cắt đám đông ôn hòa khỏi ảnh có thể đổi ý nghĩa ảnh
52|a simple animation lets pupils see what happens when they change one instruction|hoạt hình đơn giản giúp học sinh thấy kết quả khi đổi một lệnh|a user in another country may notice a date format problem|người dùng nước khác có thể nhận ra lỗi định dạng ngày|a generated calculation might work for whole numbers but fail for fractions|phép tính được tạo có thể đúng với số nguyên nhưng sai với phân số|a bank should test transfers before customers rely on them|ngân hàng nên kiểm thử chuyển khoản trước khi khách sử dụng
54|a single reply can draw someone back into a long discussion|một phản hồi có thể kéo người dùng trở lại thảo luận dài|a newcomer can find a local walking group before meeting anyone in person|người mới có thể tìm nhóm đi bộ trước khi gặp trực tiếp|a sponsored review may look like advice from a friend|đánh giá được tài trợ có thể trông như lời khuyên bạn bè|a recent post from a close friend might otherwise disappear under popular videos|bài mới của bạn thân có thể bị video nổi tiếng lấn mất
58|a headline may promise a surprising result without naming it|tiêu đề có thể hứa kết quả bất ngờ mà không nêu cụ thể|comparing the full answer with a short clip can expose missing context|so câu trả lời đầy đủ với đoạn ngắn giúp thấy bối cảnh bị thiếu|following public spending may require weeks of document checks|theo dõi chi tiêu công có thể cần nhiều tuần kiểm tra hồ sơ|a front page error deserves a front page correction|lỗi trang nhất cần được đính chính ngay trang nhất
60|a distinctive sauce can bring customers back for years|nước sốt riêng có thể giữ khách nhiều năm|one child can measure while another mixes|một trẻ đong còn trẻ khác trộn|a clear demonstration makes an unfamiliar vegetable less intimidating|minh họa rõ khiến rau lạ bớt khó chế biến|my cousin uses local greens in a soup our aunt makes with mustard leaves|em họ dùng rau địa phương cho món canh dì nấu bằng cải
63|a bowl of noodles can be ready in minutes|tô mì có thể sẵn sàng trong vài phút|visitors often remember the cook as clearly as the dish|khách thường nhớ người nấu rõ như món ăn|shared washing stations could serve a whole row of stalls|điểm rửa chung có thể phục vụ cả dãy quầy|a familiar vendor remembers who prefers less chilli|người bán quen nhớ ai thích ít ớt
69|a late shift may start just as children get home|ca muộn có thể bắt đầu đúng khi trẻ về nhà|one question about a dish can lead to stories about old markets|một câu hỏi về món ăn có thể dẫn tới chuyện chợ xưa|a discount on fish can change dinner plans instantly|cá giảm giá có thể đổi thực đơn ngay|a child may stop telling a story if a parent keeps checking messages|trẻ có thể ngừng kể chuyện nếu bố mẹ liên tục xem tin
72|a bus lane can make arrival times more predictable|làn xe buýt giúp dễ dự đoán giờ đến|siblings travelling daily can face substantial costs|anh chị em đi học hằng ngày có thể tốn nhiều tiền|one vehicle could collect several passengers on market day|một xe có thể đón vài khách vào ngày chợ|a short green light for buses can prevent missed connections|đèn xanh ngắn dành cho xe buýt có thể tránh lỡ chuyến nối
74|a short ride to a park can feel like an adventure|đạp xe tới công viên có thể giống cuộc phiêu lưu|a locked bike room removes worries about theft|phòng xe có khóa giúp bớt lo mất trộm|a ten minute ride could replace a long wait for a bus|đạp xe mười phút có thể thay thời gian chờ xe buýt lâu|a safe route past a school may persuade parents to cycle too|đường an toàn qua trường có thể khiến cha mẹ cũng đạp xe
79|a small cup can recall a particular morning abroad|chiếc cốc nhỏ có thể gợi một buổi sáng ở nước ngoài|clay from a nearby river may give pots a distinctive colour|đất sét từ sông gần đó có thể cho gốm màu riêng|a factory can reproduce a pattern in seconds|nhà máy có thể sao chép hoa văn trong vài giây|paid demonstrations allow artisans to teach while earning a living|biểu diễn có phí giúp nghệ nhân vừa dạy vừa kiếm sống
81|a pupil may know the answer but stay silent after one bad experience|học sinh có thể biết đáp án nhưng im lặng sau lần không vui|confusing thirteen and thirty could change an entire order|nhầm mười ba với ba mươi có thể đổi cả đơn hàng|a delayed translation can interrupt a sensitive conversation|bản dịch chậm có thể cắt ngang cuộc trò chuyện nhạy cảm|grandchildren might understand a local language but answer in English|cháu có thể hiểu tiếng địa phương nhưng trả lời bằng tiếng Anh
88|a brief summary gives listeners time to catch up|tóm tắt ngắn cho người nghe thời gian theo kịp|explaining a hobby to three friends is a gentle first step|giải thích sở thích cho ba người bạn là bước đầu nhẹ nhàng|a single diagram often explains more than a crowded paragraph|một sơ đồ thường giải thích rõ hơn đoạn chữ dày|an expert who mentions uncertainty may sound less convincing despite being careful|chuyên gia nêu bất định có thể nghe kém thuyết phục dù thận trọng
89|a friend may have accepted a job before asking what you think|bạn có thể đã nhận việc trước khi hỏi ý kiến|a fellow passenger may know a quicker route than a guidebook suggests|người đi cùng có thể biết đường nhanh hơn sách hướng dẫn|a teenager planning a gap year may already have a realistic budget|thiếu niên định nghỉ một năm có thể đã có ngân sách thực tế|an architect can spot a costly layout mistake before construction begins|kiến trúc sư có thể nhận ra lỗi bố trí tốn kém trước khi xây
91|a bench away from the road can make a lunch break feel restful|ghế xa đường có thể khiến giờ trưa thư thái|a fenced area gives owners room to exercise their pets|khu rào kín cho chủ chỗ vận động cùng thú cưng|separate paths reduce collisions between runners and toddlers|lối riêng giảm va chạm giữa người chạy và trẻ nhỏ|a large apartment block can bring hundreds of new users to a small park|chung cư lớn có thể thêm hàng trăm người dùng công viên nhỏ
94|watching birds search for insects teaches patience as well as biology|quan sát chim tìm côn trùng dạy cả kiên nhẫn lẫn sinh học|a row of open bins can attract animals every night|dãy thùng rác mở có thể hút động vật mỗi đêm|a guided walk can pay for a ranger without allowing crowds near nests|chuyến đi có hướng dẫn có thể trả lương kiểm lâm mà không đưa đám đông tới tổ|a road project could include the cost of wildlife crossings|dự án đường có thể tính chi phí lối qua cho động vật
98|a plastic tray may be accepted on one street but rejected on the next|khay nhựa có thể được nhận ở phố này nhưng bị từ chối ở phố bên|a refill station makes bringing a bottle worthwhile|điểm nạp lại khiến việc mang chai có ích|a spare handle can extend the life of a suitcase|tay cầm thay thế giúp vali dùng lâu hơn|a large household may have no space to store another bag|hộ đông người có thể không còn chỗ chứa thêm túi
100|remembering a friend's interview date can matter more than an expensive gift|nhớ ngày phỏng vấn của bạn có thể quý hơn quà đắt|a quiet evening may become a luxury for new parents|buổi tối yên tĩnh có thể thành xa xỉ với cha mẹ mới có con|a high average can hide a struggling department|điểm trung bình cao có thể che khuất phòng ban gặp khó|a faster bus route can give parents more time with children|tuyến xe nhanh có thể cho cha mẹ thêm giờ bên con
103|a visible timer can make a short wait easier to understand|đồng hồ đếm giúp trẻ hiểu thời gian chờ|a swimming instructor may repeat the same movement for weeks|giáo viên bơi có thể lặp động tác suốt nhiều tuần|a customer might complain even when a parcel arrives on the promised date|khách có thể phàn nàn dù bưu kiện đến đúng hẹn|a frustrated colleague might discover that two departments check the same form|đồng nghiệp sốt ruột có thể phát hiện hai phòng kiểm tra cùng biểu mẫu
106|missing a single session can make a perfect schedule feel ruined|bỏ một buổi có thể khiến lịch hoàn hảo như đổ vỡ|a running partner can check in after a missed session|bạn chạy có thể hỏi thăm sau buổi vắng|a restaurant needs cooks and servers to coordinate|nhà hàng cần đầu bếp và phục vụ phối hợp|a salesperson might guarantee a delivery date without checking stock|nhân viên bán hàng có thể hứa ngày giao mà chưa kiểm tra kho
112|former classmates may meet only during the annual parade|bạn học cũ có khi chỉ gặp dịp diễu hành hằng năm|students could organise a small stage for local bands|học sinh có thể tổ chức sân khấu nhỏ cho ban nhạc địa phương|a logo on every costume could distract from traditional designs|logo trên từng bộ đồ có thể làm lu mờ hoa văn truyền thống|separate entrances and exits can keep a crowd moving|lối vào ra riêng giúp dòng người di chuyển
115|saving for a bicycle makes the cost of daily treats visible|tiết kiệm mua xe đạp giúp thấy rõ chi phí quà vặt hằng ngày|a discounted kitchen gadget may never leave its box|đồ bếp giảm giá có thể chẳng bao giờ ra khỏi hộp|a weekly spending summary can reveal a surprising total|tổng kết chi tiêu tuần có thể cho con số bất ngờ|a longer loan can cost more despite smaller instalments|khoản vay dài có thể tốn hơn dù mỗi kỳ trả ít
116|a single hour of tutoring can help a neighbour finish an application|một giờ hướng dẫn có thể giúp hàng xóm làm xong hồ sơ|a retired accountant could help a food bank track donations|kế toán nghỉ hưu có thể giúp kho thực phẩm theo dõi quyên góp|one pupil might restore a garden while another reads to younger children|một em có thể sửa vườn còn em khác đọc cho trẻ nhỏ|a shelter needs someone who can guarantee that every shift is covered|nơi tạm trú cần người đảm bảo mọi ca đều có người trực`;

// Who is affected and what observable outcome could be checked.
const speakingImpact = `0|guests arriving alone|khách đến một mình|how many newcomers kept in touch|bao nhiêu người mới giữ liên lạc
3|grandchildren living abroad|cháu sống ở nước ngoài|how many photos now have names and dates|bao nhiêu ảnh nay có tên và ngày
4|parents with several children|cha mẹ có nhiều con|whether fewer parents borrow money for parties|liệu ít cha mẹ phải vay tiền làm tiệc hơn không
6|pupils new to the area|học sinh mới chuyển đến|whether children can explain a local street name|liệu trẻ giải thích được tên phố địa phương không
7|children growing up far from their cousins|trẻ sống xa anh chị em họ|whether cousins visit between reunions|liệu anh chị em họ có ghé thăm giữa các cuộc họp mặt không
9|children whose grandparents live far away|trẻ sống xa ông bà|which dishes pupils make again at home|học sinh nấu lại món nào ở nhà
12|adults who cannot enrol full time|người lớn không thể học toàn thời gian|how many local residents return for another lecture|bao nhiêu cư dân quay lại dự bài giảng khác
14|pupils who struggle with abstract diagrams|học sinh khó hiểu sơ đồ trừu tượng|whether pupils can explain an unfamiliar result|liệu học sinh giải thích được kết quả lạ không
15|students with long journeys home|học sinh ở xa trường|whether repeated mistakes become less common|liệu lỗi lặp lại có giảm không
17|teenagers without professional contacts|thiếu niên thiếu quan hệ nghề nghiệp|how often students revise their career plans|học sinh điều chỉnh kế hoạch nghề nghiệp thường xuyên thế nào
18|junior staff who rarely interrupt a manager|nhân viên mới ít khi ngắt lời quản lý|whose suggestions actually reach the agenda|đề xuất của ai thực sự vào chương trình họp
22|tenants who already own furniture|người thuê đã có nội thất|how long rooms remain empty between tenants|phòng trống bao lâu giữa các lượt thuê
23|shopkeepers on side streets|chủ tiệm trong phố nhỏ|how many walkers stop at local shops|bao nhiêu người đi bộ ghé cửa hàng địa phương
25|guides who run heritage tours|hướng dẫn viên du lịch di sản|how many restored buildings remain in use|bao nhiêu tòa nhà phục hồi vẫn được sử dụng
27|people living beside major attractions|người sống cạnh điểm tham quan lớn|how long residents queue for local services|cư dân xếp hàng dùng dịch vụ bao lâu
28|teenagers preparing to live independently|thiếu niên sắp sống tự lập|how evenly chores are divided|việc nhà được chia đều đến đâu
29|residents without private balconies|người không có ban công riêng|how often people visit public viewpoints|mọi người ghé điểm ngắm cảnh công cộng thường xuyên thế nào
30|workers facing long commutes|người đi làm đường xa|how much time commuters save each week|người đi làm tiết kiệm bao nhiêu giờ mỗi tuần
31|people returning from late shifts|người tan ca muộn|how many people walk home after dark|bao nhiêu người đi bộ về sau khi trời tối
32|families with several schoolchildren|gia đình có nhiều con đi học|whether first time visitors come back|liệu khách mới có quay lại không
35|shoppers unfamiliar with bargaining|khách không quen mặc cả|how often customers dispute the final bill|khách thắc mắc hóa đơn thường xuyên thế nào
37|parents working from home|cha mẹ làm việc tại nhà|how many participants still attend after a month|bao nhiêu người còn tham gia sau một tháng
38|staff doing repetitive checks|nhân viên kiểm tra lặp lại|whether afternoon error rates fall|liệu tỷ lệ lỗi buổi chiều có giảm không
39|pupils reluctant to speak in groups|học sinh ngại nói trước nhóm|whether pupils keep writing during holidays|liệu học sinh tiếp tục viết trong kỳ nghỉ không
40|people working in open offices|người làm việc trong văn phòng mở|how often colleagues miss important calls|đồng nghiệp lỡ cuộc gọi quan trọng thường xuyên thế nào
41|families unsure which instrument to buy|gia đình chưa biết mua nhạc cụ nào|how many borrowers continue with lessons|bao nhiêu người mượn tiếp tục học
43|pupils who find long essays difficult|học sinh thấy bài luận dài khó hiểu|whether pupils can defend opposing viewpoints|liệu học sinh bảo vệ được quan điểm đối lập không
45|students on limited budgets|sinh viên ngân sách hạn chế|how many visitors are new to galleries|bao nhiêu khách lần đầu đến phòng tranh
46|students learning to draw shadows|học sinh học vẽ bóng|how accurately sketches capture changes in light|tranh phác thể hiện thay đổi ánh sáng chính xác thế nào
48|communities rarely shown on television|cộng đồng ít xuất hiện trên truyền hình|whose stories reach a national audience|câu chuyện của ai đến được khán giả cả nước
49|families with children of different ages|gia đình có con nhiều lứa tuổi|how often games return with missing pieces|trò chơi bị trả thiếu quân thường xuyên thế nào
51|employees learning unfamiliar software|nhân viên học phần mềm mới|how long a routine task takes after training|công việc thường ngày mất bao lâu sau đào tạo
53|students starting their first research project|học sinh lần đầu nghiên cứu|whether pupils can identify an unreliable source|liệu học sinh nhận ra nguồn thiếu tin cậy không
55|colleagues working away from a desk|đồng nghiệp làm việc xa bàn giấy|how often a message needs clarification|tin nhắn cần giải thích lại thường xuyên thế nào
56|staff copied into dozens of conversations|nhân viên nhận bản sao hàng chục cuộc trao đổi|how quickly urgent messages get a reply|tin khẩn được trả lời nhanh thế nào
57|grandparents with limited mobility|ông bà đi lại khó khăn|whether older relatives feel more involved|liệu người thân lớn tuổi thấy gắn bó hơn không
59|people buying expensive items for the first time|người lần đầu mua đồ đắt tiền|how many returns result from misleading descriptions|bao nhiêu lượt trả hàng do mô tả sai
61|children who leave home before sunrise|trẻ rời nhà trước bình minh|how often pupils arrive hungry in class|học sinh vào lớp khi đói thường xuyên thế nào
62|tourists who cannot read the menu|du khách không đọc được thực đơn|how often diners send back unexpected dishes|khách trả lại món không như dự kiến thường xuyên thế nào
64|commuters buying coffee every morning|người đi làm mua cà phê mỗi sáng|how many disposable cups each shop orders|mỗi quán đặt bao nhiêu cốc dùng một lần
65|new employees without established contacts|nhân viên mới chưa có quan hệ|whether people know colleagues outside their team|liệu mọi người biết đồng nghiệp ngoài nhóm không
66|local growers with short harvest seasons|nhà vườn địa phương có mùa thu hoạch ngắn|how much fruit remains unsold|bao nhiêu trái cây còn tồn
67|children who learn by doing|trẻ học qua thực hành|whether pupils can adjust a recipe for six people|liệu học sinh điều chỉnh được công thức cho sáu người không
68|pupils learning to prepare fresh food|học sinh học chuẩn bị đồ tươi|how much packaging is thrown away after lunch|bao nhiêu bao bì bị bỏ sau bữa trưa
71|staff working on short projects|nhân viên làm dự án ngắn|how rested people feel when they return|mọi người thấy khỏe lại đến đâu khi trở về
73|travellers on a tight accommodation budget|khách có ngân sách chỗ ở thấp|how many passengers switch from flying|bao nhiêu hành khách chuyển từ máy bay
75|parents walking with young children|cha mẹ đi bộ với con nhỏ|how many people walk through the area each day|bao nhiêu người đi bộ qua khu vực mỗi ngày
76|drivers on long routes|tài xế đường dài|how many drivers use each stop at night|bao nhiêu tài xế dùng mỗi trạm ban đêm
77|walkers in remote areas|người đi bộ vùng xa|whether pupils can plan a route without a signal|liệu học sinh lập được lộ trình khi mất sóng không
78|passengers who need assistance|hành khách cần hỗ trợ|how many connections passengers miss|hành khách lỡ bao nhiêu chuyến nối
80|children from multilingual homes|trẻ trong gia đình đa ngôn ngữ|how often children use the language outside school|trẻ dùng ngôn ngữ ngoài trường thường xuyên thế nào
82|learners with strong regional accents|người học có giọng địa phương rõ|how often listeners ask for repetition|người nghe yêu cầu nhắc lại thường xuyên thế nào
83|learners preparing to study abroad|người học sắp du học|whether students can use expressions in a new context|liệu học sinh dùng được cụm từ trong ngữ cảnh mới không
84|listeners unfamiliar with the speaker's accent|người nghe chưa quen giọng diễn giả|how many listeners finish each episode|bao nhiêu người nghe hết mỗi tập
85|children who rarely interrupt adults|trẻ ít ngắt lời người lớn|whether family members feel heard|liệu thành viên gia đình thấy được lắng nghe không
86|children unfamiliar with local traditions|trẻ chưa quen truyền thống địa phương|which stories children can retell a week later|trẻ kể lại được truyện nào sau một tuần
87|pupils without laptops|học sinh không có laptop|how easily pupils can read their own notes|học sinh đọc lại ghi chú dễ đến đâu
90|organisers of outdoor events|người tổ chức sự kiện ngoài trời|how early organisers receive useful warnings|ban tổ chức nhận được cảnh báo hữu ích sớm thế nào
92|residents without private gardens|cư dân không có vườn riêng|how often neighbours use the courtyard|hàng xóm dùng sân chung thường xuyên thế nào
93|children growing up in flats|trẻ lớn lên trong căn hộ|whether pupils can grow a plant independently|liệu học sinh tự trồng được cây không
95|tenants with older pets|người thuê có thú cưng lớn tuổi|how many complaints relate to animals|bao nhiêu khiếu nại liên quan động vật
96|families who use the beach regularly|gia đình thường đi biển|how quickly litter builds up again|rác tích tụ lại nhanh thế nào
97|hikers who return every season|người leo núi trở lại mỗi mùa|how much vegetation grows back beside the trail|bao nhiêu cây cỏ mọc lại cạnh đường mòn
99|amateur astronomers|người yêu thiên văn|how many stars are visible from town|từ thị trấn thấy được bao nhiêu sao
101|staff handling confidential matters|nhân viên xử lý việc cần riêng tư|how often staff find a room available|nhân viên tìm được phòng trống thường xuyên thế nào
102|pupils afraid of making mistakes|học sinh sợ mắc lỗi|whether quieter pupils start asking questions|liệu học sinh ít nói bắt đầu đặt câu hỏi không
104|young residents researching their roots|cư dân trẻ tìm hiểu nguồn cội|how many different generations contribute|bao nhiêu thế hệ khác nhau đóng góp
105|workers considering a career change|người cân nhắc đổi nghề|how many staff choose to change roles permanently|bao nhiêu nhân viên chọn đổi vai trò lâu dài
107|students who worry about tests|học sinh hay lo thi cử|how calm pupils feel before a test|học sinh thấy bình tĩnh thế nào trước bài kiểm tra
108|employees closest to customers|nhân viên gần khách hàng nhất|how many proposals solve a recurring problem|bao nhiêu đề xuất giải quyết vấn đề lặp lại
109|children who struggle to express feelings aloud|trẻ khó diễn đạt cảm xúc bằng lời|whether children write notes without being prompted|liệu trẻ tự viết lời cảm ơn khi không ai nhắc không
110|adults returning to study|người lớn đi học lại|how many beginners continue independently|bao nhiêu người mới tiếp tục tự học
111|passengers unfamiliar with digital tickets|hành khách chưa quen vé điện tử|whether passengers can buy their next ticket independently|liệu hành khách tự mua được vé lần sau không
113|visitors who find written labels difficult|khách thấy khó đọc chú thích|which details visitors remember after leaving|khách nhớ chi tiết nào sau khi rời đi
114|players new to a team|người mới vào đội|how many beginners stay for another season|bao nhiêu người mới ở lại thêm mùa nữa
117|children who find disagreements difficult|trẻ thấy khó xử lý bất đồng|whether pupils can summarise another person's view|liệu học sinh tóm tắt được quan điểm người khác không
118|readers who usually agree with their friends|độc giả thường đồng tình với bạn bè|whether members reconsider a previous opinion|liệu thành viên xem lại ý kiến cũ không
119|staff caring for family members|nhân viên chăm sóc người thân|how frequently work interrupts an evening meal|công việc làm gián đoạn bữa tối thường xuyên thế nào`;

// Two topic-specific details for the developed Part 2 answer. The first goes
// before the action and the second explains the outcome or its significance.
const speakingStoryDetails = `0|I had nearly turned down the invitation because the only person I knew there was the bride. At dinner I was about to look at my phone when I noticed the man beside me wearing an old club tie|Mình suýt từ chối lời mời vì chỉ quen cô dâu. Lúc ăn tối mình định xem điện thoại thì thấy người ngồi cạnh đeo cà vạt của một câu lạc bộ cũ|We had played several seasons apart, but both remembered a coach who insisted on training in the rain. By dessert we had arranged to go and watch a match together|Bọn mình chơi cách nhau vài mùa nhưng đều nhớ ông huấn luyện viên bắt tập cả khi mưa. Đến lúc ăn tráng miệng, hai đứa đã hẹn đi xem một trận
2|It was a rainy Saturday, and I had expected to watch from the side. Lan had already put an apron on the empty stool beside her, so I sat down and gave it a go|Hôm đó là thứ Bảy mưa và mình tưởng chỉ đứng xem. Lan đã để sẵn tạp dề trên ghế trống cạnh bạn nên mình ngồi xuống thử|Every time I pressed harder to fix a wobble, the clay leaned even further. Lan told me to steady my elbows and ease off a little. What meant most to me was that she treated my misshapen cup as worth keeping. I still go to the club with her once a month|Cứ ấn mạnh để sửa chỗ lệch thì đất lại nghiêng thêm. Lan bảo mình giữ chắc khuỷu tay và nhẹ tay hơn. Mình quý nhất là bạn thấy cái cốc méo cũng đáng giữ. Đến giờ mỗi tháng mình vẫn đi câu lạc bộ cùng Lan
3|I came across the photograph while sorting a box of papers before a move. It showed me holding on to a low wall, but there was nothing written on the back|Mình tình cờ thấy ảnh khi dọn hộp giấy tờ trước lúc chuyển nhà. Trong ảnh mình bám vào bức tường thấp nhưng mặt sau chẳng ghi gì|My aunt said the gate had been painted blue because there was paint left over from a boat. I put her explanation on the back so the next person who found the picture would know what they were looking at|Dì bảo cổng màu xanh vì còn sơn thừa từ một chiếc thuyền. Mình ghi lại lời dì vào mặt sau để người tìm được tấm ảnh sau này biết mình đang xem gì
4|It was her thirtieth birthday and our parents wanted to invite everybody they knew. I asked them to keep dinner small while I wrote to people she hadn't seen since school|Đó là sinh nhật lần thứ ba mươi của chị và bố mẹ muốn mời tất cả người quen. Mình nhờ bố mẹ tổ chức bữa tối nhỏ rồi viết cho những bạn chị chưa gặp từ thời đi học|I played the messages after dinner, starting with one from the girl who used to walk home with her. My sister recognised her voice before the picture appeared. It felt like the right kind of surprise for her|Mình mở lời chúc sau bữa tối, bắt đầu từ cô bạn từng đi bộ về cùng chị. Chị nhận ra giọng bạn trước khi thấy hình. Mình thấy đó đúng là kiểu bất ngờ hợp với chị
5|She gave it to me just before I moved away for university. At first all I noticed was that the paper lay flat when I opened it, which was unusual for a notebook that small|Chị tặng mình ngay trước lúc mình đi xa học đại học. Ban đầu mình chỉ để ý giấy nằm phẳng khi mở, điều khá lạ với một cuốn sổ nhỏ thế|She had drawn the front door with its old brass handle, a detail I had nearly forgotten. I took the notebook to my new room and used the first page to write down things I wanted to remember about home. I still buy ordinary notebooks for lectures, but that one stays on my desk|Chị vẽ cửa trước với chiếc tay nắm đồng cũ, một chi tiết mình gần quên. Mình mang sổ về phòng mới và ghi vào trang đầu những điều muốn nhớ về nhà. Mình vẫn mua sổ thường để ghi bài, còn cuốn đó nằm trên bàn
6|We were working on the same project and I kept sending meeting notes to the wrong one. Over lunch I admitted that I could remember faces much more easily than names|Bọn mình cùng làm dự án và mình cứ gửi biên bản họp nhầm người. Lúc ăn trưa mình thú nhận là mình nhớ mặt dễ hơn nhớ tên|After that I associated each name with a different story. I remember one colleague drawing a bend in the river on a paper napkin. The stories gave us more to talk about than the mix-up ever did|Sau đó mình gắn mỗi cái tên với một câu chuyện khác. Mình nhớ một người vẽ khúc sông lên khăn giấy. Những câu chuyện cho bọn mình nhiều điều để nói hơn hẳn vụ gửi nhầm
7|I had moved away as a child and hadn't been back for years. My uncle was repairing a chair in the yard, and for a moment he thought I'd come to ask about the repair|Mình chuyển đi từ bé và nhiều năm chưa về. Chú đang sửa ghế ở sân và lúc đầu tưởng mình đến hỏi sửa đồ|He recognised the notch in the side of the boat immediately. I spent the afternoon making a new sail beside him and hearing how he used to get wood from a neighbour. It was easier to get to know him again while we were doing something together|Chú nhận ra ngay vết khía bên mạn thuyền. Mình dành cả chiều làm buồm mới cùng chú và nghe chú kể hồi trước xin gỗ hàng xóm thế nào. Vừa làm vừa nói khiến mình gần chú lại dễ hơn
8|I had arrived with two suitcases and no internet access. I was trying to work out where to buy food when Mai saw me standing on the landing with an empty shopping bag|Mình vừa đến với hai va li và chưa có mạng. Mình đang tìm chỗ mua đồ ăn thì chị Mai thấy mình đứng ở chiếu nghỉ với chiếc túi đi chợ rỗng|She drew a star by a bakery and warned me that it closed early on Sundays. The next morning I bought two rolls there and left one at her door. That small exchange started a friendship. Whenever a new tenant arrives now, I think of how useful one friendly person can be|Chị vẽ ngôi sao cạnh tiệm bánh và nhắc Chủ nhật họ đóng sớm. Sáng hôm sau mình mua hai ổ bánh và để một ổ trước cửa nhà chị. Việc nhỏ đó bắt đầu một tình bạn. Giờ mỗi khi có người mới chuyển đến, mình nhớ một người thân thiện có thể giúp nhiều thế nào
9|At the previous holiday we had ordered the cakes and my grandmother said they tasted completely different. I asked her to make a batch with me on a quiet afternoon so we could record the steps|Dịp lễ trước bọn mình đặt bánh và bà bảo vị khác hẳn. Mình xin bà làm một mẻ cùng mình vào buổi chiều rảnh để ghi lại các bước|The amount of water was the hardest part because she judged it by how the mixture felt. We filmed that close up and sent the video around. When my cousins showed us their cakes, my grandmother spent the evening comparing the shapes with them|Khó nhất là lượng nước vì bà đoán theo độ sệt của hỗn hợp. Bọn mình quay cận cảnh rồi gửi video cho cả nhà. Khi các anh chị họ cho xem bánh, bà dành cả buổi tối so sánh hình bánh với họ
12|It was a free evening lecture on campus, and I went with a friend who studied computing. I understood the introduction but lost track when a diagram of traffic on a network appeared|Đó là buổi giảng tối miễn phí ở trường và mình đi cùng bạn học tin học. Mình hiểu phần đầu nhưng không theo kịp khi họ chiếu sơ đồ lưu lượng mạng|She asked us to imagine two customers arriving for every one the baker could serve. Once I pictured the line growing, the diagram made sense. I left with a page of notes I could actually explain to someone else|Cô bảo bọn mình tưởng tượng cứ phục vụ xong một khách thì lại có hai khách đến. Hình dung hàng người dài ra là mình hiểu sơ đồ. Lúc về mình có cả trang ghi chú mà mình thực sự giải thích được cho người khác
13|I could remember the formulas on the board, but I never knew which one to use in a real situation. In one lesson our teacher gave each group the same amount of foil and a handful of coins|Mình nhớ công thức trên bảng nhưng không biết dùng công thức nào ngoài đời. Trong một tiết học, cô phát cho mỗi nhóm một lượng giấy bạc bằng nhau và một nắm đồng xu|My first boat was narrow and tipped when I put a coin off centre. I made the next one wider and moved the coins apart, which let it carry nearly twice as many. The teacher asked us to explain the difference before she drew anything on the board. From then on I tried to picture what a formula described instead of learning it in isolation|Thuyền đầu tiên hẹp và lật khi mình đặt xu lệch tâm. Mình làm chiếc sau rộng hơn và đặt các đồng xu xa nhau nên chở được gần gấp đôi. Cô yêu cầu bọn mình giải thích sự khác biệt trước khi vẽ lên bảng. Từ đó mình thử hình dung công thức mô tả điều gì thay vì học riêng lẻ
14|We were working in pairs in a school science lesson. My partner put a sheet of paper across two books and I placed a coin in the middle, where the sheet bent straight away|Bọn mình làm theo cặp trong tiết khoa học. Bạn đặt tờ giấy bắc qua hai cuốn sách và mình đặt xu vào giữa, chỗ tờ giấy cong xuống ngay|We tried to keep the distance between the books the same so we could compare the two designs fairly. Seeing the folded bridge hold the coins made me want to know where else the same idea was used|Bọn mình giữ khoảng cách giữa hai cuốn sách như cũ để so sánh công bằng. Thấy cầu giấy gấp đỡ được đồng xu khiến mình muốn tìm xem người ta còn dùng ý tưởng đó ở đâu
15|I was preparing for an exam and doing extra questions every evening. The answers seemed obvious when the teacher went through them, but the next day I would make the same sort of error|Mình ôn thi và làm thêm bài mỗi tối. Lúc thầy chữa thì đáp án rõ ràng, nhưng hôm sau mình lại sai kiểu y như vậy|Most of the minus signs disappeared when I copied a line of working. I started marking them before moving on. My marks improved, but the bigger change was knowing what to look for when I checked my work|Hầu hết dấu trừ biến mất lúc mình chép sang dòng khác. Mình bắt đầu đánh dấu chúng trước khi làm tiếp. Điểm có tăng, nhưng thay đổi lớn hơn là mình biết nên tìm gì khi soát bài
16|I had only gone in to return a novel. While I was waiting, I noticed an exhibition about street names and asked the librarian why a road near my house was named after a bridge I had never seen|Mình vào chỉ để trả tiểu thuyết. Trong lúc chờ, mình thấy triển lãm về tên phố và hỏi thủ thư vì sao con đường gần nhà lại mang tên một cây cầu mình chưa từng thấy|On the oldest map the stream turned at the corner where we used to queue for lunch. The librarian let me put a newer map beside it so I could follow the water until it went underground. I walked home by that route and noticed that the lowest part of the road still followed the same bend|Trên bản đồ cũ nhất, con suối uốn ở góc bọn mình từng xếp hàng ăn trưa. Thủ thư cho mình đặt bản đồ mới bên cạnh để lần theo dòng nước tới chỗ nó chảy ngầm. Mình đi về theo lối đó và nhận ra đoạn thấp nhất của đường vẫn ôm đúng khúc quanh
17|This was just before I had to choose subjects at school. I had been admiring photographs of new houses, but I had never seen what happened between a drawing and a finished room|Đó là ngay trước lúc mình chọn môn ở trường. Mình hay ngắm ảnh nhà mới nhưng chưa bao giờ thấy chuyện gì diễn ra từ bản vẽ đến căn phòng hoàn chỉnh|We spent twenty minutes checking whether a doorway would be wide enough for furniture. I enjoyed seeing one measurement change the whole design. It gave me a better idea of the sort of decisions I'd want to make at work|Bọn mình dành hai mươi phút kiểm tra cửa có đủ rộng để chuyển nội thất qua không. Mình thích thấy một số đo ảnh hưởng cả thiết kế. Nhờ đó mình hiểu hơn loại quyết định mình muốn làm trong công việc
18|We needed to decide how to shorten a weekly report, but the debate kept returning to the same points. I knew some colleagues had made suggestions in private that they'd never brought up in the room|Bọn mình cần quyết định cách rút ngắn báo cáo tuần nhưng cứ quay lại mấy ý cũ. Mình biết vài đồng nghiệp góp ý riêng mà chưa từng nói trong phòng họp|The intern suggested linking to a live sheet so we wouldn't have to copy the figures each week. We tried the idea for a month. After seeing how well it worked, I began asking for written ideas before bigger meetings too|Bạn thực tập đề nghị dẫn tới bảng số liệu cập nhật trực tiếp để khỏi chép lại mỗi tuần. Bọn mình thử một tháng. Thấy hiệu quả, mình bắt đầu xin ý kiến viết trước cả các cuộc họp lớn
19|I had torn a shirt on a door handle, and the fabric was too thin for the thick stitches I normally used. I searched for a tutorial and started with a scrap from an old pillowcase|Mình làm rách áo vào tay nắm cửa và vải quá mỏng so với mũi khâu to mình thường dùng. Mình tìm video hướng dẫn rồi tập trên mảnh vải từ vỏ gối cũ|Getting the tension right took the longest. Whenever I pulled too hard, the repaired edge puckered and looked worse than the tear. I learnt to stop after every few stitches and check the front in daylight. The first time a friend failed to spot my repair, I knew I could keep good clothes for much longer|Canh độ căng của chỉ mất lâu nhất. Hễ kéo mạnh quá là mép vá bị dúm, trông còn tệ hơn vết rách. Mình học cách dừng sau vài mũi và xem mặt trước dưới ánh sáng ban ngày. Lần đầu một người bạn không nhận ra chỗ vá, mình biết mình có thể dùng quần áo tốt lâu hơn
21|The first week was quiet in a way I wasn't used to. At home there was usually somebody in the kitchen, and in my new place the only sound in the evening was the lift outside my door|Tuần đầu yên đến mức mình chưa quen. Ở nhà thường có ai đó trong bếp, còn chỗ mới buổi tối chỉ nghe tiếng thang máy ngoài cửa|I started planning meals on Sundays because I kept buying ingredients and letting them go to waste. Once I'd got a routine, I used some of the time I'd saved to visit my parents on Saturdays. Being closer to work gave me more control over my week, and I began looking forward to those visits|Mình bắt đầu lên thực đơn vào Chủ nhật vì cứ mua nguyên liệu rồi để hỏng. Khi đã quen nếp, mình dùng một phần thời gian tiết kiệm được để thăm bố mẹ vào thứ Bảy. Ở gần chỗ làm giúp mình chủ động hơn và mình bắt đầu mong tới những buổi về nhà
22|I used the room for work during the day, but it never felt like somewhere I wanted to sit after dinner. I couldn't see the window properly once I'd set up my monitor|Mình làm việc trong phòng ban ngày nhưng ăn tối xong chẳng muốn ngồi lại đó. Từ khi đặt màn hình, mình không nhìn rõ cửa sổ nữa|Using tape first meant I could test the new layout without moving a heavy bookcase. Once the desk was against the side wall, the room felt lighter. The extra chair gave me a place to read without sitting at the desk again|Dán băng trước giúp mình thử cách bố trí mà chưa cần chuyển tủ sách nặng. Khi bàn kê vào tường bên, phòng sáng hơn. Ghế mới cho mình chỗ đọc mà không phải ngồi lại bàn làm việc
23|It was the first Saturday of a road repair near my house. I was only trying to get to the shops, and I hadn't realised that the side street was linked to the next block|Đó là thứ Bảy đầu tiên đường gần nhà được sửa. Mình chỉ định đi mua đồ và không biết phố bên nối với dãy nhà tiếp theo|A man was filling a watering can and asked if I knew any good recipes for mint. I came back the next week with a recipe and got a bunch of herbs in return. That lane is my usual route now|Một bác đang lấy nước vào bình tưới và hỏi mình biết món nào dùng bạc hà không. Tuần sau mình mang công thức qua và được tặng một bó rau thơm. Giờ ngõ đó là đường mình hay đi nhất
24|I had gone into town to buy a ticket for a show. There was still an hour before the box office opened, so I sat by a fountain where I could see most of the square|Mình vào trung tâm mua vé xem biểu diễn. Còn một giờ phòng vé mới mở nên mình ngồi cạnh đài phun nước nhìn được phần lớn quảng trường|A street musician began playing and one of the dancers invited a child to join in. The people with takeaway coffees moved their chairs so the dancers had more room. I liked seeing a place that people of different ages could use at the same time. I still take friends there when they come to town|Một nhạc công đường phố bắt đầu chơi và một người đang nhảy mời một em nhỏ tham gia. Những người uống cà phê xách đi dịch ghế để chừa chỗ. Mình thích thấy một nơi mọi lứa tuổi có thể cùng sử dụng. Bạn đến chơi mình vẫn dẫn họ tới đó
25|I was taking pictures for a local history display and had chosen the building because my mother used to work there. I nearly gave up when I saw the scaffolding|Mình chụp ảnh cho buổi trưng bày lịch sử địa phương và chọn tòa nhà vì mẹ từng làm ở đó. Thấy giàn giáo mình suýt bỏ cuộc|I took a close-up of one bird and showed it to my mother. She had walked past that window for years without noticing the carving. We went back together once the building reopened and counted them|Mình chụp cận một chú chim rồi cho mẹ xem. Mẹ đi qua cửa sổ đó nhiều năm mà không để ý hình khắc. Khi tòa nhà mở lại, hai mẹ con đến đếm thử
26|I had expected the village to be quiet until the shops opened. Instead I woke to the sound of a handcart outside my room and followed it downhill towards the harbour|Mình tưởng làng yên ắng đến khi cửa hàng mở. Vậy mà mình thức dậy vì tiếng xe đẩy ngoài phòng rồi đi xuống dốc theo hướng bến cảng|A woman told me that her family bought fish directly from whichever boats had just landed, so breakfast and trading started at different times each day. I stayed long enough to see the stalls pack up while visitors were only arriving. It was the first time I'd seen a whole working morning organised around the water|Một cô kể gia đình cô mua cá trực tiếp từ thuyền vừa cập, nên giờ ăn sáng và buôn bán đổi từng ngày. Mình ở tới lúc các quầy thu dọn trong khi du khách mới tới. Đó là lần đầu mình thấy cả buổi làm việc được sắp xếp theo con nước
27|It was the second day of a short trip and I was tired of queuing. I had noticed that the bus map followed the river, so I chose a route that would take me away from the main square|Đó là ngày thứ hai của chuyến đi ngắn và mình đã ngán xếp hàng. Thấy tuyến xe trên bản đồ chạy dọc sông nên mình chọn tuyến rời xa quảng trường chính|I bought lunch from a stall and watched a woman weigh fish for a restaurant. Getting there had cost less than a coffee in the centre. After that I set aside an afternoon to explore each place by ordinary bus|Mình mua đồ ăn trưa ở quầy rồi xem một cô cân cá cho nhà hàng. Tiền đi xe còn ít hơn ly cà phê ở trung tâm. Sau đó khi đến đâu mình cũng dành một buổi chiều khám phá bằng xe buýt thường
28|We were both coming home tired and leaving pans in the sink for the other person. The argument started one evening when there wasn't a clean pot to make dinner|Cả hai đi làm về mệt rồi để nồi trong bồn cho người kia. Cãi nhau bắt đầu một tối không còn cái nồi sạch để nấu ăn|For the first week I wrote the arrangement on a calendar, which meant neither of us had to keep asking whose turn it was. The chores took about the same amount of time, but having an agreement meant we could enjoy the meal again|Tuần đầu mình ghi lịch phân công để không ai phải hỏi đến lượt ai. Việc nhà vẫn mất chừng đó thời gian, nhưng có thỏa thuận rồi hai đứa lại ăn cơm vui vẻ
29|I used to sit outside after work for ten minutes before switching on the lights. Once the building opposite went up, I could only see a thin strip of sky from my usual chair|Mình thường ra ngoài ngồi mười phút sau giờ làm trước khi bật đèn. Tòa nhà đối diện xây xong, từ ghế cũ mình chỉ thấy một dải trời nhỏ|For a few minutes the glass looked orange from top to bottom. It disappeared as soon as the sun dropped, so I brought my sister out earlier the next evening to show her|Trong vài phút cả mặt kính đổi màu cam từ trên xuống dưới. Mặt trời lặn là màu biến mất, nên tối sau mình gọi chị ra sớm hơn để chỉ cho chị xem
30|I'd normally have set off about an hour before, but that route is unreliable once the roads fill up. I wanted a bit of time to collect myself before meeting the interviewer|Bình thường mình xuất phát trước khoảng một giờ, nhưng đường đó khó đoán khi xe đông. Mình muốn có thời gian bình tĩnh lại trước khi gặp người phỏng vấn|I got to the right building so early that the reception desk was still closed. Instead of going over my answers in a panic, I found a small café and checked the examples I wanted to give|Mình đến đúng tòa nhà sớm đến mức quầy lễ tân chưa mở. Thay vì lo cuống lên, mình tìm quán nhỏ rồi xem lại các ví dụ định kể
31|One evening after dinner I was still going over an awkward meeting in my head. I kept picking up my phone even though there was nothing I could do about the issue until morning|Một tối sau bữa ăn mình vẫn nghĩ đi nghĩ lại về cuộc họp khó xử. Mình cứ cầm điện thoại lên dù phải đến sáng mới giải quyết được việc đó|I stopped by the window for the last few minutes of a song and went home by the longer route. I hadn't solved anything, but I'd finally paid attention to something outside work|Mình đứng bên cửa sổ nghe mấy phút cuối bài hát rồi đi đường vòng về nhà. Công việc vẫn chưa giải quyết, nhưng cuối cùng mình cũng chú ý đến chuyện khác
32|We used to meet at restaurants, but two friends had just started new jobs and were saving money. I wanted to make sure no one felt they had to explain why a plan was too expensive|Bọn mình hay gặp ở nhà hàng nhưng hai bạn vừa đi làm và đang tiết kiệm. Mình muốn tránh để ai phải giải thích vì sao kế hoạch quá đắt với mình|I picked a park by the bus stop and brought a blanket large enough for everyone. People stayed longer than they normally would at a restaurant. We now take it in turns to organise a low-cost outing|Mình chọn công viên cạnh trạm xe và mang tấm trải đủ rộng cho cả nhóm. Mọi người ở lâu hơn hẳn lúc ăn nhà hàng. Giờ bọn mình thay nhau tổ chức một buổi đi chơi ít tốn tiền
33|I'd tell myself I would check one last headline, then ten minutes later I'd be reading something completely unrelated. In the morning I had to rush out, and for a while I just blamed my alarm|Mình tự nhủ xem nốt một tin rồi mười phút sau đã đọc chuyện chẳng liên quan. Sáng ra thì phải vội đi, và một thời gian mình cứ đổ tại báo thức|On the first evening I kept reaching for the bedside table without thinking. I plugged the phone in by the door, bought a cheap alarm clock and kept a book by the bed instead. Within a week I was going to sleep earlier and arriving at work with time for breakfast. What helped was making the old habit a little less convenient|Tối đầu mình cứ vô thức với tay lên bàn đầu giường. Mình cắm sạc điện thoại cạnh cửa, mua đồng hồ báo thức rẻ và để sách cạnh giường. Trong một tuần mình đã ngủ sớm hơn và tới chỗ làm còn dư giờ ăn sáng. Cách hiệu quả là khiến thói quen cũ bớt tiện đi một chút
34|I was supposed to collect her after lunch, when my report would already be finished. She had a heavy suitcase, so I didn't want her waiting in a station she hadn't visited before|Theo kế hoạch mình đón chị sau bữa trưa, khi báo cáo đã xong. Chị mang va li nặng nên mình không muốn chị chờ ở nhà ga chưa từng đến|I checked which numbers my colleague needed for the morning meeting and left the formatting for later. I also told her when she could expect the complete file. My sister waited in the café outside the station for only a few minutes. By the end of the afternoon I was back at my desk, and I felt much calmer because both people knew what to expect|Mình xem đồng nghiệp cần số liệu nào cho buổi họp sáng rồi để phần trình bày lại. Mình cũng báo giờ gửi bản hoàn chỉnh. Chị mình chỉ chờ vài phút ở quán ngoài ga. Cuối chiều mình về bàn làm việc và bình tĩnh hơn vì cả hai đều biết mình sẽ làm gì
35|I was buying fruit to take to a friend's dinner and only wanted enough for four people. Several stalls had mangoes piled high, but the colours varied even on the same stall|Mình mua trái cây đem sang nhà bạn ăn tối và chỉ cần đủ cho bốn người. Nhiều quầy chất đầy xoài nhưng ngay cùng một quầy màu cũng khác nhau|The stallholder picked up two fruits that looked identical and let me smell both. I bought the one with the stronger scent, and we cut it up that evening. I still use her trick when I shop there|Cô bán hàng cầm hai quả trông giống hệt rồi cho mình ngửi cả hai. Mình mua quả thơm hơn và tối đó cắt ra ăn. Giờ đi chợ mình vẫn dùng mẹo của cô
36|He had worn it for years while fixing bicycles. It was too wide across the shoulders when he gave it to me, so for a long time I wore it over a thick jumper in winter|Ông mặc áo này nhiều năm lúc sửa xe đạp. Khi cho mình thì áo rộng vai, nên lâu lắm mình chỉ mặc ngoài áo len dày vào mùa đông|I was looking for a dropped ticket when I noticed the initials stitched inside a pocket. My mother later told me that he marked his jacket because everyone in his workshop wore something similar. It was a small discovery, but it made the jacket feel much more personal. I'd rather repair the fraying cuffs than buy a replacement|Mình tìm vé đánh rơi thì thấy chữ viết tắt thêu trong túi. Mẹ kể ông đánh dấu áo vì ai trong xưởng cũng mặc kiểu giống nhau. Phát hiện nhỏ thôi nhưng khiến chiếc áo có ý nghĩa riêng hơn nhiều. Mình muốn sửa cổ tay áo sờn hơn là mua chiếc khác
37|I started during a wet month when I couldn't get to the park after work. The first video I followed involved jumping on a wooden floor, and the neighbour knocked on my door halfway through|Mình bắt đầu vào tháng mưa khi tan làm không ra công viên được. Video đầu toàn động tác nhảy trên sàn gỗ và tập được nửa buổi thì hàng xóm gõ cửa|I tried a programme with slow squats and stretches in the space beside my bed. It took longer to raise my heart rate, but it was easy to repeat the next day. I still use that routine when the weather is poor|Mình thử bài squat chậm và giãn cơ ở khoảng trống cạnh giường. Nhịp tim lên chậm hơn nhưng hôm sau dễ tập tiếp. Trời xấu mình vẫn tập theo bài đó
38|I was trying to finish a report for a colleague before lunch. After an hour at my desk I was getting annoyed with myself and trying to push through made me read even faster|Mình cố hoàn thành báo cáo cho đồng nghiệp trước bữa trưa. Sau một giờ ngồi bàn mình bực bản thân, càng ép làm tiếp lại càng đọc vội|I spent ten minutes away from the screen and didn't take my phone with me. When I came back, the jump between the two paragraphs was obvious. I added the missing explanation in less time than I'd spent rereading the page|Mình rời màn hình mười phút và không mang điện thoại. Khi quay lại, chỗ chuyển ý hụt giữa hai đoạn hiện ra rõ ràng. Mình bổ sung lời giải thích nhanh hơn cả thời gian đã bỏ ra đọc đi đọc lại
39|I had tried writing a whole page every night and usually gave up after two days. The diary only became manageable when I kept it by the kettle and wrote while the water boiled|Mình từng thử viết cả trang mỗi tối và thường bỏ sau hai ngày. Chỉ khi để sổ cạnh ấm nước rồi viết lúc đun nước thì mình mới duy trì được|Reading the entries a month later, I noticed that the worst days still had a funny comment or a quick exchange with a neighbour. I was glad I'd written them down before they slipped my mind|Đọc lại sau một tháng, mình thấy ngày tệ nhất vẫn có câu nói vui hoặc cuộc trò chuyện ngắn với hàng xóm. Mình mừng vì đã ghi lại trước khi quên
40|We were waiting for a reply from a client and I kept reopening the same email thread. My family eventually asked whether there was anything I could actually do about it from the dinner table|Bọn mình chờ khách phản hồi và mình cứ mở lại cùng chuỗi thư. Cuối cùng người nhà hỏi ngồi ở bàn ăn thì mình thực sự làm gì được với chuyện đó|By the third track I was singing along while chopping vegetables. The email was still there after dinner, but it felt easier to leave it until the next morning. I now use that album when I need to switch off|Đến bài thứ ba mình vừa thái rau vừa hát theo. Thư vẫn ở đó sau bữa tối, nhưng mình thấy dễ để đến sáng hơn. Giờ muốn thư giãn mình lại mở album ấy
41|I'd been learning a short piece for several weeks and could play it perfectly on my own. At a family gathering my sister asked me to play it, and I was nervous about making a mistake halfway through|Mình tập một bản ngắn nhiều tuần và chơi một mình rất trôi chảy. Trong buổi họp mặt, chị nhờ mình đàn và mình sợ đang chơi thì mắc lỗi|When my niece got the rhythm wrong, we laughed and started the phrase again together. It felt more like making music with someone than giving a performance. After that I was much happier playing for my family|Khi cháu gõ nhịp sai, hai cô cháu cười rồi bắt đầu lại câu nhạc. Mình thấy như đang chơi nhạc cùng ai đó hơn là biểu diễn. Từ đó mình thoải mái hơn nhiều khi đàn cho cả nhà
42|We were sitting near the front in a room that held about fifty people. I'd heard the studio version on the bus all summer, so I thought I knew where every other instrument was going to come in|Bọn mình ngồi gần sân khấu trong phòng chừng năm mươi người. Cả mùa hè mình nghe bản thu trên xe buýt nên tưởng biết từng nhạc cụ sẽ vào lúc nào|Instead, the singer slowed down just before the chorus and let the last chord ring out. Nobody reached for a phone for a few seconds. I heard the hesitation in the singer's voice and understood why the lyrics had seemed rather flat to me before. I still like the recording, but that quieter performance is the one I think of first|Thay vào đó, ca sĩ hát chậm lại ngay trước điệp khúc rồi để hợp âm cuối ngân. Vài giây chẳng ai cầm điện thoại. Nghe sự ngập ngừng trong giọng hát, mình hiểu vì sao lời bài hát trước đó nghe khá nhạt. Mình vẫn thích bản thu, nhưng nhớ bản diễn mộc ấy trước tiên
43|A friend had recommended it without telling me what happened. Early on, the main character sent his brother away just when the family seemed to need everybody at home, which struck me as cruel|Bạn giới thiệu phim mà không kể nội dung. Ngay đầu phim, nhân vật chính đuổi em đi đúng lúc gia đình có vẻ cần mọi người ở nhà. Mình thấy anh ta thật tàn nhẫn|The second time through, I noticed where he put the spare key before his brother left. That gesture made the ending feel earned. It also made me wonder how quickly I decide what someone's doing without knowing their reasons|Xem lần hai, mình để ý anh đặt chìa khóa dự phòng ở đâu trước khi em đi. Cử chỉ ấy làm cái kết thuyết phục. Mình cũng tự hỏi mình phán đoán việc người khác làm nhanh thế nào khi chưa biết lý do
44|The first time I read it I finished it on a train and cared mainly about finding out who had committed the crime. Months later my sister asked me why one of the witnesses had lied, and I realised I'd forgotten that part completely|Lần đầu mình đọc hết trên tàu và chủ yếu muốn biết ai gây án. Vài tháng sau chị hỏi vì sao một nhân chứng nói dối thì mình mới biết đã quên hẳn đoạn đó|The clue was a woman answering a different question from the one she'd been asked. I'd read the exchange as small talk the first time. Once I knew the ending, it was fun to see how the author drew my attention elsewhere. These days I often lend the book to people and ask them to tell me where they first grew suspicious|Manh mối là một người phụ nữ trả lời sang câu hỏi khác. Lần đầu mình tưởng đó chỉ là xã giao. Biết cái kết rồi, mình thích xem tác giả dẫn sự chú ý của mình sang chỗ khác ra sao. Giờ mình hay cho bạn mượn sách rồi hỏi họ bắt đầu nghi ngờ ở đoạn nào
45|It was a tiny gallery I walked into while waiting for a friend. The walls were covered in large sheets of paper, with a thin red line running through paintings that otherwise looked unrelated|Đó là phòng tranh nhỏ mình vào trong lúc chờ bạn. Trên tường treo các tờ giấy lớn, với một vệt đỏ chạy qua những bức tranh tưởng như không liên quan|Once I recognised the route, I went back to the first painting and spotted the same corner shop from two angles. Talking to the artist changed how I looked at the work more than reading a label would have done|Khi nhận ra lộ trình, mình quay lại bức đầu và thấy cùng cửa hàng góc phố từ hai phía. Trò chuyện với họa sĩ làm thay đổi cách mình xem tranh nhiều hơn đọc lời chú thích
46|I had brought a sketchbook to a square I usually crossed on my way to work. On that afternoon I had time to sit, so I decided to draw the shadow under the clock tower|Mình mang sổ vẽ tới quảng trường thường đi qua lúc đi làm. Chiều đó có thời gian ngồi lại nên mình vẽ bóng dưới tháp đồng hồ|I left each drawing unfinished when the light shifted and started a new one beside it. Looking at the three together, I could even see when people had moved their chairs into the shade. I prefer that page to the neat drawing I had planned|Mỗi khi ánh sáng đổi mình để bản vẽ dở rồi bắt đầu bản mới bên cạnh. Xem cả ba, mình còn nhận ra lúc mọi người kéo ghế vào bóng râm. Mình thích trang đó hơn bức chỉn chu đã định vẽ
47|I came across it while helping them sort a drawer at home. My mother couldn't remember the date, but she recognised the handwritten price labels in the front window and said it must have been their opening morning|Mình thấy ảnh khi giúp bố mẹ dọn ngăn kéo. Mẹ không nhớ ngày nhưng nhận ra bảng giá viết tay trên cửa kính và bảo chắc đó là buổi khai trương|They had borrowed a ladder to put the sign up and were worried they had broken it before their first customer arrived. My uncle stood across the road with his camera and caught them laughing from relief when they saw it was intact. I like the picture because my parents look tired and pleased at the same time, and I can imagine being there when I look at it|Bố mẹ mượn thang treo biển và lo làm hỏng nó trước khi khách đầu tiên đến. Chú cầm máy đứng bên kia đường và chụp đúng lúc bố mẹ cười nhẹ nhõm vì thấy biển còn nguyên. Mình thích ảnh vì bố mẹ trông vừa mệt vừa vui, nhìn vào có cảm giác mình cũng ở đó
48|The documentary was filmed in winter and made the island look cut off. I kept wondering why people stayed there, and my friend paused it when I said I couldn't imagine going a week without a shop delivery|Phim quay vào mùa đông nên hòn đảo trông như bị cô lập. Mình cứ tự hỏi sao mọi người vẫn ở đó, và bạn tạm dừng khi mình nói không tưởng tượng được một tuần không có hàng từ cửa hàng|She described a neighbour who lent her family a freezer when their own one broke. Suddenly the film made more sense to me. I was hearing how people managed their lives rather than just seeing the bad weather|Bạn kể có hàng xóm cho gia đình mượn tủ đông lúc tủ nhà hỏng. Tự nhiên mình hiểu bộ phim hơn. Mình được nghe người ta xoay xở thế nào chứ trước đó chỉ thấy thời tiết xấu
49|We were at my sister's house on a wet afternoon and had run out of things to do. I started describing all the rules at once, and my nephew kept picking up the pieces without listening|Một chiều mưa ở nhà chị, bọn mình hết trò chơi. Mình kể hết luật một lượt, còn cháu cứ cầm quân lên mà chẳng nghe|With both sets of cards visible, he could see why I saved one for later. In the next round he used the same trick on me. It reminded me that trying one move can teach more than five minutes of instructions|Hai bên ngửa bài thì cháu hiểu vì sao mình giữ một lá cho lượt sau. Ván kế tiếp cháu dùng đúng mẹo đó với mình. Mình nhận ra thử một nước có khi học được nhiều hơn nghe chỉ dẫn năm phút
51|The pictures were for a presentation and their names were just numbers from two different cameras. I'd already renamed about a dozen by hand and had started making mistakes|Ảnh dùng cho bài thuyết trình, tên chỉ là số do hai máy ảnh đặt. Mình đã đổi tên hơn chục tấm bằng tay và bắt đầu nhầm|I tried the shortcut on a spare folder and checked the preview before touching the original. It let me rename a whole selection with the same prefix. I shared the note with the next person who had to prepare slides|Mình thử phím tắt trên thư mục dự phòng rồi xem trước kết quả trước khi đụng bản gốc. Nó cho đổi tên hàng loạt cùng tiền tố. Mình gửi lại ghi chú cho người làm slide đợt sau
52|I'd promised to put the club's photos in order before our next meeting. The job became more complicated when I realised two cameras could give completely different pictures the same name. A small daily task was suddenly a good reason to learn how a program works with files|Mình hứa xếp lại ảnh của câu lạc bộ trước buổi họp tới. Việc khó hơn khi mình nhận ra hai máy ảnh có thể đặt cùng tên cho hai ảnh hoàn toàn khác. Một việc nhỏ thường ngày tự nhiên thành lý do để học cách chương trình xử lý tệp|When I opened the test folder, there were nine pictures instead of ten because one file had replaced another. I made the script check each name and add a number if it was already taken. Once I could account for all ten, I tested the whole collection. The best part was showing the next person in charge how to run it without calling me every time|Mở thư mục thử nghiệm mình thấy chín ảnh thay vì mười vì một tệp đã ghi đè tệp khác. Mình sửa chương trình để kiểm tra tên rồi thêm số nếu tên đã dùng. Khi đủ cả mười ảnh mình mới thử toàn bộ. Mình vui nhất khi chỉ người phụ trách sau cách chạy mà không phải gọi cho mình mỗi lần
53|I needed to print some forms before a meeting, but restarting the printer did nothing. The manual showed a similar symbol, though the steps it suggested didn't fit my model|Mình cần in biểu mẫu trước cuộc họp nhưng khởi động lại máy không có tác dụng. Sách hướng dẫn có biểu tượng tương tự, song các bước không hợp với mẫu máy của mình|The video showed a small cover I had never opened. I switched the machine off, pulled the paper free and printed one test page. I saved the video in case the same error came back|Video chỉ một nắp nhỏ mình chưa từng mở. Mình tắt máy, lấy mẩu giấy ra và in thử một trang. Mình lưu video phòng khi lỗi quay lại
54|I always meant to read on the way to work, but I'd usually arrive with no idea what I'd spent the last half hour looking at. The screen report showed that the habit was taking more time than I realised|Mình luôn định đọc sách trên đường đi làm, nhưng tới nơi thường chẳng nhớ nửa giờ vừa rồi đã xem gì. Báo cáo thời gian màn hình cho thấy thói quen đó tốn nhiều giờ hơn mình tưởng|The first few trips felt oddly long, so I put a paperback in the pocket where I kept my phone. After a week I was looking forward to the bus because I wanted to know what happened next in the book. I still message friends on the way home, but I choose what to do with the time instead of opening an app out of habit|Mấy chuyến đầu dài lạ thường, nên mình nhét sách giấy vào túi hay để điện thoại. Một tuần sau mình mong được lên xe vì muốn biết truyện tiếp ra sao. Mình vẫn nhắn bạn trên đường về nhưng chủ động chọn làm gì thay vì mở ứng dụng theo thói quen
55|I'd missed a friend's birthday dinner after promising to bring the cake. My first text was all about train delays and sounded like I was defending myself instead of apologising|Mình lỡ bữa sinh nhật của bạn sau khi hứa mang bánh. Tin nhắn đầu toàn kể tàu trễ và nghe như đang bào chữa thay vì xin lỗi|In the recording I said I should have called earlier and asked if I could bring the cake over the next morning. Hearing her laugh when she rang back made me realise that the warmth in a voice can matter more than perfect wording|Trong bản thu mình nói lẽ ra nên gọi sớm rồi hỏi sáng sau mang bánh qua được không. Nghe bạn cười lúc gọi lại, mình thấy sự ấm áp trong giọng nói có khi quan trọng hơn câu chữ hoàn hảo
56|I was applying for several jobs that month and checking my inbox on the bus. I finally noticed the message because the company sent a reminder asking whether I was still interested|Tháng đó mình nộp nhiều hồ sơ và thường xem thư trên xe buýt. Cuối cùng mình để ý vì công ty gửi thư nhắc hỏi mình còn quan tâm không|I moved the old messages into the folder and marked any reply with a deadline. After a week I could open my inbox without scanning every promotion. I use the same approach for bookings now|Mình chuyển thư cũ vào thư mục rồi đánh dấu thư nào có hạn. Một tuần sau mình mở hộp thư mà khỏi lướt từng quảng cáo. Giờ mình làm tương tự với thư đặt chỗ
57|We normally sent photographs to my grandmother, but she rarely replied because typing on the little screen took her a long time. I set the phone beside the chopping board so she could watch my hands|Bọn mình thường gửi ảnh cho bà nhưng bà ít trả lời vì gõ trên màn hình nhỏ mất lâu. Mình đặt điện thoại cạnh thớt để bà nhìn được tay mình|She made the folds with a tea towel on her side of the call, and I copied them until mine stayed shut. When we lifted the lid later, I showed her the finished dumplings. It felt much more like cooking together than sending a photograph afterwards|Bà gấp một chiếc khăn ở đầu kia cuộc gọi, mình bắt chước đến khi bánh khép lại được. Lúc mở nắp nồi mình cho bà xem bánh chín. Cảm giác giống nấu cùng nhau hơn hẳn gửi ảnh sau đó
58|I was about to forward the clip because I knew colleagues were planning to drive in that evening. Then I noticed a shop sign in the video that I remembered being replaced a couple of years earlier|Mình định gửi tiếp vì biết đồng nghiệp sắp lái xe qua đó tối hôm ấy. Rồi mình thấy biển một cửa hàng trong video mà mình nhớ đã được thay vài năm trước|The original report was about a different storm. I posted its date in our group chat and linked to the current transport updates, so people could make a decision based on what was happening that day. The experience made me slower to share dramatic clips, especially when an old video could easily pass for something filmed yesterday|Bản tin gốc nói về một cơn bão khác. Mình ghi ngày của nó trong nhóm và gửi cập nhật giao thông hiện tại để mọi người quyết định dựa trên tình hình hôm đó. Từ đó mình dè dặt hơn khi chia sẻ clip giật gân, nhất là video cũ có thể bị tưởng mới quay hôm qua
59|I'd set a budget and wanted a bag that could protect my laptop without being too bulky on the train. Both listings showed the same dimensions, but neither said how wide the laptop pocket was|Mình đặt ngân sách và muốn túi bảo vệ laptop mà không quá cồng kềnh trên tàu. Hai trang bán cùng ghi kích thước như nhau nhưng không ghi ngăn laptop rộng bao nhiêu|One buyer had put a ruler across the pocket in a review photo. That was more useful than the photos from the manufacturer. The bag I chose lasted several years, and now I look for that sort of detail before deciding|Một người mua đặt thước ngang ngăn túi trong ảnh đánh giá. Ảnh đó hữu ích hơn hình của hãng. Túi mình chọn dùng được nhiều năm, giờ trước khi mua mình hay tìm chi tiết kiểu đó
60|My aunt used to make it on Sundays, and I'd always assumed the broth was the easy part. When I tried to cook it alone, it tasted salty before the noodles were even ready|Dì hay nấu món đó vào Chủ nhật và mình cứ tưởng nước dùng là phần dễ. Lúc tự nấu thử, nước đã mặn khi mì còn chưa xong|She gave me a clean spoon and made me taste the broth after each addition. Once I stopped adding things by eye, I could tell when it needed a little more time rather than more seasoning. I wrote down the order of the steps that afternoon, and the recipe is still the first one I turn to when I want to feed a group|Dì đưa mình thìa sạch và bảo nếm sau mỗi lần nêm. Khi thôi nêm ước chừng, mình nhận ra lúc nào chỉ cần đun thêm thay vì thêm gia vị. Chiều đó mình ghi thứ tự các bước, và giờ mỗi khi nấu cho đông người mình vẫn nghĩ đến công thức đó đầu tiên
61|He normally ate cereal, but that morning he couldn't sit down without missing the bus. I wanted him to have something warm that he could hold without spilling it over his notes|Em thường ăn ngũ cốc nhưng sáng đó ngồi xuống là trễ xe. Mình muốn em có món nóng cầm được mà không đổ lên vở ôn|I folded the paper around the bread so he could peel it back a little at a time. He sent me a photo of the empty wrapper from outside the exam room. I was glad one small problem had been taken care of|Mình gập giấy quanh bánh để em bóc dần khi ăn. Em gửi ảnh vỏ giấy rỗng từ ngoài phòng thi. Mình vui vì giúp em bớt được một việc phải lo
62|I was visiting a town with a friend and we'd walked past several busy cafés before finding a table. There were no pictures or prices on the menu, so we had no idea what most people were ordering|Mình đi chơi thị trấn cùng bạn, đi qua mấy quán đông mới tìm được bàn. Thực đơn không ảnh, không giá nên chẳng biết mọi người gọi món gì|The family pointed to a blackboard and told us how to ask for the same dish. It was served with bread toasted at the counter. We went back the next day, and this time we ordered it without any help|Gia đình bàn bên chỉ bảng đen và bày cách gọi món đó. Súp ăn với bánh mì nướng ở quầy. Hôm sau bọn mình quay lại và tự gọi được
63|A friend had taken me there after work because the market stayed open later than the shops in town. I could smell something toasting before we reached the stall, and I stopped to see what the cook was doing|Bạn dẫn mình tới sau giờ làm vì chợ mở muộn hơn cửa hàng trong phố. Chưa tới quầy mình đã ngửi mùi đồ nướng nên dừng xem người bán làm gì|She lifted each little cake out with a metal spoon and served it while the plate was still warm. I nearly burnt my fingers because I picked one up straight away. The flavour was milder than I'd expected, which made the textures stand out. I went back later that evening to buy another portion for my friend and me to share|Cô dùng thìa kim loại nhấc từng cái bánh nhỏ và đưa ra khi đĩa còn ấm. Mình cầm ngay nên suýt bỏng tay. Vị nhẹ hơn mình tưởng nên thấy rõ cả độ giòn và mềm. Tối đó mình quay lại mua thêm một phần để chia với bạn
64|I'd been blaming the beans because I used the same method every day without thinking about it. A friend tasted a cup and asked whether I had ever tried grinding the coffee less finely|Mình cứ đổ tại hạt vì ngày nào cũng pha một cách theo thói quen. Một người bạn nếm rồi hỏi mình từng thử xay thô hơn chưa|I made two small cups from the same bag and tasted them side by side. The finer coffee seemed harsh, but the coarser one had a taste I hadn't noticed before. Now I change one thing at a time when a cup tastes wrong|Mình pha hai tách nhỏ từ cùng túi hạt và nếm cạnh nhau. Tách xay mịn gắt hơn, còn tách xay thô có vị mình chưa để ý. Giờ pha chưa ngon mình chỉ đổi một yếu tố mỗi lần
65|We had been sharing the flat for nearly a month and knew each other's schedules better than our names. One evening it was raining and we both ended up in the kitchen at the same time|Bọn mình ở chung gần một tháng và biết giờ giấc của nhau rõ hơn tên. Một tối trời mưa, cả hai tình cờ vào bếp cùng lúc|The smell reminded her of her grandmother, and she showed me a picture of the town where she'd grown up. We didn't suddenly become close friends, but after that evening it felt normal to knock on her door and ask if she wanted tea|Mùi trà làm bạn nhớ bà và bạn cho xem ảnh thị trấn nơi mình lớn lên. Bọn mình không thân ngay nhưng từ tối đó việc gõ cửa rủ nhau uống trà trở nên tự nhiên
66|I stopped at the stall on the way home from a day out. The farmer had put the smaller peaches in a separate basket because people kept reaching for the largest ones|Mình ghé quầy trên đường về sau một ngày đi chơi. Bác nông dân xếp đào nhỏ vào giỏ riêng vì khách cứ chọn quả to nhất|He explained that the small ones were from the trees at the top of the slope. I brought them home and cut them up for my guests. They were gone before anybody touched the fruit I'd bought at the supermarket|Bác kể đào nhỏ hái từ cây trên đỉnh dốc. Mình mang về cắt cho khách. Cả giỏ hết trước khi có ai đụng trái cây mình mua ở siêu thị
67|I was trying to copy a loaf I'd eaten at a friend's house. The recipe said the dough would rise in an hour, but after lunch I checked the bowl and nothing seemed to have happened|Mình thử làm lại ổ bánh từng ăn ở nhà bạn. Công thức bảo một giờ bột sẽ nở, nhưng sau bữa trưa nhìn vào bát chẳng thấy gì thay đổi|I marked the height with a piece of tape so I wouldn't keep lifting the cover. When I came back, it was clearly higher. The first slice was a little uneven, but seeing the dough change taught me more than the timings in the recipe|Mình đánh dấu độ cao bằng băng dính để khỏi mở khăn liên tục. Lúc quay lại thì bột nở rõ. Lát đầu hơi méo nhưng nhìn bột đổi giúp mình hiểu hơn chỉ đọc thời gian trong công thức
68|We were travelling with children, and I'd noticed that the station shop charged more for a tiny packet than we paid for a whole bag at home. I wanted food that was easy to divide on the train|Bọn mình đi cùng trẻ con, và mình thấy gói nhỏ ở ga đắt hơn cả túi to mua ở nhà. Mình muốn mang đồ dễ chia trên tàu|I packed the jars in a bag beside our seats instead of putting everything up on the luggage rack. When the train stopped outside a station for an hour, the children offered some to another family. Having something to share made the delay easier|Mình để lọ trong túi cạnh ghế thay vì nhét hết lên giá hành lý. Tàu dừng ngoài ga một giờ, bọn trẻ mời gia đình khác ăn cùng. Có món để chia giúp thời gian chờ dễ chịu hơn
69|The six of us hadn't been in the same room since before two cousins moved abroad. My grandparents set the table the way they used to, with a small bowl in front of every seat and the big dishes in the middle|Sáu anh chị em chưa ngồi cùng kể từ trước khi hai người đi nước ngoài. Ông bà bày bàn như trước, mỗi chỗ một bát nhỏ và đĩa to ở giữa|My cousin remembered helping our grandfather carry a cake through a storm, but I'd only remembered eating it. We asked him what really happened and he told us how the bakery had stayed open just for him. I started taking notes on my phone between courses, and I now ask a different relative to send me a story every month|Em họ nhớ lúc giúp ông mang bánh qua cơn mưa, còn mình chỉ nhớ lúc ăn. Bọn mình hỏi thì ông kể tiệm bánh hôm đó chờ riêng ông. Mình bắt đầu ghi lại giữa các món, và giờ mỗi tháng lại nhờ một người thân gửi một câu chuyện
71|It was just after a busy project and my first plan had been to fly somewhere. That would have meant spending most of my day getting to the airport, so I picked somewhere I could reach on a local bus|Vừa xong dự án bận, ban đầu mình định bay đi đâu đó. Nhưng như vậy phần lớn ngày dành cho việc ra sân bay, nên mình chọn chỗ tới được bằng xe buýt địa phương|I ate breakfast outside without looking at the time and walked round the lake before heading home. The short break felt restful because there was little to organise. It changed what I looked for when I only had a day off|Mình ăn sáng ngoài trời không xem giờ rồi đi quanh hồ trước khi về. Nghỉ ngắn mà thư thái vì chẳng cần sắp xếp nhiều. Từ đó khi chỉ nghỉ được một ngày mình chọn khác đi
72|It was my first interview in months and I had left what I thought was plenty of time. The driver told us that the replacement bus would take at least half an hour, so I had to decide whether to wait|Đó là buổi phỏng vấn đầu sau nhiều tháng và mình tưởng đã chừa nhiều thời gian. Tài xế báo xe thay thế ít nhất nửa giờ mới tới nên mình phải quyết định có chờ không|I sent the receptionist a quick message before running to the station. On the train I used the time to check the address and calm down. I arrived just before my name was called, though my shoes were wet from the shortcut. After that I always checked a second route before an important appointment|Mình nhắn nhanh cho lễ tân trước khi chạy tới ga. Trên tàu mình xem lại địa chỉ và trấn tĩnh. Mình tới ngay trước lúc gọi tên dù giày ướt vì đi đường tắt. Sau đó hễ có hẹn quan trọng mình luôn xem một tuyến dự phòng
73|I had booked late for an early train to visit my aunt, so I was seated by the aisle. Once we passed the city, I could see a thin stretch of blue whenever the person beside me moved|Mình đặt muộn chuyến tàu sớm đi thăm dì nên ngồi sát lối đi. Ra khỏi thành phố, lúc người bên cạnh nhích đi mình thấy một dải xanh qua cửa sổ|The dining carriage was almost empty, and I chose a seat facing the water. I could watch fishing boats pass between the headlands while eating my toast. Now I check whether that route has a dining carriage before I book|Toa ăn gần như trống và mình chọn chỗ nhìn ra nước. Mình vừa ăn bánh mì vừa xem tàu cá qua các mũi đất. Giờ đặt vé tuyến đó mình xem trước có toa ăn không
74|At first I kept looking down at my feet because I wanted to know exactly when to pedal. Every time I did that, the bike drifted towards the fence and my father had to catch it|Ban đầu mình cứ nhìn chân vì muốn biết chính xác lúc nào đạp. Cứ làm vậy là xe trôi về hàng rào và bố phải giữ lại|He told me to pick a point ahead and go towards it. Once I could reach the painted line without putting a foot down, he moved the target a little farther away. I remember the first time I turned round and saw him standing at the other end of the playground. The decision to keep my head up made a bigger difference than pedalling harder|Bố bảo mình chọn một điểm phía trước rồi chạy tới đó. Khi tới vạch sơn mà không chống chân, bố chọn điểm xa hơn chút. Mình nhớ lần đầu quay lại thấy bố đứng ở đầu sân bên kia. Ngẩng đầu lên có ích hơn nhiều so với đạp mạnh hơn
75|I had a meeting in the city and normally drove to my local station. Earlier that week I'd spent so long looking for a space that I missed the train I wanted|Mình có cuộc họp trong thành phố và thường lái xe đến ga gần nhà. Đầu tuần đó mình tìm chỗ đỗ lâu đến mức lỡ chuyến định đi|I timed the walk to see whether I could do it regularly. The route through the park had only one road to cross. It wasn't much farther than the walk from the car park, and now I usually leave the car at home|Mình bấm giờ xem có đi thường xuyên được không. Qua công viên chỉ có một đường phải băng qua. Quãng đi không xa hơn nhiều so với từ bãi đỗ nên giờ mình thường để xe ở nhà
76|We'd been driving for several hours and everybody was ready for a break. The diversion signs pointed back the way we'd come, but a passenger spotted a café just off the road|Bọn mình đã đi mấy giờ và ai cũng muốn nghỉ. Biển chuyển hướng chỉ quay lại lối vừa đi, nhưng một bạn nhìn thấy quán cà phê sát đường|The potter offered to fire the cups and post them to us. I still use mine and remember that little stop more clearly than the hotel we were originally in such a rush to reach|Người thợ gốm đề nghị nung cốc rồi gửi bưu điện. Mình vẫn dùng cốc đó và nhớ chỗ dừng nhỏ ấy rõ hơn khách sạn mà lúc đầu cả nhóm vội đến
77|I'd been taking pictures all afternoon and hadn't brought a charger. Without the screen I couldn't tell which of the narrow streets led out of the old town, but there was a map by a museum door|Mình chụp ảnh cả chiều mà không mang sạc. Không có màn hình mình không biết ngõ hẹp nào dẫn ra phố cổ, nhưng cạnh cửa bảo tàng có bản đồ|I turned the map until the river was on the same side as the real river. Then I followed the bridges one by one. The walk took twenty minutes, and I remembered the route the next day without needing a map at all|Mình xoay bản đồ cho sông ở cùng phía với sông thật rồi lần từng cây cầu. Đi mất hai mươi phút và hôm sau mình nhớ đường mà không cần bản đồ
78|My first flight had landed late and the information screen said I had twelve minutes to get across the airport. I hadn't realised there was a shuttle and was about to join the wrong queue|Chuyến đầu hạ cánh trễ, màn hình báo mình còn mười hai phút sang phía bên kia sân bay. Mình không biết có xe trung chuyển và suýt vào nhầm hàng|The member of staff showed me a shorter route from the shuttle stop. I was the last passenger aboard and I took a moment before I could speak. I allow much longer for connections now|Nhân viên chỉ lối ngắn hơn từ điểm dừng xe. Mình là người cuối cùng lên máy bay và mất một lúc mới nói được. Giờ mình chừa nhiều thời gian nối chuyến hơn
79|I was travelling with my aunt and we had gone to the harbour before breakfast. Later we came across a workshop where a woman was painting model boats by hand, with the real harbour visible through the door|Mình đi cùng dì và ra cảng trước bữa sáng. Sau đó hai dì cháu gặp một xưởng có cô đang vẽ thuyền mô hình bằng tay, từ cửa nhìn ra được bến cảng thật|The woman explained that each fishing family had once used a particular set of colours so they could spot their own boat coming in. She showed me the model with the same green stripe I'd photographed that morning. I wrapped it in a spare shirt for the journey home. Whenever I look at it now I remember that little workshop as clearly as the harbour|Cô kể mỗi nhà làm nghề cá từng dùng một bộ màu riêng để nhận ra thuyền mình cập bến. Cô cho xem mẫu có sọc xanh giống chiếc mình chụp sáng đó. Mình bọc thuyền trong áo dự phòng để mang về. Giờ mỗi lần nhìn nó mình nhớ xưởng nhỏ rõ như chính bến cảng
80|I'd just arrived in a small town and needed to get to the station before the last local train left. My map showed the tracks but I couldn't find an entrance from the street I was on|Mình vừa đến thị trấn nhỏ và cần vào ga trước khi chuyến tàu cuối rời đi. Bản đồ thấy đường ray nhưng mình không tìm được lối vào từ con phố đang đứng|I missed most of the shopkeeper's reply, but I knew the word for right and copied her gesture. I was relieved my question had made sense. After that I tried short conversations before reaching for my phone|Mình không hiểu phần lớn câu trả lời, nhưng biết từ chỉ bên phải và làm theo cử chỉ của cô. Mình nhẹ nhõm vì cô hiểu câu hỏi. Từ đó mình thử nói vài câu trước khi rút điện thoại
81|He had shown me a ticket for a bus that stopped on the other side of the station. I'd had trouble finding that stop myself, because the signs inside the station pointed visitors towards the main road|Anh cho mình xem vé xe dừng ở phía bên kia nhà ga. Mình từng khó tìm chỗ đó vì biển trong ga hướng khách ra đường chính|At first I tried to explain every street name, and he looked even more confused. I changed to landmarks he could see and asked him to show me where he'd cross the road. When the bus came round the corner, he held the ticket up to check with the driver. I was pleased that my English had been clear enough to help him get where he needed to go|Ban đầu mình kể hết tên phố làm anh càng rối. Mình chuyển sang những mốc anh nhìn thấy và nhờ anh chỉ chỗ sẽ qua đường. Khi xe vòng tới, anh giơ vé kiểm tra với tài xế. Mình vui vì dùng tiếng Anh đủ rõ để giúp anh tới đúng nơi
82|I became aware of it during a speaking lesson when my partner wrote down ice even though I was talking about food. I could hear the difference in the teacher's voice, but not in my own recording|Mình nhận ra trong giờ nói khi bạn viết ice dù mình đang nói tới đồ ăn. Mình nghe được sự khác biệt ở giọng giáo viên nhưng không nghe ra trong bản thu của mình|I slowed each word down until I could feel where my tongue moved. Then I practised it in short phrases at my usual speed. Getting the words across in conversation mattered more to me than sounding exactly like the example|Mình nói chậm từng từ tới khi cảm nhận được lưỡi chuyển thế nào. Rồi mình luyện với cụm ngắn ở tốc độ thường. Để người ta hiểu lúc trò chuyện quan trọng hơn với mình là phát âm giống hệt mẫu
83|I'd learnt a lot of textbook English, but I felt awkward using it in ordinary situations. At work I noticed that the same colleague could make quite a firm request sound friendly|Mình học nhiều tiếng Anh sách vở nhưng thấy gượng khi dùng trong tình huống thường ngày. Đi làm mình để ý một đồng nghiệp có thể yêu cầu khá dứt khoát mà vẫn thân thiện|I listened to the way she paused after the request and left room for the other person to answer. I tried it myself on a crowded train and got a smile. The expression was useful because I could adapt it to many situations|Mình nghe cách chị dừng sau lời nhờ và chờ người kia đáp. Mình thử trên tàu đông và người kia mỉm cười. Cụm đó hữu ích vì mình thay đổi được cho nhiều tình huống
84|I'd picked the episode because I liked the subject, but I almost turned it off when the guest started using expressions I'd never heard. I was listening on the bus and couldn't keep stopping to look things up|Mình chọn tập vì thích đề tài nhưng suýt tắt khi khách dùng cách nói mình chưa nghe. Đang ngồi xe buýt nên mình không thể liên tục dừng để tra|Seeing a few phrases written down helped me hear where one word ended and the next began. I replayed a minute without looking and could follow much more of it. I now give unfamiliar voices longer before switching episodes|Thấy vài cụm được viết ra giúp mình nghe được ranh giới giữa các từ. Mình nghe lại một phút không nhìn và theo được nhiều hơn. Giờ gặp giọng lạ mình kiên nhẫn nghe lâu hơn trước khi đổi tập
85|I'd been putting off telling him because the job meant working in a different part of town. When I mentioned it over dinner he went quiet, which I took as a sign that he disapproved|Mình trì hoãn kể với bố vì công việc ở một đầu khác của thành phố. Khi mình nhắc tới lúc ăn tối, bố im lặng, mình tưởng bố không đồng tình|He said he'd once spent two hours a day on the same road and didn't want me to do that. We looked at the rail route together and he was much happier. It was a reminder to ask what people mean before guessing|Bố kể từng mất hai giờ mỗi ngày trên đường đó và không muốn mình như vậy. Bố con cùng xem tuyến tàu thì bố yên tâm hơn. Mình nhớ ra nên hỏi người khác muốn nói gì trước khi tự đoán
86|I was looking after my cousins on a rainy afternoon and had promised their parents we'd settle down before dinner. Nobody could sit through my first two pages, and one child kept interrupting to ask about the pictures|Một chiều mưa mình trông các em họ và hứa với bố mẹ các em cả nhóm sẽ yên trước bữa tối. Chẳng ai ngồi nghe hết hai trang đầu, một em cứ hỏi về tranh|I let each child choose an animal and paused whenever it appeared. They started reminding each other whose turn it was. We finished the book, then told the story again without it, and the children supplied most of the details themselves|Mình cho mỗi em chọn một con vật và dừng khi nó xuất hiện. Các em tự nhắc nhau đến lượt ai. Đọc xong cả nhóm kể lại không cần sách, và các em nhớ hầu hết chi tiết
87|I was waiting for the train just before a morning presentation. I'd been trying to remember whole sentences from my slides, and each time I forgot one line I lost track of the rest|Mình đợi tàu ngay trước buổi thuyết trình sáng. Mình cố nhớ nguyên câu trong slide, cứ quên một câu là mất mạch phần còn lại|I drew three boxes showing the problem, the change we'd made and what happened next. By the time I stood up, I could picture the boxes in order. It helped me trust a few prompts more than a script|Mình vẽ ba ô cho vấn đề, thay đổi đã làm và kết quả. Đến lúc đứng lên mình hình dung được thứ tự ba ô. Từ đó mình tin vài từ gợi ý hơn kịch bản nguyên văn
88|My first talk was about a place I'd visited and I knew the material well. The problem was that I spoke so quickly in the opening that by the second sentence I couldn't remember how I wanted to introduce the story|Bài nói đầu kể về một nơi mình từng đến và mình biết rõ nội dung. Vấn đề là mở đầu nói nhanh quá nên tới câu hai mình đã quên định dẫn câu chuyện thế nào|My friend suggested starting with one image of the place, then pausing long enough to look at the audience. I tried that at the next meeting and noticed three people looking up before I carried on. Over the next few months I began leaving small gaps between ideas. It gave listeners time to follow me and gave me time to think about the next point|Bạn gợi ý bắt đầu bằng một hình ảnh về nơi đó rồi dừng đủ lâu để nhìn người nghe. Buổi sau mình thử và thấy ba người ngẩng lên trước khi mình nói tiếp. Vài tháng sau mình tập chừa khoảng nghỉ giữa các ý. Người nghe theo kịp còn mình có thời gian nghĩ ý tiếp
89|One job sounded impressive because it had a formal title, but I hadn't asked much about the work. The other was on a smaller team and I knew there would be a lot more contact with customers|Một công việc nghe oai vì chức danh trang trọng nhưng mình chưa hỏi kỹ việc làm. Việc kia ở nhóm nhỏ hơn và mình biết sẽ tiếp xúc khách nhiều hơn|As I described the two days, I realised I could talk through an entire week in the smaller team but had no idea what I'd be doing in the other office. I went back and asked both managers for more detail before I chose. The advice stayed with me because she helped me work through the choice without telling me which job I ought to take|Khi mô tả hai ngày mình nhận ra mình hình dung được cả tuần ở nhóm nhỏ nhưng chẳng biết làm gì ở văn phòng kia. Mình quay lại hỏi hai quản lý kỹ hơn trước khi chọn. Mình nhớ lời khuyên vì chị giúp mình suy xét mà không bảo phải nhận việc nào
90|We had printed signs for events on the playing field and invited parents to come along. The evening forecast said heavy rain would start just as the first race began, so I needed to find somewhere dry|Bọn mình đã in biển cho các trò ở sân và mời phụ huynh đến. Dự báo tối nói mưa lớn đúng giờ cuộc đua đầu nên mình cần tìm nơi khô|We could only fit half the original activities into the hall. I asked the teachers which games could run in small groups and told families where to go. It took a few calls that evening, but nobody had to turn up in the rain and wait|Nhà thi đấu chỉ đủ cho nửa số trò ban đầu. Mình hỏi giáo viên trò nào tổ chức được theo nhóm nhỏ rồi báo gia đình đến đâu. Tối đó gọi vài cuộc nhưng không ai phải đến chờ ngoài mưa
91|I'd come out of the exam with everybody comparing answers, and I didn't want to join in. I walked through the library gardens and kept going until the traffic faded behind the trees|Mình ra khỏi phòng thi thấy ai cũng so đáp án và không muốn tham gia. Mình đi qua vườn thư viện tới khi tiếng xe nhỏ dần sau hàng cây|There was a bench just far enough back that I could see the ducks without disturbing them. A gardener was working on the other side of the pond, and for a while the only other sound was water running through a small pipe. I stayed until the light changed. It was the first time that day I'd felt I didn't have to do anything in a hurry|Có ghế đủ xa để mình thấy vịt mà không làm chúng động. Người làm vườn ở bên kia ao và một lúc chỉ còn tiếng nước qua ống nhỏ. Mình ngồi tới khi ánh sáng đổi. Đó là lần đầu trong ngày mình thấy không cần làm gì vội
92|I wanted something cheerful to look at while making breakfast, but the first pots I bought never did much. The gardener asked me to note which parts of the balcony actually got daylight|Mình muốn có gì vui mắt lúc ăn sáng nhưng mấy chậu đầu không lớn mấy. Người làm vườn bảo mình ghi lại chỗ nào ban công thực sự có ánh sáng|I moved the pots as far forward as the railing allowed and turned them when one side began growing faster. By early summer I could see the pink flowers from the street. That felt better than buying a lot of plants at once|Mình đẩy chậu sát lan can và xoay khi một bên lớn nhanh hơn. Đầu hè từ dưới phố nhìn lên đã thấy hoa hồng phấn. Cảm giác đáng công hơn mua nhiều cây một lúc
93|I only needed a few leaves when I cooked, but shops sold mint in bunches. I had an old teapot with a chipped lid, so I put a small plant inside and set it near the kitchen window|Mình chỉ cần vài lá lúc nấu nhưng cửa hàng bán bạc hà theo bó. Mình có ấm trà cũ mẻ nắp nên trồng cây nhỏ trong đó và đặt cạnh cửa sổ bếp|The first new leaves were tiny and I waited a week before using them in a drink. The plant kept growing with very little attention. These days I keep a few pots nearby so I don't have to throw the rest of a bunch away|Lá mới đầu bé xíu và mình chờ một tuần mới hái pha nước. Cây vẫn lớn dù ít chăm. Giờ mình để vài chậu gần bếp, khỏi phải vứt phần còn lại của cả bó
94|It was early enough that the path was still wet. We had been talking loudly, but my cousin touched my arm and pointed to a movement between two trees. The animal could have crossed in a second, yet it stopped|Lúc đó còn sớm nên đường vẫn ướt. Bọn mình đang nói lớn thì anh họ chạm tay rồi chỉ chỗ có vật động giữa hai thân cây. Con vật có thể băng qua rất nhanh nhưng lại dừng|I could see it shift its weight before it took another step. Neither of us reached for a phone because we didn't want to make a sound. Once it had gone, it took a moment for us to start talking again. I'd seen deer in parks before, but being that close to one on an ordinary walk was a different experience|Mình thấy nó dồn trọng lượng trước khi bước tiếp. Hai đứa không lấy điện thoại vì không muốn gây tiếng động. Nó đi rồi cả hai còn đứng một lúc mới nói lại. Mình từng thấy hươu trong công viên, nhưng gặp gần thế trong một chuyến đi bộ bình thường là trải nghiệm khác hẳn
95|My neighbour had left me a list of feeding times while she was away for the weekend. I could hear the cat moving in the living room, but every attempt to call it made it retreat farther under the sofa|Hàng xóm để danh sách giờ cho ăn lúc đi vắng cuối tuần. Mình nghe mèo đi trong phòng khách nhưng cứ gọi là nó lùi sâu hơn dưới ghế|I put the food down, sat where it could see me and left it to choose when to come out. By the second visit it was waiting by the kitchen. I felt I'd earned its trust by giving it a bit of space|Mình đặt thức ăn xuống, ngồi chỗ nó nhìn thấy và để nó tự quyết định khi nào ra. Lần ghé thứ hai nó đã đợi ở bếp. Mình thấy nhờ cho nó chút không gian mà được nó tin
96|I'd gone down before breakfast expecting the beach to be quiet. There was a line of rubbish where the tide had stopped, and some local walkers were collecting it with bags they'd brought from home|Mình xuống trước bữa sáng, tưởng bãi biển yên ắng. Có một vệt rác ở chỗ nước triều dừng và mấy người địa phương đang nhặt bằng túi mang từ nhà|Some of the bottles were trapped under branches, which made me realise how much rubbish a storm could leave behind. A café owner brought us water after we finished. I was glad I'd stayed instead of just walking past|Có chai kẹt dưới cành cây làm mình hiểu bão có thể để lại bao nhiêu rác. Xong việc chủ quán mang nước ra cho cả nhóm. Mình vui vì đã ở lại giúp
97|I had managed the lower path easily, which is why the final steep section caught me out. A friend offered to turn back with me, but I wanted to see how far I could get without rushing|Mình đi đoạn thấp khá dễ nên bất ngờ khi tới dốc cuối. Bạn bảo có thể quay lại cùng mình, nhưng mình muốn xem đi được đến đâu nếu không vội|The gaps between markers were manageable once I stopped looking up at the whole climb. At the top we could see the route winding through the cloud. What stayed with me was how much easier the challenge felt in small stages|Đoạn giữa các cột mốc vừa sức khi mình thôi nhìn cả con dốc. Lên đỉnh thấy đường uốn qua mây. Điều mình nhớ là chia thử thách thành từng chặng khiến nó dễ hơn rất nhiều
98|I started noticing how many jars I was throwing out while making dinner at home most evenings. Some were almost the same size as the containers I'd been looking at buying|Mình bắt đầu để ý số lọ hay vứt khi hầu như tối nào cũng tự nấu. Một số gần đúng cỡ hộp mình định mua|I initially kept everything and ended up with a cupboard full of empty glass. Then I chose a few sizes I actually used and gave the rest to a friend who made jam. It was satisfying to finish a bag of rice without needing another container. I think the habit lasted because it made the cupboard easier to use as well as cutting down on rubbish|Ban đầu mình giữ hết và có cả tủ thủy tinh rỗng. Sau đó mình chọn vài cỡ dùng thật rồi cho bạn hay làm mứt chỗ còn lại. Dùng hết túi gạo mà không cần thêm hộp mới thấy khá vui. Mình nghĩ giữ được thói quen vì nó giúp tủ dễ dùng hơn và giảm rác
99|My friend had read about a meteor shower that was due that evening. We looked from the pavement first, but even familiar stars were hard to see above the lamps|Bạn đọc thấy tối đó có mưa sao băng. Hai đứa thử nhìn từ vỉa hè trước nhưng ngay cả những ngôi sao quen cũng khó thấy qua đèn đường|It took our eyes several minutes to adjust once we reached the field. We lay on our backs and waited. The first streak was so quick that we both asked whether the other had seen it, and then another went straight across our view|Mắt phải mất vài phút làm quen khi tới cánh đồng. Hai đứa nằm ngửa chờ. Vệt đầu nhanh đến mức cả hai đều hỏi người kia thấy chưa, rồi một vệt nữa vụt ngang tầm nhìn
100|I had mentioned once that I used to buy the same pastry on the way to school. That Monday I was worried about a deadline and had skipped breakfast, so I was surprised to find the paper bag waiting by my keyboard|Có lần mình kể hồi đi học hay mua loại bánh đó. Sáng thứ Hai mình lo hạn công việc và bỏ bữa sáng nên bất ngờ thấy túi giấy chờ cạnh bàn phím|The note just said she'd passed the bakery and remembered what I'd told her. We ate together before the rest of the office arrived. I think it cheered me up for the whole morning because somebody had noticed a small thing about me and remembered it without being asked|Tờ giấy chỉ nói chị đi qua tiệm bánh và nhớ chuyện mình kể. Bọn mình ăn cùng nhau trước khi đồng nghiệp khác tới. Mình vui cả sáng vì có người để ý điều nhỏ về mình và nhớ dù chẳng ai nhắc
101|I'd spent several evenings asking friends which offer I should take. Every new conversation added another opinion, so I went to the library alone and wrote down the parts of my current week I didn't want to lose|Mình dành mấy tối hỏi bạn nên nhận việc nào. Mỗi cuộc nói chuyện thêm một ý kiến, nên mình ra thư viện một mình và ghi những điều trong tuần hiện tại không muốn mất|The list made it clear that evenings with my family mattered more to me than the higher salary. I called the employer the next day. It was still a hard decision, but I could explain it without running through everybody else's reasons|Danh sách cho thấy buổi tối bên gia đình quan trọng hơn lương cao với mình. Hôm sau mình gọi công ty. Quyết định vẫn khó, nhưng mình giải thích được bằng lý do của chính mình
102|It happened on my first morning in a shared office. I had walked to the kitchen and back several times, introducing myself to different people, and didn't realise the same group had changed seats|Đó là buổi sáng đầu ở văn phòng làm chung. Mình đi qua bếp mấy lần, giới thiệu với từng người, không nhận ra cùng nhóm đã đổi chỗ|As soon as someone pointed it out, I could feel myself going red. The joke gave us all something to laugh about and another person admitted he'd just done the same thing. It made the atmosphere friendlier for the rest of the morning|Có người nhắc là mình đỏ mặt ngay. Câu đùa cho cả nhóm dịp cười và một người khác thú nhận cũng vừa làm y vậy. Không khí thân thiện hơn suốt buổi sáng
103|I had missed the turning point in the test and ended up too far from the kerb. With my previous instructor I used to panic after the first mistake and wait for him to tell me exactly what to do|Trong buổi thi mình đánh lái sai điểm và đỗ quá xa lề. Với người hướng dẫn trước, mình hay hoảng sau lỗi đầu tiên rồi chờ thầy bảo phải làm gì|This instructor asked what I could see in the mirror before telling me whether to turn. By the end of the lesson I could recognise when I had started at the wrong angle and correct it by myself. I remember his patience because he gave me time to notice what had gone wrong. On the next test I parked slowly and felt in control|Thầy này hỏi mình thấy gì trong gương rồi mới nói có nên đánh lái không. Cuối buổi mình đã nhận ra khi nào bắt đầu sai góc và tự sửa được. Mình nhớ sự kiên nhẫn của thầy vì thầy cho thời gian nhận ra sai ở đâu. Lần thi sau mình đỗ từ tốn và thấy làm chủ được xe
104|We were looking at school photographs over lunch, and both of us recognised the field from the same sports day. Each of us was convinced the other had been just behind at the finish|Bọn mình xem ảnh trường lúc ăn trưa và đều nhận ra sân của cùng ngày hội thể thao. Hai đứa đều chắc người kia về ngay sau mình|The newsletter listed us second and third, which explained why we had remembered only each other. We sent the winner a picture of the results. She remembered being terrified before the race, a detail that neither of us had noticed|Bản tin ghi hai đứa hạng nhì và ba nên dễ hiểu vì sao chỉ nhớ nhau. Bọn mình gửi ảnh kết quả cho bạn thắng. Bạn ấy nhớ trước lúc chạy đã sợ cứng người, chi tiết cả hai đứa không nhận ra
105|The organiser first asked me to introduce everyone, which sounded impossible. I offered to do just one introduction so I could practise it without spending a whole evening feeling nervous|Ban tổ chức ban đầu nhờ mình giới thiệu tất cả, nghe quá sức. Mình xin giới thiệu một người để tập mà không phải hồi hộp cả buổi|I wrote the guest's name and one fact on a small card. Once I looked up and saw people listening, I added a line of my own. Volunteering again felt like a chance to build on something I had actually managed to do|Mình ghi tên và một thông tin về khách lên tấm thẻ. Khi ngẩng lên thấy mọi người nghe, mình thêm một câu của mình. Xung phong lần nữa là dịp phát triển từ điều mình thật sự đã làm được
106|I knew several expressions on paper, but in the test I spent so long looking for the right one that I stopped halfway through an answer. I needed a habit that fitted an ordinary working day|Mình biết vài cách nói trên giấy nhưng trong bài thi cứ tìm đúng cụm đến mức dừng giữa câu. Mình cần thói quen phù hợp với một ngày làm việc bình thường|I picked one question while the kettle was boiling and recorded it on the first attempt. On Sundays I replayed two answers from the week and listened for where I lost my train of thought. The improvement was gradual, but after a month I could explain similar ideas with fewer long pauses. Keeping the exercise short made it easier to do even on busy mornings|Lúc đun nước mình chọn một câu rồi thu ngay lần đầu. Chủ nhật mình nghe lại hai câu trong tuần xem chỗ nào mất mạch. Tiến bộ từ từ, nhưng sau một tháng mình giải thích ý tương tự với ít khoảng dừng dài hơn. Bài ngắn giúp mình làm được cả sáng bận
107|I was waiting for my turn while another student played in the hall. I kept imagining the opening notes going wrong and noticed that I was gripping the edge of my chair|Mình chờ lượt trong lúc một bạn khác đàn ngoài hội trường. Mình cứ tưởng tượng sẽ đánh sai nốt đầu rồi nhận ra đang nắm chặt mép ghế|Counting gave me something simple to focus on until my name was called. I still made one slip later in the piece, but I carried on without freezing. That felt more important than playing every note right|Đếm nhịp cho mình một việc đơn giản để tập trung tới lúc gọi tên. Sau đó vẫn đánh trượt một nốt nhưng mình chơi tiếp được. Với mình điều đó quan trọng hơn đánh đúng từng nốt
108|I worked behind the counter and kept pointing people towards a shelf just out of sight. On busy afternoons the queue split into two, although both groups were waiting for different things|Mình làm sau quầy và cứ phải chỉ khách tới kệ bị khuất. Chiều đông khách hàng đợi tách đôi dù hai nhóm thực ra chờ hai việc khác nhau|The manager tried different colours for ordering and collection. Customers could follow the right marks as soon as they walked in. I liked seeing a small drawing turn into a change we could judge by watching the shop for half an hour|Quản lý thử hai màu riêng cho đặt và nhận món. Khách vừa vào đã biết đi theo dấu nào. Mình thích thấy một hình phác biến thành thay đổi chỉ cần quan sát quán nửa giờ là đánh giá được
109|I'd been meaning to thank my teacher for years but usually thought of it when I was too busy to sit down and write. When a classmate told me she had retired, I asked the school to pass on a letter|Mình định cảm ơn cô nhiều năm nhưng hay nhớ đúng lúc quá bận để ngồi viết. Khi bạn học bảo cô đã nghỉ hưu, mình nhờ trường chuyển thư|In her reply she said she'd kept the poem because she remembered how nervous I was about handing it in. It took me back to the classroom. I'm glad I mentioned the exact moment instead of sending a general thank-you|Trong thư cô bảo giữ bài thơ vì nhớ mình lo thế nào khi nộp. Mình như quay lại lớp. Mình mừng vì đã nhắc đúng kỷ niệm thay vì chỉ cảm ơn chung
110|Most of my free evenings used to disappear into watching short videos. A friend showed me how to roll the clay and join the edges without a wheel, which made the hobby feel possible at home|Phần lớn buổi tối rảnh trước đây trôi vào xem video ngắn. Bạn chỉ mình lăn đất và nối mép không dùng bàn xoay nên mình thấy có thể làm tại nhà|The bowl leant to one side as it dried, but I kept it on the shelf anyway. It was useful and I had enjoyed the hour I spent making it. Now I leave some clay out where I can see it|Cái bát khô đi nghiêng một bên nhưng mình vẫn đặt lên kệ. Nó dùng được và mình thích một giờ làm ra nó. Giờ mình để ít đất ở chỗ dễ thấy
111|We were at a station that had replaced its staffed counter with machines. He knew where he wanted to go but couldn't find his destination on the first screen, especially with several people waiting behind him|Bọn mình ở ga đã thay quầy có người bằng máy. Bác biết muốn đi đâu nhưng không thấy điểm đến trên màn hình đầu, nhất là còn mấy người đứng đợi phía sau|I showed him where to start and stood back while he made the choices. When he got to the payment screen he didn't need me any more. I was pleased he'd learnt something he could use again the next time he travelled|Mình chỉ chỗ bắt đầu rồi đứng lùi để bác tự chọn. Tới màn hình trả tiền bác không cần mình nữa. Mình vui vì bác học được việc lần đi sau còn dùng được
112|My classmate had only seen pictures of the festival, and I wanted her to see the preparations as well as the evening parade. We walked past the workshops while families were bringing finished lanterns out to dry|Bạn mới chỉ xem ảnh lễ hội nên mình muốn cho bạn thấy cả khâu chuẩn bị lẫn cuộc diễu hành tối. Hai đứa đi ngang xưởng lúc các nhà mang đèn làm xong ra hong|She asked whether the wishes had to follow a pattern, and an older woman told her to write the first thing she hoped for. My friend wrote in her own language and showed the woman what it meant. I had walked through the festival every year without stopping for long, and seeing them make time for each other changed how I felt about it|Bạn hỏi lời ước có cần theo mẫu không và một bà bảo viết điều đầu tiên bạn mong. Bạn viết bằng tiếng của mình rồi giải thích cho bà. Năm nào mình cũng đi qua lễ hội mà ít đứng lại. Thấy hai người dành thời gian trò chuyện làm mình nhìn lễ hội khác đi
113|I had gone because the museum was in a converted factory near the station. The labels told me which decade the machines came from, but I couldn't imagine what a shift there was like|Mình tới vì bảo tàng ở nhà máy cải tạo gần ga. Chú thích cho biết máy thuộc thập kỷ nào, nhưng mình không hình dung ca làm ở đó ra sao|The worker described putting a hand on the machine to tell when it was running smoothly. In the next room I could see exactly where she would have stood. It made the tools feel like part of somebody's day|Cô công nhân kể đặt tay lên máy để biết lúc nó chạy êm. Sang phòng sau mình hình dung đúng chỗ cô đứng. Các dụng cụ bỗng trở thành một phần ngày làm việc của một người
114|We had a friendly match every week, but some of the newer players hardly touched the ball. By half-time they were mostly standing around waiting for the same two people to attack|Tuần nào đội cũng đá giao hữu nhưng mấy người mới gần như không chạm bóng. Đến giữa trận họ chủ yếu đứng chờ hai người cũ tấn công|At first we lost the ball more often because we were looking for different players. The passes got quicker once people started calling for it. Watching our newest player score made me feel the team's practice had finally involved everybody|Ban đầu đội mất bóng nhiều hơn vì phải tìm người khác để chuyền. Khi mọi người bắt đầu lên tiếng xin bóng, chuyền nhanh hơn. Thấy người mới nhất ghi bàn, mình cảm giác buổi tập cuối cùng đã có cả đội tham gia
115|The camera was in the window of a shop I passed on my way to work. I wanted to learn to take better portraits, but I set myself a budget and decided to save the money from smaller purchases|Máy ảnh nằm trong tủ kính cửa hàng mình đi qua lúc đi làm. Mình muốn học chụp chân dung đẹp hơn nhưng tự đặt ngân sách và quyết định dành tiền từ các khoản mua nhỏ|Every Friday I put aside what I would normally have spent at the café. When I finally tried the camera, the shopkeeper let me take a portrait of my friend outside so I could check the focus. I still remember carrying it home in a paper bag. Saving for it gave me time to be sure I would really use it|Mỗi thứ Sáu mình dành riêng số tiền thường tiêu ở quán. Lúc thử máy, chủ tiệm cho mình chụp chân dung bạn bên ngoài để kiểm tra lấy nét. Mình còn nhớ lúc mang máy về trong túi giấy. Việc tiết kiệm cho mình thời gian biết chắc sẽ dùng nó
116|I had assumed a book collection was just a matter of putting donations in boxes. The volunteer showed me that some children would give up on reading if the only books left were far above their level|Mình từng nghĩ quyên sách chỉ là cho sách vào thùng. Chị tình nguyện chỉ ra có em sẽ nản đọc nếu sách còn lại đều quá khó so với trình độ|She knew one little boy loved trains and went through three boxes to find a book he could read on his own. I could imagine the difference that one choice would make. When I came back the next weekend, I asked to help at her table. It felt like a practical way to make something useful out of books that were sitting untouched at home|Chị biết một em thích tàu nên lục ba thùng mới tìm được cuốn em tự đọc nổi. Mình tưởng tượng lựa chọn đó có ích thế nào. Cuối tuần sau quay lại, mình xin phụ ở bàn của chị. Mình thấy đó là cách thiết thực để sách nằm im ở nhà trở nên hữu ích
117|My friend had been thinking about leaving her job and brought it up whenever we met. I kept telling her to apply somewhere else, which seemed obvious to me but never helped the conversation move forward|Bạn mình nghĩ tới nghỉ việc và lần nào gặp cũng nhắc. Mình cứ khuyên nộp chỗ khác vì thấy hiển nhiên, nhưng cuộc nói chuyện chẳng khá hơn|She said she was mainly worried about leaving a colleague alone on a difficult project. I wouldn't have guessed that. Letting her finish changed the sort of support I could offer|Bạn nói chủ yếu lo bỏ đồng nghiệp một mình với dự án khó. Mình không thể đoán ra điều đó. Để bạn kể hết đã thay đổi cách mình có thể hỗ trợ
118|We were discussing a reading assignment and I thought making an exception would be unfair to everyone else. I looked for an example to support my opinion and found an essay written by a teacher|Bọn mình thảo luận bài đọc và mình tưởng cho ngoại lệ sẽ thiệt cho người khác. Mình tìm ví dụ ủng hộ ý mình thì gặp bài luận một giáo viên viết|The essay asked whether a history exam ought to measure knowledge or the speed at which pupils can read. I started thinking about what a rule was supposed to achieve before deciding whether it was fair. I still ask that question when we discuss rules at work|Bài viết hỏi thi sử nên đo kiến thức hay tốc độ học sinh đọc. Mình bắt đầu nghĩ quy tắc nhằm đạt mục đích gì trước khi đánh giá nó công bằng. Đến giờ bàn quy tắc ở chỗ làm mình vẫn hỏi vậy
119|On one Friday evening I answered a question while everyone else was eating. It turned out the colleague didn't need a reply until Monday, and I'd got into the habit of checking ordinary requests as soon as they appeared|Một tối thứ Sáu mình trả lời công việc khi mọi người đang ăn. Hóa ra đồng nghiệp đến thứ Hai mới cần, còn mình đã quen xem yêu cầu thường ngay khi có tin|We agreed which situations counted as urgent and what to do if nobody replied. Once we had a clear arrangement, I could put the phone away without leaving people stuck. I noticed I paid more attention to both work and family time|Cả nhóm thống nhất trường hợp nào là khẩn và làm gì nếu chưa ai trả lời. Có thỏa thuận rõ mình cất điện thoại được mà không bỏ mặc mọi người. Mình thấy tập trung vào cả công việc lẫn thời gian cho gia đình hơn`;

// An additional inference, consequence or qualification for each of the four
// discussion questions in speakingPractice, in the original question order.
const speakingDiscussionExtensions = `2|Doing an activity together also gives people a chance to see how the other person handles setbacks|Làm cùng nhau còn giúp thấy người kia xử lý trục trặc ra sao|A few regular messages can matter more than a long call once a year|Vài tin nhắn đều đặn có thể có ích hơn một cuộc gọi dài mỗi năm|It can be harder to disagree honestly when one friend supervises the other|Có thể khó nói thật khi bất đồng nếu một người quản lý người kia|Small groups work best when children can choose what to do together|Nhóm nhỏ hiệu quả nhất khi trẻ được chọn việc làm cùng nhau
5|The effort is particularly visible when the gift has been made to suit one person|Công sức đặc biệt rõ khi món quà được làm riêng cho một người|It may feel impersonal unless the giver knows what the recipient is saving for|Quà có thể thiếu tình cảm nếu người tặng không biết người nhận đang dành tiền mua gì|That sort of advertising changes what families think is an ordinary level of spending|Quảng cáo kiểu đó làm thay đổi mức chi mà gia đình nghĩ là bình thường|The difference in income matters more when people are expected to exchange gifts publicly|Chênh lệch thu nhập đáng kể hơn khi mọi người được kỳ vọng trao quà trước đám đông
8|A shared space such as a courtyard makes chance encounters more likely|Nơi chung như sân trong tạo thêm cơ hội gặp tình cờ|A lower speed limit also matters on the streets children use to get to school|Giới hạn tốc độ thấp cũng quan trọng trên đường trẻ đi học|I'm happy to read about a lost key online, but I'd talk through a disagreement in person|Mình sẵn lòng đọc tin mất chìa khóa trên mạng, nhưng bất đồng thì mình muốn nói trực tiếp|It helps if the mediator can agree on a next step without embarrassing either side|Người hòa giải có thể giúp nếu thống nhất được bước tiếp mà không làm bên nào mất mặt
13|The point is to make students curious about the explanation before introducing the theory|Mục đích là khiến học sinh muốn biết lời giải trước khi đưa lý thuyết|Schools can still check progress against common goals at the end of the term|Trường vẫn có thể kiểm tra tiến bộ theo mục tiêu chung cuối kỳ|I'd put more weight on patterns across a class than on one student's complaint|Mình coi trọng phản hồi lặp lại trong cả lớp hơn lời phàn nàn của một học sinh|Reducing tasks that don't help pupils may be more effective than simply asking staff to be patient|Giảm việc không có ích cho học sinh có thể hiệu quả hơn chỉ yêu cầu giáo viên kiên nhẫn
16|Long opening hours matter because some people can only study after work|Giờ mở cửa dài quan trọng vì một số người chỉ học được sau giờ làm|It also helps to keep rooms for quiet reading open without a reservation|Phòng đọc yên tĩnh cũng nên mở cho người không đặt trước|Teenagers are more likely to return if they get some say in what the library offers|Thiếu niên dễ quay lại hơn nếu có tiếng nói về hoạt động thư viện|Rare editions can be scanned so readers can use them without handling fragile paper|Bản hiếm có thể được quét để độc giả đọc mà không phải cầm giấy dễ hỏng
19|A live teacher can spot mistakes the learner can't yet see or hear|Giáo viên trực tiếp có thể nhận ra lỗi người học chưa thấy hoặc nghe được|Checking the sample against your actual goal is more useful than counting the number of videos|So bài mẫu với mục tiêu của mình hữu ích hơn đếm số video|Sending a piece of work to someone gives the learner a reason to finish it|Gửi bài cho người khác tạo lý do để học viên hoàn thành|Confidence in the qualification should depend on how the work was assessed|Nên đánh giá độ tin cậy của bằng dựa vào cách chấm bài
21|The savings can disappear for people who have to move frequently or travel farther|Tiền tiết kiệm có thể mất hết với người phải hay chuyển nhà hoặc đi xa hơn|One reliable activity outside school could give the child some continuity|Một hoạt động ổn định ngoài giờ học có thể giúp trẻ giữ được nhịp quen thuộc|Landlords need a voice when a change affects the condition of the property|Chủ nhà cần được góp ý nếu thay đổi ảnh hưởng tình trạng căn nhà|Building more homes takes time, so renters who are struggling today need another option as well|Xây thêm nhà mất thời gian, nên người thuê đang khó khăn hôm nay cũng cần phương án khác
24|That matters most for people who don't have a garden or anywhere else to sit outside|Việc đó quan trọng nhất với người không có vườn hay chỗ nào khác để ngồi ngoài trời|If vendors leave rubbish behind, the council can make cleaning part of the agreement|Nếu người bán để lại rác, chính quyền có thể đưa việc dọn dẹp vào thỏa thuận|The route needs to be accessible too, or people still won't be able to get there on their own|Đường đến đó cũng cần dễ tiếp cận, nếu không nhiều người vẫn chẳng tự đến được|I would also take into account whether people have to get up early the following day|Mình cũng xét xem hôm sau người dân có phải dậy sớm không
26|The decision is harder if a family still needs specialist services in town|Quyết định khó hơn nếu gia đình vẫn cần dịch vụ chuyên môn ở phố|Without limits on holiday lets, more trade for shops can come at the expense of available homes|Thiếu giới hạn cho thuê nghỉ dưỡng, cửa hàng có thể bán nhiều hơn nhưng dân khó tìm nhà hơn|It can also bring spending to village shops, provided workers can rely on the connection|Nếu mạng đủ ổn định, làm từ xa cũng có thể giúp cửa hàng trong làng bán được hơn|Local examples can make a subject relevant without reducing pupils' options later on|Ví dụ địa phương giúp môn học gần gũi mà vẫn giữ cơ hội học sau này
33|That can turn into a cycle if sleeping late makes the next day harder to organise|Điều đó có thể thành vòng lặp nếu ngủ muộn khiến ngày sau khó sắp xếp hơn|The timetable would only help if after-school activities and transport could adjust|Lịch đó chỉ có ích nếu hoạt động sau giờ học và phương tiện đi lại điều chỉnh được|Agreeing on one quiet period would help more than asking the whole family never to make a sound|Thống nhất một khoảng yên tĩnh có ích hơn yêu cầu cả nhà không bao giờ gây tiếng động|Having control over the time is useful, but irregular hours can make it harder to build a routine|Chủ động về giờ giấc có ích, nhưng giờ thất thường khiến khó lập nếp hơn
34|The person may be on time more often if they leave room for small delays|Người đó có thể đúng giờ thường hơn nếu chừa thời gian cho trục trặc nhỏ|The team might work faster today and still spend longer fixing problems tomorrow|Hôm nay nhóm có thể làm nhanh hơn nhưng mai lại mất lâu hơn để sửa lỗi|A visible result is useful because children can see whether their estimate was realistic|Kết quả dễ thấy có ích vì trẻ biết mình ước tính thực tế chưa|What counts as a serious delay may therefore depend as much on the situation as the country|Vì vậy trễ đến mức nào là nghiêm trọng có thể tùy tình huống nhiều như tùy quốc gia
36|Rapid copying makes a style feel familiar quickly, which can make shoppers look for something different again|Bị sao chép nhanh khiến kiểu đồ nhanh trở nên quen mắt rồi người mua lại tìm thứ khác|The benefit is smaller if the school requires costly items sold by only one supplier|Lợi ích giảm nếu trường bắt mua đồ đắt chỉ có một nơi bán|The customer also needs to know how much the repair will cost before deciding|Khách cũng cần biết phí sửa trước khi quyết định|A contribution from producers can reward designs that are easier to repair or recycle|Đóng góp từ nhà sản xuất có thể khuyến khích thiết kế dễ sửa hoặc tái chế
42|Part of what people pay for is the shared memory, which they can't get by listening at home|Một phần thứ người ta bỏ tiền mua là kỷ niệm chung mà nghe ở nhà không có được|A busy arena offers publicity, but it gives a beginner less room to experiment|Sân khấu lớn giúp nổi tiếng, nhưng người mới có ít cơ hội thử nghiệm hơn|It depends on how long people film and whether the phone blocks somebody else's view|Điều đó tùy quay bao lâu và điện thoại có che tầm nhìn người khác không|A finishing time gives residents something predictable without ruling concerts out altogether|Giờ kết thúc cho dân biết trước để sắp xếp mà vẫn tổ chức được hòa nhạc
44|Reading the same story later can also reveal how your own views have changed|Đọc lại cùng câu chuyện còn giúp thấy quan điểm mình thay đổi thế nào|Letting children borrow the books makes trying a new series much less of a commitment|Cho trẻ mượn sách khiến việc thử bộ truyện mới bớt ràng buộc hơn|Older novels offer different perspectives, so I would make space for both|Tiểu thuyết cũ có góc nhìn khác, nên mình sẽ dành chỗ cho cả hai|Seeing which scenes were left out can also make readers notice more in the original|Xem cảnh nào bị lược còn giúp độc giả để ý thêm trong nguyên tác
47|The value becomes obvious when somebody later needs to remember a person or place|Giá trị rõ hơn khi sau này ai đó muốn nhớ lại một người hay nơi chốn|A private link can make sharing convenient without exposing the whole collection|Đường dẫn riêng giúp chia sẻ tiện mà không công khai cả bộ ảnh|If a person isn't old enough to understand the consequences, I'd be cautious about posting it widely|Nếu trẻ chưa đủ lớn để hiểu hệ quả, mình sẽ cân nhắc trước khi đăng rộng|That's why showing where an image came from can be as important as the caption|Vì thế cho thấy ảnh từ đâu ra có thể quan trọng ngang chú thích
52|I'd make advanced classes optional, since children can practise the same reasoning in other subjects|Mình sẽ để lớp nâng cao tự chọn vì trẻ luyện tư duy tương tự ở môn khác được|To benefit from that help, maintainers still have to explain the problem and review changes carefully|Muốn tận dụng sự giúp đỡ, người bảo trì vẫn phải giải thích vấn đề và xem kỹ thay đổi|That shifts the emphasis towards stating requirements clearly and testing cases the tool hasn't considered|Việc đó chuyển trọng tâm sang nêu yêu cầu rõ và thử các tình huống công cụ chưa tính đến|When something goes wrong, being able to trace and correct the decision matters as much as assigning blame|Khi có lỗi, truy lại và sửa được quyết định quan trọng ngang xác định trách nhiệm
54|The uncertainty encourages checking even when a useful update is unlikely|Sự khó đoán khiến người dùng cứ xem dù ít khả năng có tin hữu ích|For some people, a group helps most when it creates a route into offline friendships as well|Với một số người, nhóm có ích nhất khi còn mở đường kết bạn ngoài đời|Disclosing sponsorship makes it easier for a teenager to judge why the product is being recommended|Nói rõ tài trợ giúp thiếu niên đánh giá vì sao món đồ được giới thiệu|Giving people more control would help them decide what the platform is for in the first place|Cho người dùng chủ động hơn giúp họ tự quyết dùng nền tảng để làm gì
58|A headline may attract readers initially but undermine trust if the story repeatedly fails to deliver|Tiêu đề có thể hút người đọc lúc đầu nhưng làm mất niềm tin nếu bài thường không đúng như kỳ vọng|Doing this with two reports of the same event shows pupils why a convincing account can still leave out key facts|So hai bài về cùng sự kiện giúp học sinh thấy bài nghe thuyết phục vẫn có thể thiếu dữ kiện chính|A limit on free articles might balance public access with the cost of paying reporters|Giới hạn số bài miễn phí có thể cân bằng quyền tiếp cận với chi phí trả phóng viên|Updating a story quietly doesn't help readers who have already shared the original|Chỉ âm thầm sửa bài không giúp người đã chia sẻ bản ban đầu
60|For some families the secrecy is more about belonging than protecting a business|Với một số nhà, giữ bí quyết chủ yếu vì cảm giác thuộc về gia đình hơn là bảo vệ việc kinh doanh|A shared task also lets children see how adults handle mistakes without giving up on the meal|Làm chung còn để trẻ thấy người lớn xử lý lỗi mà không bỏ dở bữa ăn|Cost and availability probably affect what people actually cook more than what they enjoy watching|Giá và độ sẵn có có lẽ ảnh hưởng món người ta nấu còn nhiều hơn chương trình họ thích xem|The new version can become part of the family's tradition after several generations|Phiên bản mới có thể thành truyền thống gia đình sau vài thế hệ
63|That convenience matters particularly to workers who are paid by the hour and can't take a long break|Sự tiện lợi đó đặc biệt có ích với người làm theo giờ, không nghỉ trưa lâu được|The experience is more memorable when visitors can see what a stall is known for locally|Trải nghiệm dễ nhớ hơn khi khách thấy người địa phương biết quầy đó vì món gì|Rules work best if they keep food safe without making it too expensive for small vendors to operate|Quy định tốt nhất khi giữ thực phẩm an toàn mà chi phí không quá cao với người bán nhỏ|A stall can also specialise in one dish and build a reputation for doing it well|Quầy hàng còn có thể chuyên một món và nổi tiếng nhờ làm món đó ngon
69|A regular breakfast together might be more realistic than insisting everyone comes home for dinner|Ăn sáng cùng nhau thường xuyên có thể thực tế hơn bắt cả nhà về ăn tối|An unhurried meal can give an older person time to explain a custom in a way a text message can't|Bữa ăn thong thả cho người lớn tuổi thời gian giải thích phong tục theo cách tin nhắn khó làm được|Children may be more willing to try unfamiliar food if they helped choose one dish|Trẻ có thể chịu thử món lạ hơn nếu được chọn một món|An exception makes sense if somebody is waiting for an important call and tells the others in advance|Có thể ngoại lệ nếu ai đó đợi cuộc gọi quan trọng và báo trước cho cả nhà
72|A clear timetable helps only if the bus runs often enough for people to rely on it|Lịch rõ chỉ có ích nếu xe chạy đủ thường xuyên để người ta tin cậy|In places without a useful route, spending the same money on service might help students more|Nơi chưa có tuyến hữu ích, dùng tiền đó cải thiện dịch vụ có thể giúp học sinh nhiều hơn|Linking a small local bus to a main route would widen access without running an almost empty vehicle all day|Nối xe nhỏ địa phương với tuyến chính giúp đi lại dễ hơn mà không phải chạy xe gần trống cả ngày|Councils could try it at one junction and see whether journey times improve across the route|Chính quyền có thể thử ở một nút giao và xem thời gian đi cả tuyến có giảm không
74|They can decide together where to stop, which makes it feel less like exercise arranged by an adult|Trẻ cùng quyết định dừng đâu nên thấy bớt giống bài tập người lớn sắp|A safe bike lane may still be the deciding factor for people facing a busy road|Làn xe an toàn vẫn có thể là yếu tố quyết định với người phải đi qua đường đông|The scheme only helps commuters if there are bikes at the station when trains arrive|Chương trình chỉ giúp người đi làm nếu tới ga lúc tàu đến vẫn có xe|I'd keep short-stay spaces where people need them and look for quieter streets for the route|Mình sẽ giữ chỗ dừng ngắn ở nơi cần rồi tìm các phố yên hơn để làm tuyến
79|The object can keep the memory of a particular person alive long after the details of a trip fade|Đồ vật có thể lưu kỷ niệm về một người rất lâu sau khi chi tiết chuyến đi phai|Growing up around a craft can matter as much as the materials the makers use|Lớn lên quanh một nghề có thể quan trọng ngang vật liệu thợ làm dùng|Labels about where an object was made can help buyers decide which skills they want to support|Nhãn ghi nơi sản xuất giúp người mua quyết định muốn ủng hộ tay nghề nào|Tourism works best when residents can decide what to share and keep the craft useful in their own lives|Du lịch có ích nhất khi dân tự chọn chia sẻ gì và vẫn dùng nghề trong đời sống của mình
81|It helps when people can repeat the same conversation in a setting where mistakes have little consequence|Sẽ dễ hơn khi được tập lại cùng kiểu hội thoại ở nơi nói sai ít ảnh hưởng|Clear words matter more than copying the accent of one particular country|Nói rõ từ quan trọng hơn bắt chước giọng một nước cụ thể|Learners still need enough knowledge to notice when an app has misunderstood what they meant|Người học vẫn cần đủ kiến thức để nhận ra lúc ứng dụng hiểu sai ý họ|Schools can use English for some classes while giving children a reason to keep using the local language|Trường có thể dùng tiếng Anh cho một số lớp và vẫn tạo lý do để trẻ dùng tiếng địa phương
88|A steady pace also helps people remember how one point leads to the next|Nhịp đều còn giúp người nghe nhớ ý này dẫn sang ý kia thế nào|Giving pupils a choice of subject can help them concentrate on speaking instead of struggling for something to say|Cho học sinh chọn đề tài giúp các em tập trung nói thay vì loay hoay tìm ý|If the audience needs time to read a chart, the speaker can pause and point out the part that matters|Nếu người nghe cần giờ đọc biểu đồ, người nói có thể dừng và chỉ phần quan trọng|A confident delivery may help at first, but a good speaker should also show what the claim is based on|Trình bày tự tin có thể có lợi lúc đầu, nhưng người nói tốt cũng nên cho thấy căn cứ của nhận định
89|Asking whether the person wants help deciding can prevent a second round of the same advice|Hỏi họ có cần giúp quyết định không có thể tránh việc lặp lại đúng lời khuyên cũ|For complicated decisions I'd ask where the person's knowledge comes from before acting on it|Với quyết định phức tạp, mình sẽ hỏi người đó biết từ đâu trước khi làm theo|Once both sides understand the concern, they may find a small change that makes the plan safer|Khi hiểu nỗi lo của nhau, hai bên có thể tìm được điều chỉnh nhỏ để phương án an toàn hơn|Paying makes most sense when the adviser can explain the options and what might go wrong with each one|Trả tiền đáng nhất khi người tư vấn giải thích được lựa chọn và điều gì có thể trục trặc ở từng phương án
91|They can be particularly valuable to people who spend most of the day sharing a noisy space|Chúng có thể đặc biệt quý với người dành cả ngày trong chỗ ồn ào chung|I would make the rules visible at the entrances so people are clear about where they can go|Mình sẽ ghi rõ quy định ở lối vào để ai cũng biết được đi đâu|Having paths that meet at open spaces helps keep the park welcoming to both groups|Đường đi gặp nhau ở không gian thoáng giữ công viên dễ dùng cho cả hai nhóm|The money could improve an existing park if there isn't enough land for a new one|Tiền có thể dùng nâng cấp công viên cũ nếu thiếu đất làm công viên mới
94|Watching from a distance lets children notice behaviour they might miss in a short video|Quan sát từ xa cho trẻ thấy hành vi mà video ngắn có thể không ghi được|Securing waste bins may work better than repeatedly moving the animals somewhere else|Đóng kín thùng rác có thể hiệu quả hơn cứ chuyển động vật sang chỗ khác|The fee only helps wildlife if a substantial share actually goes back into protecting the area|Phí chỉ có ích cho động vật nếu một phần đáng kể quay lại bảo vệ khu vực|Local groups can help decide how restoration money is spent since they know which places are used most|Nhóm địa phương có thể góp ý dùng tiền phục hồi vì họ biết khu nào được sử dụng nhiều
98|Clear pictures on bins could be more useful than symbols that people have to look up|Hình rõ trên thùng có thể hữu ích hơn ký hiệu phải tra cứu|The extra charge is more persuasive when people can refill nearby without paying much more|Phụ phí có tác dụng hơn khi người dùng nạp lại gần đó mà không tốn thêm nhiều|Spare parts must also remain available, or customers still have to buy the whole product again|Linh kiện phải còn bán, nếu không khách vẫn phải mua lại cả sản phẩm|I'd make it easier for households to cut down on packaging before collecting rubbish less often|Mình sẽ tạo điều kiện giảm bao bì trước khi giảm số lần thu rác
100|It feels personal because it shows that somebody remembered what matters to you|Nó có ý nghĩa riêng vì cho thấy người khác nhớ điều quan trọng với mình|The change may reflect how much control people have over their time|Sự thay đổi có thể liên quan mức độ mọi người chủ động được thời gian của mình|A survey would be more useful alongside conversations about what caused the low scores|Khảo sát hữu ích hơn nếu kèm trao đổi vì sao có điểm thấp|I would use well-being as one measure of how a policy affects people's daily lives|Mình sẽ dùng mức độ hài lòng làm một chỉ số xem chính sách tác động đời sống hằng ngày thế nào
103|Learning to wait is easier when children understand what will happen at the end|Học cách chờ dễ hơn khi trẻ hiểu hết thời gian chờ sẽ có gì|The teacher also has to find another way to explain something if the first effort doesn't work|Giáo viên cũng cần tìm cách giải thích khác nếu lần đầu chưa hiệu quả|Expectations can become unreasonable if people treat same-day delivery as the starting point for every order|Kỳ vọng có thể thiếu thực tế nếu người ta mặc định đơn nào cũng phải giao trong ngày|The useful part is deciding what to change, since frustration by itself rarely does much|Phần hữu ích là quyết định đổi gì vì bực bội tự nó hiếm khi giúp nhiều
106|A smaller target can make it easier to restart after a week that didn't go to plan|Mục tiêu nhỏ hơn giúp dễ bắt đầu lại sau tuần không theo kế hoạch|The reaction matters more than the number of people you tell|Phản ứng quan trọng hơn việc bạn nói cho bao nhiêu người|I would still make individual responsibilities clear so the group goal doesn't hide problems|Mình vẫn phân rõ trách nhiệm từng người để mục tiêu nhóm không che mất vấn đề|Measuring how many customers return later would give a better picture than sales alone|Đo lượng khách quay lại sau đó cho thấy tình hình rõ hơn chỉ nhìn doanh số
112|The occasion can bring back people who've moved away and give them a reason to stay in touch|Dịp đó có thể kéo người đi xa về và cho họ lý do giữ liên lạc|I'd let younger people help decide which parts to change and which to keep|Mình sẽ cho người trẻ cùng quyết định phần nào đổi và phần nào giữ|Sponsors can be beneficial if participants still decide how the event is run|Tài trợ có ích nếu người tham gia vẫn quyết định sự kiện tổ chức ra sao|Good transport afterwards matters because the biggest crowd may come when everybody leaves at once|Phương tiện đi lại sau lễ hội quan trọng vì lúc mọi người cùng ra về có thể đông nhất
115|Making that choice early helps children understand why they can't buy everything they want at once|Tập chọn từ sớm giúp trẻ hiểu vì sao không mua được mọi thứ mình muốn cùng lúc|A short delay before buying can reveal whether the product solves a real problem|Chờ một chút trước khi mua có thể cho thấy món đó có giải quyết vấn đề thật không|A spending alert can bring back some of the awareness people had when handing over cash|Cảnh báo chi tiêu có thể giúp người dùng để ý như lúc đưa tiền mặt|They should also look at what happens if a payment is late or their income changes|Các em cũng nên xem chậm trả hoặc thu nhập thay đổi thì chuyện gì xảy ra
116|Being able to choose shifts makes it easier for people to carry on through busy periods|Được chọn ca giúp người bận dễ tiếp tục cả vào giai đoạn nhiều việc|A good organisation finds out what volunteers can do before giving everyone the same task|Tổ chức làm tốt sẽ hỏi tình nguyện viên có kỹ năng gì trước khi giao cùng một việc|Schools should make sure travel and other costs don't prevent pupils from taking part|Trường cần bảo đảm chi phí đi lại và chi phí khác không ngăn học sinh tham gia|Paid staff can keep services open safely, while volunteers can offer help when demand is highest|Nhân viên có lương giữ dịch vụ hoạt động an toàn, còn tình nguyện viên hỗ trợ lúc đông nhất`;

// Additional Part 3 questions linked to the existing cue cards. Each entry
// has a question, an answer and reason, an example, a further point, and two phrases.
const speakingFollowupTopics = `16
How can libraries help people who struggle with digital services?|Thư viện có thể giúp người gặp khó khăn với dịch vụ số như thế nào?
A library can provide both internet access and someone to ask for help.|Thư viện có thể cung cấp cả mạng lẫn người để hỏi khi cần.
For example, a member of staff could show someone how to make an appointment online and let them try it while they are there.|Ví dụ, nhân viên có thể chỉ cách đặt lịch qua mạng rồi để người đó thử ngay tại chỗ.
People are more likely to use the service again if they can do it on their own by the end. Tasks that involve private information also need somewhere quiet to work.|Người dùng dễ tiếp tục sử dụng dịch vụ nếu cuối buổi họ tự làm được. Các việc liên quan thông tin riêng cũng cần nơi yên tĩnh để thao tác.
internet access|khả năng truy cập mạng
on their own|tự làm

20
What can cities do to make housing affordable for people who work locally?|Thành phố có thể làm gì để người làm việc tại địa phương có nhà ở vừa túi tiền?
They could make it easier to build more homes near places where people work. If the only new homes are on the outskirts, some residents end up spending what they save on rent on travel instead.|Thành phố có thể tạo điều kiện xây thêm nhà gần nơi có việc làm. Nếu nhà mới chỉ nằm ở ngoại ô, một số người lại dùng tiền tiết kiệm từ tiền thuê để đi lại.
One option would be to turn empty offices near railway stations into flats, with some set aside for workers on lower incomes.|Một cách là cải tạo văn phòng bỏ trống gần ga thành căn hộ, dành một phần cho người lao động thu nhập thấp.
The real test is how much residents spend on housing and travel together. Otherwise a lower rent may look like progress while their total costs are barely changing.|Cần xem tổng chi phí nhà ở và đi lại của cư dân. Nếu không, tiền thuê thấp hơn có thể trông như tiến bộ dù tổng chi phí hầu như không đổi.
on the outskirts|ở ngoại ô
set aside|dành riêng

24
How can towns make public spaces easier to use for people with disabilities?|Các thị trấn có thể làm gì để người khuyết tật dễ sử dụng không gian công cộng hơn?
I'd start by asking people which parts of an ordinary trip create difficulties. A square can have a level entrance and still be awkward to reach if the nearest bus stop has no safe crossing.|Mình sẽ bắt đầu bằng việc hỏi người dân đoạn nào trong một chuyến đi thường gây khó khăn. Quảng trường có thể có lối vào bằng phẳng nhưng vẫn khó tới nếu trạm xe gần nhất thiếu chỗ qua đường an toàn.
The town could work with wheelchair users and people with limited vision to check the whole route, including pavements, crossings and signs.|Thị trấn có thể cùng người dùng xe lăn và người thị lực hạn chế kiểm tra cả tuyến, gồm vỉa hè, chỗ qua đường và biển chỉ dẫn.
Testing the changes with the people who asked for them gives useful feedback. A new ramp is only helpful if it leads somewhere people actually need to go.|Thử thay đổi với chính người đề nghị giúp thu được phản hồi hữu ích. Dốc mới chỉ có ích nếu dẫn tới nơi người dân thực sự cần đến.
limited vision|thị lực hạn chế
safe crossing|chỗ qua đường an toàn

37
Why is it easier for some people to stay physically active than others?|Vì sao một số người dễ duy trì vận động hơn những người khác?
Where you live and when you work can make a big difference. It's easier to go for a walk regularly if there's a safe route nearby and you finish work before dark.|Nơi sống và giờ làm có thể tạo khác biệt lớn. Dễ đi bộ đều hơn nếu gần nhà có đường an toàn và bạn tan làm trước khi trời tối.
Someone on shifts might have to exercise at a different time every week, so a class at a fixed hour would be difficult to attend.|Người làm theo ca có thể phải tập vào giờ khác nhau mỗi tuần, nên khó theo lớp có giờ cố định.
That's why I would offer several low-cost ways to be active. A local swimming pool with flexible hours could reach people who can't join a regular club.|Vì thế mình sẽ tạo vài cách vận động ít tốn tiền. Bể bơi địa phương có giờ linh hoạt có thể phục vụ cả người không tham gia câu lạc bộ đều đặn được.
on shifts|làm theo ca
flexible hours|giờ linh hoạt

50
What happens to people who cannot afford to keep up with changes in mobile technology?|Điều gì xảy ra với những người không đủ tiền theo kịp thay đổi của công nghệ di động?
They can be left out of services that make life easier for everyone else. Sometimes an old phone still works well for calls, but it can no longer run the app people are expected to use.|Họ có thể bị bỏ lại khi các dịch vụ mới làm đời sống người khác tiện hơn. Đôi khi điện thoại cũ vẫn gọi tốt nhưng không chạy được ứng dụng mọi người buộc phải dùng.
For example, if a clinic only accepts bookings through an app, someone with an older device might need another person to book for them.|Ví dụ, nếu phòng khám chỉ nhận đặt lịch qua app, người có thiết bị cũ có thể phải nhờ người khác đặt hộ.
Keeping a phone or web option can help while people make the change at their own pace. It also makes the service more resilient when the app goes down.|Giữ lựa chọn gọi điện hoặc dùng web giúp người dùng chuyển đổi theo nhịp của mình. Dịch vụ cũng ít gián đoạn hơn khi app gặp lỗi.
left out of services|bị bỏ lại khi dùng dịch vụ
at their own pace|theo nhịp của mình

58
Who should be responsible for reducing the spread of misleading news online?|Ai nên chịu trách nhiệm hạn chế tin gây hiểu lầm lan truyền trên mạng?
Platforms have some responsibility because they can see when a story is spreading quickly. They can make the source visible or give readers a chance to check a claim before sharing it.|Nền tảng có phần trách nhiệm vì có thể thấy tin nào lan nhanh. Họ có thể hiện rõ nguồn hoặc cho người đọc cơ hội kiểm tra nội dung trước khi chia sẻ.
Users can help too. If a dramatic video is being passed around, looking for the original date and location may be enough to find out what happened.|Người dùng cũng góp phần được. Nếu video giật gân được truyền đi, tìm ngày và địa điểm gốc có thể đủ để biết chuyện gì xảy ra.
The difficult cases are those where the facts are still emerging. A correction should be easy to find later, especially for people who saw or shared the original post.|Khó nhất là khi sự việc còn đang được làm rõ. Sau này phải dễ tìm đính chính, nhất là với người đã xem hay chia sẻ bài gốc.
passed around|được truyền tay nhau
the facts are still emerging|sự việc còn đang được làm rõ

72
What should towns consider before making public transport free?|Thị trấn nên cân nhắc gì trước khi miễn phí giao thông công cộng?
They should find out what stops people using it now. If the fare is too high, free trips could help. If the buses hardly ever run, reliability may matter much more than the price.|Nên tìm hiểu vì sao hiện tại mọi người không dùng. Nếu vé đắt thì miễn phí có thể giúp. Nếu xe hiếm khi chạy, độ tin cậy có thể quan trọng hơn giá nhiều.
For instance, someone working an evening shift can't rely on a free bus if the last service leaves before they finish.|Chẳng hạn, người làm ca tối không thể trông vào xe miễn phí nếu chuyến cuối đi trước giờ tan ca.
It would be worth trying the change on a busy route, then checking whether more people can get to work or college without a car.|Đáng thử trên một tuyến đông rồi xem có thêm người đến chỗ làm hoặc trường mà không cần ô tô hay không.
the fare|giá vé
the last service|chuyến cuối

90
How should cities prepare for more frequent heatwaves?|Thành phố nên chuẩn bị thế nào khi các đợt nắng nóng xảy ra thường xuyên hơn?
I'd start with the streets where people spend time outside, especially near stations and clinics. Shade and drinking water make an immediate difference to someone waiting for a bus in the sun.|Mình sẽ bắt đầu từ những phố mọi người ở ngoài trời nhiều, nhất là gần ga và phòng khám. Bóng râm và nước uống có ích ngay với người đợi xe dưới nắng.
For example, the town could plant trees along a walking route to school and provide a shaded place for younger children to wait.|Ví dụ, thị trấn có thể trồng cây dọc đường đến trường rồi làm chỗ đợi có mái che cho trẻ nhỏ.
Those changes take time to cover a whole city. In the meantime, opening up cool public buildings during the hottest part of the day could help people whose homes are difficult to cool.|Cần thời gian để làm khắp thành phố. Trong lúc đó, mở cửa các tòa nhà công cộng mát vào giờ nóng nhất có thể giúp người khó làm mát nhà mình.
drinking water|nước uống
in the meantime|trong lúc đó

98
Should companies have to take back the packaging they put on the market?|Doanh nghiệp có nên phải thu hồi bao bì họ đưa ra thị trường không?
I'd support it for products with a lot of packaging, because it gives companies a reason to design containers that can be collected and used again.|Mình ủng hộ với sản phẩm có nhiều bao bì vì doanh nghiệp có lý do thiết kế đồ đựng có thể thu gom và dùng lại.
One option is a small deposit that customers get back when they return a bottle. It would have to be easy to return bottles in several places, including shops where people normally buy them.|Một cách là đặt cọc nhỏ rồi hoàn tiền khi trả chai. Cần có nhiều điểm trả dễ tìm, kể cả cửa hàng người dân thường mua.
The system should be convenient for people with limited storage at home. Otherwise even a well-designed scheme can leave people with bottles piling up in their kitchens.|Hệ thống cần tiện cho người có ít chỗ chứa trong nhà. Nếu không, chương trình thiết kế kỹ vẫn có thể khiến chai chất đống trong bếp.
a small deposit|một khoản đặt cọc nhỏ
limited storage|ít chỗ chứa

100
What can workplaces change to protect employees' well-being?|Nơi làm việc có thể thay đổi gì để bảo vệ sức khỏe tinh thần của nhân viên?
One useful change would be to give people more control over their schedules. It makes a difference if they know when a shift will end and can plan the rest of their day.|Một thay đổi hữu ích là để người lao động chủ động hơn về lịch làm. Biết lúc nào kết thúc ca giúp họ lên kế hoạch cho phần còn lại của ngày.
For instance, publishing the rota a little earlier makes it easier for parents to arrange childcare and for people on longer journeys to plan their travel.|Chẳng hạn, công bố lịch phân ca sớm hơn giúp cha mẹ sắp xếp trông trẻ, người ở xa lên kế hoạch đi lại.
I'd look at whether people actually feel able to raise a problem without worrying about losing hours. That tells you more about the workplace than how many well-being posters are on the wall.|Mình sẽ xem mọi người có thực sự dám nêu vấn đề mà không sợ bị cắt giờ làm hay không. Điều đó cho biết về nơi làm việc nhiều hơn số áp phích chăm sóc tinh thần trên tường.
control over their schedules|quyền chủ động về lịch làm
arrange childcare|sắp xếp việc trông trẻ

118
Should exams offer different arrangements to make assessment fairer?|Kỳ thi có nên có cách tổ chức khác nhau để đánh giá công bằng hơn không?
Yes, where the normal exam conditions get in the way of measuring the skill the exam is meant to test. Giving someone extra reading time can help them show their understanding in a subject such as history.|Nên, khi điều kiện thi thông thường cản trở việc đánh giá kỹ năng kỳ thi cần đo. Thêm thời gian đọc có thể giúp thí sinh thể hiện hiểu biết ở môn như lịch sử.
I'd ask what the adjustment changes. For example, a quieter room can reduce distractions while leaving the questions and the marking criteria the same.|Mình sẽ xem điều chỉnh làm thay đổi gì. Ví dụ, phòng yên tĩnh giảm phân tâm mà câu hỏi và tiêu chí chấm vẫn như nhau.
Schools also need to explain the process clearly, so that students who could benefit know how to ask for support in time.|Trường cũng cần giải thích rõ quy trình để người có thể được hỗ trợ biết cách đề nghị kịp thời.
the marking criteria|tiêu chí chấm
reduce distractions|giảm yếu tố gây phân tâm

119
How can remote teams keep work from taking over people's free time?|Nhóm làm việc từ xa có thể làm gì để công việc không lấn hết thời gian riêng?
Teams can agree on which situations really need an immediate reply. If that rule is clear, people are less likely to keep checking their phones after dinner just in case.|Nhóm có thể thống nhất tình huống nào thực sự cần phản hồi ngay. Nếu quy tắc rõ, mọi người bớt kiểm tra điện thoại sau bữa tối để phòng hờ.
For example, a manager in another time zone could schedule a routine message to appear at the start of the recipient's working day.|Ví dụ, quản lý ở múi giờ khác có thể hẹn tin nhắn thường gửi tới đúng lúc người nhận bắt đầu ngày làm việc.
Some teams still need someone to respond to urgent requests overnight. They can take turns being on call, so the same people don't lose their evenings every week.|Một số nhóm vẫn cần người phản hồi việc gấp qua đêm. Họ có thể luân phiên trực để không phải cùng vài người mất buổi tối hằng tuần.
an immediate reply|phản hồi ngay
being on call|trong ca trực chờ`;

const speakingStoryPhrases = `0|turned down the invitation|từ chối lời mời
2|ease off a little|nhẹ tay hơn một chút
3|came across the photograph|tình cờ thấy tấm ảnh
4|the right kind of surprise|kiểu bất ngờ phù hợp
5|lay flat|nằm phẳng
8|made an unfamiliar street feel like home|khiến con phố lạ trở nên thân quen
9|sent the video around|gửi video cho mọi người
12|lost track|không theo kịp
13|learning it in isolation|học riêng lẻ
14|compare the two designs fairly|so sánh hai thiết kế công bằng
15|checked my work|soát bài
16|follow the water|lần theo dòng nước
17|wide enough for furniture|đủ rộng để chuyển nội thất qua
18|asking for written ideas|xin ý kiến bằng văn bản
19|getting the tension right|canh độ căng cho đúng
21|go to waste|bị bỏ phí
22|test the new layout|thử cách bố trí mới
24|had more room|có thêm chỗ
25|took a close-up|chụp cận cảnh
26|bought fish directly|mua cá trực tiếp
27|away from the main square|rời xa quảng trường chính
30|collect myself|bình tĩnh lại
31|going over an awkward meeting|nghĩ đi nghĩ lại về một cuộc họp khó xử
32|take it in turns|lần lượt thay nhau
35|looked identical|trông giống hệt
36|repair the fraying cuffs|sửa cổ tay áo sờn
37|raise my heart rate|tăng nhịp tim
38|rereading the page|đọc đi đọc lại trang đó
39|slipped my mind|mình lỡ quên
40|switch off|thư giãn khỏi công việc
41|making a mistake halfway through|mắc lỗi giữa chừng
42|let the last chord ring out|để hợp âm cuối ngân lên
43|made the ending feel earned|khiến cái kết thuyết phục
44|drew my attention elsewhere|dẫn sự chú ý của mình sang chỗ khác
45|from two angles|từ hai góc nhìn
46|moved their chairs into the shade|kéo ghế vào bóng râm
47|handwritten price labels|bảng giá viết tay
48|look cut off|trông như bị cô lập
49|put the instructions away|cất phần hướng dẫn
51|checked the preview|xem trước kết quả
52|had replaced another|đã ghi đè tệp khác
53|printed one test page|in thử một trang
54|out of habit|theo thói quen
55|defending myself instead of apologising|bào chữa thay vì xin lỗi
56|marked any reply with a deadline|đánh dấu thư nào có hạn
58|pass for something filmed yesterday|bị tưởng mới quay hôm qua
59|set a budget|đặt ngân sách
60|adding things by eye|nêm theo ước lượng
62|finding a table|tìm được bàn
63|the textures stand out|làm nổi bật sự khác nhau về độ giòn và mềm
64|tasted them side by side|nếm đối chiếu cạnh nhau
65|hardly spoke|hầu như không nói chuyện
66|put the smaller peaches in a separate basket|để đào nhỏ vào giỏ riêng
67|marked the height|đánh dấu độ cao
68|easy to divide|dễ chia phần
69|compared our memories|đối chiếu kỷ niệm
71|had been to fly somewhere|từng định bay đi đâu đó
72|left what I thought was plenty of time|chừa khoảng thời gian mình tưởng là dư dả
73|seated by the aisle|ngồi sát lối đi
74|without putting a foot down|mà không chống chân xuống
75|looking for a space|tìm chỗ đỗ
76|stumbled across|tình cờ gặp
77|hadn't brought a charger|đã không mang sạc
78|the last passenger aboard|hành khách lên máy bay cuối cùng
80|reaching for my phone|với lấy điện thoại
81|landmarks he could see|những mốc anh ấy nhìn thấy
83|make quite a firm request sound friendly|nói lời yêu cầu khá dứt khoát mà vẫn thân thiện
84|look things up|tra cứu
85|a sign that he disapproved|dấu hiệu ông không đồng tình
86|settle down before dinner|yên lại trước bữa tối
87|lost track of the rest|mất mạch phần còn lại
88|leaving small gaps between ideas|chừa khoảng nghỉ ngắn giữa các ý
89|work through the choice|suy xét từng lựa chọn
90|reserve the indoor hall|đặt nhà thi đấu trong nhà
91|the traffic faded behind the trees|tiếng xe nhỏ dần sau hàng cây
92|as far forward as the railing allowed|ra sát lan can hết mức
93|throw the rest of a bunch away|vứt phần còn lại của cả bó
94|shift its weight|chuyển trọng lượng cơ thể
95|earned its trust|được nó tin
96|where the tide had stopped|chỗ nước triều dừng
97|in small stages|theo từng chặng nhỏ
98|cutting down on rubbish|giảm lượng rác
99|several minutes to adjust|vài phút để thích nghi
100|a passing remark|một lời nói thoáng qua
101|running through everybody else's reasons|nhắc lại lý do của từng người khác
102|could feel myself going red|cảm thấy mình đỏ mặt
103|ended up too far from the kerb|cuối cùng đỗ cách lề quá xa
104|just behind at the finish|ngay phía sau lúc về đích
105|build on something|phát triển thêm từ điều gì đó
106|lost my train of thought|mất mạch suy nghĩ
107|carried on without freezing|tiếp tục mà không bị khựng
108|just out of sight|ngay chỗ khuất tầm mắt
109|handing it in|nộp bài
111|stood back|lùi lại
112|the preparations|khâu chuẩn bị
113|a converted factory|nhà máy đã được cải tạo
114|calling for it|lên tiếng xin bóng
115|put aside|dành riêng
116|far above their level|quá khó so với trình độ
117|move forward|tiến triển
118|put some children at a disadvantage|khiến một số học sinh thiệt thòi
119|counted as urgent|được xem là khẩn cấp`;
