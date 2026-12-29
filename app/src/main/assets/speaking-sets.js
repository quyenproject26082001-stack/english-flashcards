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
    "I work as an Android developer.|Mình làm lập trình viên Android.",
    "I make drawing apps for children.|Mình làm ứng dụng vẽ cho trẻ em.",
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
// Details shared by related versions of the same answer. The work samples have
// their own seven levels, independent of the three general answer lengths.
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
    question === 0 ? versions[0] : versions[1],
    [...versions[1], simple],
    [...versions[2], simple],
    [...versions[3], simple],
    [...versions[4], example],
    [...versions[5], question === 0 ? example : reflection],
    [...versions[6], reflection],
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
  function story(topic, opening, action, ending, cue) {
    const setting = [
      ["The part I remember best is a small detail that might seem quite ordinary to anyone else.", "Điều mình nhớ nhất là chi tiết nhỏ có vẻ rất bình thường với người khác."],
      ["I can still picture the scene, even though I couldn't tell you the exact date.", "Mình vẫn hình dung rõ khung cảnh dù không nhớ chính xác ngày."],
      ["At the time I had no idea I would still be talking about it months later.", "Lúc đó mình không ngờ nhiều tháng sau vẫn kể lại chuyện này."],
      ["It's funny how clearly I remember the little details of what seemed like an ordinary day.", "Thật lạ là mình nhớ rất rõ những chi tiết nhỏ của một ngày tưởng như bình thường."],
    ][topic % 4];
    const lead = cue
      ? ["I'd like to tell you about a time a while back when I " + cue[0].replace(/\byour\b/g, "my").replace(/\byou\b/g, "I") + ".",
        "Mình muốn kể về một lần cách đây ít lâu khi mình " + cue[1] + "."]
      : sentence(opening);
    const context = cue ? sentence(opening) : setting;
    const detail = [
      ["What sticks in my mind is what happened next.", "Điều mình nhớ nhất là chuyện xảy ra tiếp theo."],
      ["There's one detail I always mention when I tell this story.", "Có một chi tiết mình luôn nhắc khi kể chuyện này."],
      ["If I had to pick one moment to describe, it would be this one.", "Nếu phải chọn một khoảnh khắc để kể thì mình chọn lúc này."],
    ][topic % 3];
    const reflection = [
      ["Looking back, I think I remember it so clearly because it caught me by surprise.", "Nhìn lại, mình nghĩ mình nhớ rõ như vậy vì chuyện đó nằm ngoài dự đoán."],
      ["It's the sort of experience that's easy to overlook until you try to explain why it meant so much to you.", "Đó là kiểu trải nghiệm dễ bị bỏ qua cho đến khi bạn thử giải thích vì sao nó có ý nghĩa với mình."],
      ["I didn't give it much thought at the time, but I see it rather differently now.", "Lúc đó mình không suy nghĩ nhiều nhưng giờ mình nhìn chuyện đó khá khác."],
    ][Math.floor(topic / 3) % 3];
    const short = [lead, context, sentence(action), sentence(ending)];
    const medium = [...short, reflection];
    const full = [lead, ...(cue ? [setting] : []), context, detail, sentence(action), sentence(ending), reflection];
    return [short, medium, full];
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
        ["On balance, I'd support the idea.", "Cân nhắc hai mặt thì mình ủng hộ."], pro,
        ["The main reservation I have is that " + minus + ".", "Điều mình băn khoăn nhất là " + bad + "."],
        ["Before making a commitment, I'd want to find out " + measure + ".", "Trước khi quyết định, mình muốn biết " + indicator + "."],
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
      return { prompt, answers: [full.slice(0, 2), full.slice(0, 3), full] };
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
  const earlier = speakingPractice.map((set) => {
    const [opening, action, ending, ...positions] = examples.get(set.topic);
    return {
      ...set, answers: story(set.topic, opening, action, ending),
      discussion: set.discussion.map((text, j) => {
        const position = sentence(positions[j]);
        const [en, vi] = illustrations.get(set.topic).slice(j * 2, j * 2 + 2);
        const example = ["For instance, " + en + ".", "Chẳng hạn, " + vi + "."];
        const full = [
          ["The way I see it, " + positions[j][0] + ".", "Theo cách mình nhìn nhận, " + positions[j][1] + "."],
          ["To give you a more concrete example, " + en + ".", "Lấy một ví dụ cụ thể hơn, " + vi + "."],
        ];
        return { prompt: line(text), answers: [[position], [position, example], full] };
      }),
    };
  });
  return [...earlier, ...tasks];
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
