const Speaking = (() => {
  const groups = [
    "Bản thân & gia đình",
    "Công việc & học tập",
    "Quê hương & nơi ở",
    "Thói quen",
    "Âm nhạc & giải trí",
    "Công nghệ",
    "Ăn uống",
    "Du lịch & đi lại",
    "Ngôn ngữ & giao tiếp",
    "Thiên nhiên",
    "Cảm xúc & tính cách",
    "Đời sống & giá trị",
  ];
  // Each block keeps its original topic and progress IDs. A tilde marks a removable
  // detail in the opening line. It is stripped before display or speech.
  const topics =
    `Introductions|Giới thiệu|meeting new people|làm quen người mới|hear different perspectives|lắng nghe nhiều góc nhìn
Do you like meeting new people?|Bạn thích làm quen không?|I do, especially in small groups.|Có, nhất là trong nhóm nhỏ.|Most of my new friends are people I've met through friends.|Đa số bạn mới của mình do bạn bè giới thiệu.|It helps to have someone there who knows us both.|Có người quen cả hai bên sẽ dễ hơn.
How do you introduce yourself?|Bạn giới thiệu bản thân thế nào?|I usually just say my name and what I do.|Mình thường chỉ nói tên và nghề.|I like to ask how people know the host.|Mình thích hỏi họ quen chủ nhà thế nào.|We often end up talking about music.|Cuối cùng bọn mình hay nói về nhạc.
Where do you meet people?|Bạn gặp người mới ở đâu?|Most of my new friends are people I've met through friends.|Mình quen phần lớn bạn mới qua bạn bè.|We usually meet over dinner.|Bọn mình hay gặp trong bữa tối.|Having someone in common makes it easy to start talking.|Có bạn chung thì dễ bắt chuyện.
What makes introductions easier?|Điều gì giúp bạn dễ làm quen?|It helps to have someone there who knows us both.|Có người quen cả hai bên sẽ dễ hơn.|They can point out something we have in common.|Họ có thể chỉ ra điểm chung của hai bên.|Once I know we both play music, I'm fine.|Biết cả hai cùng chơi nhạc là mình thoải mái.
What's a good conversation starter?|Nên bắt chuyện thế nào?|I like to ask how people know the host.|Mình hay hỏi mọi người quen chủ nhà thế nào.|There's usually a story behind it.|Thường đằng sau có một câu chuyện.|It's less formal than asking about their job.|Cách này đỡ khách sáo hơn hỏi nghề.
What do you talk about at parties?|Ở tiệc bạn nói chuyện gì?|We often end up talking about music.|Cuối cùng bọn mình hay nói về nhạc.|Someone asks about a song that's playing.|Có người hỏi bài đang phát.|Before long we're swapping playlists.|Chẳng mấy chốc cả nhóm chia sẻ danh sách nhạc.
Do you get nervous around strangers?|Bạn có ngại người lạ không?|I'm a bit quiet for the first few minutes.|Vài phút đầu mình hơi trầm.|I tend to wait for someone to introduce me.|Mình thường chờ người khác giới thiệu.|It helps to have someone there who knows us both.|Có người quen cả hai bên sẽ dễ hơn.
Who usually speaks first?|Ai thường lên tiếng trước?|I tend to wait for someone to introduce me.|Mình hay chờ được giới thiệu.|I'm a little shy at first.|Ban đầu mình hơi ngại.|Once we get going, I can talk for hours.|Bắt được chuyện rồi mình nói hàng giờ.
Are you good at remembering people?|Bạn nhớ người khác có giỏi không?|I remember what we talked about far better than names.|Mình nhớ chuyện đã nói hơn nhớ tên.|I got chatting to someone at a wedding last weekend.|Cuối tuần rồi mình bắt chuyện với một người ở đám cưới.|We knew all the words to the same songs.|Bọn mình thuộc lời cùng mấy bài hát.
When did you last meet someone new?|Lần gần nhất bạn quen ai đó là khi nào?|I got chatting to someone at a wedding last weekend.|Cuối tuần rồi mình bắt chuyện với một người ở đám cưới.|We knew all the words to the same songs.|Bọn mình thuộc lời cùng mấy bài hát.|I still have no idea what his name was.|Đến giờ mình vẫn không biết tên anh ấy.

Family|Gia đình|spending time with family|dành thời gian cho gia đình|stay close to everyone|giữ sự gắn bó với mọi người
What do you do as a family?|Cả nhà hay làm gì cùng nhau?|We usually catch up over dinner.|Nhà mình thường hỏi han nhau trong bữa tối.|Sunday's the one day we're all home for dinner.|Chỉ chủ nhật cả nhà mới có mặt ăn tối.|Dad usually takes over the kitchen on Sundays.|Chủ nhật bố thường phụ trách bếp.
Who do you live with?|Bạn sống với ai?|I live with my parents and my younger brother.|Mình ở cùng bố mẹ và em trai.|We usually catch up over dinner.|Nhà mình thường hỏi han nhau trong bữa tối.|Sunday's the one day we're all home for dinner.|Chỉ chủ nhật cả nhà mới có mặt ăn tối.
Who are you closest to in your family?|Trong nhà bạn thân ai nhất?|Probably my little brother.|Có lẽ là em trai mình.|We get on much better now we're older.|Lớn lên bọn mình hợp nhau hơn nhiều.|We used to fight over whose turn it was on the computer.|Hồi bé bọn mình hay tranh lượt dùng máy tính.
How often does everyone eat together?|Cả nhà ăn cùng nhau thường xuyên không?|Sunday's the one day we're all home for dinner.|Chỉ chủ nhật cả nhà mới có mặt ăn tối.|Dad usually takes over the kitchen on Sundays.|Chủ nhật bố thường phụ trách bếp.|There's usually a big pot of soup in the middle of the table.|Giữa bàn thường có nồi canh lớn.
Who cooks in your family?|Nhà bạn ai nấu cơm?|Dad usually takes over the kitchen on Sundays.|Chủ nhật bố thường phụ trách bếp.|There's usually a big pot of soup in the middle of the table.|Giữa bàn thường có nồi canh lớn.|Once we all sit down, nobody stops talking.|Cả nhà ngồi xuống là nói không ngừng.
Do you and your brother get on?|Bạn hòa thuận với em trai chứ?|We get on much better now we're older.|Lớn lên bọn mình hợp nhau hơn nhiều.|We used to fight over whose turn it was on the computer.|Hồi bé bọn mình hay tranh lượt dùng máy tính.|These days we play games together online.|Giờ hai anh em chơi game trực tuyến cùng nhau.
What did you argue about as children?|Hồi nhỏ các bạn cãi nhau vì chuyện gì?|We used to fight over whose turn it was on the computer.|Hồi bé bọn mình hay tranh lượt dùng máy tính.|These days we play games together online.|Giờ hai anh em chơi game trực tuyến cùng nhau.|He's much better than me, which he never lets me forget.|Em ấy giỏi hơn mình nhiều và cứ nhắc mình mãi.
What's a typical family meal like?|Bữa cơm gia đình bạn thường thế nào?|There's usually a big pot of soup in the middle of the table.|Giữa bàn thường có nồi canh lớn.|Once we all sit down, nobody stops talking.|Cả nhà ngồi xuống là nói không ngừng.|We can easily spend an hour there after we've finished eating.|Ăn xong cả nhà có thể ngồi đó thêm cả tiếng.
Is your family quite talkative?|Gia đình bạn hay trò chuyện không?|Once we sit down nobody stops talking.|Cứ ngồi xuống là cả nhà nói không ngừng.|Sunday lunches are the loudest.|Bữa trưa chủ nhật ồn nhất.|There's usually more than one conversation going on.|Thường có vài cuộc trò chuyện cùng lúc.
What do you do with your brother these days?|Giờ bạn hay làm gì với em trai?|These days we play games together online.|Giờ hai anh em chơi game cùng nhau trên mạng.|We usually play on the same team.|Bọn mình hay chơi cùng đội.|He's much better than me, which he never lets me forget.|Em ấy giỏi hơn mình nhiều và cứ nhắc mãi.

Friends|Bạn bè|catching up with friends|hỏi thăm bạn bè|feel less isolated|bớt cô đơn
How do you keep in touch with friends?|Bạn giữ liên lạc với bạn bè thế nào?|There's a group chat for my old school friends.|Mình có nhóm chat với bạn học cũ.|Someone posts something almost every day.|Gần như ngày nào cũng có người đăng gì đó.|It's mostly silly photos from our school days.|Chủ yếu là ảnh ngộ nghĩnh thời đi học.
How often do you message your friends?|Bạn nhắn tin bạn bè bao lâu một lần?|Someone posts something almost every day.|Gần như ngày nào cũng có người đăng gì đó.|It's mostly silly photos from our school days.|Chủ yếu là ảnh ngộ nghĩnh thời đi học.|My oldest friend has a real knack for making me laugh.|Bạn thân lâu năm nhất rất biết cách làm mình cười.
What do you share with friends online?|Bạn chia sẻ gì với bạn qua mạng?|It's mostly silly photos from our school days.|Chủ yếu là ảnh ngộ nghĩnh thời đi học.|My oldest friend has a real knack for making me laugh.|Bạn thân lâu năm nhất rất biết cách làm mình cười.|She can tell when I've had a rough day.|Bạn ấy nhận ra khi mình có một ngày tồi tệ.
Who makes you laugh the most?|Ai khiến bạn cười nhiều nhất?|My oldest friend makes me laugh the most.|Bạn lâu năm nhất làm mình cười nhiều nhất.|She's brilliant at impressions.|Bạn ấy bắt chước người khác rất giỏi.|She can still do our old head teacher's voice.|Đến giờ vẫn làm được giọng thầy hiệu trưởng cũ.
What do you like about your best friend?|Bạn thích gì ở bạn thân?|She can tell when I've had a rough day.|Bạn ấy biết khi mình có một ngày tệ.|I don't have to spell it out.|Mình không phải nói ra.|She just turns up with coffee.|Bạn ấy cứ thế mang cà phê đến.
What do you do when a friend's upset?|Bạn làm gì khi bạn bè buồn?|In our group we usually take each other out for coffee.|Trong nhóm mình mọi người hay rủ nhau đi cà phê.|There's a little café opposite our old school.|Có một quán cà phê nhỏ đối diện trường cũ.|We met up on Saturday for the first time in months.|Hôm thứ bảy bọn mình gặp nhau sau mấy tháng.
Where do you meet up with friends?|Các bạn hay gặp ở đâu?|There's a little café opposite our old school.|Có một quán cà phê nhỏ đối diện trường cũ.|We met up on Saturday for the first time in months.|Hôm thứ bảy bọn mình gặp nhau sau mấy tháng.|It's quite tricky getting everyone together these days.|Giờ hẹn đủ mọi người khá khó.
When did you last see your friends?|Lần cuối bạn gặp bạn bè là khi nào?|We met up on Saturday for the first time in months.|Hôm thứ bảy bọn mình gặp nhau sau mấy tháng.|It's quite tricky getting everyone together these days.|Giờ hẹn đủ mọi người khá khó.|Two of my closest friends have moved abroad.|Hai người bạn thân nhất của mình đã ra nước ngoài.
Is it easy to find time for friends?|Bạn dễ sắp xếp thời gian gặp bạn không?|It's quite tricky getting everyone together these days.|Giờ hẹn đủ mọi người khá khó.|Two of my closest friends have moved abroad.|Hai người bạn thân nhất của mình đã ra nước ngoài.|We're in three different time zones now.|Giờ bọn mình ở ba múi giờ khác nhau.
Have any of your friends moved away?|Bạn có người bạn nào chuyển đi xa không?|Two of my closest friends have moved abroad.|Hai người bạn thân nhất của mình đã ra nước ngoài.|We're in three different time zones now.|Giờ bọn mình ở ba múi giờ khác nhau.|Even arranging a call takes a bit of planning.|Đến gọi điện cũng phải thu xếp trước.

Childhood|Tuổi thơ|looking through childhood photos|xem ảnh hồi nhỏ|recall little details|nhớ lại những chi tiết nhỏ
Do you still have any childhood photos?|Bạn còn giữ ảnh hồi nhỏ không?|Mum has a whole drawer full of them.|Mẹ mình giữ cả một ngăn kéo ảnh.|There's one of me on my first bike.|Có tấm mình ngồi trên chiếc xe đạp đầu tiên.|I got a bright red bike for my sixth birthday.|Sinh nhật sáu tuổi mình được tặng xe đạp đỏ chói.
Which childhood photo do you like best?|Bạn thích ảnh hồi nhỏ nào nhất?|There's one of me on my first bike.|Có tấm mình ngồi trên chiếc xe đạp đầu tiên.|I got a bright red bike for my sixth birthday.|Sinh nhật sáu tuổi mình được tặng xe đạp đỏ chói.|My grandfather taught me in the lane behind our house.|Ông dạy mình ở con ngõ sau nhà.
What was your favourite childhood present?|Hồi nhỏ bạn thích món quà nào nhất?|I got a bright red bike for my sixth birthday.|Sinh nhật sáu tuổi mình được tặng xe đạp đỏ chói.|My grandfather taught me in the lane behind our house.|Ông dạy mình ở con ngõ sau nhà.|We had a whole lane almost to ourselves.|Bọn mình gần như có cả con ngõ để chơi.
Who taught you to ride a bike?|Ai dạy bạn đi xe đạp?|My grandfather taught me in the lane behind our house.|Ông dạy mình ở ngõ sau nhà.|He ran beside me holding the saddle.|Ông chạy bên cạnh giữ yên xe.|I didn't even notice when he let go.|Ông buông tay lúc nào mình chẳng biết.
Where did you play as a child?|Hồi nhỏ bạn chơi ở đâu?|We had a whole lane almost to ourselves.|Bọn mình gần như có cả con ngõ để chơi.|I was outside from the minute I got home from school.|Đi học về là mình ra ngoài chơi ngay.|All the kids on our street played together.|Lũ trẻ trên phố mình chơi chung hết.
Did you spend much time outside?|Hồi nhỏ bạn có hay ra ngoài không?|I was outside from the minute I got home from school.|Đi học về là mình ra ngoài chơi ngay.|All the kids on our street played together.|Lũ trẻ trên phố mình chơi chung hết.|We'd play hide and seek until it got dark.|Bọn mình hay chơi trốn tìm đến tối.
Who did you play with?|Bạn thường chơi cùng ai?|All the kids on our street played together.|Lũ trẻ trên phố mình chơi chung hết.|We'd play hide and seek until it got dark.|Bọn mình hay chơi trốn tìm đến tối.|I was the one you could hear from the other end of the street.|Mình là đứa đứng đầu phố bên kia vẫn nghe được tiếng.
What games did you play growing up?|Hồi nhỏ bạn chơi trò gì?|We played hide and seek until dark.|Bọn mình chơi trốn tìm đến tối.|I was terrible at hiding.|Mình trốn rất dở.|I always gave myself away by laughing.|Lúc nào mình cũng cười lộ chỗ.
Were you a quiet child?|Hồi nhỏ bạn có trầm không?|I was the loudest kid on the street.|Mình là đứa ồn nhất phố.|My parents could hear me from the kitchen.|Bố mẹ ngồi trong bếp cũng nghe thấy.|They always knew where to find me.|Lúc nào bố mẹ cũng biết mình ở đâu.
What do you miss about being a child?|Bạn nhớ gì nhất thời thơ ấu?|I miss having whole afternoons to do whatever I liked.|Mình nhớ những buổi chiều tha hồ làm điều mình thích.|Nobody had to make plans to see their friends.|Chẳng ai phải lên lịch gặp bạn bè.|You just stepped outside and there they were.|Cứ bước ra đường là gặp nhau rồi.

Birthdays|Sinh nhật|celebrating birthdays|mừng sinh nhật|make someone feel special|khiến ai đó thấy mình đặc biệt
How do you like to spend your birthday?|Bạn thích đón sinh nhật thế nào?|I'm happiest having a quiet meal with friends.|Mình thích nhất là ăn một bữa ấm cúng với bạn.|We went to a tiny Italian place near my flat.|Bọn mình đến quán Ý nhỏ gần căn hộ của mình.|There were just four of us.|Chỉ có bốn người thôi.
Where did you celebrate your last birthday?|Sinh nhật trước bạn mừng ở đâu?|We went to a tiny Italian place near my flat.|Bọn mình đến quán Ý nhỏ gần căn hộ của mình.|There were just four of us.|Chỉ có bốn người thôi.|I'd rather have time to talk to everyone properly.|Mình thích có thời gian trò chuyện tử tế với từng người hơn.
Who came to your birthday meal?|Ai đến ăn sinh nhật bạn?|There were just four of us.|Chỉ có bốn người thôi.|I'd rather have time to talk to everyone properly.|Mình thích có thời gian trò chuyện tử tế với từng người hơn.|I get a bit embarrassed when everyone looks at me.|Mình hơi ngượng khi mọi người nhìn mình.
Do you like big birthday parties?|Bạn thích tiệc sinh nhật lớn không?|I prefer small gatherings.|Mình thích tụ tập ít người.|I want time to talk to everyone properly.|Mình muốn có thời gian trò chuyện với từng người.|At big parties I barely get past saying hello.|Tiệc lớn nhiều khi chỉ kịp chào.
Do you enjoy being the centre of attention?|Bạn có thích được chú ý không?|I get embarrassed when everyone looks at me.|Mọi người nhìn là mình ngượng.|The birthday song is the worst bit.|Lúc hát mừng sinh nhật là ngượng nhất.|I never know where to look.|Mình chẳng biết nhìn đâu.
Do you like birthday surprises?|Bạn thích được bất ngờ dịp sinh nhật không?|It depends on the surprise.|Còn tùy bất ngờ gì.|Once they got the entire restaurant to sing to me.|Có lần họ nhờ cả nhà hàng hát tặng mình.|I once blew out the candles on someone else's cake.|Có lần mình thổi nến trên bánh của người khác.
Have your friends ever surprised you?|Bạn bè từng làm bạn bất ngờ chưa?|Once my friends got the whole restaurant to sing to me.|Có lần bạn bè nhờ cả nhà hàng hát tặng mình.|I went bright red.|Mặt mình đỏ bừng.|I can laugh about it now.|Giờ nhớ lại thì thấy vui.
Do you have a funny birthday memory?|Bạn có kỷ niệm sinh nhật nào vui không?|I once blew out the candles on someone else's cake.|Có lần mình thổi nến trên bánh của người khác.|My cousin and I were born on the same day, two years apart.|Mình và anh họ sinh cùng ngày cách nhau hai năm.|We used to have a joint party at my aunt's house.|Ngày xưa bọn mình hay tổ chức chung ở nhà cô.
Do you know anyone who shares your birthday?|Bạn có quen ai cùng ngày sinh không?|My cousin and I were born on the same day, two years apart.|Mình và anh họ sinh cùng ngày cách nhau hai năm.|We used to have a joint party at my aunt's house.|Ngày xưa bọn mình hay tổ chức chung ở nhà cô.|We each got our own cake, though.|Nhưng mỗi đứa vẫn có bánh riêng.
Were birthdays different when you were little?|Hồi nhỏ sinh nhật khác bây giờ thế nào?|We used to have a joint party at my aunt's house.|Ngày xưa bọn mình hay tổ chức chung ở nhà cô.|We each got our own cake, though.|Nhưng mỗi đứa vẫn có bánh riêng.|Mine was always chocolate.|Bánh của mình lúc nào cũng vị sô cô la.

Gifts|Quà tặng|making gifts by hand|tự làm quà|show people I care|thể hiện sự quan tâm
What sort of gifts do you give?|Bạn hay tặng quà gì?|I like giving people things I've made.|Mình thích tặng đồ tự làm.|I made a little photo album for a friend.|Mình làm một album ảnh nhỏ tặng bạn.|I try to think of something we've done together.|Mình cố nhớ lại chuyện hai đứa từng làm cùng nhau.
What was the last present you gave?|Món quà gần nhất bạn tặng là gì?|I made a little photo album for a friend.|Mình làm một album ảnh nhỏ tặng bạn.|I try to think of something we've done together.|Mình cố nhớ lại chuyện hai đứa từng làm cùng nhau.|I keep ticket stubs from trips with friends.|Mình giữ cuống vé những chuyến đi cùng bạn.
How do you choose a present?|Bạn chọn quà thế nào?|I try to think of something we've done together.|Mình cố nhớ lại chuyện hai đứa từng làm cùng nhau.|I keep ticket stubs from trips with friends.|Mình giữ cuống vé những chuyến đi cùng bạn.|I often stick a little souvenir on the wrapping paper.|Mình hay dán một kỷ vật nhỏ lên giấy gói.
Do you keep souvenirs to give people?|Bạn có giữ kỷ vật để tặng không?|I keep ticket stubs from trips with friends.|Mình giữ cuống vé những chuyến đi cùng bạn.|I put them inside birthday cards.|Mình kẹp vào thiệp sinh nhật.|It's a nice reminder of a day out together.|Đó là cách hay để gợi nhớ lần đi chơi.
Do you wrap presents yourself?|Bạn tự gói quà không?|I often stick a little souvenir on the wrapping paper.|Mình hay dán một kỷ vật nhỏ lên giấy gói.|A handwritten note means more to me than fancy wrapping.|Lời nhắn viết tay quý hơn giấy gói đẹp.|I've still got all the cards my sister sent me.|Mình vẫn giữ mọi tấm thiệp chị gửi.
Is the card important to you?|Thiệp có quan trọng với bạn không?|A handwritten note means more to me than fancy wrapping.|Lời nhắn viết tay quý hơn giấy gói đẹp.|I've still got all the cards my sister sent me.|Mình vẫn giữ mọi tấm thiệp chị gửi.|My sister remembers the tiniest things I mention.|Chị mình nhớ cả những điều nhỏ xíu mình kể.
What presents do you keep?|Bạn giữ lại những món quà nào?|I've still got all the cards my sister sent me.|Mình vẫn giữ mọi tấm thiệp chị gửi.|My sister remembers the tiniest things I mention.|Chị mình nhớ cả những điều nhỏ xíu mình kể.|I once got a travel mug that actually fits in my bag.|Có lần mình được tặng cốc giữ nhiệt vừa túi.
Who gives you the most thoughtful gifts?|Ai tặng bạn quà tinh tế nhất?|My sister remembers the tiniest things I mention.|Chị mình nhớ cả những điều nhỏ xíu mình kể.|I once got a travel mug that actually fits in my bag.|Có lần mình được tặng cốc giữ nhiệt vừa túi.|I love getting something I'll use every morning.|Mình thích nhận đồ dùng được mỗi sáng.
Have you ever received a really useful present?|Bạn từng nhận quà rất hữu dụng chưa?|I once got a travel mug that actually fits in my bag.|Có lần mình được tặng cốc giữ nhiệt vừa túi.|I love getting something I'll use every morning.|Mình thích nhận đồ dùng được mỗi sáng.|It reminds me of whoever gave it to me.|Nó khiến mình nhớ người tặng.
Do you like practical gifts?|Bạn thích quà thiết thực không?|I love getting something I'll use every morning.|Mình thích nhận đồ dùng được mỗi sáng.|It reminds me of whoever gave it to me.|Nó khiến mình nhớ người tặng.|You don't get that with a gift voucher.|Phiếu quà tặng khó đem lại cảm giác đó.

Names|Tên gọi|learning the stories behind names|tìm hiểu ý nghĩa tên gọi|remember people better|nhớ mọi người lâu hơn
Do you like your name?|Bạn thích tên mình không?|I like it more now than I used to.|Giờ mình thích hơn trước.|It was a really popular name when I was born.|Hồi mình sinh ra tên này rất phổ biến.|There were three of us in my class alone.|Riêng lớp mình đã có ba người trùng tên.
Is your name common?|Tên bạn có phổ biến không?|It was a really popular name when I was born.|Hồi mình sinh ra tên này rất phổ biến.|There were three of us in my class alone.|Riêng lớp mình đã có ba người trùng tên.|Everyone called me Mouse.|Ai cũng gọi mình là Chuột.
Did anyone at school have the same name?|Ở trường có ai trùng tên bạn không?|There were three of us in my class alone.|Riêng lớp mình đã có ba người trùng tên.|Everyone called me Mouse.|Ai cũng gọi mình là Chuột.|Apparently I barely spoke in my first year at school.|Nghe kể năm đầu đi học mình ít nói lắm.
Did you have a nickname at school?|Hồi đi học bạn có biệt danh không?|Everyone called me Mouse.|Ai cũng gọi mình là Chuột.|Apparently I barely spoke in my first year at school.|Nghe kể năm đầu đi học mình ít nói lắm.|My oldest friends still call me that occasionally.|Bạn lâu năm đôi khi vẫn gọi thế.
How did you get your nickname?|Biệt danh của bạn từ đâu ra?|Apparently I barely spoke in my first year at school.|Nghe kể hồi lớp một mình ít nói lắm.|My teacher said I was as quiet as a mouse.|Cô bảo mình im như chuột.|The name stuck.|Biệt danh ấy theo mình luôn.
Do your friends still use your nickname?|Bạn bè còn gọi biệt danh không?|My oldest friends still call me that occasionally.|Bạn lâu năm đôi khi vẫn gọi thế.|At work I just go by my first name.|Đi làm mình chỉ dùng tên riêng.|People often leave out a letter when they write it.|Khi viết mọi người hay bỏ sót một chữ.
Do you use your full name at work?|Ở chỗ làm bạn dùng tên đầy đủ không?|At work I just go by my first name.|Đi làm mình chỉ dùng tên riêng.|People often leave out a letter when they write it.|Khi viết mọi người hay bỏ sót một chữ.|I wouldn't change the spelling even though it's unusual.|Dù cách viết lạ mình vẫn không muốn đổi.
Do people ever get your name wrong?|Mọi người có hay nhầm tên bạn không?|People often leave out a letter when they write it.|Khi viết mọi người hay bỏ sót một chữ.|I wouldn't change the spelling even though it's unusual.|Dù cách viết lạ mình vẫn không muốn đổi.|My grandmother chose it.|Bà đặt tên cho mình.
Would you ever change your name?|Bạn có muốn đổi tên không?|I wouldn't change the spelling even though it's unusual.|Dù cách viết lạ mình vẫn không muốn đổi.|My grandmother chose it.|Bà đặt tên cho mình.|She named me after a character in her favourite book.|Bà đặt theo nhân vật trong cuốn sách bà thích nhất.
Who picked your name?|Ai đặt tên cho bạn?|My grandmother chose it.|Bà đặt tên cho mình.|She named me after a character in her favourite book.|Bà đặt theo nhân vật trong cuốn sách bà thích nhất.|She gave me a copy when I turned twelve.|Năm mình mười hai tuổi bà tặng mình một bản.

Relatives|Họ hàng|visiting relatives|thăm họ hàng|keep family stories alive|lưu giữ chuyện gia đình
How often do you see your relatives?|Bao lâu bạn gặp họ hàng một lần?|I see some of my cousins most weekends.|Hầu như cuối tuần nào mình cũng gặp vài anh chị em họ.|Three of my cousins live within walking distance.|Ba người em họ ở gần đến mức đi bộ được.|I see my youngest cousin almost every day.|Mình gặp đứa em họ út gần như mỗi ngày.
Do your relatives live nearby?|Họ hàng bạn ở gần không?|Three of my cousins live within walking distance.|Ba người em họ ở gần đến mức đi bộ được.|I see my youngest cousin almost every day.|Mình gặp đứa em họ út gần như mỗi ngày.|I sometimes pick my cousin up from school.|Thỉnh thoảng mình đón em họ tan học.
Which relative do you see most?|Bạn hay gặp ai nhất trong họ?|I see my youngest cousin almost every day.|Mình gặp đứa em họ út gần như mỗi ngày.|I sometimes pick my cousin up from school.|Thỉnh thoảng mình đón em họ tan học.|We often stop for a snack on the way home.|Bọn mình hay ghé ăn quà trên đường về.
Do you help out with younger relatives?|Bạn có phụ chăm các em họ không?|I sometimes pick my cousin up from school.|Thỉnh thoảng mình đón em họ tan học.|We often stop for a snack on the way home.|Bọn mình hay ghé ăn quà trên đường về.|We all gravitate towards my aunt's kitchen.|Mọi người hay tụ lại ở bếp nhà cô.
What do you do with your cousins?|Bạn làm gì với anh chị em họ?|We often stop for a snack on the way home.|Bọn mình hay ghé ăn nhẹ trên đường về.|There's a noodle stall near the school.|Gần trường có quán mì.|We tell each other about our day over a bowl.|Hai anh em vừa ăn vừa kể chuyện.
Where does your extended family meet?|Đại gia đình bạn gặp ở đâu?|We all gravitate towards my aunt's kitchen.|Mọi người hay tụ lại ở bếp nhà cô.|My aunt makes an amazing noodle soup.|Cô mình nấu mì nước ngon tuyệt.|We all went round to my aunt's last month.|Tháng trước cả nhà tập trung bên nhà cô.
Who's the best cook in your family?|Trong họ ai nấu ngon nhất?|My aunt makes an amazing noodle soup.|Cô mình nấu mì nước ngon tuyệt.|We all went round to my aunt's last month.|Tháng trước cả nhà tập trung bên nhà cô.|Someone always brings out the old photo albums.|Lúc nào cũng có người lấy album cũ ra.
When did you last have a family gathering?|Lần gần nhất họp họ là khi nào?|We all went round to my aunt's last month.|Tháng trước cả nhà tập trung bên nhà cô.|Someone always brings out the old photo albums.|Lúc nào cũng có người lấy album cũ ra.|My uncle can keep us entertained for hours.|Chú mình có thể khiến cả nhà cười vui hàng giờ.
What happens at family gatherings?|Khi họp mặt mọi người hay làm gì?|Someone always brings out the old photo albums.|Lúc nào cũng có người lấy album cũ ra.|My uncle can keep us entertained for hours.|Chú mình có thể khiến cả nhà cười vui hàng giờ.|He remembers every trick the cousins played on each other.|Chú nhớ mọi trò anh chị em họ trêu nhau.
Who tells the best family stories?|Ai kể chuyện gia đình hay nhất?|My uncle can keep us entertained for hours.|Chú mình có thể khiến cả nhà cười vui hàng giờ.|He remembers every trick the cousins played on each other.|Chú nhớ mọi trò anh chị em họ trêu nhau.|His version gets a little wilder every year.|Năm nào chú kể cũng thêm thắt kịch tính hơn.

Neighbours|Hàng xóm|chatting with neighbours|trò chuyện với hàng xóm|feel at home|thấy thân thuộc
Do you know your neighbours?|Bạn có biết hàng xóm không?|I know the couple next door quite well.|Mình khá thân với hai vợ chồng bên cạnh.|We first spoke when their dog ran into my garden.|Lần đầu nói chuyện là khi chó nhà họ chạy vào vườn mình.|There's a very friendly dog next door.|Nhà bên có chú chó rất thân thiện.
How did you meet your neighbours?|Bạn quen hàng xóm ra sao?|We first spoke when their dog ran into my garden.|Lần đầu nói chuyện là khi chó nhà họ chạy vào vườn mình.|There's a very friendly dog next door.|Nhà bên có chú chó rất thân thiện.|I often see them out walking the dog.|Mình hay gặp họ lúc họ dắt chó đi dạo.
Do your neighbours have pets?|Hàng xóm có nuôi thú cưng không?|There's a very friendly dog next door.|Nhà bên có chú chó rất thân thiện.|He greets me at the gate every morning.|Sáng nào nó cũng ra cổng chào mình.|He knows which pocket I keep treats in.|Nó biết mình để đồ ăn ở túi nào.
Where do you bump into your neighbours?|Bạn tình cờ gặp hàng xóm ở đâu?|I often see them out walking the dog.|Mình hay gặp họ lúc họ dắt chó đi dạo.|We swap tips on places to eat nearby.|Bọn mình mách nhau quán ăn gần nhà.|I found my favourite bakery thanks to a neighbour.|Nhờ hàng xóm mình tìm được tiệm bánh yêu thích.
What do you chat about with neighbours?|Bạn hay nói gì với hàng xóm?|We swap tips on places to eat nearby.|Bọn mình mách nhau quán ăn gần nhà.|I found my favourite bakery thanks to a neighbour.|Nhờ hàng xóm mình tìm được tiệm bánh yêu thích.|I sometimes bring back an extra loaf for the couple next door.|Đôi khi mình mua thêm ổ bánh cho nhà bên.
Have you ever taken a neighbour's advice?|Bạn từng nghe theo lời hàng xóm chưa?|I found my favourite bakery thanks to a neighbour.|Nhờ hàng xóm mình tìm được tiệm bánh yêu thích.|I sometimes bring back an extra loaf for the couple next door.|Đôi khi mình mua thêm ổ bánh cho nhà bên.|We do each other little favours all the time.|Bọn mình thường xuyên giúp nhau những việc nhỏ.
Do you ever bring food to your neighbours?|Bạn có mang đồ ăn cho hàng xóm không?|I sometimes bring back an extra loaf for the couple next door.|Đôi khi mình mua thêm ổ bánh cho nhà bên.|We do each other little favours all the time.|Bọn mình thường xuyên giúp nhau những việc nhỏ.|The people next door usually water my plants.|Nhà bên thường tưới cây giúp mình.
Do neighbours help each other where you live?|Chỗ bạn hàng xóm có giúp nhau không?|We do each other little favours all the time.|Bọn mình thường xuyên giúp nhau những việc nhỏ.|The people next door usually water my plants.|Nhà bên thường tưới cây giúp mình.|For me it's someone I can trust with a spare key.|Với mình là người có thể tin tưởng giao chìa khóa dự phòng.
Who looks after your home when you're away?|Bạn đi vắng ai trông nhà?|The people next door usually water my plants.|Nhà bên thường tưới cây giúp mình.|For me it's someone I can trust with a spare key.|Với mình là người có thể tin tưởng giao chìa khóa dự phòng.|I've locked myself out twice this year.|Năm nay mình đã quên chìa khóa trong nhà hai lần.
What makes someone a good neighbour?|Theo bạn hàng xóm tốt là thế nào?|For me it's someone I can trust with a spare key.|Với mình là người có thể tin tưởng giao chìa khóa dự phòng.|I've locked myself out twice this year.|Năm nay mình đã quên chìa khóa trong nhà hai lần.|Luckily both times someone next door was home.|May mà cả hai lần nhà bên đều có người.

Family traditions|Nếp nhà|keeping family traditions alive|giữ nếp nhà|connect with older generations|gắn kết với thế hệ trước
Does your family have any special traditions?|Nhà bạn có truyền thống gì riêng không?|We get together to make dumplings every winter.|Mùa đông nào nhà mình cũng tụ tập làm bánh há cảo.|It goes back to my grandparents.|Nếp đó có từ đời ông bà.|We still use my grandmother's recipe for the filling.|Cả nhà vẫn dùng công thức làm nhân của bà.
Who started that family tradition?|Ai khởi xướng truyền thống đó?|It goes back to my grandparents.|Nếp đó có từ đời ông bà.|We still use my grandmother's recipe for the filling.|Cả nhà vẫn dùng công thức làm nhân của bà.|I learnt by watching my grandmother.|Mình học bằng cách xem bà làm.
Are there any old recipes in your family?|Nhà bạn có công thức gia truyền không?|We still use my grandmother's recipe for the filling.|Cả nhà vẫn dùng công thức làm nhân của bà.|I learnt by watching my grandmother.|Mình học bằng cách xem bà làm.|Getting the folds right took me ages.|Mình mất rất lâu mới gấp đúng nếp.
How did you learn to make your family dish?|Bạn học làm món gia truyền thế nào?|I learnt by watching my grandmother.|Mình học bằng cách xem bà làm.|Getting the folds right took me ages.|Mình mất rất lâu mới gấp đúng nếp.|I was always put in charge of rolling out the dough.|Mình luôn được giao việc cán bột.
Was it hard to learn?|Học làm món đó khó không?|Getting the folds right took me ages.|Mình mất lâu mới gấp đúng nếp.|My first few dumplings burst open.|Mấy chiếc đầu bục hết.|Now I can almost keep up with my grandmother.|Giờ mình gần theo kịp bà.
What was your job at family celebrations?|Hồi bé bạn phụ trách gì dịp họp mặt?|I was always put in charge of rolling out the dough.|Mình luôn được giao việc cán bột.|Even the little ones get a bit of dough to play with.|Cả mấy đứa nhỏ cũng được phát bột để nghịch.|I love how everyone ends up around one table.|Mình thích cảnh cả nhà quây quanh một bàn.
Do children join in with family traditions?|Trẻ con có tham gia vào nếp nhà không?|Even the little ones get a bit of dough to play with.|Cả mấy đứa nhỏ cũng được phát bột để nghịch.|I love how everyone ends up around one table.|Mình thích cảnh cả nhà quây quanh một bàn.|My cousins join in by video call now.|Giờ anh chị em họ tham gia qua video.
What do you enjoy most about family traditions?|Bạn thích nhất điều gì ở nếp nhà?|I love how everyone ends up around one table.|Mình thích cảnh mọi người quây quần một bàn.|Even my quietest cousin joins in.|Cả em họ ít nói nhất cũng tham gia.|We catch up while we work.|Vừa làm cả nhà vừa hỏi han nhau.
Have your family traditions changed?|Truyền thống nhà bạn thay đổi chưa?|My cousins join in by video call now.|Giờ anh chị em họ tham gia qua video.|I'd love to keep our dumpling days going.|Mình muốn duy trì những ngày cả nhà làm há cảo.|We've started writing down the recipes.|Cả nhà bắt đầu ghi lại công thức.
Is there a tradition you'd like to carry on?|Bạn muốn tiếp nối truyền thống nào?|I'd love to keep our dumpling days going.|Mình muốn duy trì những ngày cả nhà làm há cảo.|We've started writing down the recipes.|Cả nhà bắt đầu ghi lại công thức.|Until recently, everything was measured by eye.|Mãi gần đây mọi người vẫn đong bằng mắt.

Work|Công việc|working in a team|làm việc nhóm|spot mistakes early|phát hiện sai sót sớm
Do you work or are you a student?|Bạn đi làm hay đi học?|I work full time at a small design studio.|Mình làm toàn thời gian ở một studio thiết kế nhỏ.|We design packaging for local businesses.|Bọn mình thiết kế bao bì cho doanh nghiệp địa phương.|It's still a bit of a thrill to see something I've worked on in a shop.|Mình vẫn thấy háo hức khi gặp sản phẩm mình thiết kế trong cửa hàng.
What's the best part of your job?|Bạn thích nhất phần nào trong công việc?|I love the first meeting with a new client.|Mình thích buổi đầu gặp khách hàng mới.|They'll often bring in a rough sketch.|Họ thường mang theo một bản phác thảo.|I get to work out what they actually have in mind.|Mình được tìm hiểu xem họ thực sự hình dung điều gì.
How long have you been doing this job?|Bạn làm việc này bao lâu rồi?|It's been just over three years.|Hơn ba năm một chút rồi.|I started out helping one of the senior designers.|Lúc đầu mình hỗ trợ một anh thiết kế chính.|Now I take projects from the first sketch right through to print.|Giờ mình phụ trách dự án từ phác thảo tới tận lúc in.
What made you choose that career?|Điều gì khiến bạn chọn nghề đó?|I wanted a job where I could draw.|Mình muốn làm nghề được vẽ.|At school I used to design posters for the drama club.|Hồi đi học mình hay thiết kế áp phích cho câu lạc bộ kịch.|It took me a while to realise I could actually get paid for it.|Mãi sau mình mới nhận ra có thể kiếm tiền từ việc đó.
What would you change about your job?|Bạn muốn thay đổi điều gì ở công việc?|I'd have fewer meetings in the morning.|Mình muốn bớt họp buổi sáng.|That's when I do my best work.|Đó là lúc mình làm tốt nhất.|Once I lose my train of thought it can take ages to get back into it.|Một khi mất mạch suy nghĩ thì rất lâu mình mới bắt nhịp lại.
Who do you work with most closely?|Bạn làm việc sát nhất với ai?|I work closely with our photographer.|Mình làm việc sát với nhiếp ảnh gia của nhóm.|We share a desk on shoot days.|Những hôm chụp ảnh bọn mình ngồi chung bàn.|That way I can see straight away if a photo fits the layout.|Nhờ thế mình biết ngay ảnh có hợp bố cục không.
Is your workplace usually busy?|Chỗ làm thường bận không?|It gets hectic just before a deadline.|Gần hạn chót là bận túi bụi.|Everyone wants one last change.|Ai cũng muốn sửa lần cuối.|Last Friday we went through six shades of green in an hour.|Thứ sáu rồi chỉ trong một giờ bọn mình thử sáu sắc xanh lá.
Do you prefer working from home or going into the office?|Bạn thích làm ở nhà hay đến văn phòng?|I'd pick the office most days.|Hầu hết các ngày mình chọn văn phòng.|I like bouncing ideas off my colleagues.|Mình thích trao đổi ý tưởng với đồng nghiệp.|A two-minute chat can save me a whole afternoon of guessing.|Nói chuyện hai phút có thể giúp mình khỏi đoán mò cả chiều.
What was your first day at work like?|Ngày đầu đi làm của bạn thế nào?|I was terrified of making a mistake.|Mình rất sợ mắc lỗi.|My first task was to check the spelling on a menu.|Việc đầu tiên là soát chính tả thực đơn.|I must have read that menu a dozen times.|Chắc mình đọc đi đọc lại thực đơn đó cả chục lần.
Can you see yourself doing the same job in ten years?|Mười năm nữa bạn còn muốn làm công việc này không?|I'd like to stay in design.|Mình muốn tiếp tục theo ngành thiết kế.|I'd love to run a small studio of my own one day.|Một ngày nào đó mình muốn có studio riêng.|I just hope I'd still have time to pick up a pencil.|Mình chỉ hy vọng khi đó vẫn có thời gian cầm bút vẽ.

Studies|Học tập|studying with friends|học cùng bạn|see a problem from another angle|nhìn vấn đề từ góc khác
Do you prefer studying alone or with others?|Bạn thích tự học hay học cùng người khác?|I like to start on my own.|Mình thích bắt đầu một mình.|I need a bit of quiet to get my head around a new idea.|Mình cần chút yên tĩnh để hiểu ý mới.|Once I've done that, talking it through with a friend really helps.|Khi đã hiểu sơ thì trao đổi với bạn rất hữu ích.
What did you study at university?|Bạn học ngành gì ở đại học?|I studied economics.|Mình học kinh tế.|I was particularly interested in how people make spending decisions.|Mình đặc biệt quan tâm cách mọi người quyết định chi tiêu.|We even ran a little experiment in the university shop.|Bọn mình còn làm một thí nghiệm nhỏ tại cửa hàng trong trường.
Where did you go to university?|Bạn học đại học ở đâu?|I went to a university in my hometown.|Mình học đại học ngay quê nhà.|It was a short bus ride from my parents' place.|Từ nhà bố mẹ chỉ cần đi xe buýt một đoạn.|I could leave home at eight and still get a coffee before class.|Tám giờ ra khỏi nhà vẫn kịp uống cà phê trước giờ học.
Do you still use what you learnt at university?|Bạn còn dùng kiến thức đã học ở đại học không?|Yes, especially the statistics.|Có, nhất là thống kê.|I work with sales figures every week.|Tuần nào mình cũng làm việc với số liệu bán hàng.|Being able to spot a misleading graph comes in surprisingly handy.|Nhận ra biểu đồ gây hiểu lầm hữu ích đến bất ngờ.
Why did you choose your subject?|Sao bạn chọn ngành học đó?|A teacher got me interested in it.|Một giáo viên khiến mình hứng thú với ngành này.|She'd bring the morning paper into class.|Cô hay mang báo sáng vào lớp.|Suddenly all those numbers had something to do with my life.|Bỗng nhiên các con số ấy gắn với cuộc sống của mình.
When do you find it easiest to study?|Bạn thấy học lúc nào dễ nhất?|Early evenings work best for me.|Đầu buổi tối là hợp nhất với mình.|I like to take a walk first.|Mình thích đi dạo trước.|By the time I sit down I'm ready to focus again.|Đến khi ngồi vào bàn mình lại tập trung được.
How do you prepare for an exam?|Bạn chuẩn bị thi thế nào?|I start with a past paper.|Mình bắt đầu bằng đề cũ.|I do it without looking at my notes.|Mình làm mà không xem vở.|That tells me what actually needs work and what I can skip.|Như vậy mình biết phần nào cần ôn và phần nào có thể bỏ qua.
What was the hardest part of your course?|Phần khó nhất trong chương trình là gì?|Writing my final report was tough.|Viết báo cáo cuối khóa rất khó.|I had far too much material.|Mình có quá nhiều tư liệu.|Cutting it down to ten pages took longer than the first draft.|Rút xuống mười trang còn lâu hơn viết bản nháp đầu tiên.
Did you ever study with a friend?|Bạn từng học cùng bạn bè chưa?|I had a regular study partner.|Mình có một người bạn học cùng thường xuyên.|We'd take turns explaining a topic to each other.|Bọn mình thay nhau giải thích từng chủ đề.|If I couldn't explain it simply, I knew I needed another look.|Không giải thích đơn giản được thì mình biết cần xem lại.
Would you like to study anything else?|Bạn muốn học thêm gì không?|I'd love to take a course in photography.|Mình muốn học nhiếp ảnh.|I'm always taking pictures on my phone.|Mình hay chụp ảnh bằng điện thoại.|I'd like to know what makes some of them work and others fall flat.|Mình muốn biết vì sao có ảnh đẹp còn ảnh khác lại nhạt nhòa.

University|Đại học|attending public lectures|dự bài giảng mở|explore unfamiliar subjects|khám phá lĩnh vực mới
What did you enjoy most about university?|Bạn thích nhất điều gì ở đại học?|I loved the long chats between lectures.|Mình thích những cuộc trò chuyện dài giữa các giờ học.|There was a little café under the library.|Có quán cà phê nhỏ dưới thư viện.|I met most of my friends over coffee after class.|Mình quen phần lớn bạn bè khi uống cà phê sau giờ.
Where did you spend your free time on campus?|Lúc rảnh bạn ở đâu trong trường?|There was a little café under the library.|Có quán cà phê nhỏ dưới thư viện.|I met most of my friends over coffee after class.|Mình quen phần lớn bạn bè khi uống cà phê sau giờ.|A few of us joined the film society.|Mấy đứa mình tham gia câu lạc bộ phim.
Did you make many friends at university?|Bạn kết được nhiều bạn đại học không?|I met most of my friends over coffee after class.|Mình quen phần lớn bạn bè khi uống cà phê sau giờ.|A few of us joined the film society.|Mấy đứa mình tham gia câu lạc bộ phim.|We put on film nights every Thursday.|Tối thứ năm bọn mình tổ chức chiếu phim.
Did you join any student clubs?|Bạn tham gia câu lạc bộ nào không?|A few of us joined the film society.|Mấy đứa mình tham gia câu lạc bộ phim.|We put on film nights every Thursday.|Tối thứ năm bọn mình tổ chức chiếu phim.|I was in charge of borrowing the projector for our film nights.|Mình phụ trách mượn máy chiếu cho các buổi xem phim.
What did you do outside class?|Ngoài giờ học bạn làm gì?|We put on film nights every Thursday.|Tối thứ năm bọn mình tổ chức chiếu phim.|I was in charge of borrowing the projector for our film nights.|Mình phụ trách mượn máy chiếu cho các buổi xem phim.|Once I played the wrong film to a room full of students.|Có lần mình chiếu nhầm phim trước cả phòng sinh viên.
Did you have any responsibilities as a student?|Bạn phụ trách gì khi là sinh viên?|I borrowed the projector for our film nights.|Mình phụ trách mượn máy chiếu cho buổi xem phim.|I had to test it before people arrived.|Mình phải thử máy trước khi mọi người đến.|That saved us a few embarrassing moments.|Nhờ vậy tránh được vài phen xấu hổ.
Do you remember any embarrassing moments at university?|Bạn nhớ chuyện ngượng ngùng nào thời đại học không?|Once I played the wrong film to a room full of students.|Có lần mình chiếu nhầm phim trước cả phòng sinh viên.|It took me five minutes to notice.|Năm phút sau mình mới nhận ra.|I still get teased about it.|Đến giờ mình vẫn bị trêu.
Was your campus easy to get around?|Đi lại trong trường dễ không?|I got lost constantly in my first week.|Tuần đầu mình liên tục lạc đường.|All the lecture halls looked exactly alike.|Các giảng đường giống hệt nhau.|I sat through half a law lecture by mistake.|Mình ngồi nhầm nửa tiết luật.
What were the buildings like?|Các tòa nhà ở trường thế nào?|All the lecture halls looked exactly alike.|Các giảng đường giống hệt nhau.|I sat through half a law lecture by mistake.|Mình ngồi nhầm nửa tiết luật.|I was supposed to be studying chemistry.|Đáng ra mình phải học hóa.
What do you remember about your first lecture?|Bạn nhớ gì về tiết học đầu tiên?|I sat through half a law lecture by mistake.|Mình ngồi nhầm nửa tiết luật.|I was supposed to be studying chemistry.|Đáng ra mình phải học hóa.|The talk was so interesting I almost stayed.|Bài giảng hay đến mức mình suýt ngồi lại.

Teachers|Thầy cô|asking teachers for advice|xin lời khuyên từ thầy cô|set realistic goals|đặt mục tiêu thực tế
What makes a good teacher?|Theo bạn giáo viên giỏi cần gì?|I like teachers who make you curious.|Mình thích thầy cô khơi gợi tò mò.|My science teacher really stood out.|Thầy dạy khoa học để lại ấn tượng nhất.|We often had to guess what would happen before an experiment.|Bọn mình thường phải đoán kết quả trước khi thí nghiệm.
Who was your favourite teacher?|Giáo viên bạn thích nhất là ai?|My science teacher really stood out.|Thầy dạy khoa học để lại ấn tượng nhất.|We often had to guess what would happen before an experiment.|Bọn mình thường phải đoán kết quả trước khi thí nghiệm.|I stopped worrying about it in science class.|Đến giờ khoa học mình không còn lo chuyện đó.
What was unusual about your science lessons?|Tiết khoa học có gì lạ?|We had to predict the results of our experiments.|Bọn mình phải dự đoán kết quả thí nghiệm.|We wrote our guesses on the board.|Cả lớp viết dự đoán lên bảng.|The best discussions happened when everyone was wrong.|Những buổi bàn luận hay nhất là lúc ai cũng đoán sai.
Did you mind getting things wrong in class?|Bạn ngại trả lời sai không?|I stopped worrying about it in science class.|Đến giờ khoa học mình không còn lo chuyện đó.|Our teacher was far more interested in our questions than our marks.|Thầy quan tâm câu hỏi của bọn mình hơn điểm số.|He taught me to ask why things work.|Thầy dạy mình hỏi vì sao mọi thứ hoạt động.
Did your teachers encourage questions?|Thầy cô có khuyến khích đặt câu hỏi không?|Our teacher was far more interested in our questions than our marks.|Thầy quan tâm câu hỏi của bọn mình hơn điểm số.|He taught me to ask why things work.|Thầy dạy mình hỏi vì sao mọi thứ hoạt động.|We often had to guess what would happen before an experiment.|Bọn mình thường phải đoán kết quả trước khi thí nghiệm.
What did you learn from your favourite teacher?|Bạn học gì từ giáo viên yêu thích?|He taught me to ask why things work.|Thầy dạy mình hỏi vì sao mọi thứ hoạt động.|I still take broken things apart just to find out.|Mình vẫn tháo đồ hỏng ra chỉ để tìm hiểu.|Our teacher was far more interested in our questions than our marks.|Thầy quan tâm câu hỏi của bọn mình hơn điểm số.
Have you kept in touch with any teachers?|Bạn còn liên lạc với thầy cô không?|I still email my old English teacher.|Mình vẫn viết email cho cô tiếng Anh cũ.|I spoke to my English teacher at a reunion last month.|Tháng trước mình gặp cô tiếng Anh ở buổi họp trường.|My English teacher once suggested I try teaching.|Cô tiếng Anh từng gợi ý mình thử đi dạy.
When did you last speak to a teacher?|Lần gần nhất bạn nói chuyện với giáo viên là khi nào?|I spoke to my English teacher at a reunion last month.|Tháng trước mình gặp cô tiếng Anh ở buổi họp trường.|My English teacher once suggested I try teaching.|Cô tiếng Anh từng gợi ý mình thử đi dạy.|I'd quite like to teach small groups.|Mình muốn thử dạy nhóm nhỏ.
Did any teacher influence your career plans?|Có thầy cô nào ảnh hưởng đến dự định nghề nghiệp của bạn không?|My English teacher once suggested I try teaching.|Cô tiếng Anh từng gợi ý mình thử đi dạy.|I'd quite like to teach small groups.|Mình muốn thử dạy nhóm nhỏ.|I've helped a couple of friends with their English.|Mình từng giúp vài người bạn học tiếng Anh.
Would you like to be a teacher?|Bạn có muốn làm giáo viên không?|I'd quite like to teach small groups.|Mình muốn thử dạy nhóm nhỏ.|I've helped a couple of friends with their English.|Mình từng giúp vài người bạn học tiếng Anh.|Seeing something finally click for them was incredibly satisfying.|Nhìn bạn chợt hiểu vấn đề khiến mình vui vô cùng.

School subjects|Môn học|doing science experiments|làm thí nghiệm khoa học|see how things work|hiểu cách mọi thứ hoạt động
What was your favourite school subject?|Ở trường bạn thích môn gì nhất?|Geography was easily my favourite.|Mình thích địa lý nhất.|I could spend hours drawing maps.|Mình có thể vẽ bản đồ hàng giờ.|We once made a map of our entire neighbourhood.|Bọn mình từng vẽ bản đồ cả khu phố.
What did you like doing in geography?|Bạn thích làm gì trong giờ địa lý?|I could spend hours drawing maps.|Mình có thể vẽ bản đồ hàng giờ.|We once made a map of our entire neighbourhood.|Bọn mình từng vẽ bản đồ cả khu phố.|We often went out to measure things for geography.|Bọn mình hay ra ngoài đo đạc cho môn địa lý.
Did you have a favourite school project?|Bạn thích dự án nào ở trường?|We once made a map of our entire neighbourhood.|Bọn mình từng vẽ bản đồ cả khu phố.|We often went out to measure things for geography.|Bọn mình hay ra ngoài đo đạc cho môn địa lý.|I always learnt more by getting out of the classroom.|Ra khỏi lớp mình luôn học được nhiều hơn.
Did your class go on many trips?|Lớp bạn có hay đi thực tế không?|We often went out to measure things for geography.|Bọn mình hay ra ngoài đo đạc cho môn địa lý.|I always learnt more by getting out of the classroom.|Ra khỏi lớp mình luôn học được nhiều hơn.|I needed a picture to go with the words.|Mình cần hình ảnh đi cùng lời giảng.
Did you prefer practical lessons?|Bạn thích giờ thực hành hơn không?|I learnt more by getting out of the classroom.|Ra khỏi lớp mình học được nhiều hơn.|Measuring a real river made the textbook come alive.|Đo một con sông thật khiến kiến thức trong sách sống động.|I can still picture the bend we studied.|Mình vẫn hình dung được khúc quanh từng học.
What helped you remember new facts at school?|Điều gì giúp bạn nhớ kiến thức mới?|I needed a picture to go with the words.|Mình cần hình ảnh đi cùng lời giảng.|History was a struggle at first.|Ban đầu mình khá chật vật với lịch sử.|I started drawing little timelines with faces on them.|Mình bắt đầu vẽ dòng thời gian kèm khuôn mặt.
What subject did you struggle with?|Bạn thấy khó ở môn nào?|History was a struggle at first.|Ban đầu mình khá chật vật với lịch sử.|I started drawing little timelines with faces on them.|Mình bắt đầu vẽ dòng thời gian kèm khuôn mặt.|Suddenly I could remember who came first.|Bỗng nhiên mình nhớ được ai xuất hiện trước.
Did you enjoy maths at school?|Bạn có thích toán ở trường?|I liked the problems that had a clear answer.|Mình thích bài có đáp số rõ ràng.|I spent hours on maths homework.|Mình mất hàng giờ làm bài tập toán.|My older sister helped me with algebra.|Chị gái giúp mình học đại số.
Which subject took up most of your time?|Môn nào chiếm nhiều thời gian nhất?|I spent hours on maths homework.|Mình mất hàng giờ làm bài tập toán.|My older sister helped me with algebra.|Chị gái giúp mình học đại số.|She'd make up examples using my pocket money.|Chị hay lấy tiền tiêu vặt của mình làm ví dụ.
Who helped you with difficult subjects?|Ai giúp bạn học môn khó?|My older sister helped me with algebra.|Chị gái giúp mình học đại số.|She'd make up examples using my pocket money.|Chị hay lấy tiền tiêu vặt của mình làm ví dụ.|That certainly got my attention.|Như thế thì mình chú ý ngay.

Homework|Bài tập|doing practice exercises|làm bài tập luyện|identify gaps in my knowledge|tìm lỗ hổng kiến thức
What sort of homework did you enjoy?|Bạn thích dạng bài tập nào?|I liked assignments where we got to make something.|Mình thích bài tập được tự làm ra sản phẩm.|We once built a bridge out of paper.|Có lần bọn mình làm cầu bằng giấy.|My best friend and I teamed up for a science project.|Mình và bạn thân làm chung dự án khoa học.
Can you remember a particular assignment?|Bạn nhớ bài tập nào cụ thể không?|We once built a bridge out of paper.|Có lần bọn mình làm cầu bằng giấy.|My best friend and I teamed up for a science project.|Mình và bạn thân làm chung dự án khoa học.|We used to spread everything out on the kitchen table.|Bọn mình thường bày mọi thứ trên bàn ăn.
Did you ever do homework in pairs?|Bạn từng làm bài theo cặp chưa?|My best friend and I teamed up for a science project.|Mình và bạn thân làm chung dự án khoa học.|We used to spread everything out on the kitchen table.|Bọn mình thường bày mọi thứ trên bàn ăn.|Dad was always happy to lend a hand.|Bố luôn sẵn lòng giúp.
Where did you usually do your homework?|Bạn thường làm bài ở đâu?|We used to spread everything out on the kitchen table.|Bọn mình thường bày mọi thứ trên bàn ăn.|Dad was always happy to lend a hand.|Bố luôn sẵn lòng giúp.|Dad insisted I finish everything before dinner.|Bố yêu cầu mình làm xong trước bữa tối.
Did your parents help you with homework?|Bố mẹ có giúp bạn làm bài không?|Dad was always happy to lend a hand.|Bố luôn sẵn lòng giúp.|Dad insisted I finish everything before dinner.|Bố yêu cầu mình làm xong trước bữa tối.|I tried to get it out of the way as soon as I got home.|Về nhà mình cố làm cho xong ngay.
Was anyone strict about homework at home?|Ở nhà có ai nghiêm về bài tập không?|Dad insisted I finish everything before dinner.|Bố yêu cầu mình làm xong trước bữa tối.|I tried to get it out of the way as soon as I got home.|Về nhà mình cố làm cho xong ngay.|That left the evening free.|Vậy là tối được rảnh.
When did you start your homework?|Bạn bắt đầu làm bài lúc nào?|I tried to get it out of the way as soon as I got home.|Về nhà mình cố làm cho xong ngay.|That left the evening free.|Vậy là tối được rảnh.|I could go out and play without feeling guilty.|Mình có thể đi chơi mà không áy náy.
Did you ever forget your homework?|Bạn từng quên bài tập chưa?|I once left a whole essay on the bus.|Có lần mình để quên cả bài luận trên xe buýt.|We wrote everything by hand back then.|Hồi đó mọi thứ đều viết tay.|I spent the evening rewriting it from memory.|Tối đó mình ngồi nhớ lại rồi viết từ đầu.
Did you write homework by hand?|Bạn có viết bài bằng tay không?|Back then we wrote everything out by hand.|Hồi ấy bọn mình viết tay mọi thứ.|I hated having to start from scratch.|Mình ghét phải làm lại từ đầu.|Even a small change meant copying out a whole page.|Sửa chút thôi cũng phải chép lại cả trang.
How did you feel about rewriting essays?|Bạn thấy sao khi phải viết lại bài luận?|I hated having to start from scratch.|Mình ghét phải làm lại từ đầu.|Even a small change meant copying out a whole page.|Sửa chút thôi cũng phải chép lại cả trang.|It made me plan each paragraph carefully.|Vì vậy mình phải tính kỹ từng đoạn.

Libraries|Thư viện|studying at the library|học ở thư viện|concentrate for longer|tập trung lâu hơn
Do you go to the library very often?|Bạn hay đi thư viện không?|I go most Saturday mornings.|Hầu hết sáng thứ bảy mình đều đi.|There's a public library a short walk from home.|Cách nhà một đoạn đi bộ có thư viện công.|I usually head straight for a window seat upstairs.|Mình thường lên thẳng ghế bên cửa sổ tầng trên.
Which library do you use?|Bạn đến thư viện nào?|There's a public library a short walk from home.|Cách nhà một đoạn đi bộ có thư viện công.|I usually head straight for a window seat upstairs.|Mình thường lên thẳng ghế bên cửa sổ tầng trên.|It's quiet without being completely silent.|Ở đó yên tĩnh mà không im phăng phắc.
Where do you like sitting in the library?|Ở thư viện bạn thích ngồi chỗ nào?|I usually head straight for a window seat upstairs.|Mình thường lên thẳng ghế bên cửa sổ tầng trên.|It's quiet without being completely silent.|Ở đó yên tĩnh mà không im phăng phắc.|I find it easier when other people are working around me.|Mình thấy dễ hơn khi xung quanh cũng có người làm việc.
What makes a library a good place to study?|Vì sao thư viện hợp để học?|It's quiet without being completely silent.|Ở đó yên tĩnh mà không im phăng phắc.|I find it easier when other people are working around me.|Mình thấy dễ hơn khi xung quanh cũng có người làm việc.|I usually leave it at the bottom of my bag.|Mình thường để tận đáy túi.
Can you concentrate better in a library?|Ở thư viện bạn tập trung hơn không?|I concentrate better when other people are studying.|Mình tập trung tốt hơn khi mọi người xung quanh cũng học.|It puts me in the right frame of mind.|Như vậy mình có tâm thế học.|I hardly touch my phone there.|Ở đó mình hầu như không động đến điện thoại.
Do you use your phone in the library?|Bạn có dùng điện thoại ở thư viện không?|I usually leave it at the bottom of my bag.|Mình thường để tận đáy túi.|I can easily spend two hours there.|Mình có thể ở đó hai tiếng dễ dàng.|I get twice as much done there as I do at home.|Ở đó mình làm được gấp đôi ở nhà.
How long do you stay at the library?|Bạn ở thư viện bao lâu?|I can easily spend two hours there.|Mình có thể ở đó hai tiếng dễ dàng.|I get twice as much done there as I do at home.|Ở đó mình làm được gấp đôi ở nhà.|At home there's always something in the fridge calling my name.|Ở nhà lúc nào cũng có món trong tủ lạnh vẫy gọi.
What do you borrow from libraries?|Bạn mượn gì ở thư viện?|I mostly borrow detective novels.|Mình chủ yếu mượn truyện trinh thám.|The librarian knows exactly what I like.|Cô thủ thư biết rõ gu mình.|I discovered a whole series of Swedish mysteries.|Mình khám phá cả bộ truyện bí ẩn Thụy Điển.
Who recommends books to you?|Ai gợi ý sách cho bạn?|The librarian knows exactly what I like.|Cô thủ thư biết rõ gu mình.|I discovered a whole series of Swedish mysteries.|Mình khám phá cả bộ truyện bí ẩn Thụy Điển.|I took the first one home on Friday.|Thứ sáu mình mang cuốn đầu về.
Have libraries helped you discover anything new?|Thư viện giúp bạn khám phá điều gì mới?|I discovered a whole series of Swedish mysteries.|Mình khám phá cả bộ truyện bí ẩn Thụy Điển.|I took the first one home on Friday.|Thứ sáu mình mang cuốn đầu về.|By Monday I was back for the next one.|Đến thứ hai mình đã quay lại tìm cuốn tiếp theo.

Career plans|Nghề nghiệp|exploring career options|tìm hiểu lựa chọn nghề nghiệp|make informed decisions|ra quyết định có cơ sở
What did you want to be as a child?|Hồi bé bạn muốn làm nghề gì?|I wanted to be a pilot.|Mình từng muốn làm phi công.|My uncle used to fly planes for a living.|Chú mình từng lái máy bay.|I loved the idea of seeing a new city every week.|Mình thích ý tưởng mỗi tuần thấy một thành phố mới.
Did you have a role model growing up?|Hồi nhỏ bạn có hình mẫu nào không?|My uncle used to fly planes for a living.|Chú mình từng lái máy bay.|I loved the idea of seeing a new city every week.|Mình thích ý tưởng mỗi tuần thấy một thành phố mới.|I'd enjoy the occasional trip abroad.|Thỉnh thoảng ra nước ngoài thì mình thích.
What interested you about flying?|Điều gì ở việc bay hấp dẫn bạn?|I loved the idea of seeing a different city every week.|Mình thích ý tưởng mỗi tuần thấy một thành phố khác.|My uncle brought back postcards from his flights.|Chú hay mang bưu thiếp về sau mỗi chuyến bay.|I had a whole wall of them.|Mình có cả bức tường đầy bưu thiếp.
Would you like to travel for work?|Bạn có muốn đi công tác không?|I'd enjoy the occasional trip abroad.|Thỉnh thoảng ra nước ngoài thì mình thích.|I'd consider a year abroad if I could come back afterwards.|Mình sẽ cân nhắc đi một năm nếu sau đó về được.|I'd like to settle somewhere close to my family.|Mình muốn ổn định gần gia đình.
Would you take a job overseas?|Bạn có nhận việc ở nước ngoài không?|I'd consider a year abroad if I could come back afterwards.|Mình sẽ cân nhắc đi một năm nếu sau đó về được.|I'd like to settle somewhere close to my family.|Mình muốn ổn định gần gia đình.|A short commute is high on my list.|Mình rất ưu tiên quãng đường đi làm ngắn.
How important is the location of a job?|Địa điểm làm việc quan trọng thế nào?|I'd like to settle somewhere close to my family.|Mình muốn ổn định gần gia đình.|A short commute is high on my list.|Mình rất ưu tiên quãng đường đi làm ngắn.|I used to spend three hours a day on buses.|Mình từng mất ba tiếng mỗi ngày trên xe buýt.
What matters most when you look for work?|Bạn coi trọng gì nhất khi tìm việc?|A short commute is high on my list.|Mình rất ưu tiên quãng đường đi làm ngắn.|I used to spend three hours a day on buses.|Mình từng mất ba tiếng mỗi ngày trên xe buýt.|I wouldn't want to go back to that.|Mình không muốn quay lại cảnh đó.
Would you ever change careers?|Bạn có nghĩ đến đổi nghề không?|I sometimes wonder about going into teaching.|Đôi khi mình nghĩ đến việc đi dạy.|I'd love to teach a class of teenagers.|Mình muốn dạy thử một lớp thiếu niên.|I've started tutoring a friend's son at weekends.|Mình bắt đầu kèm con trai của bạn cuối tuần.
What job would you like to try for a day?|Bạn muốn thử nghề gì trong một ngày?|I'd love to teach a class of teenagers.|Mình muốn dạy thử một lớp thiếu niên.|I've started tutoring a friend's son at weekends.|Mình bắt đầu kèm con trai của bạn cuối tuần.|Coming up with examples he understands is half the fun.|Nghĩ được ví dụ cậu bé hiểu rất thú vị.
Have you done anything to prepare for a different job?|Bạn đã chuẩn bị gì để thử nghề khác chưa?|I've started tutoring a friend's son at weekends.|Mình bắt đầu kèm con trai của bạn cuối tuần.|Coming up with examples he understands is half the fun.|Nghĩ được ví dụ cậu bé hiểu rất thú vị.|I hadn't expected to enjoy it this much.|Mình không ngờ lại thích đến vậy.

Team meetings|Họp nhóm|sharing ideas at meetings|chia sẻ ý tưởng khi họp|build confidence|xây dựng sự tự tin
How often do you have meetings at work?|Bạn họp bao lâu một lần?|We have a quick catch-up every morning.|Sáng nào nhóm mình cũng họp nhanh.|We try to keep them under fifteen minutes.|Bọn mình cố họp dưới mười lăm phút.|Everyone mentions one thing they need help with.|Mỗi người nêu một việc cần hỗ trợ.
How long are your team meetings?|Nhóm bạn họp bao lâu?|We try to keep them under fifteen minutes.|Bọn mình cố họp dưới mười lăm phút.|Everyone mentions one thing they need help with.|Mỗi người nêu một việc cần hỗ trợ.|They often save me a long email exchange.|Họp thường giúp mình khỏi gửi email qua lại mãi.
What do you discuss in meetings?|Khi họp bạn bàn gì?|Everyone mentions one thing they need help with.|Mỗi người nêu một việc cần hỗ trợ.|We agree on who can help.|Cả nhóm thống nhất ai hỗ trợ được.|Then the rest of us get back to work.|Rồi những người còn lại quay về làm việc.
Do you find meetings useful?|Bạn thấy họp có ích không?|They often save me a long email exchange.|Họp thường giúp mình khỏi gửi email qua lại mãi.|I'd much rather get round a table with everyone.|Mình thích mọi người cùng ngồi quanh bàn hơn.|I usually draw a quick diagram.|Mình thường vẽ sơ đồ nhanh.
Do you prefer talking in person or online?|Bạn thích nói trực tiếp hay qua mạng?|I'd much rather get round a table with everyone.|Mình thích mọi người cùng ngồi quanh bàn hơn.|I usually draw a quick diagram.|Mình thường vẽ sơ đồ nhanh.|All I really need is a whiteboard and a pen.|Mình chỉ cần bảng trắng và bút.
How do you explain a new idea to colleagues?|Bạn giải thích ý tưởng mới với đồng nghiệp ra sao?|I usually draw a quick diagram.|Mình thường vẽ sơ đồ nhanh.|All I really need is a whiteboard and a pen.|Mình chỉ cần bảng trắng và bút.|My drawings are terrible but they get the idea across.|Mình vẽ xấu nhưng vẫn truyền đạt được ý.
What equipment do you use in meetings?|Bạn dùng thiết bị gì lúc họp?|All I really need is a whiteboard and a pen.|Mình chỉ cần bảng trắng và bút.|I sketch out the main idea.|Mình phác ý chính.|Someone usually takes a photo before we wipe the board.|Thường có người chụp lại trước khi xóa bảng.
Are you usually the first to speak in a meeting?|Bạn thường phát biểu đầu tiên không?|I prefer to hear a couple of opinions first.|Mình thích nghe vài ý kiến trước.|I jot down a couple of points in advance.|Mình ghi trước vài ý.|I still get nervous when the whole department is there.|Mình vẫn hồi hộp khi cả phòng đều có mặt.
How do you get ready for a meeting?|Bạn chuẩn bị họp thế nào?|I jot down a couple of points in advance.|Mình ghi trước vài ý.|I still get nervous when the whole department is there.|Mình vẫn hồi hộp khi cả phòng đều có mặt.|Having my notes in front of me helps.|Để ghi chú trước mặt giúp mình nhiều.
Do you ever feel nervous in meetings?|Bạn có bao giờ hồi hộp khi họp không?|I still get nervous when the whole department is there.|Mình vẫn hồi hộp khi cả phòng đều có mặt.|Having my notes in front of me helps.|Để ghi chú trước mặt giúp mình nhiều.|Once I've said the first sentence I'm fine.|Nói xong câu đầu là mình ổn.

Learning online|Học trực tuyến|taking online courses|học trực tuyến|learn at my own pace|học theo tốc độ của mình
Have you ever taken an online course?|Bạn từng học trực tuyến chưa?|I took a short photography course last summer.|Hè năm ngoái mình học khóa nhiếp ảnh ngắn.|A friend sent me a link to some video lessons.|Bạn gửi mình đường dẫn đến mấy bài học video.|I can usually fit in a lesson over lunch.|Mình thường tranh thủ học một bài vào giờ trưa.
Where do you find online classes?|Bạn tìm lớp trực tuyến ở đâu?|A friend sent me a link to some video lessons.|Bạn gửi mình đường dẫn đến mấy bài học video.|I can usually fit in a lesson over lunch.|Mình thường tranh thủ học một bài vào giờ trưa.|Ten minutes is about right for me.|Tầm mười phút là vừa.
How much time do you spend learning online?|Bạn học trên mạng bao lâu?|I can usually fit in a lesson over lunch.|Mình thường tranh thủ học một bài vào giờ trưa.|Ten minutes is about right for me.|Tầm mười phút là vừa.|I can pause whenever I need to.|Mình có thể tạm dừng lúc cần.
How long do you like a video lesson to be?|Bạn muốn bài học video dài bao lâu?|Ten minutes is about right for me.|Tầm mười phút là vừa.|I can pause whenever I need to.|Mình có thể tạm dừng lúc cần.|I try things out as I watch.|Mình vừa xem vừa làm thử.
What's the best thing about recorded lessons?|Bài giảng thu sẵn có ưu điểm gì?|I can pause whenever I need to.|Mình có thể dừng khi cần.|I try out each step on my own camera.|Mình làm thử từng bước trên máy ảnh của mình.|If I get stuck I rewind a few seconds.|Nếu bí mình tua lại vài giây.
How do you practise what you learn online?|Bạn thực hành kiến thức online thế nào?|I try things out as I watch.|Mình vừa xem vừa làm thử.|I learnt how to photograph moving objects.|Mình học cách chụp vật đang chuyển động.|I spent an afternoon taking pictures of passing bikes.|Mình dành cả chiều chụp xe đạp chạy qua.
What was the last thing you learnt online?|Gần đây nhất bạn học gì trên mạng?|I learnt how to photograph moving objects.|Mình học cách chụp vật đang chuyển động.|I spent an afternoon taking pictures of passing bikes.|Mình dành cả chiều chụp xe đạp chạy qua.|Only two came out sharp.|Chỉ có hai tấm rõ nét.
Is there anything you miss about classroom lessons?|Bạn nhớ điều gì ở lớp học trực tiếp?|I miss being able to ask a quick question.|Mình nhớ việc có thể hỏi ngay.|Online I sometimes wait days for a reply.|Học mạng đôi khi phải đợi mấy ngày mới có phản hồi.|By then I've often moved on.|Đến lúc đó mình thường đã học sang phần khác.
Do you talk to other students online?|Bạn có nói chuyện với học viên khác trên mạng không?|We have a forum but it's pretty quiet.|Có diễn đàn nhưng khá vắng.|Next time I'd go for a live class.|Lần sau mình sẽ chọn lớp trực tiếp qua mạng.|I'd like someone to look at my work as I go.|Mình muốn có người xem bài ngay trong lúc làm.
Would you take another online course?|Bạn sẽ học online nữa không?|Next time I'd go for a live class.|Lần sau mình sẽ chọn lớp trực tiếp qua mạng.|I'd like someone to look at my work as I go.|Mình muốn có người xem bài ngay trong lúc làm.|Waiting a week for feedback can be frustrating.|Chờ góp ý cả tuần khá sốt ruột.

Hometown|Quê hương|exploring my hometown|khám phá quê mình|see familiar streets in a new light|nhìn đường phố quen thuộc theo cách mới
Where are you from?|Bạn đến từ đâu?|I'm from a small town on the coast.|Mình đến từ thị trấn nhỏ ven biển.|It's about an hour by train from the nearest city.|Đi tàu khoảng một giờ là đến thành phố gần nhất.|Most people know it for the fish market down by the harbour.|Nơi ấy nổi tiếng với chợ cá cạnh cảng.
Have you always lived in your hometown?|Bạn luôn sống ở quê mình à?|Apart from a few years at university, yes.|Ngoài mấy năm đại học thì đúng vậy.|I moved back as soon as I graduated.|Vừa tốt nghiệp mình đã về.|I hadn't realised how much I'd missed being near the sea.|Lúc đó mình mới nhận ra mình nhớ biển đến thế nào.
What do you like most about your hometown?|Bạn thích nhất điều gì ở quê mình?|I love how easy it is to get around.|Mình thích vì đi lại rất tiện.|I can walk to work in ten minutes.|Mình đi bộ mười phút là đến chỗ làm.|If I take the long way home I get to walk along the beach.|Khi về mình có thể đi đường vòng để dạo biển.
How has your hometown changed since you were little?|Quê bạn thay đổi thế nào từ khi bạn còn nhỏ?|It's got a lot busier.|Đông đúc hơn nhiều.|There used to be one hotel near the beach.|Ngày xưa gần biển chỉ có một khách sạn.|Now there's a whole row of them where we used to play football.|Giờ có cả dãy khách sạn nơi bọn mình từng đá bóng.
Would you like to stay there in the long run?|Bạn muốn ở đó lâu dài không?|I think I'd always come back here.|Mình nghĩ cuối cùng mình vẫn sẽ về đây.|I'm quite tempted to spend a year working abroad.|Mình rất muốn thử làm việc ở nước ngoài một năm.|I can't quite picture settling anywhere else, though.|Nhưng mình khó hình dung việc định cư nơi khác.
Where would you take a visitor in your hometown?|Bạn sẽ đưa khách đến đâu ở quê mình?|I'd take them straight to the harbour.|Mình sẽ đưa họ thẳng ra cảng.|The fishing boats come in just before breakfast.|Thuyền đánh cá về ngay trước bữa sáng.|You can watch the catch being unloaded while you have your coffee.|Có thể vừa uống cà phê vừa xem người ta dỡ cá.
Is there anything you dislike about your hometown?|Bạn có điều gì không thích ở quê mình?|Parking is a nightmare in summer.|Mùa hè đỗ xe rất khổ.|People drive in from all over the region.|Mọi người khắp vùng lái xe đến.|Even my dad leaves the car at home in July.|Đến bố mình tháng bảy cũng để xe ở nhà.
What's your hometown like at night?|Ban đêm quê bạn thế nào?|It goes quiet surprisingly early.|Phố yên tĩnh sớm đến bất ngờ.|Most shops shut by eight.|Đến tám giờ hầu hết cửa hàng đã đóng.|You can hear the waves from several streets away.|Cách vài con phố vẫn nghe tiếng sóng.
What's your favourite time of year back home?|Ở quê bạn thích thời điểm nào trong năm?|September is lovely.|Tháng chín rất đẹp.|The summer crowds have gone by then.|Đến khi ấy dòng khách hè đã vãn.|The water's still warm enough for a swim after work.|Nước vẫn đủ ấm để bơi sau giờ làm.
Do you often run into people you know there?|Bạn có hay tình cờ gặp người quen ở đó không?|All the time, especially at the market.|Suốt, nhất là ở chợ.|I usually bump into someone I went to school with.|Mình hay gặp bạn học cũ.|Buying a few tomatoes can turn into a half-hour chat.|Đi mua vài quả cà chua có thể thành buổi trò chuyện nửa tiếng.

Accommodation|Nơi ở|decorating my home|trang trí nhà|make the space feel inviting|làm không gian ấm cúng hơn
What kind of place do you live in?|Bạn sống ở nơi như thế nào?|I live in a small flat near the city centre.|Mình sống trong căn hộ nhỏ gần trung tâm.|It's on the top floor of an older building.|Nhà ở tầng trên cùng của tòa nhà cũ.|There's no lift, but the view makes up for the stairs.|Không có thang máy nhưng cảnh đẹp bù lại công leo thang.
Who do you share your home with?|Bạn sống cùng ai?|I share it with a friend from university.|Mình sống cùng bạn đại học.|We both work fairly long hours.|Cả hai đều làm việc khá nhiều giờ.|Sometimes we only catch up while we're putting the kettle on.|Đôi khi bọn mình chỉ kịp hỏi han lúc đun nước.
How long have you lived in your current home?|Bạn sống ở nhà hiện tại bao lâu rồi?|I moved in about a year ago.|Mình chuyển đến khoảng một năm trước.|I took my time furnishing it.|Mình sắm đồ từ từ.|The last box finally disappeared from the hallway last week.|Tuần rồi chiếc thùng cuối cùng mới biến mất khỏi hành lang.
What do you like most about your home?|Bạn thích nhất điểm gì ở nhà mình?|It gets lovely morning light.|Nhà đón nắng sáng rất đẹp.|The kitchen faces east.|Bếp hướng đông.|I hardly ever need to turn the lights on at breakfast.|Mình gần như chẳng cần bật đèn lúc ăn sáng.
Would you change anything about your home?|Bạn muốn thay đổi gì trong nhà?|I'd put in more shelves.|Mình muốn lắp thêm kệ.|I keep buying books faster than I can read them.|Mình mua sách nhanh hơn đọc.|There's a stack by my bed that's nearly as tall as the lamp.|Chồng sách cạnh giường cao gần bằng cây đèn.
What can you see from your home?|Từ nhà bạn nhìn thấy gì?|I can see the river in the distance.|Mình thấy con sông ở phía xa.|Most of the view is rooftops.|Phần lớn khung cảnh là mái nhà.|At sunset the strip of water between them turns gold.|Hoàng hôn xuống dải nước ở giữa chuyển vàng.
Is it quiet where you live?|Chỗ bạn ở yên tĩnh không?|It depends which room you're in.|Còn tùy phòng.|The living room overlooks a busy road.|Phòng khách nhìn xuống đường đông.|Luckily my bedroom is at the back, so I sleep pretty well.|May mà phòng ngủ phía sau nên mình ngủ khá ngon.
Do you often have people over?|Bạn có hay mời bạn bè về nhà không?|We have friends over for dinner every few weeks.|Vài tuần bọn mình lại mời bạn đến ăn tối.|We can squeeze six people round the table.|Ngồi sát thì bàn đủ sáu người.|Any more than that and someone has to sit on a box.|Đông hơn thì có người phải ngồi lên thùng.
How is your home different from your childhood home?|Nhà hiện tại khác nhà hồi nhỏ thế nào?|It's a lot smaller.|Nhỏ hơn nhiều.|I grew up in a house with a garden.|Hồi bé mình sống trong nhà có vườn.|These days my whole garden fits on a windowsill.|Giờ cả khu vườn của mình nằm gọn trên bậu cửa.
Would you rather live in a house or a flat?|Bạn thích nhà riêng hay căn hộ?|For now a flat suits me.|Hiện tại căn hộ hợp với mình.|It takes very little time to clean.|Dọn cũng nhanh.|I might feel differently if I ever get a dog.|Có lẽ mình sẽ nghĩ khác nếu sau này nuôi chó.

Rooms|Phòng riêng|rearranging my room|sắp xếp lại phòng|make better use of space|tận dụng không gian
Which room do you spend most time in?|Bạn ở phòng nào nhiều nhất?|I'm usually in my bedroom.|Mình hay ở phòng ngủ.|I've set up a little desk by my bed.|Mình kê bàn nhỏ cạnh giường.|There's a reading lamp and a tiny cactus.|Có đèn đọc sách và cây xương rồng nhỏ.
Where do you work at home?|Bạn làm việc ở đâu trong nhà?|I've set up a little desk by my bed.|Mình kê bàn nhỏ cạnh giường.|There's a reading lamp and a tiny cactus.|Có đèn đọc sách và cây xương rồng nhỏ.|I stick to plants that can survive a bit of neglect.|Mình chọn cây ít chăm vẫn sống.
What's on your desk?|Trên bàn bạn có gì?|There's a reading lamp and a tiny cactus.|Có đèn đọc sách và cây xương rồng nhỏ.|I try to keep the rest of the desk clear.|Mình cố để phần còn lại thật thoáng.|Clutter makes it hard to think.|Đồ đạc bừa khiến mình khó suy nghĩ.
Do you decorate your room with plants?|Bạn trang trí phòng bằng cây không?|I stick to plants that can survive a bit of neglect.|Mình chọn cây ít chăm vẫn sống.|My room gets direct sunlight all afternoon.|Phòng mình đón nắng trực tiếp cả chiều.|I painted the walls a very pale blue.|Mình sơn tường xanh nhạt.
How bright is your room?|Phòng bạn sáng không?|My room gets direct sunlight all afternoon.|Phòng mình đón nắng trực tiếp cả chiều.|The walls are a very pale blue.|Tường màu xanh rất nhạt.|In the sun they look almost white.|Dưới nắng nhìn gần như trắng.
What colour are your walls?|Tường phòng màu gì?|I painted the walls a very pale blue.|Mình sơn tường xanh nhạt.|It looks almost white in the sun.|Dưới nắng màu ấy gần như trắng.|It makes the room feel twice as big.|Phòng trông rộng gấp đôi.
Did you share a room growing up?|Hồi bé bạn ở chung phòng không?|My sister and I shared a room for years.|Mình và chị ở chung phòng nhiều năm.|We had bunk beds against one wall.|Bọn mình có giường tầng sát tường.|I loved sleeping on the top bunk.|Mình thích ngủ giường tầng trên.
What was your childhood bedroom like?|Phòng ngủ hồi nhỏ thế nào?|We had bunk beds against one wall.|Bọn mình có giường tầng sát tường.|I loved sleeping on the top bunk.|Mình thích ngủ giường tầng trên.|I liked having a corner nobody else could get to.|Mình thích có góc riêng không ai tới được.
What was your favourite piece of furniture as a child?|Hồi nhỏ bạn thích món nội thất nào?|I loved sleeping on the top bunk.|Mình thích ngủ giường tầng trên.|I liked having a corner nobody else could get to.|Mình thích có góc riêng không ai tới được.|I'd take a torch and a comic up there.|Mình hay mang đèn pin và truyện tranh lên đó.
Did you enjoy having your own space as a child?|Hồi bé bạn thích có chỗ riêng không?|I liked having a corner nobody else could get to.|Mình thích có góc riêng không ai tới được.|I'd take a torch and a comic up there.|Mình hay mang đèn pin và truyện tranh lên đó.|My parents thought I was fast asleep.|Bố mẹ cứ tưởng mình ngủ say.

Local area|Khu phố|walking around my neighbourhood|đi bộ quanh khu phố|discover quiet corners|tìm những góc yên tĩnh
What's your neighbourhood like?|Khu bạn ở thế nào?|It's a lively little neighbourhood.|Đó là khu phố nhỏ đầy sức sống.|There's a street market just round the corner.|Qua góc phố là đến chợ.|The streets fill up around breakfast time.|Đường phố đông lên vào giờ ăn sáng.
What's within walking distance of your home?|Đi bộ từ nhà bạn đến được những đâu?|There's a street market just round the corner.|Qua góc phố là đến chợ.|The streets fill up around breakfast time.|Đường phố đông lên vào giờ ăn sáng.|I wake up to the sound of people setting up stalls.|Mình tỉnh giấc nghe tiếng người dọn hàng.
When is your area busiest?|Khu bạn đông nhất khi nào?|The streets fill up around breakfast time.|Đường phố đông lên vào giờ ăn sáng.|I wake up to the sound of people setting up stalls.|Mình tỉnh giấc nghe tiếng người dọn hàng.|There are more food stalls than there used to be.|Quán ăn vỉa hè nhiều hơn xưa.
What do you hear from your street in the morning?|Buổi sáng bạn nghe gì ngoài phố?|I wake up to people setting up stalls.|Mình tỉnh dậy vì tiếng dọn hàng.|I hear metal shutters going up.|Mình nghe tiếng kéo cửa sắt.|Then someone starts chopping vegetables.|Rồi có người bắt đầu thái rau.
Has your street changed much?|Phố bạn thay đổi nhiều không?|There are more food stalls than there used to be.|Quán ăn vỉa hè nhiều hơn xưa.|I often grab breakfast from a stall downstairs.|Mình hay mua đồ ăn sáng ở quầy dưới nhà.|The owner starts making my order as soon as she sees me.|Cô chủ thấy mình là làm món luôn.
Where do you eat near home?|Gần nhà bạn hay ăn ở đâu?|I often grab breakfast from a stall downstairs.|Mình hay mua đồ ăn sáng ở quầy dưới nhà.|The owner starts making my order as soon as she sees me.|Cô chủ thấy mình là làm món luôn.|I don't even have to ask anymore.|Giờ mình chẳng cần gọi nữa.
What would you improve in your neighbourhood?|Bạn muốn cải thiện gì ở khu phố?|I'd like wider pavements.|Mình muốn vỉa hè rộng hơn.|Walking can be tricky at rush hour.|Giờ cao điểm đi bộ khá khó.|Cars queue outside the local school every afternoon.|Chiều nào ô tô cũng xếp hàng trước trường.
Do you find it easy to walk around your area?|Đi bộ quanh khu bạn dễ không?|Walking can be tricky at rush hour.|Giờ cao điểm đi bộ khá khó.|Cars queue outside the local school every afternoon.|Chiều nào ô tô cũng xếp hàng trước trường.|I often take a shortcut through the park.|Mình hay đi tắt qua công viên.
Is there much traffic near you?|Gần nhà bạn đông xe không?|Cars queue outside the local school every afternoon.|Chiều nào ô tô cũng xếp hàng trước trường.|I often take a shortcut through the park.|Mình hay đi tắt qua công viên.|It's much quieter there.|Trong đó yên tĩnh hơn hẳn.
Do you take a different route home sometimes?|Đôi khi bạn đổi đường về không?|I often take a shortcut through the park.|Mình hay đi tắt qua công viên.|It's much quieter there.|Trong đó yên tĩnh hơn hẳn.|It only adds a minute or two to the walk.|Đi bộ chỉ lâu hơn một hai phút.

Public spaces|Không gian chung|relaxing in public squares|thư giãn ở quảng trường|watch the world go by|ngắm nhịp sống xung quanh
Where do people meet in your town?|Ở chỗ bạn mọi người gặp nhau ở đâu?|We tend to meet in the main square.|Bọn mình hay gặp ở quảng trường chính.|There's a big clock right in the middle of town.|Giữa phố có đồng hồ lớn.|There are benches under the clock tower.|Có ghế dài dưới tháp đồng hồ.
What landmark do you use as a meeting point?|Bạn lấy mốc nào để hẹn gặp?|There's a big clock right in the middle of town.|Giữa phố có đồng hồ lớn.|There are benches under the clock tower.|Có ghế dài dưới tháp đồng hồ.|I'm quite happy just watching people go by.|Mình thích ngắm người qua lại.
Is there somewhere to sit in your town centre?|Trung tâm có chỗ ngồi nghỉ không?|There are benches under the clock tower.|Có ghế dài dưới tháp đồng hồ.|I'm quite happy just watching people go by.|Mình thích ngắm người qua lại.|There's usually someone playing music in the square.|Quảng trường thường có người chơi nhạc.
What do you do while waiting for friends?|Chờ bạn bè bạn hay làm gì?|I'm quite happy just watching people go by.|Mình thích ngắm người qua lại.|There's usually someone playing music in the square.|Quảng trường thường có người chơi nhạc.|I stopped to listen to a violinist on Sunday.|Chủ nhật mình dừng nghe một người chơi vĩ cầm.
Do you see street performers where you live?|Chỗ bạn có nghệ sĩ đường phố không?|There's usually someone playing music in the square.|Quảng trường thường có người chơi nhạc.|I stopped to listen to a violinist on Sunday.|Chủ nhật mình dừng nghe người chơi vĩ cầm.|I stayed so long I missed my bus.|Mình đứng lâu đến lỡ xe.
When did you last stop to watch a performance?|Lần cuối bạn dừng xem biểu diễn là khi nào?|I stopped to listen to a violinist on Sunday.|Chủ nhật mình dừng nghe một người chơi vĩ cầm.|I only meant to stay for a minute.|Mình chỉ định ở lại một phút.|I ended up missing my bus.|Cuối cùng mình lỡ xe buýt.
Do you use outdoor exercise areas?|Bạn dùng khu tập ngoài trời không?|I sometimes use the exercise bars by the river.|Đôi khi mình tập xà ven sông.|I like going down there just before sunrise.|Mình thích xuống đó ngay trước bình minh.|The early crowd is mostly retired people.|Buổi sớm chủ yếu là các bác nghỉ hưu.
When do you visit the riverside?|Khi nào bạn ra bờ sông?|I like going down there just before sunrise.|Mình thích xuống đó ngay trước bình minh.|The early crowd is mostly retired people.|Buổi sớm chủ yếu là các bác nghỉ hưu.|I've got to know a whole group of regulars.|Mình đã quen cả nhóm hay đến đó.
Who uses the public spaces near you?|Ai hay dùng không gian chung gần bạn?|The early crowd is mostly retired people.|Buổi sớm chủ yếu là các bác nghỉ hưu.|I've got to know a whole group of regulars.|Mình đã quen cả nhóm hay đến đó.|They wave me over whenever I turn up.|Lần nào thấy mình họ cũng vẫy lại.
Is it easy to meet people in public places?|Làm quen ở nơi công cộng dễ không?|I've got to know a whole group of regulars.|Mình đã quen cả nhóm hay đến đó.|They wave me over whenever I turn up.|Lần nào thấy mình họ cũng vẫy lại.|It feels like being part of a club.|Cảm giác như thành viên câu lạc bộ.

Buildings|Kiến trúc|photographing old buildings|chụp ảnh nhà cổ|notice unusual details|nhận ra chi tiết lạ
Do you prefer old buildings or modern ones?|Bạn thích nhà cổ hay hiện đại?|Old buildings catch my eye more often.|Mình hay chú ý nhà cổ hơn.|I always look at the front door.|Mình luôn nhìn cửa chính.|I've got dozens of photos of carved wooden doors.|Mình có hàng chục ảnh cửa gỗ chạm khắc.
What do you notice first about a building?|Bạn chú ý gì đầu tiên ở một tòa nhà?|I always look at the front door.|Mình luôn nhìn cửa chính.|I've got dozens of photos of carved wooden doors.|Mình có hàng chục ảnh cửa gỗ chạm khắc.|I love our old post office.|Mình rất thích bưu điện cũ.
Do you ever photograph buildings?|Bạn có chụp ảnh kiến trúc không?|I've got dozens of photos of carved wooden doors.|Mình có hàng chục ảnh cửa gỗ chạm khắc.|I love our old post office.|Mình rất thích bưu điện cũ.|The entrance is covered in tiny wooden flowers.|Lối vào phủ đầy hoa gỗ nhỏ.
Is there a building you particularly admire?|Bạn đặc biệt thích công trình nào?|I love our old post office.|Mình rất thích bưu điện cũ.|The entrance is covered in tiny wooden flowers.|Lối vào phủ đầy hoa gỗ nhỏ.|Each one was carved by hand.|Từng bông được chạm khắc bằng tay.
What's special about the local post office?|Bưu điện chỗ bạn có gì đặc biệt?|The entrance is covered in tiny wooden flowers.|Lối vào phủ đầy hoa gỗ nhỏ.|I went inside the old post office last week.|Tuần trước mình vào bưu điện cũ.|They're still using the original wooden counters.|Họ vẫn dùng quầy gỗ nguyên bản.
When did you last visit a historic building?|Lần cuối bạn ghé công trình cổ là khi nào?|I went inside the old post office last week.|Tuần trước mình vào bưu điện cũ.|They're still using the original wooden counters.|Họ vẫn dùng quầy gỗ nguyên bản.|It felt like stepping back in time.|Cảm giác như ngược dòng thời gian.
Would you like to live in a high-rise building?|Bạn muốn sống trong nhà cao tầng không?|I'd happily live on a high floor.|Mình thích ở tầng cao.|I visited a friend on the thirtieth floor last weekend.|Cuối tuần trước mình thăm bạn ở tầng ba mươi.|I love seeing the city laid out below me.|Mình thích ngắm thành phố trải dưới chân.
Have you been up a tall building recently?|Gần đây bạn lên tòa nhà cao nào chưa?|I visited a friend on the thirtieth floor last weekend.|Cuối tuần trước mình thăm bạn ở tầng ba mươi.|I love seeing the city laid out below me.|Mình thích ngắm thành phố trải dưới chân.|The river makes it easy to find my neighbourhood.|Nhờ con sông mình dễ tìm thấy khu nhà.
What do you enjoy about tall buildings?|Bạn thích gì ở tòa nhà cao tầng?|I love seeing the city laid out below me.|Mình thích ngắm thành phố trải dưới chân.|The river makes it easy to find my neighbourhood.|Nhờ con sông mình dễ tìm thấy khu nhà.|It bends sharply near my street.|Sông uốn khúc ngay gần phố mình.
Is your town easy to recognise from above?|Nhìn từ trên cao có dễ nhận ra phố bạn không?|The river makes it easy to find my neighbourhood.|Nhờ con sông mình dễ tìm thấy khu nhà.|It bends sharply near my street.|Sông uốn khúc ngay gần phố mình.|I could even pick out the roof of my school.|Mình còn nhận ra mái trường của mình.

Countryside|Nông thôn|visiting the countryside|về vùng nông thôn|escape the noise|tránh tiếng ồn
Do you get out into the countryside much?|Bạn hay về vùng quê không?|I go whenever I can spare a weekend.|Rảnh cuối tuần là mình đi.|My aunt has a small farm in the hills.|Cô mình có trang trại nhỏ trên đồi.|I love waking up on the farm.|Mình thích thức dậy ở trang trại.
Where do you stay in the countryside?|Về quê bạn ở đâu?|My aunt has a small farm in the hills.|Cô mình có trang trại nhỏ trên đồi.|I love waking up on the farm.|Mình thích thức dậy ở trang trại.|The chickens start making a racket at dawn.|Gà bắt đầu làm ầm lên lúc bình minh.
Do you enjoy mornings in the countryside?|Bạn thích buổi sáng ở quê không?|I love waking up on the farm.|Mình thích thức dậy ở trang trại.|The chickens start making a racket at dawn.|Gà bắt đầu làm ầm lên lúc bình minh.|I usually help feed the chickens.|Mình thường phụ cho gà ăn.
What sounds do you hear in the country?|Ở quê bạn nghe thấy gì?|The chickens start making a racket at dawn.|Gà bắt đầu làm ầm lên lúc bình minh.|I usually help feed the chickens.|Mình thường phụ cho gà ăn.|I love collecting eggs for breakfast.|Mình thích đi nhặt trứng ăn sáng.
Do you help out when you visit a farm?|Đến trang trại bạn có phụ việc không?|I usually help feed the chickens.|Mình thường phụ cho gà ăn.|Then I collect the eggs for breakfast.|Sau đó mình nhặt trứng ăn sáng.|Sometimes they're still warm.|Đôi khi trứng vẫn còn ấm.
What's your favourite thing about farm life?|Bạn thích gì nhất ở cuộc sống nông trại?|I love collecting eggs for breakfast.|Mình thích đi nhặt trứng ăn sáng.|Sometimes they're still warm.|Đôi khi trứng vẫn còn ấm.|Breakfast tastes better when you've had a hand in it.|Tự tay góp sức làm thì bữa sáng ngon hơn.
Would you like to settle in a village?|Bạn muốn định cư ở làng quê không?|I'm not sure I'd last a whole year there.|Mình không chắc ở đó nổi cả năm.|Getting around without a car is tough.|Không có ô tô thì đi lại khó.|There's only one bus back to town in the afternoon.|Buổi chiều chỉ có một chuyến xe về phố.
What's difficult about staying in the countryside?|Ở quê có gì bất tiện?|Getting around without a car is tough.|Không có ô tô thì đi lại khó.|There's only one bus back to town in the afternoon.|Buổi chiều chỉ có một chuyến xe về phố.|I missed the last bus once.|Có lần mình lỡ chuyến cuối.
Are there buses to the villages near you?|Có xe buýt đến làng gần bạn không?|There's only one bus back to town in the afternoon.|Buổi chiều chỉ có một chuyến xe về phố.|I missed the last bus once.|Có lần mình lỡ chuyến cuối.|My aunt had to put me up for the night.|Cô phải cho mình ngủ nhờ một đêm.
Have you ever been stuck in the countryside?|Bạn từng bị kẹt lại ở quê chưa?|I missed the last bus once.|Có lần mình lỡ chuyến cuối.|My aunt had to put me up for the night.|Cô phải cho mình ngủ nhờ một đêm.|She still reminds me to check the timetable.|Đến giờ cô vẫn nhắc mình xem giờ xe.

Cities|Thành phố|exploring busy cities|khám phá đô thị nhộn nhịp|experience different ways of life|trải nghiệm nhiều lối sống
What do you like about city life?|Bạn thích gì ở đô thị?|I love having so much choice.|Mình thích có nhiều lựa chọn.|There's something going on every night.|Tối nào cũng có hoạt động.|Last night I stumbled across a free outdoor film.|Tối qua mình tình cờ gặp buổi chiếu phim ngoài trời miễn phí.
Is there much to do in your city?|Thành phố bạn có nhiều chỗ chơi không?|There's something going on every night.|Tối nào cũng có hoạt động.|I love having so much choice.|Mình thích có nhiều lựa chọn.|Last night I stumbled across a free outdoor film.|Tối qua mình tình cờ gặp buổi chiếu phim ngoài trời miễn phí.
Where do you take visitors in the city?|Bạn đưa khách đi đâu trong thành phố?|I usually head for the old town.|Mình thường đến phố cổ.|I love exploring the backstreets near the old town.|Mình thích khám phá ngõ nhỏ gần phố cổ.|There's a tiny bookshop hidden behind a flower stall.|Có hiệu sách nhỏ khuất sau hàng hoa.
Which part of town do you like walking around?|Bạn thích dạo khu nào?|I love exploring the backstreets near the old town.|Mình thích khám phá ngõ nhỏ gần phố cổ.|I usually head for the old town.|Mình thường đến phố cổ.|There's a tiny bookshop hidden behind a flower stall.|Có hiệu sách nhỏ khuất sau hàng hoa.
Do you mind city noise?|Bạn ngại tiếng ồn đô thị không?|I've got used to the traffic.|Mình quen tiếng xe rồi.|It's rarely completely quiet here.|Ở đây hiếm khi yên hẳn.|I actually find it harder to sleep somewhere really quiet.|Đến chỗ thật yên mình lại khó ngủ hơn.
Is your city noisy at night?|Đêm thành phố bạn có ồn không?|It's rarely completely quiet here.|Ở đây hiếm khi yên hẳn.|I've got used to the traffic.|Mình quen tiếng xe rồi.|I actually find it harder to sleep somewhere really quiet.|Đến chỗ thật yên mình lại khó ngủ hơn.
How do you get across town?|Bạn đi ngang thành phố bằng gì?|I usually take the underground.|Mình thường đi tàu điện ngầm.|The new train line has made a huge difference.|Tuyến tàu mới tạo khác biệt lớn.|A journey that took an hour now takes twenty minutes.|Quãng đường trước mất một giờ giờ chỉ còn hai mươi phút.
Has transport improved in your city?|Giao thông thành phố bạn khá hơn chưa?|The new train line has made a huge difference.|Tuyến tàu mới tạo khác biệt lớn.|I usually take the underground.|Mình thường đi tàu điện ngầm.|A journey that took an hour now takes twenty minutes.|Quãng đường trước mất một giờ giờ chỉ còn hai mươi phút.
Would you move to a smaller city?|Bạn muốn chuyển tới thành phố nhỏ hơn không?|I'd miss the variety of food here.|Mình sẽ nhớ đồ ăn đa dạng ở đây.|I'm spoilt for choice when it comes to eating out.|Ăn ngoài ở đây nhiều lựa chọn vô cùng.|Just on my street I can get food from five different countries.|Riêng phố mình đã có món của năm nước.
What would you miss if you left your city?|Rời thành phố bạn sẽ nhớ gì?|I'm spoilt for choice when it comes to eating out.|Ăn ngoài ở đây nhiều lựa chọn vô cùng.|I'd miss the variety of food here.|Mình sẽ nhớ đồ ăn đa dạng ở đây.|Just on my street I can get food from five different countries.|Riêng phố mình đã có món của năm nước.

Housework|Việc nhà|tidying up at home|dọn dẹp nhà cửa|clear my head|đầu óc thư thái hơn
Which household job do you enjoy?|Bạn thích việc nhà nào?|I quite enjoy folding laundry.|Mình khá thích gấp quần áo.|I put a podcast on while I fold clothes.|Mình bật podcast khi gấp đồ.|Sometimes I run out of clothes before the episode ends.|Đôi khi hết đồ gấp mà tập đó vẫn chưa xong.
What do you do while doing housework?|Khi làm việc nhà bạn còn làm gì?|I put a podcast on while I fold clothes.|Mình bật podcast khi gấp đồ.|I quite enjoy folding laundry.|Mình khá thích gấp quần áo.|Sometimes I run out of clothes before the episode ends.|Đôi khi hết đồ gấp mà tập đó vẫn chưa xong.
Who does the washing-up at home?|Nhà bạn ai rửa bát?|We take turns doing the dishes.|Nhà mình thay nhau rửa bát.|Whoever cooks gets the evening off afterwards.|Ai nấu thì sau đó được nghỉ cả tối.|It's a pretty good incentive to learn to cook.|Đó là động lực khá tốt để học nấu ăn.
How do you divide up household chores?|Nhà bạn chia việc thế nào?|Whoever cooks gets the evening off afterwards.|Ai nấu thì sau đó được nghỉ cả tối.|We take turns doing the dishes.|Nhà mình thay nhau rửa bát.|It's a pretty good incentive to learn to cook.|Đó là động lực khá tốt để học nấu ăn.
Did you help at home as a child?|Hồi nhỏ bạn có phụ việc nhà không?|I was responsible for sweeping the floor.|Mình phụ trách quét nhà.|Mum gave me a little broom when I was five.|Năm tuổi mẹ cho mình cây chổi nhỏ.|I mostly just moved the dust from one corner to another.|Mình chủ yếu đẩy bụi từ góc này sang góc khác.
What was your first household chore?|Việc nhà đầu tiên của bạn là gì?|Mum gave me a little broom when I was five.|Năm tuổi mẹ cho mình cây chổi nhỏ.|I was responsible for sweeping the floor.|Mình phụ trách quét nhà.|I mostly just moved the dust from one corner to another.|Mình chủ yếu đẩy bụi từ góc này sang góc khác.
Which chore do you put off?|Bạn hay trì hoãn việc nhà nào?|I put off cleaning the windows for as long as possible.|Mình trì hoãn lau cửa kính lâu nhất có thể.|I only clean them a few times a year.|Mình chỉ lau vài lần mỗi năm.|It always seems to rain the minute I finish.|Cứ lau xong là trời như muốn mưa.
How often do you wash your windows?|Bạn lau cửa kính bao lâu một lần?|I only clean them a few times a year.|Mình chỉ lau vài lần mỗi năm.|I put off cleaning the windows for as long as possible.|Mình trì hoãn lau cửa kính lâu nhất có thể.|It always seems to rain the minute I finish.|Cứ lau xong là trời như muốn mưa.
How do you keep your room tidy?|Bạn giữ phòng gọn thế nào?|I do a quick tidy before bed.|Mình dọn nhanh trước khi ngủ.|Five minutes a night is usually enough.|Mỗi tối năm phút thường là đủ.|Waking up to a clear desk makes mornings easier.|Sáng dậy thấy bàn gọn thì nhẹ cả người.
Do you spend much time tidying up?|Bạn mất nhiều thời gian dọn dẹp không?|Five minutes a night is usually enough.|Mỗi tối năm phút thường là đủ.|I do a quick tidy before bed.|Mình dọn nhanh trước khi ngủ.|Waking up to a clear desk makes mornings easier.|Sáng dậy thấy bàn gọn thì nhẹ cả người.

Views|Khung cảnh|watching the sunset from home|ngắm hoàng hôn từ nhà|slow down after work|sống chậm lại sau giờ làm
What can you see from your window?|Từ cửa sổ bạn thấy gì?|My window looks out over a row of trees.|Cửa sổ nhìn ra hàng cây.|There are tall trees right outside my flat.|Ngay ngoài căn hộ có mấy cây cao.|When it's windy the leaves brush against the glass.|Có gió là lá lướt vào kính.
Do you get much greenery near home?|Gần nhà bạn có nhiều cây xanh không?|There are tall trees right outside my flat.|Ngay ngoài căn hộ có mấy cây cao.|My window looks out over a row of trees.|Cửa sổ nhìn ra hàng cây.|When it's windy the leaves brush against the glass.|Có gió là lá lướt vào kính.
When is the view from home at its best?|Cảnh từ nhà lúc nào đẹp nhất?|I love the last few minutes before sunset.|Mình thích mấy phút cuối trước hoàng hôn.|I often watch the sun go down from the balcony.|Mình hay ngắm mặt trời lặn từ ban công.|The windows opposite turn bright orange.|Cửa kính đối diện chuyển màu cam rực.
Do you watch the sunset at home?|Bạn có ngắm hoàng hôn ở nhà không?|I often watch the sun go down from the balcony.|Mình hay ngắm mặt trời lặn từ ban công.|I love the last few minutes before sunset.|Mình thích mấy phút cuối trước hoàng hôn.|The windows opposite turn bright orange.|Cửa kính đối diện chuyển màu cam rực.
Do you photograph the view from home?|Bạn chụp cảnh từ nhà không?|My phone is full of pictures of the sky.|Điện thoại mình đầy ảnh bầu trời.|I took a photo after a storm yesterday.|Hôm qua mình chụp sau cơn giông.|There was a double rainbow over the rooftops.|Có cầu vồng đôi trên mái nhà.
When did you last see a beautiful sky?|Lần gần nhất bạn thấy trời đẹp là khi nào?|I took a photo after a storm yesterday.|Hôm qua mình chụp sau cơn giông.|My phone is full of pictures of the sky.|Điện thoại mình đầy ảnh bầu trời.|There was a double rainbow over the rooftops.|Có cầu vồng đôi trên mái nhà.
Does a view matter when choosing a hotel?|Bạn chọn khách sạn có coi trọng tầm nhìn không?|I'd pay a little extra for a sea view.|Mình sẵn lòng trả thêm chút để nhìn ra biển.|I love looking out over the water.|Mình thích nhìn ra mặt nước.|I'd happily sit there with a book all morning.|Ngồi đó đọc sách cả sáng mình cũng vui.
What view would you like on holiday?|Đi nghỉ bạn thích ngắm cảnh gì?|I love looking out over the water.|Mình thích nhìn ra mặt nước.|I'd pay a little extra for a sea view.|Mình sẵn lòng trả thêm chút để nhìn ra biển.|I'd happily sit there with a book all morning.|Ngồi đó đọc sách cả sáng mình cũng vui.
Has the view from your home changed?|Cảnh nhìn từ nhà đã thay đổi chưa?|A new block of flats went up last year.|Năm ngoái có chung cư mới xây.|I'd love to see the hills again.|Mình muốn lại thấy đồi.|Now I have to go up to the roof to see them.|Giờ mình phải lên sân thượng mới thấy.
Is there anything you wish you could see from home?|Bạn ước từ nhà có thể thấy gì?|I'd love to see the hills again.|Mình muốn lại thấy đồi.|A new block of flats went up last year.|Năm ngoái có chung cư mới xây.|Now I have to go up to the roof to see them.|Giờ mình phải lên sân thượng mới thấy.

Mornings|Buổi sáng|getting up early|dậy sớm|avoid the morning rush|tránh giờ cao điểm sáng
Are you a morning person?|Bạn thích dậy sớm không?|I am~ once I've had a shower.|Có~ sau khi tắm xong.|Before that I'm barely awake.|Trước đó mình còn ngái ngủ.
When do you wake up?|Bạn thức lúc nào?|I'm up by six~, even on Sundays.|Mình dậy trước sáu giờ~, kể cả chủ nhật.|My body clock ignores weekends.|Đồng hồ sinh học chẳng biết cuối tuần là gì.
What wakes you up?|Điều gì đánh thức bạn?|I use my phone~ as an alarm.|Mình dùng điện thoại~ làm báo thức.|I leave it across the room so I have to get up.|Mình để xa giường để buộc phải dậy.
What do you do first in the morning?|Sáng dậy bạn làm gì đầu tiên?|I open the curtains~ to let the light in.|Mình kéo rèm~ cho ánh sáng vào.|That wakes me up faster than coffee.|Thế còn tỉnh nhanh hơn uống cà phê.
Do you check messages before breakfast?|Bạn xem tin nhắn trước bữa sáng không?|I try not to~, especially on workdays.|Mình cố tránh~, nhất là ngày làm việc.|One email can take over my whole morning.|Một email có thể chiếm cả buổi sáng.
How long does it take you to get ready?|Bạn chuẩn bị ra ngoài mất bao lâu?|I need half an hour~ on a good day.|Mình cần nửa tiếng~ nếu suôn sẻ.|Finding my keys can add another ten minutes.|Tìm chìa khóa có thể tốn thêm mười phút.
Do you exercise before work?|Bạn có tập trước giờ làm không?|I stretch a little~ while the kettle boils.|Mình vươn vai một chút~ lúc chờ nước sôi.|My back feels stiff first thing.|Sáng ra lưng mình hay cứng.
What's your favourite part of the morning?|Buổi sáng bạn thích lúc nào nhất?|I love that quiet spell~ before everyone wakes up.|Mình thích lúc yên tĩnh~ trước khi mọi người dậy.|I get the kitchen to myself.|Mình được một mình trong bếp.
Were mornings different at school?|Buổi sáng hồi đi học khác không?|I was always rushing~ to catch the school bus.|Mình luôn vội~ cho kịp xe đến trường.|I often ate breakfast on the way.|Mình hay ăn sáng dọc đường.
What would make mornings easier?|Điều gì giúp buổi sáng nhẹ nhàng hơn?|I'd pack my bag~ the night before.|Mình sẽ soạn túi~ từ tối hôm trước.|That's one less decision when I'm half asleep.|Đỡ phải nghĩ một việc khi chưa tỉnh.

Evenings|Buổi tối|going for evening walks|đi dạo buổi tối|unwind before bed|thư giãn trước khi ngủ
How do you spend your evenings?|Bạn thường làm gì buổi tối?|I go for a walk~ after dinner.|Mình đi dạo~ sau bữa tối.|It helps me leave work behind.|Đi dạo giúp mình gác công việc lại.
When do you get home?|Bạn về nhà lúc mấy giờ?|I'm usually back by seven~ unless traffic's bad.|Mình thường về trước bảy giờ~ trừ khi tắc đường.|I try to leave before the rush.|Mình cố đi trước giờ đông.
Do you go out on weeknights?|Bạn có ra ngoài tối trong tuần không?|I mostly stay in~ from Monday to Thursday.|Mình thường ở nhà~ từ thứ hai tới thứ năm.|Friday's when I catch up with people.|Thứ sáu mình mới gặp bạn bè.
Who do you see in the evening?|Tối bạn thường gặp ai?|I see my neighbours~ out walking their dogs.|Mình gặp hàng xóm~ đang dắt chó đi dạo.|I know the dogs' names better than theirs.|Mình nhớ tên chó hơn tên chủ.
Do you watch anything before bed?|Bạn xem gì trước khi ngủ?|I watch a comedy~ if I've had a long day.|Mình xem hài~ nếu vừa trải qua ngày dài.|I stick to short episodes so I won't stay up.|Mình chọn tập ngắn để khỏi thức khuya.
Are you productive at night?|Bạn làm việc hiệu quả ban đêm không?|I can concentrate~ until about nine.|Mình tập trung được~ đến khoảng chín giờ.|After that I keep reading the same line.|Sau đó mình cứ đọc mãi một dòng.
Do you cook every evening?|Tối nào bạn cũng nấu à?|I cook every other night~ and make extra.|Mình nấu cách tối~ và làm dư ra.|Tomorrow's dinner is already in the fridge.|Bữa tối mai đã có sẵn trong tủ.
What makes an evening special?|Điều gì khiến buổi tối đặc biệt?|I love unexpected visits~ from old friends.|Mình thích những chuyến ghé thăm bất ngờ~ của bạn cũ.|We order food and lose track of time.|Bọn mình gọi đồ ăn rồi quên cả giờ.
How have your evenings changed?|Buổi tối của bạn thay đổi thế nào?|I used to stay out late~ several nights a week.|Mình từng đi chơi khuya~ vài tối mỗi tuần.|These days I'm happy with a book.|Giờ có sách đọc là mình vui rồi.
Do you prefer mornings or evenings?|Bạn thích sáng hay tối?|I'd go for evenings~ any day.|Mình chọn buổi tối~ lúc nào cũng vậy.|Nobody expects me to be anywhere in a hurry.|Chẳng ai giục mình phải đến đâu cả.

Weekends|Cuối tuần|planning weekend outings|lên kế hoạch đi chơi cuối tuần|break up my routine|thay đổi nếp sinh hoạt
What do you usually do at weekends?|Cuối tuần bạn thường làm gì?|I catch up with friends~ over a late breakfast.|Mình gặp bạn bè~ ăn sáng muộn.|We take turns picking the café.|Bọn mình thay nhau chọn quán.
Do you plan your weekends?|Bạn lên lịch cuối tuần không?|I leave Sundays free~ as a rule.|Mình để chủ nhật trống~ như một thói quen.|I like waking up without a plan.|Mình thích dậy mà chưa có kế hoạch.
What did you do last Saturday?|Thứ bảy rồi bạn làm gì?|I went cycling~ along the river.|Mình đạp xe~ dọc sông.|I got caught in a shower halfway home.|Về nửa đường mình gặp mưa rào.
Do you work at weekends?|Cuối tuần bạn làm việc không?|I sometimes work~ on Saturday mornings.|Mình thỉnh thoảng làm việc~ sáng thứ bảy.|I draw the line at Sundays.|Riêng chủ nhật thì mình nhất quyết nghỉ.
Which day do you prefer at the weekend?|Bạn thích ngày cuối tuần nào hơn?|Saturday wins~ by a mile.|Mình thích thứ bảy hơn~ hẳn.|You've still got a whole day off ahead of you.|Trước mắt vẫn còn nguyên ngày nghỉ.
Do you sleep in at weekends?|Cuối tuần bạn có ngủ nướng không?|I stay in bed~ an extra hour.|Mình nằm thêm trên giường~ một tiếng.|I'm usually awake but there's no rush.|Thường mình đã tỉnh nhưng chẳng cần vội.
What spoils a weekend for you?|Điều gì làm hỏng cuối tuần của bạn?|I hate work calls~ during lunch with friends.|Mình ghét cuộc gọi công việc~ lúc ăn trưa với bạn.|It's hard to switch off afterwards.|Sau đó khó mà thư giãn lại.
Do you travel far on days off?|Ngày nghỉ bạn đi xa không?|I stay fairly close~ to home.|Mình ở khá gần~ nhà.|I don't want to spend half my day on a bus.|Mình không muốn mất nửa ngày trên xe.
What are you doing next weekend?|Cuối tuần tới bạn làm gì?|I'm helping a friend~ move house.|Mình sẽ giúp bạn~ chuyển nhà.|I've been promised pizza in return.|Bạn ấy hứa đãi pizza.
What would your perfect weekend involve?|Cuối tuần lý tưởng gồm những gì?|I'd rent a cabin~ by a lake.|Mình sẽ thuê căn nhà nhỏ~ bên hồ.|I'd leave my laptop behind for once.|Lần ấy mình sẽ thử bỏ máy tính ở nhà.

Sleep|Giấc ngủ|taking short naps|ngủ trưa ngắn|regain my energy|lấy lại năng lượng
How much sleep do you get?|Bạn ngủ bao nhiêu tiếng?|I get about seven hours~ most nights.|Mình ngủ khoảng bảy tiếng~ hầu hết các đêm.|Any less and I'm useless before lunch.|Ít hơn là cả sáng mình chẳng làm được gì.
Do you take naps?|Bạn có ngủ trưa không?|I do~ on days off.|Có~ vào ngày nghỉ.|Twenty minutes is enough to perk me up.|Hai mươi phút là đủ tỉnh táo lại.
Are you a light sleeper?|Bạn dễ tỉnh giấc không?|I sleep quite soundly~ once I drift off.|Mình ngủ khá sâu~ một khi đã thiếp đi.|I've slept through thunderstorms.|Mình từng ngủ qua cả giông bão.
What helps you fall asleep?|Điều gì giúp bạn dễ ngủ?|I read a few pages~ of a familiar book.|Mình đọc vài trang~ sách quen.|A new story would keep me awake.|Truyện mới sẽ khiến mình thức tiếp.
Do you remember your dreams?|Bạn nhớ giấc mơ không?|I remember bits~ for a few minutes.|Mình nhớ vài đoạn~ được vài phút.|By breakfast they're gone.|Đến bữa sáng là quên sạch.
Can you sleep on planes?|Bạn ngủ được trên máy bay không?|I struggle~ unless I have a window seat.|Mình khó ngủ~ trừ khi ngồi cạnh cửa sổ.|I need something to lean against.|Mình cần có chỗ tựa.
What keeps you awake?|Điều gì khiến bạn mất ngủ?|I replay conversations~ from earlier in the day.|Mình nghĩ lại các cuộc trò chuyện~ trong ngày.|I always think of a better reply at midnight.|Đến nửa đêm mình mới nghĩ ra cách đáp hay hơn.
Do you set more than one alarm?|Bạn đặt nhiều báo thức không?|I set two~ five minutes apart.|Mình đặt hai cái~ cách nhau năm phút.|The second one's my safety net.|Cái sau để dự phòng.
Has your bedtime changed?|Giờ đi ngủ thay đổi chưa?|I go to bed earlier~ than I did at university.|Mình ngủ sớm hơn~ hồi đại học.|Back then midnight felt early.|Hồi ấy nửa đêm vẫn thấy sớm.
Where do you sleep best?|Bạn ngủ ngon nhất ở đâu?|I sleep best at home~ on my own pillow.|Mình ngủ ngon nhất ở nhà~ với gối của mình.|Hotel pillows always seem too high.|Gối khách sạn lúc nào cũng có vẻ cao quá.

Time management|Quản lý thời gian|making to-do lists|lập danh sách việc cần làm|keep track of deadlines|theo dõi hạn chót
How do you organise your day?|Bạn sắp xếp ngày thế nào?|I pick three priorities~ before checking email.|Mình chọn ba việc ưu tiên~ trước khi xem thư.|Otherwise my inbox decides my day.|Nếu không thì hộp thư quyết định cả ngày.
Do you use a calendar?|Bạn dùng lịch không?|I use a paper calendar~ above my desk.|Mình dùng lịch giấy~ treo trên bàn.|I like seeing the whole month at once.|Mình thích nhìn bao quát cả tháng.
Are you usually on time?|Bạn thường đúng giờ không?|I'm usually early~ by ten minutes.|Mình thường tới sớm~ mười phút.|I'd rather wait than rush.|Mình thà chờ còn hơn vội.
What takes up too much of your time?|Việc gì tốn quá nhiều thời gian?|I spend ages scrolling~ through short videos.|Mình lướt mãi~ mấy video ngắn.|Five minutes somehow turns into forty.|Năm phút thế nào lại thành bốn mươi.
Do you put things off?|Bạn hay trì hoãn không?|I put off paperwork~ until Friday.|Mình để việc giấy tờ lại~ đến thứ sáu.|It looks worse on my list than it really is.|Nhìn trong danh sách đáng ngại hơn làm thật.
How do you remember appointments?|Bạn nhớ lịch hẹn bằng cách nào?|I set reminders~ as soon as I book.|Mình đặt nhắc nhở~ ngay khi hẹn.|I've missed one dentist appointment too many.|Mình lỡ hẹn nha sĩ quá nhiều lần rồi.
Can you do several things at once?|Bạn làm nhiều việc cùng lúc được không?|I prefer one task~ at a time.|Mình thích làm một việc~ mỗi lần.|Switching back and forth wears me out.|Đổi qua đổi lại khiến mình mệt.
When do you tackle difficult tasks?|Bạn làm việc khó lúc nào?|I start early~ before anyone calls.|Mình bắt đầu sớm~ trước khi có ai gọi.|That first hour is worth two later on.|Giờ đầu hiệu quả bằng hai giờ sau.
How do you handle a change of plan?|Bạn xử lý khi đổi kế hoạch thế nào?|I leave gaps~ between appointments.|Mình để thời gian trống~ giữa các cuộc hẹn.|A late bus won't throw everything off.|Xe buýt muộn cũng không làm hỏng mọi thứ.
What would you do with an extra hour?|Có thêm một tiếng bạn làm gì?|I'd go swimming~ before work.|Mình sẽ đi bơi~ trước giờ làm.|The pool is almost empty then.|Lúc đó bể gần như vắng tanh.

Shopping|Mua sắm|shopping at local markets|đi chợ gần nhà|compare prices easily|dễ so sánh giá
Where do you shop for food?|Bạn mua đồ ăn ở đâu?|I use the market~ near my office.|Mình đi chợ~ gần cơ quan.|I stop there on my way home.|Mình ghé trên đường về.
How often do you shop?|Bạn mua sắm bao lâu một lần?|I shop twice a week~ for fresh food.|Mình mua hai lần mỗi tuần~ đồ tươi.|Our fridge is tiny.|Tủ lạnh nhà mình bé xíu.
Who do you shop with?|Bạn đi mua sắm cùng ai?|I go alone~ when I'm buying clothes.|Mình đi một mình~ khi mua đồ mặc.|I'm slow at making up my mind.|Mình quyết định chậm lắm.
Do you make shopping lists?|Bạn lập danh sách mua đồ không?|I make a list~ on my phone.|Mình lập danh sách~ trên điện thoại.|Otherwise I come home without the one thing I needed.|Không thì mình về thiếu đúng món cần mua.
Do you enjoy bargaining?|Bạn thích mặc cả không?|I'm hopeless at it~, honestly.|Mình mặc cả dở lắm~, thật đấy.|I feel bad asking twice.|Hỏi giá lại lần hai mình đã ngại.
What was your last bargain?|Gần đây bạn mua hời món gì?|I found a jacket~ for half price.|Mình tìm được áo khoác~ giảm nửa giá.|It was the last one in my size.|Đó là chiếc cuối vừa mình.
Do you buy things on impulse?|Bạn có mua tùy hứng không?|I do~ in bookshops.|Có~ khi vào hiệu sách.|I went in for a pen and left with two novels.|Vào mua bút mà mình về với hai cuốn truyện.
Do you like shopping centres?|Bạn thích trung tâm mua sắm không?|I avoid them~ at weekends.|Mình tránh đến đó~ vào cuối tuần.|The queues put me off.|Hàng người chờ khiến mình ngại.
Do you keep receipts?|Bạn giữ hóa đơn không?|I keep them~ for expensive purchases.|Mình giữ~ khi mua món đắt tiền.|I photograph them before the ink fades.|Mình chụp lại trước khi mực phai.
Have your shopping habits changed?|Cách mua sắm của bạn thay đổi chưa?|I buy less~ than I used to.|Mình mua ít hơn~ trước đây.|Moving house showed me how much I owned.|Dọn nhà mới thấy mình có quá nhiều đồ.

Clothes|Quần áo|trying out different outfits|thử phối đồ|express my personality|thể hiện cá tính
What do you wear most days?|Bạn hay mặc gì?|I wear jeans~ and a plain shirt.|Mình mặc quần bò~ và áo sơ mi trơn.|They go with almost everything.|Chúng hợp với hầu hết mọi thứ.
Is there a dress code at work?|Chỗ làm có quy định trang phục không?|We dress casually~ most days.|Bọn mình mặc thoải mái~ hầu hết các ngày.|I keep a jacket handy for clients.|Mình để sẵn áo khoác khi gặp khách.
Do you follow fashion?|Bạn theo thời trang không?|Not really~, unless something catches my eye.|Không hẳn~, trừ khi có món bắt mắt.|I still wear a coat I bought ten years ago.|Mình vẫn mặc áo mua mười năm trước.
What colour suits you?|Bạn hợp màu gì?|I like dark green~ against my skin.|Mình thích xanh đậm~ vì hợp màu da.|My sister picked it out for me.|Chị mình chọn cho mình.
Do you enjoy dressing up?|Bạn thích ăn diện không?|I do~ for special occasions.|Có~ vào dịp đặc biệt.|It makes a night out feel different.|Đi chơi tối đó cũng thấy khác.
What matters when you buy shoes?|Mua giày bạn coi trọng gì?|I want comfort~ above everything else.|Mình cần sự thoải mái~ hơn mọi thứ.|I walk to work every day.|Ngày nào mình cũng đi bộ đi làm.
Do you lend clothes to friends?|Bạn cho bạn bè mượn đồ không?|I lend out jackets~ quite often.|Mình cho mượn áo khoác~ khá thường xuyên.|One has practically moved in with my friend.|Có chiếc gần như ở hẳn nhà bạn.
Did you wear a school uniform?|Hồi đi học bạn mặc đồng phục không?|We wore white shirts~ with blue trousers.|Bọn mình mặc áo trắng~ với quần xanh.|Keeping them clean was a challenge.|Giữ sạch là thử thách.
Have you ever bought second-hand clothes?|Bạn từng mua đồ cũ chưa?|I bought a scarf~ at a flea market.|Mình mua khăn~ ở chợ đồ cũ.|It turned out to be pure silk.|Hóa ra đó là lụa thật.
How do you choose an outfit?|Bạn chọn đồ mặc thế nào?|I check the weather~ before I get dressed.|Mình xem thời tiết~ trước khi mặc đồ.|A rainy forecast rules out white shoes.|Dự báo mưa là bỏ giày trắng.

Exercise|Thể dục|working out at home|tập thể dục tại nhà|fit exercise into my day|sắp xếp thời gian tập trong ngày
Where do you exercise?|Bạn tập ở đâu?|I work out at home~ in the living room.|Mình tập ở nhà~ trong phòng khách.|I just push the table aside.|Chỉ cần đẩy bàn sang bên.
How often do you exercise?|Bạn tập thường xuyên không?|I aim for three sessions~ a week.|Mình cố tập ba buổi~ mỗi tuần.|Two is more realistic when work piles up.|Bận việc thì hai buổi thực tế hơn.
What exercise do you enjoy?|Bạn thích bài tập nào?|I love swimming~ in an outdoor pool.|Mình thích bơi~ ở bể ngoài trời.|I lose count of the lengths.|Mình bơi đến quên đếm số vòng.
Do you exercise with friends?|Bạn tập cùng bạn bè không?|I go running with a friend~ on Fridays.|Mình chạy với bạn~ vào thứ sáu.|I rarely cancel when someone's waiting.|Có người đợi mình hiếm khi hủy.
Do you use a gym?|Bạn đến phòng tập không?|I stopped going~ when I moved.|Mình ngừng đi~ khi chuyển nhà.|The nearest one's two bus rides away.|Chỗ gần nhất phải đi hai chuyến xe.
What motivates you to exercise?|Điều gì thúc đẩy bạn tập?|I sleep better~ after a long walk.|Mình ngủ ngon hơn~ sau khi đi bộ lâu.|That gets me out even on lazy days.|Nhờ vậy ngày lười mình vẫn ra ngoài.
Do you listen to anything while exercising?|Khi tập bạn nghe gì không?|I listen to stories~ on longer runs.|Mình nghe truyện~ lúc chạy xa.|Sometimes I run another block to finish a chapter.|Đôi lúc mình chạy thêm đoạn nữa để nghe hết chương.
Were you active as a child?|Hồi bé bạn có năng vận động không?|I cycled everywhere~ with my cousins.|Mình đạp xe khắp nơi~ cùng anh em họ.|We raced each other home from school.|Tan trường bọn mình đua về nhà.
Do you track your workouts?|Bạn theo dõi buổi tập không?|I count my steps~ on my watch.|Mình đếm bước~ bằng đồng hồ.|It reminds me how much time I spend sitting.|Nhờ thế mình nhận ra ngồi nhiều thế nào.
What activity would you try next?|Bạn muốn thử hoạt động gì tiếp?|I'd try climbing~ at an indoor centre.|Mình muốn thử leo núi~ ở khu trong nhà.|Working out where to put my feet looks fun.|Tìm chỗ đặt chân trông khá vui.

Breaks|Nghỉ giải lao|taking regular breaks|nghỉ giải lao đều đặn|stay focused|giữ tập trung
How often do you take a break?|Bao lâu bạn nghỉ một lần?|I stop every hour~ for a few minutes.|Mỗi giờ mình nghỉ~ vài phút.|My eyes need a rest from the screen.|Mắt cần nghỉ nhìn màn hình.
How do you spend short breaks?|Bạn làm gì khi giải lao?|I step outside~ for some air.|Mình ra ngoài~ hít thở.|I leave my phone on my desk.|Mình để điện thoại trên bàn.
Who do you spend breaks with?|Bạn nghỉ cùng ai?|I chat with a colleague~ from another team.|Mình nói chuyện với đồng nghiệp~ ở nhóm khác.|We rarely talk about work.|Bọn mình hiếm khi bàn công việc.
Can you choose when to rest?|Bạn tự chọn giờ nghỉ không?|I can~ between meetings.|Mình được chọn~ giữa các cuộc họp.|I block out ten minutes whenever possible.|Được là mình chừa mười phút.
What makes you stop working for a bit?|Điều gì khiến bạn dừng làm một lát?|I notice small mistakes~ creeping in.|Mình nhận ra lỗi nhỏ~ bắt đầu xuất hiện.|That's my cue to get up.|Đó là dấu hiệu nên đứng dậy.
Do you eat at your desk?|Bạn ăn tại bàn làm việc không?|I eat elsewhere~ whenever I can.|Mình ăn chỗ khác~ khi có thể.|Otherwise I keep answering emails.|Không thì cứ trả lời email mãi.
How long is your lunch break?|Giờ nghỉ trưa dài bao lâu?|We get an hour~ from noon.|Bọn mình có một tiếng~ từ giữa trưa.|That's enough for a meal and a stroll.|Đủ ăn và đi dạo.
Do breaks help you solve problems?|Nghỉ có giúp bạn giải quyết vấn đề không?|They help a lot~ when I'm stuck.|Rất có ích~ khi mình bí.|Solutions come to me while I'm making tea.|Pha trà thì mình lại nghĩ ra cách.
What did you do at school during breaks?|Giờ chơi hồi đi học bạn làm gì?|We played badminton~ in the courtyard.|Bọn mình đánh cầu lông~ ở sân trường.|The bell always rang too soon.|Chuông lúc nào cũng reo quá sớm.
Do you ever forget to take breaks?|Bạn có quên nghỉ không?|I do~ when I'm writing.|Có~ khi đang viết.|Sometimes my tea goes cold beside me.|Đôi khi trà bên cạnh nguội ngắt.

Writing|Viết lách|keeping a diary|viết nhật ký|put my thoughts into words|diễn đạt suy nghĩ bằng lời
Do you keep a diary?|Bạn viết nhật ký không?|I write a few lines~ before bed.|Mình viết vài dòng~ trước khi ngủ.|It helps me put the day behind me.|Nhờ thế mình khép lại một ngày.
What do you write about?|Bạn viết về điều gì?|I write about conversations~ that stick with me.|Mình viết về những cuộc trò chuyện~ mình nhớ mãi.|I try to capture the exact words.|Mình cố ghi đúng nguyên văn.
Do you enjoy writing letters?|Bạn thích viết thư không?|I do~ when someone's far away.|Có~ khi ai đó ở xa.|A letter feels worth keeping.|Thư tay khiến mình muốn giữ lại.
Where do you get ideas for stories?|Bạn lấy ý tưởng truyện ở đâu?|I watch people~ at bus stops.|Mình quan sát mọi người~ ở trạm xe.|I imagine where they're going.|Mình tưởng tượng họ đi đâu.
Do you share your writing?|Bạn chia sẻ bài viết không?|I show my sister~ the occasional draft.|Mình cho chị xem~ vài bản nháp.|She tells me when she's bored.|Chị nói thẳng khi thấy chán.
Is writing difficult for you?|Viết có khó với bạn không?|Starting is hard~ on a blank page.|Bắt đầu khá khó~ trước trang giấy trắng.|I often write the ending first.|Mình hay viết kết bài trước.
What did you write as a child?|Hồi nhỏ bạn viết gì?|I wrote comics~ about our cat.|Mình viết truyện tranh~ về mèo nhà mình.|In my stories he solved crimes.|Trong truyện nó đi phá án.
How do you check your writing?|Bạn kiểm tra bài viết thế nào?|I read it aloud~ at least once.|Mình đọc to~ ít nhất một lần.|Awkward sentences are easier to hear.|Câu gượng nghe sẽ dễ nhận ra.
Do you write much at work?|Đi làm bạn viết nhiều không?|I write instructions~ for new colleagues.|Mình viết hướng dẫn~ cho đồng nghiệp mới.|I test them on someone who's just joined.|Mình nhờ người mới làm thử.
Would you like to publish anything?|Bạn muốn xuất bản gì không?|I'd love to publish short stories~ someday.|Mình muốn xuất bản truyện ngắn~ một ngày nào đó.|I've got plenty of beginnings so far.|Hiện mình có rất nhiều đoạn mở đầu.

Music|Âm nhạc|listening to music|nghe nhạc|switch off after work|thư giãn sau giờ làm
When do you listen to music?|Bạn nghe nhạc lúc nào?|I put music on~ as soon as I get home.|Mình bật nhạc~ ngay khi về nhà.|It's how I switch out of work mode.|Đó là cách mình tạm gác công việc.
What sort of music do you like?|Bạn thích nhạc gì?|I like acoustic music~, especially live recordings.|Mình thích nhạc mộc~, nhất là bản thu trực tiếp.|You can hear the room as well as the instruments.|Ngoài nhạc cụ còn nghe được âm thanh căn phòng.
Has your taste in music changed?|Gu nhạc của bạn thay đổi chưa?|I used to love rock~ almost exclusively.|Mình từng mê rock~ gần như chỉ nghe mỗi rock.|Now I'll give almost anything a listen.|Giờ mình nghe thử hầu như mọi thứ.
Do you listen to music while studying?|Bạn bật nhạc lúc học không?|I do~ if there are no lyrics.|Có~ nếu nhạc không lời.|Otherwise I end up singing along.|Không thì mình hát theo luôn.
How do you discover new music?|Bạn tìm nhạc mới bằng cách nào?|My friends send me tracks~ they think I'll like.|Bạn gửi mình những bài~ họ nghĩ mình thích.|One friend gets it right almost every time.|Có một người gần như lần nào cũng đoán đúng.
Do you ever sing in public?|Bạn có hát trước mọi người không?|I sing along~ at concerts.|Mình hát theo~ ở buổi diễn.|The crowd conveniently drowns me out.|May mà đám đông át tiếng mình.
What music reminds you of home?|Nhạc nào gợi bạn nhớ nhà?|Old pop songs do~, especially the slow ones.|Nhạc pop cũ gợi mình nhớ nhà~, nhất là bài chậm.|Dad played them while making breakfast.|Bố hay bật lúc làm bữa sáng.
Do you prefer speakers or headphones?|Bạn thích loa hay tai nghe?|I use headphones~ on the train.|Mình dùng tai nghe~ trên tàu.|At home I like music filling the room.|Ở nhà mình thích nhạc vang khắp phòng.
How do you choose what to play?|Bạn chọn nhạc thế nào?|It depends on my mood~ more than anything.|Tùy tâm trạng mình~ là chính.|On a bad day I want something familiar.|Ngày tồi tệ mình muốn nghe gì đó quen thuộc.
Do you ever listen to one song repeatedly?|Bạn có nghe lặp một bài không?|I do~ when I first discover it.|Có~ lúc mới biết bài đó.|By Friday everyone around me has had enough.|Đến thứ sáu người xung quanh đã ngán rồi.

Instruments|Nhạc cụ|playing an instrument|chơi nhạc cụ|express how I feel|diễn tả cảm xúc
Do you play any musical instruments?|Bạn chơi nhạc cụ nào không?|I play the guitar~ mostly for fun.|Mình chơi guitar~ chủ yếu cho vui.|I can play by ear better than I can read music.|Mình nghe rồi chơi lại giỏi hơn đọc bản nhạc.
Which instrument would you like to get better at?|Bạn muốn chơi giỏi hơn nhạc cụ nào?|I'd choose the piano~ without hesitation.|Mình chọn piano~ ngay chẳng cần nghĩ.|Getting my hands to work independently is tricky.|Điều khiển hai tay độc lập khá khó.
How did you learn to play?|Bạn học chơi bằng cách nào?|I taught myself~ through short videos.|Mình tự học~ qua video ngắn.|I slowed them down to watch the finger movements.|Mình giảm tốc độ để xem cách đặt ngón.
How often do you practise music?|Bạn tập nhạc thường xuyên không?|I practise most evenings~ for fifteen minutes.|Mình tập hầu hết các tối~ khoảng mười lăm phút.|Little and often works for me.|Tập ít mà đều hợp với mình.
Where do you keep your instrument?|Bạn để nhạc cụ ở đâu?|It's beside my desk~ within easy reach.|Nó cạnh bàn mình~ ngay trong tầm tay.|If it's in its case I forget to practise.|Cất vào hộp là mình quên tập.
Have you played for an audience?|Bạn từng biểu diễn trước khán giả chưa?|I played once~ at a friend's wedding.|Mình từng chơi một lần~ ở đám cưới bạn.|My hands shook until the first few notes were out.|Tay mình run cho đến khi chơi được vài nốt đầu.
What was hard when you started playing?|Lúc mới chơi điều gì khó nhất?|Keeping time was tough~ at first.|Giữ nhịp rất khó~ khi mới bắt đầu.|I sped up whenever I got excited.|Cứ hào hứng là mình chơi nhanh lên.
Do you enjoy playing with other people?|Bạn thích chơi nhạc cùng người khác không?|I love it~, especially with a singer.|Mình thích lắm~, nhất là đệm cho người hát.|You learn to listen as closely as you play.|Bạn học cách lắng nghe kỹ như lúc chơi.
Have you tried a wind instrument?|Bạn từng thử nhạc cụ hơi chưa?|I tried the flute~ at school.|Mình từng thử sáo~ ở trường.|Getting a clear note took a whole lesson.|Mất cả tiết mình mới thổi được một nốt rõ.
Would you take music lessons now?|Giờ bạn có muốn học nhạc với giáo viên không?|I'd take a few lessons~ with a patient teacher.|Mình muốn học vài buổi~ với thầy cô kiên nhẫn.|I'd like someone to spot habits I can't hear myself.|Mình muốn có người nhận ra thói quen mình không tự nghe thấy.

Concerts|Hòa nhạc|going to live shows|đi xem biểu diễn trực tiếp|soak up the atmosphere|hòa mình vào bầu không khí
Do you enjoy live music?|Bạn thích nhạc sống không?|I love it~ in small venues.|Mình rất thích~ ở sân khấu nhỏ.|You can actually see the musicians exchange looks.|Có thể thấy các nhạc công nhìn nhau ra hiệu.
When was your last concert?|Lần gần nhất bạn đi nghe hòa nhạc là khi nào?|I went last month~ with a colleague.|Mình đi tháng trước~ cùng đồng nghiệp.|The show was on a rooftop.|Buổi diễn ở sân thượng.
Where do you like to sit at concerts?|Bạn thích ngồi đâu lúc xem diễn?|I sit near the middle~ if I can.|Mình ngồi gần giữa~ nếu có thể.|The sound seems more balanced there.|Âm thanh ở đó có vẻ cân bằng hơn.
Are concert tickets expensive where you live?|Chỗ bạn vé xem nhạc đắt không?|They can be~ for international acts.|Có thể khá đắt~ với nghệ sĩ quốc tế.|Local bands are much more affordable.|Ban nhạc địa phương vừa túi tiền hơn.
Would you attend a concert alone?|Bạn có đi xem nhạc một mình không?|I've done it twice~ this year.|Mình đi hai lần~ năm nay.|Once the lights go down I forget I'm alone.|Đèn tắt là mình quên đang đi một mình.
Do you film concerts?|Bạn quay video buổi diễn không?|I take one short clip~ at most.|Mình quay một đoạn ngắn~ là cùng.|I'd hate to watch the whole thing through a screen.|Mình không muốn xem cả buổi qua màn hình.
What do you remember about your first concert?|Bạn nhớ gì ở buổi diễn đầu tiên?|I remember the bass~ vibrating through the floor.|Mình nhớ tiếng trầm~ rung cả sàn.|I'd never felt music like that before.|Trước đó mình chưa từng cảm nhận nhạc như vậy.
Do you like outdoor concerts?|Bạn thích xem diễn ngoài trời không?|I do~ in cooler weather.|Có~ khi trời mát.|I can sit on the grass and stretch out.|Mình có thể ngồi trên cỏ duỗi chân.
How early do you arrive for a show?|Bạn đến xem diễn sớm thế nào?|I arrive early~ enough to catch the opening act.|Mình đến sớm~ để kịp xem tiết mục mở màn.|That's how I discovered my favourite band.|Nhờ vậy mình biết ban nhạc yêu thích.
Would you travel to see a musician?|Bạn có đi xa xem nghệ sĩ diễn không?|I'd travel~ for the right artist.|Mình sẵn sàng đi~ nếu đúng nghệ sĩ yêu thích.|I'd turn it into a weekend away.|Mình sẽ kết hợp đi chơi cuối tuần.

Films|Phim ảnh|watching films|xem phim|step into someone else's shoes|đặt mình vào vị trí người khác
What kind of films do you enjoy?|Bạn thích phim thể loại gì?|I like mysteries~ with a clever twist.|Mình thích phim bí ẩn~ có bất ngờ khéo léo.|I love being proved wrong about the ending.|Mình thích khi đoán sai kết phim.
Do you prefer the cinema or home?|Bạn thích rạp hay ở nhà?|I'd choose the cinema~ for a big adventure film.|Mình chọn rạp~ với phim phiêu lưu hoành tráng.|A laptop just doesn't do it justice.|Màn hình máy tính không thể hiện hết cái hay.
How do you pick a film?|Bạn chọn phim thế nào?|I watch the trailer~ but only the first minute.|Mình xem đoạn giới thiệu~ nhưng chỉ phút đầu.|Some trailers give away the entire plot.|Có đoạn giới thiệu tiết lộ cả cốt truyện.
Who do you watch films with?|Bạn xem phim với ai?|I watch comedies with friends~ on Friday nights.|Mình xem hài với bạn~ tối thứ sáu.|Their laughter is half the fun.|Nghe bạn cười đã vui một nửa.
Do you watch foreign films?|Bạn xem phim nước ngoài không?|I do~, usually with subtitles.|Có~, thường có phụ đề.|I like hearing the actors' actual voices.|Mình thích nghe giọng thật của diễn viên.
What was the last film you saw about?|Phim gần nhất bạn xem nói về gì?|It followed two brothers~ on a road trip.|Phim kể về hai anh em~ trên chuyến đi đường dài.|They spent most of it arguing over directions.|Phần lớn thời gian họ cãi nhau về đường đi.
Do you ever watch a film twice?|Bạn có xem lại phim không?|I rewatch favourites~ years later.|Mình xem lại phim yêu thích~ sau nhiều năm.|I often side with a different character.|Mình thường lại ủng hộ nhân vật khác.
Do you read film reviews?|Bạn đọc phê bình phim không?|I read them~ afterwards.|Mình đọc~ sau khi xem.|I want to make up my own mind first.|Mình muốn tự cảm nhận trước.
Did you enjoy cartoons as a child?|Hồi bé bạn thích hoạt hình không?|I loved cartoons~ about talking animals.|Mình mê hoạt hình~ về động vật biết nói.|I used to give our pets different voices.|Mình hay lồng tiếng khác nhau cho thú cưng.
What puts you off a film?|Điều gì khiến bạn chán phim?|I lose interest~ when the dialogue feels forced.|Mình mất hứng~ khi lời thoại gượng.|I want to believe people really talk like that.|Mình muốn tin người thật nói chuyện như thế.

Books|Sách|reading novels|đọc tiểu thuyết|stretch my imagination|mở rộng trí tưởng tượng
What do you read for pleasure?|Bạn đọc gì để giải trí?|I read detective stories~ on the bus.|Mình đọc truyện trinh thám~ trên xe buýt.|I've missed my stop more than once.|Mình đã đi quá trạm vài lần.
Do you prefer print or digital books?|Bạn thích sách giấy hay điện tử?|I prefer paper~ for longer books.|Mình thích sách giấy~ với sách dài.|I remember where things are on the page.|Mình nhớ vị trí từng ý trên trang.
How do you choose your next book?|Bạn chọn sách tiếp theo thế nào?|I read the opening page~ in the shop.|Mình đọc trang đầu~ ngay tại hiệu sách.|If I turn the page without thinking I buy it.|Nếu vô thức lật sang trang kế thì mình mua.
Who introduced you to reading?|Ai giúp bạn làm quen với sách?|My aunt read to me~ every night.|Cô đọc sách cho mình~ mỗi tối.|She always stopped at the most exciting bit.|Cô luôn dừng ở đoạn hấp dẫn nhất.
Do you finish every book you start?|Bạn đọc hết mọi cuốn đã bắt đầu không?|I give a book fifty pages~ to win me over.|Mình cho mỗi cuốn năm mươi trang~ để thuyết phục mình.|Life's too short for a dull story.|Cuộc đời quá ngắn cho một truyện tẻ nhạt.
Where do you keep your books?|Bạn để sách ở đâu?|I keep a pile~ beside my bed.|Mình để một chồng sách~ cạnh giường.|The one on top changes with my mood.|Cuốn trên cùng thay đổi theo tâm trạng.
Do you lend people books?|Bạn cho mượn sách không?|I lend them out~ quite freely.|Mình cho mượn~ khá thoải mái.|I like finding out which bits other people loved.|Mình thích biết người khác thích đoạn nào.
Do you listen to audiobooks?|Bạn có nghe sách nói không?|I listen~ while doing the washing-up.|Mình nghe~ khi rửa bát.|A good narrator can make me forget the dishes.|Người kể hay khiến mình quên đang rửa bát.
Have your reading habits changed?|Thói quen đọc của bạn thay đổi chưa?|I read in shorter bursts~ these days.|Mình đọc từng đợt ngắn hơn~ dạo này.|I used to finish a novel in a weekend.|Trước đây mình đọc hết tiểu thuyết trong cuối tuần.
Would you join a book club?|Bạn muốn vào nhóm đọc sách không?|I'd join one~ with a relaxed schedule.|Mình muốn tham gia~ nếu lịch linh hoạt.|I'd hate reading to feel like homework.|Mình không muốn đọc sách giống làm bài tập.

Art|Mỹ thuật|visiting art galleries|đi xem triển lãm mỹ thuật|discover new artists|biết thêm họa sĩ mới
Do you enjoy looking at art?|Bạn thích ngắm tranh không?|I love portraits~, especially sketches.|Mình mê chân dung~, nhất là ký họa.|A few lines can capture a personality.|Vài nét đã có thể lột tả tính cách.
When did you last visit a gallery?|Lần cuối bạn đến phòng tranh là khi nào?|I went on Sunday~ with my sister.|Mình đi chủ nhật~ cùng chị.|We picked completely different favourites.|Hai chị em thích những bức khác hẳn nhau.
What hangs on your walls?|Trên tường nhà bạn treo gì?|I have a print~ of my hometown.|Mình có tranh in~ về quê mình.|You can just make out my street.|Nhìn kỹ còn thấy phố mình.
Do you like modern art?|Bạn thích nghệ thuật hiện đại không?|Some of it appeals to me~, particularly sculpture.|Mình thích một phần~, nhất là điêu khắc.|I enjoy walking round a piece.|Mình thích đi quanh tác phẩm.
Was art fun at school?|Học mỹ thuật ở trường vui không?|I loved painting~ with my fingers.|Mình thích vẽ~ bằng ngón tay.|My uniform suffered for it.|Bộ đồng phục thì lãnh đủ.
Would you buy an original painting?|Bạn muốn mua tranh gốc không?|I'd buy a small one~ from a local artist.|Mình sẽ mua bức nhỏ~ của họa sĩ địa phương.|I'd want to meet the painter first.|Mình muốn gặp tác giả trước.
How long do you spend in galleries?|Bạn ở phòng tranh bao lâu?|An hour is plenty~ for me.|Một tiếng là đủ~ với mình.|After that everything blurs together.|Sau đó tranh nào cũng lẫn vào nhau.
Do you notice street art?|Bạn để ý tranh đường phố không?|I notice murals~ on my commute.|Mình để ý tranh tường~ trên đường đi làm.|A grey wall nearby has become a jungle.|Bức tường xám gần nhà đã thành khu rừng.
Who taught you about art?|Ai dạy bạn về nghệ thuật?|My cousin showed me~ how to mix colours.|Anh họ chỉ mình~ cách pha màu.|We spent ages getting one green right.|Bọn mình mất rất lâu để ra đúng sắc xanh.
What makes you remember a painting?|Điều gì khiến bạn nhớ một bức tranh?|It's often the light~ falling across a face.|Thường là ánh sáng~ chiếu lên khuôn mặt.|I forget titles almost immediately.|Mình quên tên tranh gần như ngay lập tức.

Drawing|Vẽ|sketching outdoors|vẽ phác ngoài trời|pay attention to light and shade|chú ý đến sáng tối
Do you draw much?|Bạn vẽ nhiều không?|I sketch~ when I'm waiting.|Mình vẽ phác~ khi chờ đợi.|My notebooks are full of strangers.|Sổ mình đầy hình người lạ.
What do you draw with?|Bạn dùng gì để vẽ?|I use a pen~ with black ink.|Mình dùng bút~ mực đen.|I like having to live with my mistakes.|Mình thích việc phải chấp nhận nét vẽ sai.
Where do you like sketching?|Bạn thích ngồi vẽ ở đâu?|I sit in cafés~ near the window.|Mình ngồi quán cà phê~ gần cửa sổ.|The view keeps changing.|Cảnh cứ thay đổi mãi.
Can you draw faces?|Bạn vẽ mặt người được không?|I can draw profiles~ fairly well.|Mình vẽ mặt nghiêng được~ khá ổn.|Eyes are harder to get right.|Mắt khó vẽ đúng hơn.
What did you draw as a child?|Hồi nhỏ bạn vẽ gì?|I drew houses~ with enormous gardens.|Mình vẽ nhà~ có vườn rất rộng.|Ours had no garden at all.|Nhà mình chẳng có vườn.
Do you show anyone your sketches?|Bạn cho ai xem tranh phác không?|I show friends~ the funny ones.|Mình cho bạn xem~ những bức vui.|They try to guess who's who.|Họ thử đoán ai là ai.
Have you tried drawing on a tablet?|Bạn thử vẽ trên máy tính bảng chưa?|I tried it once~ in a shop.|Mình thử một lần~ trong cửa hàng.|I missed the feel of paper.|Mình nhớ cảm giác chạm giấy.
How did you improve your drawing?|Bạn cải thiện kỹ năng vẽ thế nào?|I drew the same cup~ every morning.|Mình vẽ cùng một chiếc cốc~ mỗi sáng.|Eventually it stopped looking flat.|Cuối cùng nó không còn trông phẳng lì.
Do you draw to relax?|Bạn có vẽ để thư giãn không?|I doodle~ during phone calls.|Mình vẽ nguệch ngoạc~ khi gọi điện.|It gives my hands something to do.|Thế là tay mình có việc để làm.
What would you love to draw well?|Bạn muốn vẽ giỏi thứ gì?|I'd love to draw animals~ in motion.|Mình muốn vẽ động vật~ đang chuyển động.|My dog never sits still.|Chó nhà mình chẳng bao giờ ngồi yên.

Photography|Nhiếp ảnh|taking photos|chụp ảnh|capture everyday moments|ghi lại khoảnh khắc đời thường
What do you photograph most?|Bạn hay chụp gì nhất?|I take pictures of friends~ when they're laughing.|Mình chụp bạn bè~ lúc họ cười.|Posed smiles never look quite right.|Cười tạo dáng trông cứ gượng gạo.
Do you own a camera?|Bạn có máy ảnh không?|I have an old camera~ from my dad.|Mình có máy ảnh cũ~ bố để lại.|I save it for special trips.|Mình dành nó cho chuyến đi đặc biệt.
Do you like having your picture taken?|Bạn thích được chụp ảnh không?|I feel awkward~ in front of a camera.|Mình thấy ngượng~ trước ống kính.|I never know where to put my hands.|Mình chẳng biết để tay đâu.
How do you organise photos?|Bạn sắp xếp ảnh thế nào?|I make albums~ for each trip.|Mình tạo album~ cho từng chuyến đi.|I name them after places we stayed.|Mình đặt tên theo nơi từng ở.
Do you edit your pictures?|Bạn có chỉnh ảnh không?|I crop them~ now and then.|Mình cắt lại ảnh~ thi thoảng thôi.|I prefer leaving the colours alone.|Mình thích giữ nguyên màu.
When did you last print a photo?|Lần cuối bạn in ảnh khi nào?|I printed one~ for Mum's birthday.|Mình in một tấm~ dịp sinh nhật mẹ.|She put it straight on the fridge.|Mẹ dán ngay lên tủ lạnh.
Do you take selfies?|Bạn hay chụp ảnh tự sướng không?|I take group selfies~ at reunions.|Mình chụp chung cả nhóm~ khi họp mặt.|Nobody has to miss out.|Như vậy không ai bị thiếu mặt.
What makes a good picture?|Điều gì làm nên ảnh đẹp?|Timing matters~ more than equipment.|Thời điểm quan trọng~ hơn thiết bị.|My best shot was a lucky accident.|Ảnh đẹp nhất của mình là tình cờ.
Are you good at night photography?|Bạn chụp đêm giỏi không?|I'm still learning~ to keep the camera steady.|Mình vẫn đang học~ cách giữ máy thật chắc.|Most of my lights come out as streaks.|Đa số đèn lên ảnh thành vệt dài.
Which photo would you save first?|Bạn muốn giữ ảnh nào nhất?|I'd save a family portrait~ taken years ago.|Mình giữ ảnh cả nhà~ chụp nhiều năm trước.|It's the only one with both grandparents.|Chỉ tấm ấy có cả ông bà.

Television|Truyền hình|watching documentaries|xem phim tài liệu|learn about other cultures|hiểu các nền văn hóa khác
Do you watch much television?|Bạn xem tivi nhiều không?|I watch a little~ after dinner.|Mình xem một chút~ sau bữa tối.|I usually catch the weather forecast.|Mình thường xem dự báo thời tiết.
Which programmes interest you?|Bạn thích chương trình nào?|I enjoy documentaries~ about the ocean.|Mình thích phim tài liệu~ về đại dương.|Deep-sea creatures look almost alien.|Sinh vật biển sâu trông như ngoài hành tinh.
Who controls the remote at home?|Ở nhà ai giữ điều khiển?|My dad does~ during football season.|Bố mình giữ~ vào mùa bóng.|We've learnt to plan around matches.|Cả nhà đã quen sắp lịch theo trận đấu.
Do you skip adverts?|Bạn bỏ qua quảng cáo không?|I mute them~ whenever possible.|Mình tắt tiếng~ khi có thể.|That's usually when I make tea.|Thường lúc đó mình đi pha trà.
Did you have a favourite childhood show?|Hồi bé bạn thích chương trình nào?|I loved a puppet show~ on Saturday mornings.|Mình mê chương trình múa rối~ sáng thứ bảy.|I made my own puppets from socks.|Mình tự làm rối bằng tất.
Do you prefer short series?|Bạn thích loạt phim ngắn không?|Six episodes feels right~ for a mystery.|Sáu tập là vừa~ với phim bí ẩn.|Longer ones tend to drag.|Phim dài hơn hay bị lê thê.
Do you watch live broadcasts?|Bạn xem truyền hình trực tiếp không?|I watch sports live~ with friends.|Mình xem thể thao trực tiếp~ cùng bạn.|Knowing the result takes the fun out of it.|Biết kết quả trước thì mất vui.
Do you ever watch cooking shows?|Bạn có xem chương trình nấu ăn không?|I watch them~ while eating lunch.|Mình xem~ khi ăn trưa.|My sandwich always looks sad then.|Lúc ấy bánh mì mình trông thật thảm.
Where is your television?|Tivi nhà bạn ở đâu?|It's in the lounge~ opposite the sofa.|Nó ở phòng khách~ đối diện ghế dài.|I keep screens out of my bedroom.|Mình không để màn hình trong phòng ngủ.
Has streaming changed what you watch?|Xem trực tuyến thay đổi gu bạn không?|I watch more foreign shows~ these days.|Mình xem nhiều phim nước ngoài hơn~ dạo này.|I discovered a brilliant Danish detective series.|Mình tìm được bộ trinh thám Đan Mạch rất hay.

Games|Trò chơi|playing board games|chơi trò chơi bàn cờ|think ahead|tính trước vài bước
What games do you enjoy?|Bạn thích chơi trò gì?|I like chess~, especially quick games.|Mình thích cờ vua~, nhất là cờ nhanh.|I tend to overthink without a clock.|Không có đồng hồ mình hay nghĩ quá lâu.
Who taught you a game?|Ai dạy bạn chơi trò chơi?|My grandfather taught me cards~ one rainy summer.|Ông dạy mình chơi bài~ một mùa hè mưa nhiều.|He never let me win on purpose.|Ông chưa từng cố tình nhường mình thắng.
How competitive are you?|Bạn hiếu thắng đến đâu?|I'm quite competitive~ with my brother.|Mình khá hiếu thắng~ khi chơi với anh trai.|We keep score across whole holidays.|Hai anh em ghi điểm suốt kỳ nghỉ.
Do you play mobile games?|Bạn chơi game điện thoại không?|I play word games~ on the bus.|Mình chơi ô chữ~ trên xe buýt.|One round lasts about three stops.|Một ván dài khoảng ba trạm.
Have you ever made up a game?|Bạn từng nghĩ ra trò chơi chưa?|We invented a treasure hunt~ as kids.|Bọn mình nghĩ ra trò săn kho báu~ hồi nhỏ.|The clues were harder than we intended.|Manh mối khó hơn dự tính.
Do you read game instructions?|Bạn đọc luật chơi không?|I skim them~ before we start.|Mình đọc lướt~ trước khi bắt đầu.|I learn faster by playing a round.|Chơi thử một ván thì mình hiểu nhanh hơn.
How do you feel about losing?|Thua bạn thấy thế nào?|I don't mind~ a close defeat.|Mình không ngại~ thua sát nút.|I usually ask for a rematch.|Mình thường đòi chơi lại.
Are games part of family gatherings?|Họp gia đình có chơi trò gì không?|We play cards~ after lunch.|Nhà mình chơi bài~ sau bữa trưa.|Even the quietest relatives get involved.|Đến người ít nói nhất cũng tham gia.
Do you play games online?|Bạn chơi game trực tuyến không?|I play online~ with a friend abroad.|Mình chơi trực tuyến~ với bạn ở xa.|We spend more time chatting than playing.|Bọn mình nói nhiều hơn chơi.
What game would you like to learn?|Bạn muốn học chơi gì?|I'd try Go~ if someone taught me.|Mình muốn thử cờ vây~ nếu có người dạy.|Those simple pieces hide a lot of strategy.|Những quân cờ đơn giản ẩn chứa nhiều chiến thuật.

Phones|Điện thoại|trying new mobile apps|thử ứng dụng di động|save time on small tasks|tiết kiệm thời gian làm việc nhỏ
What do you use your phone for most?|Bạn dùng điện thoại làm gì nhiều nhất?|I use it for messages~, mostly voice notes.|Mình dùng nhắn tin~, chủ yếu tin thoại.|It's quicker than typing on the move.|Nhanh hơn gõ khi đang đi.
How often do you check your phone?|Bạn xem điện thoại thường xuyên không?|I check it too often~, to be honest.|Mình xem quá nhiều~, nói thật đấy.|Sometimes I unlock it for no reason.|Đôi khi mình mở khóa chẳng vì lý do gì.
When did you get your first phone?|Bạn có điện thoại đầu tiên khi nào?|I got one at school~ when I started taking the bus.|Mình có hồi đi học~ lúc bắt đầu đi xe buýt.|It could barely send a text.|Máy gửi nổi tin nhắn là may.
What makes you replace a phone?|Điều gì khiến bạn thay điện thoại?|I wait~ until the battery gives out.|Mình đợi~ đến khi pin hỏng.|A better camera alone wouldn't tempt me.|Chỉ camera tốt hơn thì chưa đủ hấp dẫn.
Do you silence your phone?|Bạn để điện thoại im lặng không?|I mute it~ during meals.|Mình tắt tiếng~ lúc ăn.|Even a buzz breaks the conversation.|Rung một cái cũng ngắt mạch trò chuyện.
Which app saves you time?|Ứng dụng nào giúp bạn tiết kiệm thời gian?|I rely on maps~ for bus times.|Mình dùng bản đồ~ để xem giờ xe.|I know exactly when to leave home.|Mình biết chính xác lúc nào cần ra khỏi nhà.
Could you go without your phone for a day?|Bạn có thể không dùng điện thoại một ngày không?|I'd manage~ at home.|Mình xoay xở được~ khi ở nhà.|Getting around a new city would be harder.|Đi lại ở thành phố lạ sẽ khó hơn.
Have you ever broken a phone?|Bạn từng làm hỏng điện thoại chưa?|I cracked the screen~ getting out of a taxi.|Mình làm nứt màn hình~ lúc xuống taxi.|I bought a case the next day.|Hôm sau mình mua ốp ngay.
Where do you charge your phone?|Bạn sạc điện thoại ở đâu?|I charge it downstairs~ overnight.|Mình sạc dưới nhà~ qua đêm.|It stops me scrolling in bed.|Như vậy mình khỏi lướt mạng trên giường.
What would you improve about your phone?|Bạn muốn cải thiện gì ở điện thoại?|I'd make it smaller~ and lighter.|Mình muốn máy nhỏ hơn~ và nhẹ hơn.|I miss being able to type with one hand.|Mình nhớ cảm giác gõ được bằng một tay.

Computers|Máy tính|using keyboard shortcuts|dùng phím tắt|work more efficiently|làm việc hiệu quả hơn
Do you prefer a laptop or a desktop?|Bạn thích laptop hay máy bàn?|I prefer a laptop~ for work.|Mình thích laptop~ để làm việc.|My desk changes every day.|Ngày nào mình cũng đổi chỗ ngồi.
When did you learn to use a computer?|Bạn học dùng máy tính khi nào?|I started at primary school~ in a computer class.|Mình bắt đầu hồi tiểu học~ trong tiết tin.|We shared one machine between three.|Ba đứa dùng chung một máy.
How do you save time on a computer?|Dùng máy tính bạn tiết kiệm thời gian thế nào?|I use shortcuts~ for repetitive tasks.|Mình dùng phím tắt~ cho việc lặp lại.|I hardly touch the mouse now.|Giờ mình hầu như không động đến chuột.
How many screens do you use?|Bạn dùng mấy màn hình?|I use two~ at work.|Mình dùng hai cái~ ở chỗ làm.|One's just for reference material.|Một cái chỉ để xem tài liệu.
Who fixes your computer?|Ai sửa máy tính cho bạn?|I handle small problems~ myself.|Mình xử lý lỗi nhỏ~ một mình.|For anything serious I call my cousin.|Lỗi nặng thì mình gọi anh họ.
What did you first do on a computer?|Lần đầu dùng máy tính bạn làm gì?|I drew pictures~ with a mouse.|Mình vẽ tranh~ bằng chuột.|Drawing a straight line felt impossible.|Vẽ đường thẳng tưởng như bất khả thi.
Do you carry a laptop everywhere?|Bạn mang laptop mọi nơi không?|I leave it behind~ on holidays.|Mình để ở nhà~ khi đi nghỉ.|Otherwise work tends to follow me.|Không thì công việc cứ theo mình.
Are you a fast typist?|Bạn gõ nhanh không?|I'm fairly quick~ on a proper keyboard.|Mình gõ khá nhanh~ trên bàn phím thật.|Numbers still slow me down.|Gặp số mình vẫn chậm lại.
What makes a computer comfortable to use?|Máy tính thế nào thì dùng thoải mái?|I need a bright screen~ with clear text.|Mình cần màn hình sáng~ chữ rõ.|Small text tires my eyes.|Chữ nhỏ làm mình mỏi mắt.
What would you teach a beginner?|Bạn sẽ dạy người mới gì?|I'd teach them to save files~ somewhere obvious.|Mình dạy họ lưu tệp~ ở nơi dễ thấy.|Finding yesterday's work is half the battle.|Tìm lại bài hôm qua đã là nửa trận chiến.

Programming|Lập trình|writing code|viết mã|turn ideas into working tools|biến ý tưởng thành công cụ hữu ích
Do you enjoy coding?|Bạn thích lập trình không?|I do~, especially when I'm building something useful.|Có~, nhất là lúc làm ra thứ hữu ích.|I like getting immediate feedback from a real user.|Mình thích được người dùng thật góp ý ngay.
What do you like building on a computer?|Bạn thích tạo gì trên máy tính?|I build little tools~ for everyday tasks.|Mình làm công cụ nhỏ~ cho việc hằng ngày.|My favourite one sorts my photos by date.|Mình thích nhất công cụ xếp ảnh theo ngày.
How did you get into programming?|Bạn đến với lập trình thế nào?|I got curious~ about how games worked.|Mình tò mò~ về cách trò chơi hoạt động.|Changing one line made a character jump twice as high.|Sửa một dòng là nhân vật nhảy cao gấp đôi.
What was your first program?|Chương trình đầu tiên của bạn là gì?|It was a calculator~ with four buttons.|Đó là máy tính~ có bốn nút.|It crashed if you tried to divide by zero.|Chia cho không là chương trình sập.
How do you deal with a stubborn bug?|Bạn xử lý lỗi khó thế nào?|I try to reproduce it~ on another device.|Mình thử tái hiện lỗi~ trên thiết bị khác.|Sometimes that tells me exactly where to look.|Đôi khi như vậy là biết ngay cần xem chỗ nào.
Do you prefer coding alone?|Bạn thích lập trình một mình không?|I work alone~ on the first draft.|Mình làm một mình~ ở bản đầu.|Then I ask someone to pick holes in it.|Sau đó mình nhờ người khác tìm chỗ chưa ổn.
When are you most focused while coding?|Bạn lập trình tập trung nhất lúc nào?|I work best early~ before the messages start.|Mình làm tốt nhất lúc sớm~ trước khi có tin nhắn.|I need a clear hour to get into it.|Mình cần một tiếng liền mạch để nhập tâm.
How do you learn a new programming language?|Bạn học ngôn ngữ lập trình mới thế nào?|I rebuild something~ I've made before.|Mình làm lại một thứ~ từng làm trước đó.|That way I can focus on the language.|Như vậy mình tập trung vào ngôn ngữ.
Do you code in your spare time?|Lúc rảnh bạn có viết mã không?|I sometimes do~ for personal projects.|Thi thoảng có~ với dự án cá nhân.|It's fun choosing which problem to solve.|Được tự chọn vấn đề để giải rất vui.
What's satisfying about finishing an app?|Hoàn thành ứng dụng có gì vui?|I love watching someone use it~ without instructions.|Mình thích nhìn người khác dùng~ mà không cần hướng dẫn.|That's when I know the design makes sense.|Khi ấy mình biết thiết kế dễ hiểu.

Internet|Internet|looking things up online|tra cứu trên mạng|find answers quickly|tìm câu trả lời nhanh
What do you usually look up online?|Bạn hay tra gì trên mạng?|I look up recipes~ using ingredients I already have.|Mình tìm công thức~ dùng nguyên liệu có sẵn.|It's saved quite a few dinners.|Nhờ vậy mình cứu được khá nhiều bữa tối.
When did you first go online?|Lần đầu bạn lên mạng khi nào?|I was at school~ in my early teens.|Mình còn đi học~ mới ở tuổi thiếu niên.|I remember waiting ages for pictures to load.|Mình nhớ chờ ảnh tải mãi.
Is your internet connection reliable?|Mạng nhà bạn ổn định không?|It's reliable~ most of the time.|Mạng ổn định~ hầu hết thời gian.|It slows down when everyone gets home.|Cả nhà về thì mạng chậm lại.
Where do you use public Wi-Fi?|Bạn dùng Wi-Fi công cộng ở đâu?|I use it at the library~ between classes.|Mình dùng ở thư viện~ giữa các buổi học.|The signal's strongest by the stairs.|Tín hiệu mạnh nhất gần cầu thang.
How do you check information online?|Bạn kiểm tra thông tin trên mạng thế nào?|I compare sources~ before sharing anything.|Mình so các nguồn~ trước khi chia sẻ.|Old articles sometimes resurface as news.|Bài cũ đôi khi xuất hiện lại như tin mới.
Do you enjoy browsing websites?|Bạn thích lướt web không?|I like browsing~ travel blogs.|Mình thích lướt xem~ blog du lịch.|I bookmark places I'll probably never visit.|Mình lưu những nơi có lẽ chẳng bao giờ đi.
What do you do when the internet goes down?|Mất mạng bạn làm gì?|I read offline~ on my tablet.|Mình đọc ngoại tuyến~ trên máy tính bảng.|I keep a few books downloaded.|Mình tải sẵn vài cuốn sách.
Do you use the internet to learn practical skills?|Bạn học kỹ năng thực tế qua mạng không?|I follow tutorials~ for small repairs.|Mình xem hướng dẫn~ sửa đồ đơn giản.|I fixed a dripping tap last week.|Tuần rồi mình sửa vòi nước rỉ.
Do you spend too long online?|Bạn dành quá nhiều thời gian trên mạng không?|I probably do~ at night.|Có lẽ có~ vào ban đêm.|One link always leads to another.|Cứ hết đường dẫn này tới đường dẫn khác.
Which website do you visit daily?|Bạn vào trang nào hằng ngày?|I visit a dictionary site~ every morning.|Mình vào trang từ điển~ mỗi sáng.|I like guessing the word of the day.|Mình thích đoán từ của ngày.

Social media|Mạng xã hội|sharing photos online|chia sẻ ảnh trên mạng|keep in touch with distant friends|giữ liên lạc với bạn ở xa
What do you post on social media?|Bạn đăng gì trên mạng xã hội?|I share photos~ from trips.|Mình đăng ảnh~ các chuyến đi.|I usually wait until I'm home.|Mình hay đợi về nhà mới đăng.
Who do you follow online?|Bạn theo dõi ai trên mạng?|I follow cooks~ who use simple ingredients.|Mình theo dõi đầu bếp~ dùng nguyên liệu đơn giản.|I save ideas for weeknight dinners.|Mình lưu ý tưởng nấu tối trong tuần.
Do you comment on posts?|Bạn có bình luận bài viết không?|I comment occasionally~ on friends' updates.|Mình thi thoảng bình luận~ bài của bạn bè.|I prefer sending a private message.|Mình thích nhắn riêng hơn.
Have you met a friend through social media?|Bạn từng quen bạn qua mạng xã hội chưa?|I met a friend~ in a hiking group.|Mình quen một người bạn~ trong nhóm leo núi.|Now we walk together most Sundays.|Giờ gần như chủ nhật nào cũng đi bộ cùng nhau.
Have you ever taken a break from social media?|Bạn từng tạm nghỉ mạng xã hội chưa?|I took a month off~ during exams.|Mình nghỉ một tháng~ trong kỳ thi.|I was surprised how little I missed it.|Mình ngạc nhiên vì chẳng nhớ mấy.
What do you find annoying online?|Trên mạng có gì làm bạn khó chịu?|I hate spoilers~ for shows I'm watching.|Mình ghét bị tiết lộ trước nội dung~ phim đang xem.|I avoid my feed on release day.|Ngày ra tập mới mình tránh bảng tin.
Do you watch short videos?|Bạn có xem video ngắn không?|I watch them~ while waiting for the bus.|Mình xem~ khi đợi xe buýt.|I've picked up a few guitar tricks that way.|Nhờ đó mình học được vài mẹo guitar.
Do you use your real name online?|Bạn dùng tên thật trên mạng không?|I use my first name~ with close friends.|Mình dùng tên thật~ với bạn thân.|In public groups I prefer a nickname.|Trong nhóm công khai mình thích biệt danh.
Do you check how many likes you get?|Bạn để ý số lượt thích không?|I used to~ quite a lot.|Trước đây có~ khá thường xuyên.|These days I care more about replies.|Giờ mình quan tâm lời phản hồi hơn.
What would you change about social media?|Bạn muốn thay đổi gì trên mạng xã hội?|I'd hide adverts~ between friends' posts.|Mình muốn ẩn quảng cáo~ xen giữa bài bạn bè.|Sometimes I have to hunt for familiar faces.|Đôi khi mình phải tìm mãi mới thấy người quen.

Messages|Tin nhắn|sending voice messages|gửi tin nhắn thoại|get my tone across|truyền đạt đúng sắc thái
Do you prefer texting or calling?|Bạn thích nhắn hay gọi?|I prefer texting~ for quick questions.|Mình thích nhắn~ khi hỏi nhanh.|People can reply when they're free.|Ai rảnh lúc nào trả lời lúc đó.
Who texts you most?|Ai nhắn bạn nhiều nhất?|My brother does~, mostly at lunchtime.|Anh mình nhắn nhiều nhất~, thường vào buổi trưa.|He sends me terrible jokes.|Anh hay gửi chuyện cười nhạt nhẽo.
Do you use emojis?|Bạn dùng biểu tượng cảm xúc không?|I use them~ with close friends.|Mình dùng~ với bạn thân.|A smile can soften a blunt reply.|Mặt cười giúp câu trả lời bớt cộc.
How quickly do you reply?|Bạn trả lời nhanh không?|I reply straight away~ if it's urgent.|Mình trả lời ngay~ nếu gấp.|Otherwise I wait till lunch.|Không thì mình đợi đến trưa.
Do you send voice notes?|Bạn gửi tin thoại không?|I record them~ on long walks.|Mình ghi âm~ khi đi bộ xa.|I can tell a whole story without typing.|Mình kể cả chuyện mà khỏi gõ.
Have you ever texted the wrong person?|Bạn từng nhắn nhầm người chưa?|I have~, just once.|Mình từng nhắn nhầm~, chỉ một lần.|My boss got a shopping list.|Sếp nhận được danh sách đi chợ.
Do you enjoy group chats?|Bạn thích nhóm chat không?|I mute them~ during work.|Mình tắt thông báo~ trong giờ làm.|They get busy around lunch.|Đến trưa mọi người nhắn rất nhiều.
Do you keep old messages?|Bạn giữ tin nhắn cũ không?|I save funny ones~ as screenshots.|Mình lưu tin vui~ bằng ảnh chụp màn hình.|Rereading them cheers me up.|Đọc lại làm mình vui.
What was your last message about?|Tin nhắn gần nhất nói về gì?|I confirmed a booking~ for dinner.|Mình xác nhận đặt chỗ~ ăn tối.|We finally agreed on a restaurant.|Cuối cùng cả nhóm chọn được quán.
Do you proofread texts?|Bạn đọc lại tin trước khi gửi không?|I check names~ particularly carefully.|Mình kiểm tra tên~ đặc biệt kỹ.|Autocorrect keeps changing them.|Máy cứ tự sửa tên mãi.

Email|Thư điện tử|organising my inbox|sắp xếp hộp thư|find important messages|tìm thư quan trọng
How often do you email people?|Bạn gửi thư điện tử thường không?|I send emails daily~ at work.|Mình gửi hằng ngày~ ở chỗ làm.|I rarely email friends.|Mình hiếm khi gửi thư cho bạn.
When do you check your inbox?|Bạn xem hộp thư lúc nào?|I check twice~ each morning.|Mình xem hai lần~ mỗi sáng.|Constant alerts break my concentration.|Thông báo liên tục làm mình mất tập trung.
How do you organise emails?|Bạn sắp xếp thư thế nào?|I use folders~ for each project.|Mình dùng thư mục~ cho từng dự án.|Receipts go straight into one place.|Hóa đơn được gom riêng.
Do you write formal emails?|Bạn có viết email trang trọng không?|I do~ for clients.|Có~ khi gửi khách hàng.|I always double-check the greeting.|Mình luôn kiểm tra kỹ lời chào.
What emails do you enjoy receiving?|Bạn thích nhận thư gì?|I enjoy newsletters~ about books.|Mình thích bản tin~ về sách.|I read one over breakfast.|Mình đọc một bản lúc ăn sáng.
Do you delete unwanted mail?|Bạn xóa thư không cần không?|I clear it out~ every Friday.|Mình dọn thư~ mỗi thứ sáu.|It feels like tidying my desk.|Cảm giác như dọn bàn.
Have you made an email mistake?|Bạn từng gửi email bị lỗi chưa?|I've forgotten attachments~ more than once.|Mình từng quên tệp đính kèm~ hơn một lần.|Now I attach files first.|Giờ mình đính kèm trước.
Are long emails useful?|Thư dài có ích không?|I prefer short ones~ with clear headings.|Mình thích thư ngắn~ có tiêu đề rõ.|I want the main point up front.|Mình muốn thấy ý chính ngay đầu.
Where do you write emails?|Bạn viết email ở đâu?|I use my laptop~ for longer replies.|Mình dùng laptop~ để trả lời dài.|My phone's fine for confirmations.|Xác nhận ngắn thì dùng điện thoại được.
When would you choose email over a call?|Khi nào bạn chọn email thay vì gọi?|I email details~ like dates and prices.|Mình gửi thư ghi chi tiết~ như ngày và giá.|Then we both have a record.|Như vậy cả hai đều có bản lưu.

Video calls|Gọi video|making video calls|gọi video|read facial expressions|quan sát nét mặt
Who do you video call?|Bạn gọi video cho ai?|I call my cousin~ overseas.|Mình gọi anh họ~ ở nước ngoài.|I get to see his kids growing up.|Mình được thấy các cháu lớn lên.
How long do video calls last?|Cuộc gọi video kéo dài bao lâu?|We talk for ages~ on Sundays.|Bọn mình nói rất lâu~ vào chủ nhật.|Sometimes we cook together online.|Có lúc còn cùng nấu ăn qua mạng.
Do you turn your camera on?|Bạn có bật camera không?|I do~ in small meetings.|Có~ khi họp nhóm nhỏ.|Seeing faces makes turn-taking easier.|Thấy mặt nhau thì dễ thay phiên nói.
Where do you take video calls?|Bạn gọi video ở đâu?|I sit by a window~ facing the light.|Mình ngồi cạnh cửa sổ~ hướng ra sáng.|Otherwise I look like a shadow.|Không thì trông mình như cái bóng.
What interrupts your calls?|Điều gì làm gián đoạn cuộc gọi?|My cat joins in~ quite regularly.|Mèo nhà mình tham gia~ khá thường xuyên.|She walks across the keyboard.|Nó đi ngang bàn phím.
Do you prefer video or voice calls?|Bạn thích gọi hình hay thoại?|I prefer video~ for family chats.|Mình thích gọi hình~ khi nói chuyện gia đình.|I can tell when someone's teasing me.|Mình nhận ra lúc ai đó đang trêu.
Have you attended a celebration online?|Bạn từng dự tiệc qua mạng chưa?|I joined a birthday party~ by video.|Mình dự sinh nhật~ qua video.|Everyone sang slightly out of time.|Mọi người hát lệch nhịp một chút.
Are video meetings tiring?|Họp qua video có mệt không?|I get tired~ after an hour.|Mình thấy mệt~ sau một tiếng.|I miss being able to move around.|Mình nhớ cảm giác được đi lại.
What do you do if the picture freezes?|Hình bị đứng thì bạn làm gì?|I switch to audio~ for a while.|Mình chuyển sang thoại~ một lúc.|That usually clears things up.|Thường vậy là ổn lại.
How do you prepare for video interviews?|Bạn chuẩn bị phỏng vấn qua video thế nào?|I test the microphone~ the night before.|Mình thử micro~ tối hôm trước.|I once spent a minute talking on mute.|Có lần mình nói cả phút khi đang tắt tiếng.

News|Tin tức|reading the news online|đọc báo mạng|keep up with local events|nắm bắt sự kiện địa phương
Where do you get your news?|Bạn xem tin ở đâu?|I read local news~ on my phone.|Mình đọc tin địa phương~ trên điện thoại.|I like knowing what's happening nearby.|Mình muốn biết chuyện quanh mình.
What news interests you?|Bạn thích tin gì?|I follow technology news~ quite closely.|Mình theo dõi tin công nghệ~ khá sát.|I skip most product rumours.|Mình bỏ qua hầu hết tin đồn sản phẩm.
Do you read newspapers?|Bạn đọc báo giấy không?|I buy one~ on Sundays.|Mình mua một tờ~ vào chủ nhật.|I like the longer interviews.|Mình thích các bài phỏng vấn dài.
Who tells you about local events?|Ai kể bạn nghe sự kiện gần nhà?|My neighbour tells me~ over coffee.|Hàng xóm kể mình nghe~ lúc uống cà phê.|She knows every shopkeeper nearby.|Cô ấy quen mọi chủ quán quanh đây.
How do you check a headline?|Bạn kiểm tra tiêu đề tin thế nào?|I read the article~ all the way through.|Mình đọc bài~ từ đầu đến cuối.|The headline often leaves something out.|Tiêu đề hay bỏ sót chi tiết.
When do you avoid the news?|Bạn tránh xem tin khi nào?|I avoid it~ before bed.|Mình tránh~ trước khi ngủ.|Bad news stays on my mind.|Tin xấu cứ vương trong đầu.
Do you listen to radio news?|Bạn nghe tin trên đài không?|I catch it~ in the car.|Mình nghe~ trên ô tô.|The traffic report is particularly useful.|Bản tin giao thông đặc biệt hữu ích.
What story did you read recently?|Gần đây bạn đọc tin gì?|I read about a bridge~ opening nearby.|Mình đọc về cây cầu~ sắp mở gần đây.|It could halve my commute.|Nó có thể giảm nửa thời gian đi làm.
Do you share news with friends?|Bạn chia sẻ tin với bạn bè không?|I share useful stories~ about our area.|Mình chia sẻ tin hữu ích~ về khu mình.|Road closures are a good example.|Ví dụ như tin đóng đường.
Have your news habits changed?|Thói quen xem tin thay đổi chưa?|I've turned off alerts~ on my phone.|Mình tắt thông báo~ trên điện thoại.|I choose when to catch up now.|Giờ mình tự chọn lúc cập nhật.

Online shopping|Mua hàng online|comparing products online|so sánh sản phẩm trên mạng|avoid impulse purchases|tránh mua sắm bốc đồng
What do you buy online?|Bạn mua gì trên mạng?|I order books~ and stationery.|Mình đặt sách~ và văn phòng phẩm.|Local shops rarely have the editions I want.|Hiệu sách gần nhà hiếm có bản mình cần.
Do you trust reviews?|Bạn tin đánh giá không?|I trust detailed ones~ with photos.|Mình tin đánh giá chi tiết~ có ảnh.|I look for comments after months of use.|Mình tìm nhận xét sau vài tháng dùng.
Have you returned an online purchase?|Bạn từng trả hàng mua qua mạng chưa?|I returned shoes~ that were too narrow.|Mình trả đôi giày~ quá hẹp.|The shop collected them the next day.|Hôm sau cửa hàng đến lấy.
How important is fast delivery?|Giao nhanh quan trọng không?|I can wait~ a few days.|Mình đợi được~ vài ngày.|I'd rather save the delivery fee.|Mình muốn tiết kiệm phí giao hơn.
Do you compare prices online?|Bạn so giá trên mạng không?|I compare prices~ across three shops.|Mình so giá~ giữa ba cửa hàng.|I include shipping in the total.|Mình tính luôn phí vận chuyển.
What won't you buy online?|Bạn không mua gì qua mạng?|I avoid buying perfume~ without trying it.|Mình tránh mua nước hoa~ khi chưa thử.|Descriptions tell me very little.|Mô tả chẳng giúp mình hình dung mấy.
Do you track parcels?|Bạn theo dõi đơn hàng không?|I check tracking~ on delivery day.|Mình xem hành trình~ vào ngày giao.|I need to be home to collect it.|Mình cần ở nhà nhận hàng.
Do online sales tempt you?|Đợt giảm giá trên mạng hấp dẫn bạn không?|I'm tempted~ by flash sales.|Mình dễ bị hấp dẫn~ bởi đợt giảm giá chớp nhoáng.|I give myself a day before paying.|Mình đợi một ngày trước khi trả tiền.
What's your best online purchase?|Món mua trên mạng ưng nhất là gì?|I bought a stand~ for my laptop.|Mình mua giá đỡ~ cho laptop.|It folds flat inside my bag.|Gập lại bỏ gọn trong túi.
Do you prefer shopping in person?|Bạn thích mua trực tiếp hơn không?|I do~ for fresh food.|Có~ khi mua đồ tươi.|I like choosing ripe fruit myself.|Mình thích tự chọn quả chín.

Cooking|Nấu ăn|cooking at home|nấu ăn ở nhà|experiment with flavours|thử phối hợp hương vị
Do you enjoy cooking?|Bạn thích nấu ăn không?|I love cooking~ after a long day at work.|Mình thích nấu ăn~ sau ngày làm việc dài.|Chopping vegetables is oddly relaxing.|Thái rau thư giãn đến lạ.
Who do you usually cook for?|Bạn thường nấu cho ai?|I cook for my family~ at weekends.|Mình nấu cho gia đình~ vào cuối tuần.|They give me very honest feedback.|Mọi người góp ý thẳng lắm.
What dish do you make best?|Bạn nấu món nào ngon nhất?|I make a decent curry~ from scratch.|Mình nấu cà ri khá ngon~ từ nguyên liệu cơ bản.|The trick is to toast the spices first.|Bí quyết là rang gia vị trước.
Who taught you to cook?|Ai dạy bạn nấu ăn?|I learnt from Dad~ by watching him.|Mình học từ bố~ bằng cách quan sát.|He never measures anything.|Bố chẳng bao giờ đong đếm.
Do you follow recipes closely?|Bạn làm đúng công thức không?|I follow them~ the first time.|Mình làm theo~ vào lần đầu.|After that I go by taste.|Sau đó mình nêm theo khẩu vị.
What's your quickest meal?|Bạn nấu món gì nhanh nhất?|I make fried rice~ with leftovers.|Mình làm cơm rang~ bằng thức ăn còn lại.|Dinner's ready in ten minutes.|Mười phút là có cơm tối.
Have you ever ruined a meal?|Bạn từng nấu hỏng món gì chưa?|I burnt a pot of rice~ answering a call.|Mình làm cháy nồi cơm~ vì nghe điện thoại.|We had noodles instead.|Bữa đó nhà mình ăn mì thay cơm.
What do you dislike about cooking?|Bạn ngại nhất gì khi nấu ăn?|I dread washing up~ after a big meal.|Mình ngại rửa bát~ sau bữa ăn lớn.|I use every pan we own.|Mình dùng hết nồi chảo trong nhà.
What would you like to learn to cook?|Bạn muốn học nấu món gì?|I'd love to make pasta~ by hand.|Mình muốn làm mì Ý~ bằng tay.|Rolling it out looks quite satisfying.|Cán bột trông khá đã tay.
Do you prefer cooking alone?|Bạn thích nấu một mình không?|I like company~ in the kitchen.|Mình thích có bạn~ trong bếp.|One person can stir while the other chops.|Một người đảo còn người kia thái.

Breakfast|Bữa sáng|making breakfast|làm bữa sáng|start the day well|khởi đầu ngày mới suôn sẻ
What do you eat for breakfast?|Bạn ăn sáng món gì?|I have eggs~ on toast.|Mình ăn trứng~ với bánh mì nướng.|It keeps me full until lunch.|Mình no đến trưa.
Where do you have breakfast?|Bạn ăn sáng ở đâu?|I eat at home~ on weekdays.|Mình ăn ở nhà~ các ngày trong tuần.|It's cheaper than stopping at a café.|Rẻ hơn ghé quán.
Do you ever skip breakfast?|Bạn bao giờ bỏ bữa sáng không?|I sometimes do~ when I oversleep.|Đôi khi có~ nếu ngủ quên.|I regret it by ten.|Đến mười giờ là mình hối hận.
Do you like sweet breakfasts?|Bạn thích ăn ngọt buổi sáng không?|I prefer savoury food~ first thing.|Mình thích đồ mặn hơn~ lúc mới dậy.|Cake feels too rich that early.|Ăn bánh ngọt sớm thế hơi ngấy.
What did you eat before school?|Trước giờ đi học bạn ăn gì?|I bought sticky rice~ outside school.|Mình mua xôi~ ngoài cổng trường.|It came wrapped in a banana leaf.|Xôi được gói trong lá chuối.
Who makes breakfast at home?|Nhà bạn ai làm bữa sáng?|We take turns~ at weekends.|Nhà mình thay nhau~ cuối tuần.|I'm usually on coffee duty.|Mình thường lo pha cà phê.
How much time do you allow for breakfast?|Bạn dành bao lâu ăn sáng?|I give myself twenty minutes~ before leaving.|Mình chừa hai mươi phút~ trước khi đi.|I hate eating on the run.|Mình ghét ăn vội.
What's a special breakfast for you?|Bữa sáng đặc biệt của bạn là gì?|I love pancakes~ with fresh berries.|Mình thích bánh kếp~ với quả mọng tươi.|I save them for lazy Sundays.|Mình dành món đó cho chủ nhật thư thả.
Do you talk much over breakfast?|Ăn sáng bạn trò chuyện nhiều không?|I'm quiet~ until my second coffee.|Mình ít nói~ cho đến ly cà phê thứ hai.|My family knows to give me time.|Nhà mình biết nên để mình tỉnh hẳn.
What's different about hotel breakfasts?|Bữa sáng khách sạn có gì khác?|I try everything~ in tiny portions.|Mình thử đủ món~ mỗi thứ một ít.|I never make that much variety at home.|Ở nhà mình chẳng nấu đa dạng thế.

Restaurants|Nhà hàng|eating out|đi ăn ngoài|try unfamiliar dishes|thử món lạ
How often do you eat out?|Bạn ăn ngoài bao lâu một lần?|I eat out weekly~ with friends.|Mình ăn ngoài hằng tuần~ cùng bạn.|We take turns choosing somewhere new.|Bọn mình thay nhau chọn quán mới.
What makes you return to a restaurant?|Điều gì khiến bạn quay lại quán?|I value consistency~ more than anything.|Mình coi trọng sự ổn định~ hơn hết.|I want my favourite dish to taste the same.|Mình muốn món quen vẫn ngon như cũ.
Do you book a table?|Bạn có đặt bàn không?|I book ahead~ for larger groups.|Mình đặt trước~ khi đi đông.|Finding eight seats together is tricky.|Tìm tám chỗ cạnh nhau khá khó.
How do you choose from a menu?|Bạn chọn món thế nào?|I ask the waiter~ what's popular.|Mình hỏi nhân viên~ món nào được ưa chuộng.|That's how I discovered grilled squid.|Nhờ thế mình biết món mực nướng.
Do you prefer quiet restaurants?|Bạn thích nhà hàng yên tĩnh không?|I like some background noise~ at dinner.|Mình thích chút âm thanh nền~ khi ăn tối.|I still want to hear my friends.|Mình vẫn muốn nghe bạn nói.
Have you complained about a meal?|Bạn từng phàn nàn về món ăn chưa?|I sent soup back~ once.|Mình từng trả lại súp~ một lần.|It arrived stone cold.|Bưng ra thì lạnh ngắt.
Who pays when you eat out?|Đi ăn ngoài ai trả tiền?|We split the bill~ most of the time.|Bọn mình chia tiền~ hầu hết mọi lần.|Birthdays are the exception.|Sinh nhật là ngoại lệ.
What's your favourite local restaurant like?|Quán bạn thích gần nhà thế nào?|It's tiny~, with six tables.|Quán bé xíu~, chỉ sáu bàn.|You can watch the chef work.|Bạn xem được đầu bếp nấu.
Do you order dessert?|Bạn gọi tráng miệng không?|We share one~ between us.|Bọn mình gọi một phần~ ăn chung.|I like just a spoonful of something sweet.|Mình chỉ thích một thìa đồ ngọt.
Would you eat alone in a restaurant?|Bạn đi ăn nhà hàng một mình không?|I often do~ when travelling.|Mình hay đi~ khi du lịch.|I sit at the counter and watch the kitchen.|Mình ngồi ở quầy xem bếp nấu.

Street food|Ẩm thực đường phố|trying street food|thử đồ ăn đường phố|eat well on a budget|ăn ngon với chi phí thấp
Do you like street food?|Bạn thích đồ ăn đường phố không?|I love it~, especially grilled snacks.|Mình thích lắm~, nhất là đồ nướng.|The smell catches me from a block away.|Cách cả phố mình đã ngửi thấy mùi.
What street food would you recommend?|Bạn giới thiệu món đường phố nào?|I'd recommend a sandwich~ with grilled pork.|Mình gợi ý bánh mì~ thịt nướng.|The pickles cut through the richness.|Đồ chua giúp đỡ ngấy.
Where do you buy street food?|Bạn mua đồ ăn đường phố ở đâu?|I visit a stall~ by the bus stop.|Mình ghé quầy~ cạnh trạm xe.|The owner remembers my order.|Cô bán hàng nhớ món mình hay gọi.
What draws you to a food stall?|Điều gì thu hút bạn tới một quầy ăn?|I follow the queue~ of local customers.|Mình theo hàng người~ địa phương đang đợi.|A busy stall usually has something good.|Quầy đông thường có món ngon.
Is street food affordable?|Đồ ăn đường phố bình dân không?|It usually is~ near my office.|Thường là có~ gần chỗ mình làm.|Lunch costs less than a fancy coffee.|Bữa trưa rẻ hơn ly cà phê sang.
What did you buy after school?|Tan trường bạn hay mua gì?|We bought corn~ grilled over charcoal.|Bọn mình mua ngô~ nướng than.|We'd share one on the walk home.|Cả bọn chia một bắp dọc đường về.
Do you eat standing up?|Bạn có đứng ăn không?|I prefer sitting~ on a low stool.|Mình thích ngồi~ trên ghế thấp.|Balancing hot soup is beyond me.|Mình không giữ nổi bát súp nóng khi đứng.
Do you try street food abroad?|Bạn thử đồ ăn đường phố ở nước ngoài không?|I try something local~ on my first evening.|Mình thử món địa phương~ ngay tối đầu.|Pointing works when I can't read the menu.|Không đọc được thì mình chỉ vào món.
Has street food changed near you?|Đồ ăn đường phố chỗ bạn thay đổi chưa?|More vendors take payment~ by phone now.|Nhiều hàng nhận thanh toán~ bằng điện thoại rồi.|I rarely need small change.|Mình hiếm cần tiền lẻ.
What would you sell at a food stall?|Bạn sẽ bán gì ở quầy ăn?|I'd sell pancakes~ made to order.|Mình sẽ bán bánh kếp~ khách gọi mới làm.|They're best straight off the pan.|Ăn ngay khi rời chảo là ngon nhất.

Coffee|Cà phê|making coffee|pha cà phê|enjoy a quiet moment|tận hưởng phút yên tĩnh
How do you like your coffee?|Bạn thích cà phê thế nào?|I like it strong~ with a little milk.|Mình thích đậm~ thêm ít sữa.|Too much sugar hides the flavour.|Nhiều đường làm mất vị.
How many cups do you drink?|Bạn uống bao nhiêu tách?|I have one cup~ after breakfast.|Mình uống một tách~ sau bữa sáng.|A second one makes me restless.|Tách thứ hai khiến mình bồn chồn.
Do you make coffee at home?|Bạn tự pha cà phê ở nhà không?|I use a filter~ most mornings.|Mình dùng phin~ hầu hết các sáng.|I enjoy waiting for the last drop.|Mình thích chờ giọt cuối cùng.
Where do you meet for coffee?|Bạn hẹn cà phê ở đâu?|I like a quiet café~ down an alley.|Mình thích quán yên tĩnh~ trong ngõ.|There's a courtyard full of plants.|Quán có sân đầy cây.
Do you like iced coffee?|Bạn thích cà phê đá không?|I order it~ on hot afternoons.|Mình gọi món đó~ những chiều nóng.|I drink it before the ice melts.|Mình uống trước khi đá tan.
When did you first taste coffee?|Bạn thử cà phê lần đầu khi nào?|I tried a sip~ as a teenager.|Mình thử một ngụm~ hồi thiếu niên.|I couldn't believe anyone liked it.|Mình không hiểu sao có người thích.
Do you work in coffee shops?|Bạn làm việc ở quán cà phê không?|I write there~ occasionally.|Mình viết ở đó~ đôi khi thôi.|The low hum helps me concentrate.|Tiếng rì rầm giúp mình tập trung.
What makes a good café?|Quán cà phê tốt cần gì?|I want comfortable seats~ and good lighting.|Mình cần ghế êm~ và ánh sáng tốt.|I usually bring a book.|Mình thường mang theo sách.
Would you pay extra for good coffee?|Bạn trả thêm cho cà phê ngon không?|I would~ as an occasional treat.|Mình sẵn lòng~ để thi thoảng tự thưởng.|Daily visits would get expensive.|Ghé hằng ngày thì tốn kém.
Do you prefer tea or coffee?|Bạn thích trà hay cà phê?|Coffee wins~ in the morning.|Cà phê thắng~ vào buổi sáng.|By evening I'd rather have tea.|Đến tối mình thích trà hơn.

Tea|Trà|drinking tea|uống trà|relax in the afternoon|thư giãn buổi chiều
When do you drink tea?|Bạn uống trà lúc nào?|I have tea~ after lunch.|Mình uống trà~ sau bữa trưa.|It's a little pause before work starts again.|Đó là khoảng nghỉ trước khi làm tiếp.
Which tea do you like?|Bạn thích trà gì?|I like jasmine tea~ without sugar.|Mình thích trà nhài~ không đường.|The smell reminds me of home.|Mùi hương gợi mình nhớ nhà.
Who makes tea in your family?|Nhà bạn ai pha trà?|Dad makes tea~ for visitors.|Bố pha trà~ mời khách.|He warms the cups first.|Bố tráng ấm chén trước.
Do you drink tea alone?|Bạn uống trà một mình không?|I prefer sharing a pot~ with friends.|Mình thích chia một ấm trà~ với bạn.|We talk until it goes cold.|Bọn mình nói đến lúc trà nguội.
Do you like fruit tea?|Bạn thích trà trái cây không?|I order peach tea~ in summer.|Mình gọi trà đào~ mùa hè.|I love the slices at the bottom.|Mình thích miếng đào dưới đáy.
How do you make tea?|Bạn pha trà thế nào?|I use loose leaves~ in a small pot.|Mình dùng trà rời~ trong ấm nhỏ.|I pour it out before it gets bitter.|Mình rót ra trước khi trà đắng.
Is tea popular where you live?|Chỗ bạn trà phổ biến không?|It's everywhere~, even in tiny shops.|Đâu cũng có~, cả ở quán nhỏ.|Some cafés serve it free with coffee.|Một số quán tặng trà kèm cà phê.
Have you visited a tea farm?|Bạn từng thăm đồi chè chưa?|I visited one~ in the mountains.|Mình từng đến một nơi~ trên núi.|The rows went on for miles.|Những luống chè dài ngút mắt.
Do you own a favourite cup?|Bạn có cốc yêu thích không?|I use a blue mug~ with a chipped handle.|Mình dùng cốc xanh~ quai bị mẻ.|It was a moving-in gift.|Đó là quà tân gia.
Would you give tea as a gift?|Bạn có tặng trà không?|I'd give local tea~ to friends abroad.|Mình sẽ tặng trà quê~ cho bạn ở nước ngoài.|It's light enough to pack.|Trà nhẹ dễ mang theo.

Fruit|Trái cây|buying seasonal fruit|mua trái cây theo mùa|enjoy fresh produce|thưởng thức nông sản tươi
What's your favourite fruit?|Bạn thích quả gì nhất?|I love mangoes~ when they're slightly firm.|Mình mê xoài~ khi còn hơi cứng.|I like a bit of crunch.|Mình thích ăn giòn một chút.
Do you eat fruit every day?|Ngày nào bạn cũng ăn trái cây à?|I pack a banana~ for work.|Mình mang chuối~ đi làm.|It needs no preparation.|Không cần chuẩn bị gì.
Where do you buy fruit?|Bạn mua trái cây ở đâu?|I buy it locally~ from a market stall.|Mình mua gần nhà~ ở sạp chợ.|The seller picks ripe ones for me.|Người bán lựa quả chín giúp mình.
Do you prefer juice or whole fruit?|Bạn thích nước ép hay quả tươi?|I prefer whole oranges~ to juice.|Mình thích ăn cam~ hơn uống nước ép.|Peeling them is part of the pleasure.|Bóc vỏ cũng là một thú vui.
Did you pick fruit as a child?|Hồi nhỏ bạn từng hái quả không?|We picked guavas~ behind my aunt's house.|Bọn mình hái ổi~ sau nhà cô.|The best ones were always beyond reach.|Quả ngon nhất luôn ở ngoài tầm tay.
Is there a fruit you avoid?|Bạn tránh loại quả nào?|I avoid durian~ indoors.|Mình tránh ăn sầu riêng~ trong nhà.|The smell hangs around for hours.|Mùi lưu lại hàng giờ.
Which fruit marks summer for you?|Quả gì báo hiệu mùa hè với bạn?|I think of lychees~ straight away.|Mình nghĩ đến vải~ ngay lập tức.|Their season feels far too short.|Mùa vải ngắn quá.
Do you cook with fruit?|Bạn dùng trái cây nấu ăn không?|I add pineapple~ to fried rice.|Mình thêm dứa~ vào cơm rang.|It gives each bite a little sweetness.|Mỗi miếng có chút vị ngọt.
Have you tried an unusual fruit?|Bạn thử quả lạ nào chưa?|I tried passion fruit~ on holiday.|Mình thử chanh leo~ khi đi nghỉ.|I wasn't expecting so many seeds.|Mình không ngờ nhiều hạt thế.
Would you grow fruit at home?|Bạn muốn trồng cây ăn quả không?|I'd grow lemons~ on the balcony.|Mình muốn trồng chanh~ ở ban công.|I use them in almost every meal.|Bữa nào mình cũng dùng.

Baking|Làm bánh|baking bread|nướng bánh mì|practise being patient|rèn tính kiên nhẫn
Do you bake much?|Bạn hay làm bánh không?|I bake monthly~ at most.|Mình làm bánh mỗi tháng một lần~ là nhiều.|It takes up most of my afternoon.|Làm bánh tốn gần cả chiều.
What did you bake first?|Bánh đầu tiên bạn làm là gì?|I made biscuits~ with my cousin.|Mình làm bánh quy~ với em họ.|We forgot the sugar.|Bọn mình quên đường.
Do you enjoy making bread?|Bạn thích làm bánh mì không?|I enjoy kneading dough~ by hand.|Mình thích nhào bột~ bằng tay.|It's a good excuse to put my phone down.|Đó là lý do hay để đặt điện thoại xuống.
How do you know a cake is ready?|Bạn biết bánh chín thế nào?|I check the middle~ with a skewer.|Mình kiểm tra phần giữa~ bằng que xiên.|My oven timer is unreliable.|Hẹn giờ lò nhà mình không chuẩn.
Who eats your cakes?|Ai ăn bánh bạn làm?|I take slices~ to the office.|Mình mang từng miếng~ tới công ty.|They disappear before lunch.|Chưa đến trưa đã hết.
Do you enjoy decorating cakes?|Bạn thích trang trí bánh không?|I keep it simple~ with fresh fruit.|Mình trang trí đơn giản~ bằng trái cây tươi.|My icing skills need work.|Kỹ năng bắt kem còn cần luyện.
What baking smell do you like?|Bạn thích mùi bánh nào?|I love cinnamon~ in warm rolls.|Mình thích quế~ trong bánh cuộn nóng.|The whole kitchen smells wonderful.|Cả bếp thơm lừng.
Do you measure ingredients carefully?|Bạn cân nguyên liệu kỹ không?|I weigh everything~ when baking.|Mình cân mọi thứ~ khi làm bánh.|Guessing once cost me an entire cake.|Đong chừng một lần làm mình hỏng cả bánh.
Have you baked for a celebration?|Bạn từng làm bánh mừng dịp gì chưa?|I made cupcakes~ for a graduation.|Mình làm bánh nhỏ~ mừng tốt nghiệp.|Each one had a tiny paper hat.|Mỗi chiếc có mũ giấy tí hon.
What would you bake next?|Bạn muốn làm bánh gì tiếp?|I'd attempt croissants~ on a free weekend.|Mình muốn thử làm bánh sừng bò~ lúc rảnh cuối tuần.|All those layers look challenging.|Từng ấy lớp trông khá khó.

Snacks|Đồ ăn nhẹ|preparing my own snacks|tự chuẩn bị đồ ăn nhẹ|choose what goes into my food|tự chọn nguyên liệu
What do you snack on?|Bạn ăn vặt món gì?|I like nuts~, especially cashews.|Mình thích hạt~, nhất là hạt điều.|I keep a jar on my desk.|Mình để lọ trên bàn.
When do you feel like a snack?|Lúc nào bạn muốn ăn nhẹ?|I get hungry~ around four.|Mình thấy đói~ tầm bốn giờ.|Dinner still feels a long way off.|Còn lâu mới tới bữa tối.
What did you snack on at school?|Hồi đi học bạn ăn quà gì?|I bought rice crackers~ outside the gate.|Mình mua bánh gạo~ ngoài cổng trường.|We traded flavours during breaks.|Giờ chơi bọn mình đổi vị cho nhau.
Do you bring snacks on trips?|Đi xa bạn mang đồ ăn nhẹ không?|I pack dried fruit~ for long journeys.|Mình mang trái cây khô~ cho chuyến đi dài.|It doesn't make a mess.|Ăn không bị dây bẩn.
Do you snack while watching films?|Xem phim bạn có ăn vặt không?|I make popcorn~ at home.|Mình làm bỏng ngô~ ở nhà.|It's usually gone before the film starts.|Thường phim chưa chiếu đã ăn hết.
Do you share snacks?|Bạn chia đồ ăn vặt không?|I share them~ with my desk neighbour.|Mình chia~ với người ngồi cạnh.|She brings things I've never tried.|Bạn ấy mang những món mình chưa thử.
Do you prefer sweet or salty snacks?|Bạn thích đồ ngọt hay mặn?|I go for salty snacks~ most days.|Mình chọn đồ mặn~ hầu hết các ngày.|Chocolate is my one exception.|Sô cô la là ngoại lệ duy nhất.
Can you make your own snacks?|Bạn tự làm đồ ăn nhẹ được không?|I roast peanuts~ with garlic.|Mình rang lạc~ với tỏi.|The smell brings everyone into the kitchen.|Mùi thơm kéo cả nhà vào bếp.
Do you eat late at night?|Bạn ăn đêm không?|I sometimes have toast~ after a late shift.|Mình đôi khi ăn bánh mì nướng~ sau ca muộn.|I don't want a full meal then.|Lúc đó mình không muốn ăn bữa lớn.
Is there a snack you miss?|Bạn nhớ món ăn vặt nào?|I miss a coconut sweet~ from childhood.|Mình nhớ món kẹo dừa~ hồi nhỏ.|The shop closed years ago.|Tiệm đã đóng từ nhiều năm trước.

Family meals|Bữa cơm gia đình|eating with my family|ăn cùng gia đình|hear about everyone's day|nghe chuyện trong ngày của mọi người
Which family meal do you enjoy most?|Bạn thích bữa nào nhất với gia đình?|I love Sunday lunch~ at my grandparents' place.|Mình thích bữa trưa chủ nhật~ ở nhà ông bà.|Nobody's watching the clock.|Chẳng ai nhìn đồng hồ.
Do you eat together every day?|Nhà bạn ăn chung hằng ngày không?|We try to~ at dinner.|Nhà mình cố gắng~ vào bữa tối.|Our morning schedules never match.|Lịch buổi sáng chẳng bao giờ trùng.
What do you discuss at dinner?|Cả nhà nói gì khi ăn tối?|We swap stories~ about our day.|Cả nhà kể chuyện~ trong ngày.|Dad always has a funny one.|Bố lúc nào cũng có chuyện vui.
Are phones allowed at the table?|Có được dùng điện thoại khi ăn không?|We leave them outside~ the dining room.|Cả nhà để bên ngoài~ phòng ăn.|It started as a family experiment.|Lúc đầu cả nhà chỉ thử thôi.
Who sets the table?|Ai dọn bàn ăn?|I set it~ while Mum cooks.|Mình dọn bàn~ lúc mẹ nấu.|I still forget the spoons sometimes.|Đôi khi mình vẫn quên thìa.
What's always on your table?|Bàn ăn luôn có gì?|There's always rice~ in a big bowl.|Lúc nào cũng có cơm~ trong bát lớn.|Everyone helps themselves.|Ai ăn tự lấy.
Do you prefer sharing dishes?|Bạn thích ăn chung món không?|I like sharing~ several small dishes.|Mình thích ăn chung~ nhiều món nhỏ.|I get to taste a bit of everything.|Như vậy mình thử được mỗi món một ít.
What's a special meal in your family?|Bữa ăn đặc biệt của nhà bạn là gì?|We have hotpot~ on cold evenings.|Cả nhà ăn lẩu~ những tối lạnh.|We sit around it for hours.|Mọi người quây quần hàng giờ.
Do guests often join family meals?|Nhà bạn hay có khách ăn cùng không?|Friends drop in~ some weekends.|Bạn bè ghé chơi~ vài dịp cuối tuần.|We always cook a little extra.|Nhà mình luôn nấu dư chút.
How have family meals changed?|Bữa ăn gia đình thay đổi thế nào?|We eat later~ than we used to.|Cả nhà ăn muộn hơn~ trước đây.|We wait for my sister to finish work.|Nhà mình đợi chị tan làm.

Travel|Du lịch|planning trips|lên kế hoạch đi du lịch|make the most of my time|tận dụng tối đa thời gian
Do you like planning trips?|Bạn thích lên kế hoạch du lịch không?|I enjoy planning~ the first day.|Mình thích lên kế hoạch~ cho ngày đầu.|After that I leave room for surprises.|Sau đó mình để chừa chỗ cho bất ngờ.
Who do you travel with?|Bạn đi du lịch với ai?|I travel with friends~ from school.|Mình đi cùng bạn bè~ thời đi học.|We all like getting up early.|Cả nhóm đều thích dậy sớm.
What do you pack first?|Bạn xếp gì vào hành lý trước?|I pack my charger~ before anything else.|Mình xếp sạc~ trước mọi thứ.|I once had to borrow one all week.|Có lần mình phải mượn suốt tuần.
Do you travel light?|Bạn có mang ít hành lý không?|I take one backpack~ for short trips.|Mình mang một ba lô~ cho chuyến ngắn.|It fits under a bus seat.|Nó vừa gầm ghế xe.
How do you choose a destination?|Bạn chọn điểm đến thế nào?|I follow food recommendations~ from friends.|Mình đi theo gợi ý ẩm thực~ của bạn bè.|A good bowl of noodles can sell me on a town.|Một bát mì ngon đủ khiến mình muốn đến cả thị trấn.
Do you ever travel alone?|Bạn đi du lịch một mình không?|I travel solo~ once a year.|Mình đi một mình~ mỗi năm một lần.|I can spend all day in one museum.|Mình có thể ở một bảo tàng cả ngày.
What makes a trip memorable?|Điều gì khiến chuyến đi đáng nhớ?|I remember people~ more than places.|Mình nhớ con người~ hơn địa điểm.|A stranger once walked me right to my hotel.|Có người lạ từng dẫn mình đến tận khách sạn.
Do you read travel guides?|Bạn đọc sách du lịch không?|I skim guidebooks~ before leaving.|Mình đọc lướt sách hướng dẫn~ trước khi đi.|I mark anything within walking distance.|Mình đánh dấu chỗ đi bộ tới được.
What do you miss when travelling?|Đi xa bạn nhớ gì?|I miss my bed~ after a few nights.|Mình nhớ giường mình~ sau vài đêm.|Even nice hotels take some getting used to.|Khách sạn đẹp cũng mất thời gian làm quen.
Where would you like to travel next?|Tiếp theo bạn muốn đi đâu?|I'd love to visit Japan~ in autumn.|Mình muốn thăm Nhật~ vào mùa thu.|I'd take a train through the mountains.|Mình sẽ đi tàu xuyên núi.

Holidays|Kỳ nghỉ|taking short holidays|đi nghỉ ngắn ngày|recharge my batteries|nạp lại năng lượng
What sort of holidays suit you?|Bạn hợp kỳ nghỉ thế nào?|I like short breaks~ by the sea.|Mình thích kỳ nghỉ ngắn~ bên biển.|Three nights is often enough.|Ba đêm thường là đủ.
How early do you book holidays?|Bạn đặt kỳ nghỉ trước bao lâu?|I book quite early~ for public holidays.|Mình đặt khá sớm~ vào dịp lễ.|Rooms go quickly then.|Lúc đó phòng hết nhanh.
Do you prefer busy holidays?|Bạn thích lịch nghỉ dày đặc không?|I prefer taking it easy~ these days.|Mình thích nghỉ thong thả~ dạo này.|I plan one outing a day.|Mỗi ngày mình chỉ lên lịch đi một chỗ.
What did you do on your last holiday?|Kỳ nghỉ trước bạn làm gì?|I explored a fishing village~ on foot.|Mình khám phá làng chài~ bằng cách đi bộ.|I was up before the boats came in.|Mình dậy trước cả khi thuyền cập bến.
Do you stay in hotels?|Bạn ở khách sạn không?|I prefer guesthouses~ run by families.|Mình thích nhà nghỉ~ do gia đình quản lý.|The hosts often suggest quiet spots.|Chủ nhà thường gợi ý chỗ vắng.
How do you spend rainy holidays?|Kỳ nghỉ gặp mưa bạn làm gì?|I find a bookshop~ with a café.|Mình tìm hiệu sách~ có quán cà phê.|Rain gives me an excuse to linger.|Mưa cho mình lý do nán lại.
Do you take work on holiday?|Bạn mang việc đi nghỉ không?|I leave work behind~ whenever possible.|Mình gác việc lại~ khi có thể.|My colleagues know when I'll be back.|Đồng nghiệp biết khi nào mình về.
What were family holidays like growing up?|Kỳ nghỉ gia đình hồi nhỏ thế nào?|We visited relatives~ in the countryside.|Nhà mình thăm họ hàng~ ở quê.|My cousins and I slept in one room.|Anh em họ ngủ chung một phòng.
Which season do you prefer for holidays?|Bạn thích đi nghỉ mùa nào?|I prefer spring~ before prices rise.|Mình thích mùa xuân~ trước khi giá tăng.|It's cool enough for long walks.|Trời đủ mát để đi bộ lâu.
How do you feel when a holiday ends?|Hết kỳ nghỉ bạn thấy sao?|I'm usually ready~ to go home.|Mình thường đã sẵn sàng~ về nhà.|I like having one free day to unpack.|Mình thích chừa một ngày dỡ đồ.

Buses|Xe buýt|travelling by bus|đi xe buýt|save money on transport|tiết kiệm tiền đi lại
How often do you take the bus?|Bạn đi xe buýt thường xuyên không?|I take it daily~ during the week.|Mình đi hằng ngày~ trong tuần.|The stop is outside my building.|Trạm ngay ngoài tòa nhà.
Where do you sit on a bus?|Bạn ngồi đâu trên xe buýt?|I sit near the front~ by a window.|Mình ngồi phía trước~ cạnh cửa sổ.|I can see my stop coming.|Mình nhìn thấy trạm sắp tới.
Are buses punctual near you?|Xe buýt chỗ bạn đúng giờ không?|They're fairly reliable~ before rush hour.|Xe khá đúng giờ~ trước giờ cao điểm.|After five it's anyone's guess.|Sau năm giờ thì khó đoán.
How do you pay for bus rides?|Bạn trả tiền xe buýt thế nào?|I use a pass~ that lasts a month.|Mình dùng vé~ có hạn một tháng.|It saves me hunting for change.|Đỡ phải tìm tiền lẻ.
What annoys you on buses?|Đi xe buýt bạn khó chịu gì?|I dislike loud calls~ on crowded buses.|Mình ngại cuộc gọi lớn tiếng~ trên xe đông.|I hear every word through my headphones.|Đeo tai nghe vẫn nghe từng lời.
Have you ever taken the wrong bus?|Bạn từng lên nhầm xe chưa?|I did once~ in a new city.|Mình từng lên nhầm~ ở thành phố lạ.|I ended up at the zoo.|Cuối cùng mình đến sở thú.
How long is your usual bus journey?|Chuyến xe thường dài bao lâu?|It takes thirty minutes~ in light traffic.|Mất ba mươi phút~ khi đường thoáng.|That's just enough for one podcast.|Vừa đủ nghe một tập podcast.
Are buses comfortable in your town?|Xe buýt ở chỗ bạn có thoải mái không?|The newer ones are~ surprisingly comfortable.|Xe mới khá thoải mái~ ngoài dự đoán.|The air conditioning makes a difference.|Điều hòa giúp nhiều lắm.
Do you talk to people on buses?|Bạn có trò chuyện trên xe buýt không?|I chat sometimes~ with regular passengers.|Đôi lúc mình trò chuyện~ với khách quen.|We recognise each other's stops now.|Giờ mọi người biết cả trạm của nhau.
What would improve your bus route?|Bạn muốn tuyến xe cải thiện gì?|I'd add evening services~ after nine.|Mình sẽ thêm chuyến tối~ sau chín giờ.|The last bus leaves too early.|Chuyến cuối chạy sớm quá.

Trains|Tàu hỏa|taking the train|đi tàu hỏa|enjoy the scenery|thưởng ngoạn phong cảnh
Do you like travelling by train?|Bạn thích đi tàu hỏa không?|I love train journeys~ through the countryside.|Mình mê đi tàu~ qua vùng quê.|I could watch fields go by for hours.|Mình có thể ngắm đồng ruộng lướt qua hàng giờ.
When did you last take a train?|Lần gần nhất bạn đi tàu là khi nào?|I took one last winter~ to the coast.|Mình đi mùa đông trước~ ra biển.|We arrived just as the sun rose.|Bọn mình đến lúc mặt trời mọc.
Have you tried a sleeper train?|Bạn thử tàu giường nằm chưa?|I've taken one~ on a long trip south.|Mình từng đi~ trong chuyến dài vào nam.|The rocking sent me straight to sleep.|Tàu lắc lư khiến mình ngủ ngay.
What do you bring on trains?|Bạn mang gì khi đi tàu?|I bring sandwiches~ and a flask of tea.|Mình mang bánh mì~ và bình trà.|Buying snacks on board gets expensive.|Mua đồ ăn trên tàu khá tốn.
Do you talk to fellow passengers?|Bạn trò chuyện với người đi cùng chuyến không?|I sometimes chat~ over a shared meal.|Mình đôi khi trò chuyện~ khi ăn chung.|I met a retired pilot that way.|Nhờ vậy mình quen một phi công về hưu.
How do you book train tickets?|Bạn đặt vé tàu thế nào?|I book online~ a week ahead.|Mình đặt trên mạng~ trước một tuần.|I like choosing my exact seat.|Mình thích tự chọn đúng chỗ.
Do you mind train stations?|Bạn có ngại ga tàu không?|I actually enjoy stations~ early in the morning.|Mình khá thích nhà ga~ lúc sáng sớm.|There's a sense of anticipation.|Có cảm giác háo hức.
Would you take a train instead of flying?|Bạn sẽ chọn tàu thay máy bay không?|I'd pick the train~ for shorter trips.|Mình chọn tàu~ cho chuyến ngắn.|The station's right in town.|Nhà ga nằm ngay trong phố.
What do you do during delays?|Tàu trễ bạn làm gì?|I stretch my legs~ on the platform.|Mình đi lại cho đỡ mỏi~ trên sân ga.|I keep an eye on the departure board.|Mình luôn để mắt bảng giờ đi.
Is there a railway journey you dream of?|Bạn mơ đi tuyến tàu nào?|I'd love a mountain route~ through the Alps.|Mình muốn đi tuyến núi~ qua dãy Alps.|I'd probably take far too many photos.|Chắc mình chụp nhiều ảnh lắm.

Cycling|Xe đạp|riding a bike|đạp xe|stay active|duy trì vận động
Do you own a bicycle?|Bạn có xe đạp không?|I own a folding bike~ that fits in the hallway.|Mình có xe đạp gấp~ để vừa hành lang.|Space is limited in my flat.|Căn hộ mình ít chỗ.
Who taught you to cycle?|Ai dạy bạn đạp xe?|My uncle taught me~ in an empty car park.|Chú dạy mình~ ở bãi xe trống.|He let go without telling me.|Chú buông tay mà chẳng báo.
Where do you go cycling?|Bạn đạp xe ở đâu?|I ride around a lake~ near home.|Mình đạp quanh hồ~ gần nhà.|One lap takes twenty minutes.|Một vòng mất hai mươi phút.
Do you cycle to work?|Bạn đạp xe đi làm không?|I cycle to work~ on cooler days.|Mình đạp xe đi làm~ những hôm mát.|I arrive feeling wide awake.|Đến nơi mình tỉnh hẳn.
Is cycling popular near you?|Đạp xe phổ biến gần nhà bạn không?|It's caught on~ over the past few years.|Phong trào rộ lên~ mấy năm gần đây.|There are riding groups everywhere.|Đâu cũng có nhóm đạp xe.
Do you ride alone or with others?|Bạn đạp một mình hay theo nhóm?|I ride alone~ most mornings.|Mình đạp một mình~ hầu hết các sáng.|I can set my own pace.|Mình tự chọn tốc độ.
Can you repair a bike?|Bạn sửa được xe đạp không?|I can fix a puncture~ with a patch kit.|Mình vá được săm~ bằng bộ vá xe.|Anything else goes to the shop.|Lỗi khác thì mang ra tiệm.
How far have you cycled?|Bạn từng đạp xa bao nhiêu?|I managed forty kilometres~ last spring.|Mình đạp được bốn mươi cây số~ xuân trước.|My legs felt like jelly afterwards.|Sau đó chân mình mềm nhũn.
What would make cycling easier?|Điều gì giúp đạp xe dễ hơn?|I'd like dedicated lanes~ along main roads.|Mình muốn có làn riêng~ dọc đường lớn.|At present they disappear at junctions.|Hiện làn xe biến mất ở giao lộ.
Would you try a cycling holiday?|Bạn muốn đi nghỉ bằng xe đạp không?|I'd try a short one~ along the coast.|Mình muốn thử chuyến ngắn~ dọc biển.|I'd stop at every fishing village.|Mình sẽ ghé từng làng chài.

Walking|Đi bộ|getting around on foot|đi lại bằng chân|notice changes in the area|để ý thay đổi trong khu vực
Do you walk much?|Bạn đi bộ nhiều không?|I walk everywhere~ within a mile of home.|Mình đi bộ mọi nơi~ trong bán kính gần hai cây số.|Finding parking takes longer.|Tìm chỗ đỗ xe còn lâu hơn.
What's your favourite walk?|Bạn thích đi bộ tuyến nào?|I follow a canal~ lined with trees.|Mình đi dọc con kênh~ có hàng cây hai bên.|It's shady even at noon.|Giữa trưa vẫn có bóng mát.
When did you last take a long walk?|Lần cuối bạn đi bộ xa là khi nào?|I walked home yesterday~ instead of taking a taxi.|Hôm qua mình đi bộ về~ thay vì đi taxi.|I discovered a shortcut through a market.|Mình phát hiện lối tắt qua chợ.
Do you walk quickly?|Bạn đi bộ nhanh không?|I walk fast~ without meaning to.|Mình đi nhanh~ dù không cố ý.|My friends tell me to slow down.|Bạn bè cứ bảo mình đi chậm lại.
Who joins you for walks?|Ai đi dạo cùng bạn?|A neighbour joins me~ after dinner.|Một người hàng xóm đi cùng~ sau bữa tối.|We exchange recipes on the way.|Dọc đường bọn mình trao đổi công thức.
Do you enjoy walking in the rain?|Bạn thích đi dưới mưa không?|I like a drizzle~ in warm weather.|Mình thích mưa phùn~ khi trời ấm.|The streets smell different then.|Đường phố có mùi khác hẳn.
What do you notice on walks?|Khi đi dạo bạn chú ý gì?|I notice shop signs~ and painted walls.|Mình để ý biển hiệu~ và tường vẽ.|You miss those details on a bus.|Đi xe buýt dễ bỏ qua chi tiết đó.
Do you use walking apps?|Bạn dùng ứng dụng đi bộ không?|I record routes~ on holiday.|Mình lưu đường đi~ khi đi nghỉ.|I like seeing where I wandered.|Mình thích xem lại mình đã lang thang đâu.
Did you walk to school?|Hồi đi học bạn đi bộ à?|I walked to school~ with my sister.|Mình đi bộ đến trường~ cùng chị.|We bought breakfast on the way.|Hai chị em mua đồ ăn sáng dọc đường.
Where would you like to go walking?|Bạn muốn đi bộ ở đâu?|I'd try a coastal path~ at sunrise.|Mình muốn thử đường ven biển~ lúc bình minh.|I'd take my camera along.|Mình sẽ mang theo máy ảnh.

Road trips|Đường bộ|going on road trips|đi du lịch bằng ô tô|stop whenever I like|dừng tùy thích
Do you enjoy road trips?|Bạn thích đi chơi bằng ô tô không?|I enjoy the journey~ as much as the destination.|Mình thích hành trình~ chẳng kém điểm đến.|We stop whenever something looks interesting.|Thấy gì thú vị là bọn mình dừng.
Who drives on long trips?|Ai lái khi đi xa?|We share the driving~ between three of us.|Bọn mình thay nhau lái~ cả ba người.|We swap every couple of hours.|Cứ vài tiếng lại đổi.
What do you play in the car?|Bạn bật gì trên xe?|We play old songs~ everyone knows.|Bọn mình bật nhạc cũ~ ai cũng thuộc.|The singing gets louder every mile.|Càng đi càng hát to.
How do you choose a route?|Bạn chọn tuyến đường thế nào?|I prefer scenic roads~ through small towns.|Mình thích đường đẹp~ qua thị trấn nhỏ.|Motorways all look the same to me.|Cao tốc nào mình thấy cũng giống nhau.
Where do you stop for lunch?|Bạn dừng ăn trưa ở đâu?|We look for diners~ with local customers.|Bọn mình tìm quán~ có khách địa phương.|Truck drivers often know the best places.|Tài xế xe tải thường biết quán ngon.
Have you ever got lost on a drive?|Bạn từng lạc khi lái xe chưa?|We missed a turn~ last summer.|Hè rồi bọn mình lỡ một ngã rẽ~ lúc đi chơi.|We found a waterfall by accident.|Tình cờ lại phát hiện thác nước.
Do you prefer driving or being a passenger?|Bạn thích lái hay ngồi xe?|I prefer being a passenger~ on unfamiliar roads.|Mình thích làm hành khách~ trên đường lạ.|I get to enjoy the scenery.|Như vậy mình được ngắm cảnh.
What's essential for a long drive?|Đi ô tô xa cần gì nhất?|I always bring water~ and a spare cable.|Mình luôn mang nước~ với dây sạc dự phòng.|Someone's phone always runs low.|Thế nào cũng có người gần hết pin.
Are long journeys boring?|Hành trình dài có chán không?|They can drag~ on straight roads.|Đôi khi khá lê thê~ trên đường thẳng.|We invent games using number plates.|Bọn mình nghĩ trò chơi bằng biển số.
What's your ideal road trip?|Chuyến đường bộ lý tưởng là gì?|I'd drive north~ without a fixed schedule.|Mình sẽ lái lên phía bắc~ không theo lịch cố định.|I'd stay wherever I liked the view.|Cảnh đâu đẹp mình nghỉ đó.

Maps|Bản đồ|using paper maps|dùng bản đồ giấy|get a sense of direction|rèn khả năng định hướng
Can you read a paper map?|Bạn đọc được bản đồ giấy không?|I can manage~ with a clear legend.|Mình đọc được~ nếu chú giải rõ.|I turn it to face my direction.|Mình xoay theo hướng đang đi.
Which maps do you use most?|Bạn dùng bản đồ gì nhiều nhất?|I use digital maps~ on my phone.|Mình dùng bản đồ số~ trên điện thoại.|Live traffic updates save time.|Thông tin giao thông trực tiếp giúp tiết kiệm giờ.
Do you have a good sense of direction?|Bạn định hướng tốt không?|I'm fairly good~ outdoors.|Mình khá giỏi~ ở ngoài trời.|Shopping centres are another story.|Trung tâm thương mại lại là chuyện khác.
When do you download maps?|Khi nào bạn tải bản đồ?|I save maps~ before hiking.|Mình lưu bản đồ~ trước khi đi bộ đường dài.|There's rarely a signal uphill.|Lên cao hiếm khi có sóng.
Did you use maps at school?|Bạn dùng bản đồ ở trường không?|We used atlases~ in geography.|Bọn mình dùng tập bản đồ~ trong môn địa lý.|I loved tracing rivers to the sea.|Mình thích lần theo sông ra biển.
Have you drawn directions for anyone?|Bạn từng vẽ đường cho ai chưa?|I drew a route~ for a delivery driver.|Mình vẽ lộ trình~ cho người giao hàng.|Our alley has three entrances.|Ngõ nhà mình có ba lối vào.
Do you trust navigation apps?|Bạn tin ứng dụng chỉ đường không?|I check the route~ before setting off.|Mình xem lại tuyến~ trước khi đi.|One app once suggested a staircase for my bike.|Có lần ứng dụng chỉ xe đạp đi cầu thang.
Do you ask strangers for directions?|Bạn hỏi đường người lạ không?|I ask shopkeepers~ when I'm lost.|Mình hỏi chủ quán~ khi đi lạc.|They tend to use landmarks I can spot.|Họ thường dùng mốc dễ nhận ra.
What do you mark on maps?|Bạn đánh dấu gì trên bản đồ?|I save restaurants~ friends recommend.|Mình lưu nhà hàng~ bạn bè gợi ý.|I colour them by neighbourhood.|Mình dùng màu theo khu phố.
Do you collect maps?|Bạn sưu tầm bản đồ không?|I keep tourist maps~ from favourite cities.|Mình giữ bản đồ du lịch~ của thành phố yêu thích.|I write the date on the back.|Mình ghi ngày vào mặt sau.

Flights|Máy bay|travelling by plane|đi máy bay|cover long distances quickly|đi xa trong thời gian ngắn
How often do you fly?|Bạn bay thường xuyên không?|I fly occasionally~ for family visits.|Mình thỉnh thoảng bay~ để thăm họ hàng.|Most of my trips are by train.|Đa phần mình đi tàu.
Do you prefer a window or aisle seat?|Bạn thích ghế cửa sổ hay lối đi?|I choose the window~ on short flights.|Mình chọn cửa sổ~ trên chuyến ngắn.|I love watching the city shrink.|Mình thích nhìn thành phố nhỏ dần.
What do you do at the airport?|Ở sân bay bạn làm gì?|I find my gate~ before getting coffee.|Mình tìm cửa ra máy bay~ trước khi mua cà phê.|Then I can relax.|Sau đó mới yên tâm.
Do you get nervous flying?|Đi máy bay bạn lo không?|I'm a bit nervous~ during takeoff.|Mình hơi lo~ lúc cất cánh.|Once we're above the clouds I'm fine.|Qua tầng mây là mình ổn.
How do you pass time on flights?|Trên máy bay bạn làm gì cho qua giờ?|I watch films~ I've downloaded.|Mình xem phim~ đã tải sẵn.|I save longer ones for flights.|Mình để dành phim dài lúc bay.
Do you check in luggage?|Bạn ký gửi hành lý không?|I travel with hand luggage~ whenever possible.|Mình mang hành lý xách tay~ khi có thể.|I can walk straight out on arrival.|Đến nơi là đi ra luôn.
Do you like airline food?|Bạn thích đồ ăn trên máy bay không?|I enjoy the snacks~ more than the meals.|Mình thích đồ ăn nhẹ~ hơn suất chính.|I usually eat before boarding.|Mình thường ăn trước khi lên.
Have you experienced a flight delay?|Bạn từng gặp chuyến bay trễ chưa?|I waited four hours~ during a storm.|Mình đợi bốn tiếng~ trong cơn bão.|I finished an entire novel.|Mình đọc hết cả cuốn tiểu thuyết.
What was your first flight like?|Chuyến bay đầu thế nào?|I was thrilled~ to see clouds below me.|Mình rất phấn khích~ khi nhìn mây bên dưới.|I barely left the window alone.|Mình cứ dán mắt ra cửa sổ.
Would you like to fly more?|Bạn muốn bay nhiều hơn không?|I'd fly more~ if fares came down.|Mình sẽ bay nhiều hơn~ nếu giá vé giảm.|I have friends scattered across the country.|Bạn bè mình sống rải rác khắp nước.

Souvenirs|Kỷ vật|collecting postcards|sưu tầm bưu thiếp|remember places I've visited|nhớ những nơi từng đến
Do you buy souvenirs?|Bạn mua quà lưu niệm không?|I collect postcards~ from each trip.|Mình sưu tầm bưu thiếp~ sau mỗi chuyến.|They take up hardly any space.|Chúng gần như không tốn chỗ.
Who do you buy souvenirs for?|Bạn mua quà đi xa cho ai?|I bring things back~ for my parents.|Mình mang quà về~ cho bố mẹ.|They prefer something edible.|Bố mẹ thích quà ăn được.
What's your favourite souvenir?|Bạn thích kỷ vật nào nhất?|I treasure a bowl~ from a pottery village.|Mình quý một chiếc bát~ từ làng gốm.|I watched it being made.|Mình tận mắt xem người ta làm.
Where do you keep postcards?|Bạn cất bưu thiếp ở đâu?|I pin them up~ above my desk.|Mình ghim lên tường~ phía trên bàn.|It's a little travel diary.|Đó là nhật ký du lịch nhỏ.
Do you send postcards home?|Bạn gửi bưu thiếp về nhà không?|I send myself one~ on longer trips.|Mình gửi cho chính mình~ khi đi dài ngày.|I usually get home first.|Mình thường về trước nó.
Do you like handmade souvenirs?|Bạn thích quà thủ công không?|I love handmade things~ with small imperfections.|Mình thích đồ thủ công~ có chút không hoàn hảo.|No two look quite alike.|Không có hai món giống hệt.
Have you regretted buying a souvenir?|Bạn từng tiếc vì mua kỷ vật chưa?|I bought a huge hat~ on impulse.|Mình mua chiếc mũ khổng lồ~ trong phút bốc đồng.|It wouldn't fit in my case.|Nó không vừa va li.
What souvenir would you recommend to visitors?|Bạn gợi ý khách mua quà gì?|I'd suggest coffee~ from a local roaster.|Mình gợi ý cà phê~ của xưởng rang địa phương.|The smell brings the trip back.|Mùi hương gợi nhớ chuyến đi.
How much do you spend on souvenirs?|Bạn chi bao nhiêu cho quà lưu niệm?|I set a small budget~ before leaving.|Mình đặt ngân sách nhỏ~ trước khi đi.|I'd rather spend money on experiences.|Mình thích chi cho trải nghiệm hơn.
Have you ever lost a souvenir?|Bạn từng mất đồ lưu niệm chưa?|I lost a keyring~ on the journey home.|Mình mất móc khóa~ trên đường về.|Luckily I still had a photo.|May mà mình còn ảnh.

Languages|Ngoại ngữ|learning foreign languages|học ngoại ngữ|connect with more people|kết nối với nhiều người hơn
Do you enjoy learning languages?|Bạn thích học ngoại ngữ không?|I love learning languages~ through conversations.|Mình thích học ngoại ngữ~ qua trò chuyện.|There's a real buzz when a joke finally makes sense.|Hiểu được một câu đùa sau bao lần nghe rất vui.
Which languages are you learning now?|Giờ bạn học tiếng gì?|I'm studying Spanish~ and a bit of French.|Mình học tiếng Tây Ban Nha~ và chút tiếng Pháp.|I sometimes mix up the two.|Đôi lúc mình nhầm hai tiếng.
How do you start learning a language?|Bạn bắt đầu học một ngôn ngữ thế nào?|I learn useful phrases~ before tackling grammar.|Mình học cụm hữu ích~ trước khi học ngữ pháp.|Ordering lunch is usually my first goal.|Gọi được bữa trưa thường là mục tiêu đầu.
Which language sounds beautiful to you?|Bạn thấy tiếng nào nghe hay?|I like Italian~, particularly in conversation.|Mình thích tiếng Ý~, nhất là khi trò chuyện.|I love the rise and fall of it.|Mình thích ngữ điệu lên xuống.
Do you practise languages with friends?|Bạn luyện ngoại ngữ với bạn bè không?|I exchange voice notes~ with a friend overseas.|Mình trao đổi tin thoại~ với bạn ở nước ngoài.|We take turns correcting each other.|Bọn mình thay nhau sửa lỗi.
When did you last use another language?|Lần cuối bạn dùng ngoại ngữ là khi nào?|I helped a tourist~ find a bus yesterday.|Mình giúp du khách~ tìm xe buýt hôm qua.|I had to describe the stop in simpler words.|Mình phải tả trạm xe bằng từ đơn giản hơn.
Is reading easier than speaking for you?|Với bạn đọc dễ hơn nói không?|Reading comes more easily~ at first.|Mình thấy đọc dễ hơn~ lúc đầu.|I can go back over a tricky sentence.|Mình có thể xem lại câu khó.
What keeps you learning a language?|Điều gì khiến bạn tiếp tục học ngoại ngữ?|I follow a series~ in the language I'm learning.|Mình theo dõi một bộ phim~ bằng ngôn ngữ đang học.|Every episode gets a little easier to follow.|Mỗi tập lại dễ theo dõi hơn chút.
Do you translate in your head?|Bạn có dịch thầm trong đầu không?|I still translate~ when I'm tired.|Mình vẫn dịch~ khi mệt.|Familiar phrases come out without much thought.|Cụm quen thì tự bật ra.
Would you study abroad to learn a language?|Bạn muốn du học để học ngoại ngữ không?|I'd spend a summer abroad~ with a host family.|Mình muốn sống một mùa hè ở nước ngoài~ cùng gia đình bản xứ.|I'd have to use the language every day.|Mình sẽ phải dùng tiếng đó hằng ngày.

English|Tiếng Anh|speaking English|nói tiếng Anh|express ideas more clearly|diễn đạt ý rõ hơn
When do you use English?|Bạn dùng tiếng Anh khi nào?|I use English at work~ almost every day.|Mình dùng tiếng Anh ở chỗ làm~ gần như mỗi ngày.|Most of the guides I need are in English.|Hầu hết hướng dẫn mình cần đều bằng tiếng Anh.
What would you like to improve about your English?|Bạn muốn cải thiện phần nào trong tiếng Anh?|I'd like to speak more smoothly~ about unfamiliar topics.|Mình muốn nói trôi chảy hơn~ về chủ đề lạ.|I sometimes stop halfway through a sentence to find a word.|Đôi khi mình dừng giữa câu để tìm từ.
How old were you when you started English?|Bạn bắt đầu học tiếng Anh lúc mấy tuổi?|I was eight~ when we started at school.|Mình tám tuổi~ lúc trường bắt đầu dạy.|I remember acting out a visit to a shop.|Mình nhớ đóng vai đi mua hàng.
Do you feel comfortable speaking English?|Bạn thoải mái khi nói tiếng Anh không?|I'm fairly relaxed~ in small groups.|Mình khá thoải mái~ trong nhóm nhỏ.|Speaking on the phone still takes more effort.|Nói qua điện thoại vẫn tốn sức hơn.
How do you practise English on your own?|Bạn tự luyện tiếng Anh thế nào?|I record short answers~ on my phone.|Mình ghi âm câu trả lời ngắn~ bằng điện thoại.|Listening back helps me notice words I overuse.|Nghe lại giúp mình nhận ra từ dùng quá nhiều.
What do you read in English?|Bạn đọc gì bằng tiếng Anh?|I read interviews~ with people I admire.|Mình đọc phỏng vấn~ những người mình ngưỡng mộ.|I pick up expressions I'd actually use.|Mình học được cách nói có thể dùng thật.
Have you ever misunderstood someone in English?|Bạn từng hiểu nhầm ai khi nói tiếng Anh chưa?|I once got the time wrong~ on a call.|Có lần mình nghe sai giờ~ khi gọi điện.|Now I repeat dates and times back.|Giờ mình nhắc lại ngày giờ để xác nhận.
What do you do if you forget an English word?|Quên từ tiếng Anh bạn làm gì?|I describe the meaning~ in simpler words.|Mình diễn tả nghĩa~ bằng từ đơn giản hơn.|That usually keeps the conversation going.|Thường như thế là nói chuyện tiếp được.
Do you prefer British or American English?|Bạn thích tiếng Anh Anh hay Anh Mỹ?|I listen to both~ for different reasons.|Mình nghe cả hai~ vì những lý do khác nhau.|I like hearing how the same phrase sounds in different accents.|Mình thích nghe cùng cụm từ qua nhiều giọng.
What would you use better English for?|Tiếng Anh tốt hơn bạn sẽ dùng làm gì?|I'd join discussions~ with colleagues abroad.|Mình sẽ tham gia thảo luận~ cùng đồng nghiệp ở nước ngoài.|I'd like to explain an idea without rehearsing it first.|Mình muốn giải thích ý tưởng mà không cần tập trước.

Pronunciation|Phát âm|practising pronunciation|luyện phát âm|make myself understood|giúp người khác hiểu mình
How do you practise pronunciation?|Bạn luyện phát âm thế nào?|I repeat short clips~ from interviews.|Mình nhắc lại đoạn ngắn~ trong phỏng vấn.|I try to match the rhythm first.|Đầu tiên mình bắt chước nhịp.
Which sounds do you find tricky?|Bạn thấy âm nào khó?|I struggle with final sounds~ when I speed up.|Mình gặp khó với âm cuối~ khi nói nhanh.|Sometimes the ends of words disappear.|Đôi khi đuôi từ mất hẳn.
Do you record your own voice?|Bạn có ghi âm giọng mình không?|I record myself~ once a week.|Mình tự ghi âm~ mỗi tuần một lần.|It sounds different from what I hear in my head.|Nghe khác với giọng mình nghe trong đầu.
Do you mind having an accent?|Bạn ngại có giọng riêng không?|I'm comfortable with mine~ as long as I'm clear.|Mình thoải mái với giọng mình~ miễn nói rõ.|I want people to follow my ideas.|Mình muốn người nghe theo được ý.
How do you check word stress?|Bạn kiểm tra trọng âm thế nào?|I use a dictionary~ with audio examples.|Mình dùng từ điển~ có âm thanh mẫu.|I tap the stressed syllable on my desk.|Đến âm nhấn mình gõ tay xuống bàn.
Who helps you with pronunciation?|Ai giúp bạn phát âm?|A friend helps me~ with difficult names.|Một người bạn giúp mình~ với tên khó đọc.|She sends me a slow version and a normal one.|Bạn ấy gửi một bản chậm và một bản thường.
Do you practise speaking slowly?|Bạn có luyện nói chậm không?|I slow down~ for new phrases.|Mình giảm tốc độ~ khi gặp cụm mới.|Then I work back up to normal speed.|Rồi mình tăng dần về tốc độ bình thường.
Have songs helped your pronunciation?|Bài hát giúp bạn phát âm không?|They help with rhythm~ more than individual sounds.|Chúng giúp luyện nhịp~ hơn là từng âm.|Singers stretch words in unusual ways.|Ca sĩ kéo dài từ theo cách khác thường.
What do you notice about different accents?|Bạn để ý gì ở các giọng khác nhau?|I notice vowels~ straight away.|Mình nhận ra nguyên âm~ ngay lập tức.|Even a word like dance can sound quite different.|Ngay từ dance cũng có thể nghe rất khác.
Has your pronunciation changed recently?|Gần đây phát âm bạn thay đổi không?|I pause less~ between words now.|Giờ mình ngắt ít hơn~ giữa các từ.|I practise whole phrases in one breath.|Mình tập nói cả cụm trong một hơi.

Vocabulary|Từ vựng|learning new expressions|học cách diễn đạt mới|sound more natural|nói tự nhiên hơn
How do you remember new words?|Bạn nhớ từ mới thế nào?|I learn them in phrases~ I can use at work.|Mình học theo cụm~ dùng được ở chỗ làm.|A single word on its own rarely sticks.|Từ đứng riêng hiếm khi đọng lại.
Where do you find useful expressions?|Bạn tìm cách nói hữu ích ở đâu?|I notice them in conversations~ with friends.|Mình để ý trong lúc trò chuyện~ với bạn.|I save the whole sentence afterwards.|Sau đó mình lưu cả câu.
Do you use flashcards?|Bạn dùng thẻ học từ không?|I review a small set~ on the bus.|Mình ôn một nhóm nhỏ~ trên xe buýt.|I say each answer quietly to myself.|Mình tự nhẩm từng câu trả lời.
Do you look up every unfamiliar word?|Bạn tra mọi từ lạ không?|I guess first~ from the context.|Mình đoán trước~ dựa vào ngữ cảnh.|I only stop if I've lost the thread.|Chỉ khi mất mạch mình mới dừng.
What words are hard to learn?|Loại từ nào khó học?|I mix up similar verbs~ with different prepositions.|Mình nhầm các động từ giống nhau~ đi với giới từ khác nhau.|I need an example for each one.|Mỗi từ mình cần một ví dụ.
How often do you review vocabulary?|Bạn ôn từ thường xuyên không?|I review daily~ in short sessions.|Mình ôn hằng ngày~ theo buổi ngắn.|My hardest cards come up more often.|Thẻ khó nhất xuất hiện thường xuyên hơn.
Do you make up sentences?|Bạn tự đặt câu không?|I write examples~ about my own life.|Mình viết ví dụ~ về cuộc sống của mình.|The sillier they are, the better I remember them.|Càng buồn cười mình càng nhớ lâu.
Do you prefer simple or unusual words?|Bạn thích từ đơn giản hay lạ?|I choose simple words~ in conversation.|Mình chọn từ đơn giản~ khi trò chuyện.|I want to sound like myself.|Mình muốn nói đúng chất của mình.
Have you used a new expression recently?|Gần đây bạn dùng cụm mới nào chưa?|I used the phrase catch up~ in a message yesterday.|Mình dùng cụm catch up~ trong tin nhắn hôm qua.|A friend and I were arranging lunch.|Mình và bạn đang hẹn ăn trưa.
What makes a dictionary useful to you?|Từ điển hữu ích với bạn ở điểm nào?|I look for examples~ from everyday speech.|Mình tìm ví dụ~ trong lời nói hằng ngày.|They show me which words go together.|Chúng cho biết từ nào thường đi cùng nhau.

Listening|Nghe|listening to podcasts|nghe podcast|get used to different accents|làm quen với nhiều giọng
What do you listen to on your commute?|Đi làm bạn nghe gì?|I listen to podcasts~ about science.|Mình nghe podcast~ về khoa học.|One episode usually lasts the whole journey.|Một tập thường vừa cả chuyến.
Do you use subtitles when practising listening?|Bạn dùng phụ đề khi luyện nghe không?|I switch them on~ the second time.|Mình bật phụ đề~ ở lần nghe thứ hai.|First I want to see what I can catch.|Lần đầu mình muốn thử nghe được bao nhiêu.
How do you handle fast speech?|Bạn xử lý lời nói nhanh thế nào?|I listen for key words~ rather than every syllable.|Mình nghe từ khóa~ thay vì cố bắt từng âm tiết.|That helps me follow the main idea.|Như vậy mình theo được ý chính.
Do you replay difficult clips?|Bạn nghe lại đoạn khó không?|I replay short sections~ a couple of times.|Mình nghe lại đoạn ngắn~ vài lần.|Then I check the transcript.|Sau đó mình xem lời thoại.
What makes a podcast interesting?|Điều gì khiến podcast thú vị?|I like hosts~ who ask unexpected questions.|Mình thích người dẫn~ đặt câu hỏi bất ngờ.|You can hear the guest thinking.|Nghe được cả lúc khách mời suy nghĩ.
Where do you practise listening?|Bạn luyện nghe ở đâu?|I practise at home~ while cooking.|Mình luyện ở nhà~ khi nấu ăn.|I pause whenever the blender comes on.|Bật máy xay là mình tạm dừng.
Do you take notes while listening?|Bạn ghi chép khi nghe không?|I note down names~ and numbers.|Mình ghi tên~ và con số.|Those are the first things I forget.|Đó là những thứ mình quên đầu tiên.
Which voices are easy to follow?|Giọng nào dễ nghe với bạn?|I like clear speakers~ who vary their pace.|Mình thích người nói rõ~ biết thay đổi tốc độ.|A short pause gives me time to catch up.|Ngắt ngắn cho mình thời gian bắt kịp.
Have you tried listening without headphones?|Bạn thử nghe không dùng tai nghe chưa?|I use speakers~ for interview practice.|Mình dùng loa~ khi luyện phỏng vấn.|It feels closer to a real conversation.|Cảm giác giống hội thoại thật hơn.
How can you tell your listening is improving?|Bạn biết mình nghe tiến bộ thế nào?|I notice small jokes~ I used to miss.|Mình nhận ra những câu đùa nhỏ~ trước đây bỏ lỡ.|I can laugh at the same time as everyone else.|Mình có thể cười cùng lúc với mọi người.

Conversation|Hội thoại|having long conversations|trò chuyện sâu|understand other people better|hiểu người khác hơn
What do you discuss with close friends?|Bạn nói gì với bạn thân?|We talk about plans~ that might never happen.|Bọn mình nói về dự định~ có khi chẳng thành.|We've planned the same road trip for years.|Cả nhóm tính cùng chuyến đi suốt mấy năm.
How do you start a conversation?|Bạn bắt chuyện thế nào?|I mention something nearby~ we can both see.|Mình nhắc đến thứ gần đó~ cả hai cùng thấy.|Even a long queue gives us something to discuss.|Hàng chờ dài cũng thành chuyện để nói.
Do you prefer talking or listening?|Bạn thích nói hay nghe?|I listen first~ in a new group.|Mình nghe trước~ khi vào nhóm mới.|I like getting a feel for people.|Mình thích tìm hiểu tính mọi người trước.
What makes a conversation flow?|Điều gì làm trò chuyện trôi chảy?|I like follow-up questions~ that show real interest.|Mình thích câu hỏi tiếp nối~ thể hiện quan tâm thật.|A small detail can lead somewhere unexpected.|Một chi tiết nhỏ có thể mở ra chuyện bất ngờ.
Can you chat with strangers easily?|Bạn dễ trò chuyện với người lạ không?|It depends where I am~, really.|Còn tùy mình ở đâu~, thật đấy.|On trains I find it surprisingly easy.|Trên tàu mình thấy dễ đến bất ngờ.
How do you end a long conversation?|Bạn kết thúc cuộc trò chuyện dài thế nào?|I mention my next appointment~ a few minutes ahead.|Mình nhắc đến cuộc hẹn sau~ trước vài phút.|That gives us time to wrap things up.|Như vậy đủ thời gian khép lại câu chuyện.
Do you enjoy small talk?|Bạn thích nói chuyện xã giao không?|I enjoy it~ with familiar faces.|Mình thích~ khi gặp người quen.|It's how I got to know my neighbours.|Nhờ thế mình quen hàng xóm.
What's an awkward topic for you?|Chủ đề nào khiến bạn ngại?|I avoid talking about salaries~ with new acquaintances.|Mình tránh nói về lương~ với người mới quen.|It feels a bit personal.|Mình thấy chuyện đó hơi riêng tư.
When did you last have a long chat?|Lần gần nhất bạn nói chuyện lâu là khi nào?|I spoke to a friend~ for two hours last night.|Mình nói chuyện với bạn~ hai tiếng tối qua.|We'd only called to arrange lunch.|Ban đầu chỉ gọi để hẹn ăn trưa.
How do you handle silence?|Khi cả hai im lặng bạn làm gì?|I let it happen~ with close friends.|Mình cứ để tự nhiên~ với bạn thân.|We don't need to fill every pause.|Bọn mình không cần lấp đầy mọi khoảng lặng.

Stories|Kể chuyện|telling stories|kể chuyện|entertain my friends|làm bạn bè vui
Do you enjoy telling stories?|Bạn thích kể chuyện không?|I love telling stories~ about travel mishaps.|Mình thích kể chuyện~ rắc rối khi du lịch.|They're much funnier afterwards.|Sau này kể lại vui hơn nhiều.
Who told you stories growing up?|Hồi bé ai kể chuyện cho bạn?|My grandfather told stories~ after dinner.|Ông kể chuyện~ sau bữa tối.|He gave every character a different voice.|Ông dùng một giọng riêng cho từng nhân vật.
Do you prefer true stories?|Bạn thích chuyện có thật hơn không?|I prefer true stories~ with surprising endings.|Mình thích chuyện thật~ có kết cục bất ngờ.|I like knowing it actually happened.|Mình thích cảm giác biết chuyện đó từng xảy ra.
What stories did you love as a child?|Hồi nhỏ bạn mê truyện gì?|I loved adventure stories~ set at sea.|Mình mê truyện phiêu lưu~ trên biển.|My bed became a ship every night.|Đêm nào giường mình cũng thành tàu.
How do you remember a good story?|Bạn nhớ chuyện hay thế nào?|I picture the main scene~ in my head.|Mình hình dung cảnh chính~ trong đầu.|The details come back from there.|Từ đó các chi tiết trở lại.
Do you ever exaggerate when telling stories?|Kể chuyện bạn có phóng đại không?|I exaggerate a little~ for comic effect.|Mình phóng đại chút~ cho vui.|My friends know when I'm doing it.|Bạn bè biết lúc nào mình nói quá.
What makes a good storyteller?|Người kể chuyện hay cần gì?|Good timing matters~, especially near the end.|Canh đúng nhịp rất quan trọng~, nhất là gần cuối.|A pause can be funnier than a line.|Ngừng một nhịp có khi vui hơn lời thoại.
Do you like listening to family stories?|Bạn thích nghe chuyện gia đình không?|I like hearing about Mum~ as a teenager.|Mình thích nghe chuyện mẹ~ thời thiếu niên.|She was much cheekier than I expected.|Mẹ nghịch hơn mình tưởng nhiều.
Have you written a story?|Bạn từng viết truyện chưa?|I wrote one~ for a school competition.|Mình từng viết~ cho cuộc thi ở trường.|My best friend recognised herself immediately.|Bạn thân nhận ra mình trong truyện ngay.
Would you read stories to children?|Bạn sẽ đọc truyện cho trẻ con chứ?|I'd happily read aloud~ before bedtime.|Mình sẵn lòng đọc to~ trước giờ ngủ.|I'd let them invent the ending.|Mình sẽ để các bé nghĩ ra đoạn kết.

Handwriting|Chữ viết|writing by hand|viết tay|remember key points|nhớ ý chính
Do you still write by hand?|Bạn còn viết tay không?|I handwrite notes~ during meetings.|Mình viết tay ghi chú~ khi họp.|I remember decisions better that way.|Cách đó giúp mình nhớ quyết định lâu hơn.
Is your handwriting neat?|Chữ bạn có đẹp không?|It's fairly neat~ when I slow down.|Chữ mình khá gọn~ khi viết chậm.|In a hurry even I can't read it.|Vội thì chính mình cũng không đọc nổi.
Which pen do you like using?|Bạn thích dùng bút nào?|I like gel pens~ with fine tips.|Mình thích bút gel~ ngòi nhỏ.|They glide across the page.|Viết rất trơn.
Who taught you to write?|Ai dạy bạn viết?|My first teacher did~ at primary school.|Cô giáo đầu tiên dạy mình~ ở tiểu học.|She drew little arrows above the letters.|Cô vẽ mũi tên nhỏ phía trên chữ.
Do you recognise other people's handwriting?|Bạn có nhận ra nét chữ người khác không?|I recognise Dad's writing~ instantly.|Mình nhận ra chữ bố~ ngay lập tức.|His letters lean way to the right.|Chữ bố nghiêng hẳn sang phải.
When did you last write a card?|Bạn viết thiệp lần cuối khi nào?|I wrote one yesterday~ for a colleague.|Hôm qua mình viết thiệp~ cho đồng nghiệp.|She was leaving after ten years.|Chị ấy nghỉ sau mười năm làm việc.
Has typing affected your handwriting?|Gõ phím có ảnh hưởng chữ viết không?|I write more slowly~ than before.|Mình viết chậm hơn~ trước đây.|My hand gets tired after a page.|Viết một trang là tay mỏi.
Do you write shopping lists on paper?|Bạn viết danh sách mua đồ ra giấy không?|I use sticky notes~ on the fridge.|Mình dùng giấy nhớ~ dán tủ lạnh.|Anyone can add something.|Ai cũng thêm món được.
Did you practise handwriting at school?|Hồi đi học bạn luyện chữ không?|We copied poems~ every Friday.|Bọn mình chép thơ~ mỗi thứ sáu.|I concentrated more on spacing than meaning.|Mình chú ý khoảng cách hơn ý thơ.
Would you try calligraphy?|Bạn muốn thử thư pháp không?|I'd love a lesson~ with a brush.|Mình muốn học thử~ bằng bút lông.|Controlling the pressure looks fascinating.|Cách điều khiển lực tay trông cuốn hút.

Public speaking|Thuyết trình|giving presentations|thuyết trình|organise my thoughts|sắp xếp suy nghĩ
Are you comfortable speaking to an audience?|Bạn thoải mái khi nói trước đám đông không?|I'm getting there~ with practice.|Mình đang dần quen~ nhờ luyện tập.|The first minute is still the hardest.|Phút đầu vẫn khó nhất.
When did you last give a presentation?|Lần cuối bạn thuyết trình là khi nào?|I gave one last week~ at work.|Tuần rồi mình thuyết trình~ tại công ty.|I explained a change to our schedule.|Mình giải thích thay đổi lịch làm việc.
How do you prepare a talk?|Bạn chuẩn bị bài nói thế nào?|I sketch an outline~ on a single page.|Mình phác dàn ý~ trên một trang.|I don't trust myself with a long script.|Cầm kịch bản dài mình dễ phụ thuộc.
Do you practise in front of a mirror?|Bạn luyện trước gương không?|I prefer recording myself~ on video.|Mình thích tự ghi lại hơn~ bằng video.|I can spot distracting gestures.|Mình nhận ra cử chỉ gây xao nhãng.
How do you calm your nerves?|Bạn trấn tĩnh thế nào?|I slow my breathing~ before I start.|Mình thở chậm~ trước khi bắt đầu.|Then I look for a friendly face.|Rồi tìm một gương mặt thân thiện.
Do you use slides?|Bạn dùng trang trình chiếu không?|I use pictures~ instead of paragraphs.|Mình dùng hình~ thay đoạn văn.|I want people listening rather than reading.|Mình muốn mọi người nghe hơn là đọc.
What if you forget a point?|Quên một ý bạn làm gì?|I check my notes~ during a pause.|Mình xem ghi chú~ lúc ngừng một nhịp.|A few seconds feels longer to me than to them.|Vài giây với mình dài hơn với người nghe.
Do you welcome questions after a talk?|Bạn thích nhận câu hỏi sau khi nói không?|I enjoy questions~ more than the speech itself.|Mình thích phần hỏi đáp~ hơn cả bài nói.|It turns into a conversation.|Lúc đó thành cuộc trò chuyện.
Who speaks well in your opinion?|Theo bạn ai nói hay?|My team leader does~, particularly under pressure.|Trưởng nhóm mình nói hay~, nhất là khi gặp áp lực.|She explains difficult things in plain language.|Chị ấy giải thích việc khó bằng lời đơn giản.
Would you like to speak at a conference?|Bạn muốn nói ở hội nghị không?|I'd start small~ with a local event.|Mình sẽ bắt đầu từ quy mô nhỏ~ ở sự kiện địa phương.|Ten minutes would be plenty.|Mười phút là đủ.

Advice|Lời khuyên|asking friends for advice|xin bạn bè lời khuyên|weigh up my options|cân nhắc lựa chọn
Who do you ask for advice?|Bạn hỏi ý kiến ai?|I turn to a friend~ I've known since school.|Mình tìm đến một người bạn~ quen từ thời đi học.|He knows when I'm making excuses.|Bạn ấy biết lúc nào mình viện cớ.
Do friends ask you for advice?|Bạn bè có hỏi ý kiến bạn không?|They ask about gadgets~ quite often.|Bạn bè hỏi về đồ công nghệ~ khá thường xuyên.|I'm the unofficial phone expert.|Mình là chuyên gia điện thoại bất đắc dĩ.
What's the best advice you've received?|Lời khuyên hay nhất bạn nhận được là gì?|A teacher suggested sleeping on decisions~ whenever possible.|Thầy khuyên để qua đêm rồi quyết~ khi có thể.|Things look clearer in the morning.|Sáng ra mọi thứ rõ hơn.
Do you always follow advice?|Bạn luôn làm theo lời khuyên không?|I consider it~ before deciding for myself.|Mình cân nhắc~ trước khi tự quyết.|Other people don't always see the whole picture.|Người khác không phải lúc nào cũng hiểu hết.
Would you ask a stranger for advice?|Bạn hỏi người lạ xin lời khuyên không?|I'd ask a local~ about restaurants.|Mình sẽ hỏi người địa phương~ về quán ăn.|That's how I find hidden places.|Nhờ vậy mình tìm được quán khó thấy.
Do you give advice without being asked?|Bạn tự đưa lời khuyên khi chưa được hỏi không?|I try to wait~ until someone asks.|Mình cố đợi~ đến khi được hỏi.|Sometimes people just need to talk.|Đôi khi người ta chỉ cần được nói.
What advice would you give your younger self?|Bạn sẽ nhắn nhủ bản thân hồi nhỏ điều gì?|I'd say worry less~ about small mistakes.|Mình sẽ bảo bớt lo~ về lỗi nhỏ.|Nobody remembers them for long.|Chẳng ai nhớ chúng lâu.
Do you trust advice online?|Bạn tin lời khuyên trên mạng không?|I check who's writing~ before taking it seriously.|Mình xem ai viết~ trước khi tin.|Personal experience can vary a lot.|Trải nghiệm mỗi người có thể rất khác.
When did you last need advice?|Lần gần nhất bạn cần lời khuyên là khi nào?|I needed help yesterday~ choosing a course.|Hôm qua mình cần giúp~ chọn khóa học.|A former student talked me through it.|Một học viên cũ giải thích kỹ cho mình.
Is it easy to advise family members?|Khuyên người nhà dễ không?|I choose my words carefully~ with family.|Mình chọn lời cẩn thận~ với người nhà.|Even good intentions can sound critical.|Dù có ý tốt vẫn dễ nghe như chê.

Weather|Thời tiết|checking the weather forecast|xem dự báo thời tiết|plan my day|lên kế hoạch trong ngày
What's your favourite weather?|Bạn thích thời tiết nào?|I like cool mornings~ with clear skies.|Mình thích sáng mát~ trời trong.|I can walk for miles then.|Lúc ấy đi bộ xa mấy cũng được.
Does rain affect your plans?|Mưa có ảnh hưởng kế hoạch không?|I change my route~ when it pours.|Mình đổi đường~ lúc mưa to.|My usual street floods quickly.|Phố mình hay đi ngập nhanh.
Do you check the forecast?|Bạn xem dự báo không?|I check it~ before doing laundry.|Mình xem~ trước khi giặt đồ.|We dry everything outside.|Nhà mình phơi đồ ngoài trời.
What's summer like where you live?|Mùa hè chỗ bạn thế nào?|It gets humid~ by midmorning.|Trời ẩm~ từ giữa buổi sáng.|Even a short walk leaves me sweaty.|Đi một đoạn ngắn đã đẫm mồ hôi.
Do you enjoy thunderstorms?|Bạn thích giông không?|I enjoy watching lightning~ from indoors.|Mình thích ngắm chớp~ từ trong nhà.|Thunder still makes me jump.|Sấm vẫn khiến mình giật mình.
What do you wear in cold weather?|Trời lạnh bạn mặc gì?|I wear layers~ under a light jacket.|Mình mặc nhiều lớp~ dưới áo khoác nhẹ.|I can peel one off at lunchtime.|Buổi trưa cởi bớt một lớp được.
Does sunshine affect your mood?|Nắng ảnh hưởng tâm trạng không?|I feel more energetic~ on bright days.|Mình thấy nhiều năng lượng hơn~ những ngày nắng.|I get chores done earlier.|Mình làm xong việc nhà sớm hơn.
Have you ever seen snow?|Bạn từng thấy tuyết chưa?|I've only seen it~ in films.|Mình mới thấy tuyết~ trên phim.|I'd love to hear it crunch underfoot.|Mình thích được nghe tuyết lạo xạo dưới chân.
Which season brings the most rain?|Mùa nào mưa nhiều nhất?|Summer brings heavy showers~ almost daily.|Mùa hè có mưa lớn~ gần như hằng ngày.|I keep a raincoat in my bag.|Mình để sẵn áo mưa trong túi.
Would you move somewhere warmer?|Bạn muốn chuyển đến nơi ấm hơn không?|I'd miss winter~ too much.|Mình sẽ nhớ mùa đông~ lắm.|I look forward to wearing jumpers.|Mình mong được mặc áo len.

Parks|Công viên|spending time in parks|dành thời gian ở công viên|take a break from screens|nghỉ nhìn màn hình
Is there a park near you?|Gần nhà bạn có công viên không?|There's a small park~ behind my block.|Có công viên nhỏ~ sau tòa nhà mình.|I can see the gate from home.|Ở nhà mình thấy được cổng.
What do you do in parks?|Bạn làm gì trong công viên?|I read outside~ under a tree.|Mình đọc ngoài trời~ dưới gốc cây.|There's one bench I always look for.|Có một ghế mình luôn tìm.
When do you visit the park?|Khi nào bạn đến công viên?|I go at dawn~ on Saturdays.|Mình đi lúc bình minh~ thứ bảy.|You can hear birds over the traffic.|Tiếng chim còn rõ hơn tiếng xe.
Who uses your local park?|Ai hay đến công viên gần nhà?|Families gather there~ after school.|Các gia đình tụ tập~ sau giờ học.|Children race around on scooters.|Trẻ con đua nhau trượt xe.
What would you add to a park?|Bạn muốn thêm gì vào công viên?|I'd add drinking fountains~ beside the paths.|Mình muốn thêm vòi nước uống~ cạnh lối đi.|Runners would appreciate them.|Người chạy bộ hẳn sẽ thích.
Did you play in parks growing up?|Hồi bé bạn chơi ở công viên không?|I spent hours~ on the swings.|Mình chơi hàng giờ~ trên xích đu.|My brother pushed me higher than I liked.|Anh mình đẩy cao quá mức mình thích.
Do you have picnics in parks?|Bạn dã ngoại ở công viên không?|We take lunch there~ in spring.|Bọn mình mang bữa trưa tới đó~ vào mùa xuân.|Someone always forgets the blanket.|Lúc nào cũng có người quên thảm.
Are dogs allowed in your park?|Công viên chỗ bạn cho chó vào không?|There's a separate area~ for dogs.|Có khu riêng~ cho chó.|I like watching them chase balls.|Mình thích xem chúng đuổi bóng.
Have you seen an event in a park?|Bạn từng xem sự kiện trong công viên chưa?|I saw a concert~ beside the pond.|Mình xem hòa nhạc~ cạnh hồ.|People brought folding chairs.|Mọi người mang ghế gấp.
Do you prefer parks or gardens?|Bạn thích công viên hay vườn?|I prefer parks~ for long walks.|Mình thích công viên~ để đi bộ xa.|There's always a different path to try.|Luôn có đường mới để thử.

Flowers|Hoa|growing flowers|trồng hoa|brighten up my home|làm nhà cửa tươi sáng hơn
Do you like flowers?|Bạn thích hoa không?|I love wildflowers~ along country roads.|Mình mê hoa dại~ ven đường quê.|They brighten up a long drive.|Chúng làm chuyến đi dài tươi vui hơn.
What's your favourite flower?|Bạn thích hoa gì nhất?|I like sunflowers~ for their colour.|Mình thích hướng dương~ vì màu sắc.|One stem can brighten a room.|Một cành cũng làm sáng căn phòng.
Do you keep fresh flowers at home?|Bạn cắm hoa tươi ở nhà không?|I buy a bunch~ every other week.|Mình mua một bó~ hai tuần một lần.|I split it between small jars.|Mình chia ra nhiều lọ nhỏ.
When did you last give someone flowers?|Lần cuối bạn tặng hoa là khi nào?|I gave roses~ to a friend graduating.|Mình tặng hoa hồng~ cho bạn tốt nghiệp.|She carried them through every photo.|Ảnh nào bạn ấy cũng cầm hoa.
Where do you see flowers nearby?|Gần nhà bạn thấy hoa ở đâu?|Our street has flowering trees~ on both sides.|Phố mình có cây ra hoa~ ở cả hai bên.|Petals cover the pavement in spring.|Mùa xuân cánh hoa phủ vỉa hè.
Do you like scented flowers?|Bạn thích hoa thơm không?|I prefer light scents~ like jasmine.|Mình thích hương nhẹ~ như hoa nhài.|Strong perfume can fill the whole flat.|Mùi nồng có thể ngập cả nhà.
Can you arrange flowers?|Bạn biết cắm hoa không?|I manage simple arrangements~ in tall vases.|Mình cắm được kiểu đơn giản~ trong bình cao.|I let the stems fall naturally.|Mình để cành nghiêng tự nhiên.
Are flowers expensive where you live?|Hoa chỗ bạn đắt không?|Prices jump~ around holidays.|Giá tăng mạnh~ dịp lễ.|I buy seasonal flowers to save money.|Mình mua hoa đúng mùa cho rẻ.
Have you grown flowers from seeds?|Bạn từng trồng hoa từ hạt chưa?|I grew daisies~ on a windowsill.|Mình trồng cúc~ trên bậu cửa.|Only three seeds came up.|Chỉ ba hạt nảy mầm.
Would you visit a flower festival?|Bạn muốn đi lễ hội hoa không?|I'd go early~ to beat the crowds.|Mình sẽ đi sớm~ tránh đám đông.|I'd want time to take pictures.|Mình muốn có thời gian chụp ảnh.

Gardening|Làm vườn|growing herbs|trồng rau thơm|add fresh flavours to meals|thêm hương vị tươi mới cho bữa ăn
Do you grow anything at home?|Bạn có trồng gì ở nhà không?|I grow herbs~ in small pots.|Mình trồng rau thơm~ trong chậu nhỏ.|Mint seems happiest there.|Bạc hà có vẻ hợp nhất.
How often do you water plants?|Bạn tưới cây bao lâu một lần?|I check the soil~ each morning.|Mình kiểm tra đất~ mỗi sáng.|Sometimes it's still damp from yesterday.|Có lúc đất vẫn ẩm từ hôm qua.
Who got you interested in gardening?|Ai khiến bạn thích làm vườn?|My neighbour gave me seedlings~ one spring.|Hàng xóm cho mình cây giống~ vào một mùa xuân.|I wanted to keep them alive.|Mình muốn giữ cho chúng sống.
What do you find difficult about gardening?|Làm vườn khó nhất ở đâu?|I struggle with insects~ on my basil.|Mình chật vật với sâu bọ~ trên cây húng.|They find every new leaf.|Lá mới nào chúng cũng tìm ra.
Do you use homegrown ingredients?|Bạn dùng nguyên liệu tự trồng không?|I pick fresh mint~ for salads.|Mình hái bạc hà tươi~ làm salad.|A few leaves change the whole dish.|Vài lá làm món ăn khác hẳn.
Do you enjoy getting your hands dirty?|Bạn ngại tay dính đất không?|I like working with soil~ after a desk job.|Mình thích làm với đất~ sau giờ ngồi bàn giấy.|It's a welcome change of pace.|Đổi nhịp như vậy rất dễ chịu.
What would you grow with more space?|Có thêm đất bạn trồng gì?|I'd grow tomatoes~ along a sunny wall.|Mình trồng cà chua~ dọc bức tường đón nắng.|Fresh tomatoes remind me of summer.|Cà chua tươi gợi mình nhớ hè.
Have you lost a plant?|Bạn từng làm cây chết chưa?|I lost a cactus~ through overwatering.|Mình làm chết xương rồng~ vì tưới quá nhiều.|I was trying too hard.|Mình chăm kỹ quá mức.
Do you visit garden centres?|Bạn ghé cửa hàng cây cảnh không?|I browse them~ at weekends.|Mình đi xem~ vào cuối tuần.|I always come home with another pot.|Lần nào cũng về với thêm một chậu.
What's rewarding about gardening?|Làm vườn vui nhất chỗ nào?|I love seeing new growth~ after weeks of waiting.|Mình thích thấy chồi mới~ sau nhiều tuần chờ.|I send pictures to my neighbour.|Mình gửi ảnh cho hàng xóm.

Animals|Động vật|watching birds|ngắm chim|develop patience|rèn tính kiên nhẫn
Which wild animals do you see locally?|Gần nhà bạn có động vật hoang dã nào?|I see birds~ along the river.|Mình thấy chim~ dọc bờ sông.|I spotted a kingfisher yesterday.|Hôm qua mình thấy chim bói cá.
What animal fascinates you?|Con vật nào làm bạn tò mò?|I'm fascinated by elephants~ and their memory.|Mình bị cuốn hút bởi voi~ và trí nhớ của chúng.|I watch every documentary I find.|Thấy phim tài liệu nào mình cũng xem.
Were you scared of animals as a child?|Hồi bé bạn sợ động vật không?|I was terrified of geese~ on my uncle's farm.|Mình rất sợ ngỗng~ ở trại của chú.|They used to chase me.|Chúng hay đuổi theo mình.
Have you ever seen a whale?|Bạn từng thấy cá voi chưa?|I saw one once~ from a ferry.|Mình thấy một lần~ từ phà.|Everyone rushed to the same side.|Ai cũng ùa sang một phía.
Do you enjoy birdwatching?|Bạn thích ngắm chim không?|I enjoy it~ on quiet mornings.|Mình thích~ vào sáng yên tĩnh.|I recognise a few calls now.|Giờ mình nhận ra vài tiếng hót.
Did you visit zoos as a child?|Hồi nhỏ bạn đi sở thú không?|We went once~ on a school trip.|Bọn mình đi một lần~ trong chuyến tham quan trường.|I spent ages watching the monkeys.|Mình xem khỉ rất lâu.
Do you take pictures of animals?|Bạn chụp ảnh động vật không?|I try to photograph birds~ in flight.|Mình thử chụp chim~ đang bay.|Most shots are just empty sky.|Phần lớn ảnh chỉ có trời trống.
Would you work with animals?|Bạn muốn làm việc với động vật không?|I'd volunteer~ at a rescue centre.|Mình muốn làm tình nguyện~ ở trạm cứu hộ.|I'd happily help prepare food.|Mình sẵn lòng phụ chuẩn bị thức ăn.
Which animals would you like to see in the wild?|Bạn muốn gặp con gì ngoài tự nhiên?|I'd love to see penguins~ by the sea.|Mình muốn thấy chim cánh cụt~ bên biển.|They look so graceful underwater.|Dưới nước chúng trông rất uyển chuyển.
Do animal stories interest you?|Bạn thích chuyện về động vật không?|I like rescue stories~ with happy endings.|Mình thích chuyện cứu hộ~ kết thúc có hậu.|My favourite part is the release.|Mình thích nhất lúc thả chúng về tự nhiên.

Pets|Thú cưng|looking after pets|chăm thú cưng|become more responsible|sống có trách nhiệm hơn
Do you have a pet?|Bạn nuôi thú cưng không?|I have a cat~ called Pepper.|Mình có con mèo~ tên Pepper.|She thinks she owns the sofa.|Nó tưởng ghế dài là của nó.
What was your first pet?|Thú cưng đầu tiên của bạn là gì?|I had a goldfish~ as a child.|Mình nuôi cá vàng~ hồi nhỏ.|I named it after my teacher.|Mình đặt tên theo cô giáo.
Are you more of a cat or dog person?|Bạn thích mèo hay chó hơn?|I'm a cat person~ these days.|Mình thích mèo hơn~ dạo này.|I like their independent streak.|Mình thích tính tự lập của chúng.
What do you enjoy about having a pet?|Nuôi thú cưng vui ở đâu?|I like the company~ when I'm working alone.|Mình thích có bạn~ lúc làm việc một mình.|A quiet purr makes the room feel warmer.|Tiếng gừ nhẹ khiến phòng ấm áp hơn.
Who feeds your pet?|Ai cho thú cưng ăn?|I handle breakfast~ before work.|Mình lo bữa sáng~ trước giờ làm.|She reminds me at six sharp.|Đúng sáu giờ nó nhắc mình.
Have you ever looked after a friend's pet?|Bạn từng trông thú cưng giúp bạn chưa?|I minded a rabbit~ for a week.|Mình trông thỏ~ một tuần.|I hadn't realised how much hay it ate.|Mình không ngờ nó ăn nhiều cỏ khô thế.
Is keeping a pet expensive?|Nuôi thú cưng tốn không?|The bills add up~, especially vet visits.|Cộng lại khá tốn~, nhất là tiền thú y.|I set money aside each month.|Mình để riêng tiền mỗi tháng.
Does your pet have a funny habit?|Thú cưng có thói quen vui nào không?|She steals socks~ from the laundry.|Nó tha tất~ từ giỏ đồ giặt.|I find them under my bed.|Mình tìm thấy dưới gầm giường.
What happens to your pet when you travel?|Bạn đi xa thì thú cưng thế nào?|My sister takes over~ while I'm away.|Chị mình chăm thay~ lúc mình đi vắng.|She sends me photos every evening.|Chị gửi ảnh mỗi tối.
Would you get another pet?|Bạn muốn nuôi thêm con nữa không?|One is enough~ for this flat.|Một con là đủ~ với căn hộ này.|Pepper isn't keen on sharing.|Pepper không thích chia sẻ lắm.

Beaches|Bãi biển|walking along the beach|đi dạo bờ biển|forget about work|quên công việc
How often do you go to the beach?|Bạn đi biển thường xuyên không?|I go once a year~ with friends.|Mình đi mỗi năm một lần~ với bạn.|We rent a place near the water.|Bọn mình thuê chỗ gần biển.
What do you do at the seaside?|Ra biển bạn làm gì?|I walk barefoot~ along the shore.|Mình đi chân trần~ dọc bờ biển.|I like feeling the sand cool down.|Mình thích cảm giác cát mát dần.
Do you swim in the sea?|Bạn bơi ngoài biển không?|I swim a little~ near the shore.|Mình bơi một chút~ gần bờ.|I prefer floating to swimming laps.|Mình thích thả nổi hơn bơi vòng.
When is the beach most beautiful?|Biển đẹp nhất lúc nào?|I love sunrise~ over the water.|Mình thích bình minh~ trên mặt biển.|Fishing boats appear as tiny silhouettes.|Thuyền cá hiện lên thành bóng nhỏ.
What do you pack for the beach?|Đi biển bạn mang gì?|I pack a towel~ and a paperback.|Mình mang khăn~ và sách bìa mềm.|I always get sand between the pages.|Lần nào cát cũng lọt vào trang sách.
Do you enjoy crowded beaches?|Bạn thích biển đông người không?|I prefer quiet bays~ away from hotels.|Mình thích vịnh vắng~ xa khách sạn.|I want to hear the waves.|Mình muốn nghe sóng.
What did you do on the beach as a child?|Hồi nhỏ ra biển bạn làm gì?|I built sandcastles~ with deep walls.|Mình xây lâu đài cát~ có tường dày.|The tide always won.|Thủy triều lúc nào cũng thắng.
Do you eat seafood on holiday?|Đi nghỉ bạn ăn hải sản không?|I order grilled fish~ by the beach.|Mình gọi cá nướng~ bên bờ biển.|A squeeze of lime is all it needs.|Chỉ cần vắt chút chanh là đủ.
Would you live near a beach?|Bạn muốn sống gần biển không?|I'd love that~ for a year.|Mình rất thích thử~ trong một năm.|I wonder if I'd still notice the view.|Mình tự hỏi rồi có còn để ý cảnh đẹp không.
Which beach memory stands out?|Bạn nhớ kỷ niệm nào ở biển?|I remember flying a kite~ with Dad.|Mình nhớ thả diều~ cùng bố.|The wind nearly lifted me off my feet.|Gió suýt nhấc bổng mình lên.

Mountains|Núi|hiking in the mountains|đi bộ đường núi|challenge myself|thử thách bản thân
Do you like mountain holidays?|Bạn thích nghỉ trên núi không?|I love mountain air~ after a week in town.|Mình thích không khí núi rừng~ sau một tuần ở phố.|I sleep well up there.|Lên đó mình ngủ ngon.
How often do you hike?|Bạn đi bộ đường núi thường xuyên không?|I hike occasionally~ in the dry season.|Mình thi thoảng đi~ vào mùa khô.|I avoid muddy trails.|Mình tránh đường bùn.
What do you enjoy about climbing uphill?|Bạn thích gì khi leo dốc?|I like the gradual change~ in scenery.|Mình thích sự thay đổi dần~ của cảnh vật.|You turn a corner and a valley appears.|Qua khúc quanh là cả thung lũng hiện ra.
Who would you hike with?|Bạn muốn leo núi cùng ai?|I'd go with friends~ who walk slowly.|Mình sẽ đi với bạn~ có tốc độ đi chậm.|I stop for photographs constantly.|Mình dừng chụp ảnh liên tục.
Have you stayed in the mountains?|Bạn từng ở trên núi chưa?|I stayed in a cabin~ above a village.|Mình ở nhà gỗ~ phía trên một ngôi làng.|The clouds were below us at breakfast.|Ăn sáng mà mây ở dưới chân.
What's the hardest part of a hike?|Đi núi khó nhất đoạn nào?|I find descents harder~ than climbs.|Mình thấy xuống khó hơn~ lên.|My knees start complaining halfway down.|Xuống nửa đường là đầu gối bắt đầu mỏi.
Do you prefer mountains or beaches?|Bạn thích núi hay biển?|I'd choose mountains~ in summer.|Mình chọn núi~ vào mùa hè.|I enjoy needing a jacket in July.|Mình thích cảm giác tháng bảy vẫn cần áo khoác.
What do you photograph in the mountains?|Trên núi bạn chụp gì?|I photograph paths~ disappearing into mist.|Mình chụp đường mòn~ khuất trong sương.|They make me curious about what's ahead.|Chúng khiến mình tò mò phía trước có gì.
Would you try camping in the hills?|Bạn muốn cắm trại trên đồi không?|I'd try one night~ with experienced campers.|Mình muốn thử một đêm~ cùng người có kinh nghiệm.|I'd love to wake up above the clouds.|Mình muốn thức giấc trên mây.
Do you have a favourite mountain view?|Bạn thích khung cảnh núi nào?|I remember terraced fields~ turning gold.|Mình nhớ ruộng bậc thang~ chuyển vàng.|We arrived just before harvest.|Bọn mình đến ngay trước mùa gặt.

Recycling|Tái chế|reusing old things|tái sử dụng đồ cũ|cut down on waste|giảm rác thải
What do you recycle at home?|Ở nhà bạn tái chế gì?|I separate paper~ and plastic bottles.|Mình phân loại giấy~ và chai nhựa.|We keep two boxes by the door.|Nhà mình để hai hộp cạnh cửa.
Do you reuse glass jars?|Bạn dùng lại lọ thủy tinh không?|I keep jars~ for spices.|Mình giữ lọ~ đựng gia vị.|I label the lids so I can see them from above.|Mình dán nhãn trên nắp để nhìn từ trên.
How do you avoid plastic bags?|Bạn tránh túi nhựa thế nào?|I carry a cloth bag~ in my backpack.|Mình mang túi vải~ trong ba lô.|It folds down to almost nothing.|Gập lại nhỏ xíu.
Who taught you to reuse things?|Ai dạy bạn tái sử dụng đồ?|Mum showed me~ by example.|Mẹ dạy mình~ qua việc mẹ làm.|Old shirts became cleaning cloths.|Áo cũ biến thành giẻ lau.
Do you repair broken items?|Bạn sửa đồ hỏng không?|I repair clothes~ when I can.|Mình vá quần áo~ khi có thể.|A new zip saved my favourite coat.|Thay khóa kéo cứu được áo khoác mình thích.
Where do you take old books?|Bạn mang sách cũ đi đâu?|I donate them~ to a community shelf.|Mình tặng sách~ cho kệ sách cộng đồng.|I sometimes pick one up too.|Đôi khi mình cũng lấy một cuốn.
Do you recycle at work?|Chỗ làm bạn có phân loại rác không?|We collect cardboard~ near the lift.|Nhóm mình gom bìa cứng~ gần thang máy.|Deliveries leave us with piles of it.|Hàng giao đến để lại từng đống.
How do you reduce food waste?|Bạn giảm lãng phí thức ăn thế nào?|I freeze leftovers~ in small portions.|Mình cấp đông đồ thừa~ theo phần nhỏ.|They make easy lunches later.|Sau này có bữa trưa tiện lợi.
Have you made something from waste?|Bạn từng làm đồ từ phế liệu chưa?|I made a planter~ from a tin.|Mình làm chậu cây~ từ hộp thiếc.|It's holding my basil now.|Giờ mình trồng húng trong đó.
What would make recycling easier for you?|Điều gì giúp bạn tái chế dễ hơn?|I'd like clearer labels~ on bins.|Mình muốn nhãn rõ hơn~ trên thùng.|I often hesitate over packaging.|Mình hay phân vân khi bỏ bao bì.

Sky|Bầu trời|looking at the stars|ngắm sao|put things in perspective|nhìn mọi việc bình tâm hơn
Do you ever watch the stars?|Bạn có ngắm sao không?|I watch them~ outside the city.|Mình ngắm sao~ khi ra ngoại thành.|Streetlights hide most of them at home.|Ở nhà đèn đường che gần hết.
What colour is the sky today?|Hôm nay trời màu gì?|It's pale blue~ with thin clouds.|Trời xanh nhạt~ có mây mỏng.|It looks like a watercolour.|Trông như tranh màu nước.
Do you prefer sunrise or sunset?|Bạn thích bình minh hay hoàng hôn?|Sunset suits me~ much better.|Hoàng hôn hợp mình~ hơn nhiều.|I'm rarely awake for sunrise.|Mình hiếm khi dậy kịp bình minh.
Have you seen a shooting star?|Bạn gặp sao băng chưa?|I saw one~ while camping.|Mình thấy một lần~ lúc cắm trại.|My friends missed it by seconds.|Bạn mình chậm vài giây nên lỡ.
Can you recognise constellations?|Bạn nhận ra chòm sao không?|I recognise a few~ in winter.|Mình nhận ra vài chòm~ vào mùa đông.|I use an app for the rest.|Còn lại mình dùng ứng dụng.
Where do you look at the moon?|Bạn ngắm trăng ở đâu?|I go upstairs~ to the roof.|Mình lên tầng trên~ ra sân thượng.|Nothing blocks the view there.|Ở đó không bị che khuất.
Did you imagine shapes in clouds as a child?|Hồi nhỏ bạn tưởng tượng hình trong mây không?|I spotted animals~ in the clouds.|Mình nhìn ra hình thú~ trong mây.|My sister always saw faces instead.|Chị mình lúc nào cũng thấy khuôn mặt.
Do you photograph sunsets?|Bạn chụp hoàng hôn không?|I try sometimes~ from my balcony.|Thỉnh thoảng mình thử~ từ ban công.|The colours never come out quite right.|Màu lên ảnh chẳng chuẩn hẳn.
Would you visit an observatory?|Bạn muốn tới đài thiên văn không?|I'd love to visit one~ on a clear night.|Mình rất muốn đến~ vào đêm quang.|I want to see Saturn through a telescope.|Mình muốn nhìn sao Thổ qua kính.
What sky do you remember most clearly?|Bạn nhớ rõ nhất bầu trời nào?|I remember a purple sky~ after heavy rain.|Mình nhớ bầu trời tím~ sau trận mưa lớn.|Even the puddles looked purple.|Đến vũng nước cũng ánh tím.

Happiness|Hạnh phúc|noticing small joys|để ý niềm vui nhỏ|appreciate ordinary days|trân trọng ngày bình thường
What makes you happy on an ordinary day?|Ngày thường điều gì làm bạn vui?|I love a quiet breakfast~ with nowhere to rush off to.|Mình thích bữa sáng yên tĩnh~ không phải vội đi đâu.|Even my coffee tastes better.|Cà phê cũng ngon hơn.
When did you last feel really happy?|Lần gần nhất bạn rất vui là khi nào?|I saw an old friend~ unexpectedly yesterday.|Mình gặp bạn cũ~ bất ngờ hôm qua.|We picked up right where we left off.|Bọn mình nói chuyện tự nhiên như chưa hề xa cách.
Who cheers you up?|Ai giúp bạn vui lên?|My sister knows how~ to make me laugh.|Chị mình biết cách~ làm mình cười.|She sends ridiculous pictures of her dog.|Chị gửi ảnh chú chó trông buồn cười.
Do you enjoy making people happy?|Bạn thích làm người khác vui không?|I love surprising people~ with small treats.|Mình thích tạo bất ngờ~ bằng quà nhỏ.|I remember their favourite snacks.|Mình nhớ món ăn vặt họ thích.
What made you happy as a child?|Hồi bé điều gì khiến bạn vui?|I loved rainy afternoons~ with my cousins.|Mình thích chiều mưa~ cùng anh em họ.|We built tents out of blankets.|Bọn mình dựng lều bằng chăn.
Does shopping make you happy?|Mua sắm khiến bạn vui không?|It depends what I buy~, really.|Còn tùy mình mua gì~, thật đấy.|A new book gives me something to look forward to.|Sách mới cho mình điều để mong chờ.
How do you share good news?|Bạn chia sẻ tin vui thế nào?|I call home~ straight away.|Mình gọi về nhà~ ngay lập tức.|I want to hear the reaction.|Mình muốn nghe phản ứng.
Where do you feel happiest?|Bạn vui nhất ở đâu?|I feel happiest outdoors~ near water.|Mình vui nhất ở ngoài trời~ gần mặt nước.|I can sit by a lake for hours.|Mình ngồi bên hồ hàng giờ được.
What's something you're looking forward to?|Bạn đang mong chờ điều gì?|I'm looking forward to Friday~ and a family dinner.|Mình mong tới thứ sáu~ và bữa tối gia đình.|Everyone's finally free.|Cuối cùng mọi người đều rảnh.
Has your idea of happiness changed?|Quan niệm hạnh phúc của bạn thay đổi chưa?|I value time more~ than I used to.|Mình quý thời gian hơn~ trước đây.|An empty afternoon feels like a gift.|Một chiều rảnh như món quà.

Quiet time|Sự tĩnh lặng|spending time alone|dành thời gian một mình|sort out my thoughts|sắp xếp suy nghĩ
Do you enjoy spending time alone?|Bạn thích ở một mình không?|I need time alone~ most days.|Mình cần thời gian riêng~ hầu hết các ngày.|It helps me sort out my thoughts.|Nó giúp mình sắp xếp suy nghĩ.
Where do you go for peace and quiet?|Bạn tìm yên tĩnh ở đâu?|I head to the library~ upstairs.|Mình tới thư viện~ ở tầng trên.|There's a corner hardly anyone uses.|Có góc ít người ngồi.
What do you do when you're alone?|Khi ở một mình bạn làm gì?|I play music~ without worrying about mistakes.|Mình chơi nhạc~ mà chẳng lo sai.|I can repeat one bar all evening.|Mình có thể tập một ô nhịp cả tối.
Is your home quiet?|Nhà bạn yên tĩnh không?|It's peaceful~ early in the morning.|Nhà yên tĩnh~ vào sáng sớm.|Then the traffic starts.|Sau đó xe cộ bắt đầu đông.
Do you need silence to concentrate?|Bạn cần im lặng để tập trung không?|I need quiet~ for difficult reading.|Mình cần yên tĩnh~ khi đọc tài liệu khó.|A conversation nearby pulls me right out of it.|Có người nói gần là mình mất tập trung ngay.
Do you ever eat out alone?|Bạn đi ăn ngoài một mình không?|I have lunch alone~ quite regularly.|Mình ăn trưa một mình~ khá thường xuyên.|I can choose whatever I fancy.|Mình được chọn món tùy thích.
How do you feel after a busy party?|Sau tiệc đông người bạn thấy sao?|I feel drained~ even after a great night.|Mình thấy cạn sức~ dù vừa có tối rất vui.|I usually walk home to unwind.|Mình thường đi bộ về cho thư giãn.
Can you relax without your phone?|Bạn thư giãn được khi không có điện thoại không?|I relax more easily~ without it.|Mình thư giãn dễ hơn~ khi không có điện thoại.|I stop expecting another message.|Mình thôi chờ tin nhắn mới.
Did you enjoy playing alone as a child?|Hồi nhỏ bạn thích chơi một mình không?|I could entertain myself~ for hours.|Mình tự chơi được~ hàng giờ.|I made entire towns from cardboard.|Mình làm cả thị trấn bằng bìa.
Would you like a completely silent room?|Bạn thích căn phòng im phăng phắc không?|I'd miss everyday sounds~ like birds outside.|Mình sẽ nhớ âm thanh đời thường~ như tiếng chim ngoài cửa.|Complete silence feels strange.|Im lặng tuyệt đối khá lạ.

Humour|Hài hước|sharing jokes|kể chuyện cười|break the ice|phá tan sự ngại ngùng
What makes you laugh?|Điều gì làm bạn cười?|I love dry humour~, especially at work.|Mình thích kiểu hài tỉnh bơ~, nhất là lúc làm việc.|It takes me a second to catch the joke.|Mất một nhịp mình mới hiểu chuyện cười.
Are you good at telling jokes?|Bạn kể chuyện cười giỏi không?|I'm terrible at it~ in person.|Mình kể dở lắm~ khi gặp trực tiếp.|I laugh before the punchline.|Chưa đến đoạn chốt đã cười.
Who is the funniest person you know?|Người hài nhất bạn biết là ai?|My uncle wins~ hands down.|Chú mình đứng đầu~ không cần bàn.|He can imitate everyone in the family.|Chú bắt chước được cả nhà.
When did you last laugh out loud?|Lần cuối bạn cười thành tiếng là khi nào?|I laughed this morning~ on the train.|Mình cười sáng nay~ trên tàu.|A friend's voice message caught me off guard.|Tin thoại của bạn khiến mình bất ngờ.
Do you watch comedy shows?|Bạn có xem chương trình hài không?|I watch short sketches~ after dinner.|Mình xem tiểu phẩm~ sau bữa tối.|I send the best ones to my brother.|Đoạn hay nhất mình gửi cho anh trai.
Can you laugh at yourself?|Bạn có thể tự cười mình không?|I usually can~ once the embarrassment wears off.|Thường mình làm được~ khi hết ngượng.|My mistakes make good stories later.|Lỗi của mình về sau thành chuyện hay.
Do you enjoy practical jokes?|Bạn thích trò chơi khăm không?|I avoid pranks~ that embarrass people.|Mình tránh trò đùa~ làm người khác bẽ mặt.|I want everyone laughing together.|Mình muốn mọi người cùng cười.
Did you joke around at school?|Hồi đi học bạn hay đùa không?|I passed funny notes~ to my best friend.|Mình chuyền giấy ghi chuyện vui~ cho bạn thân.|We got caught giggling once.|Có lần hai đứa bị bắt gặp cười khúc khích.
Does humour help at work?|Sự hài hước có ích lúc làm không?|It breaks the tension~ during long meetings.|Nó giảm căng thẳng~ khi họp lâu.|A well-timed joke gets people talking again.|Đùa đúng lúc giúp mọi người trò chuyện lại.
Do you find jokes easy to understand in English?|Bạn dễ hiểu chuyện cười tiếng Anh không?|I understand some~ but wordplay is tricky.|Mình hiểu một số~ nhưng chơi chữ khá khó.|Sometimes I get it hours later.|Đôi khi vài giờ sau mình mới hiểu.

Patience|Kiên nhẫn|doing puzzles|giải đố|stay calm under pressure|bình tĩnh khi chịu áp lực
Are you a patient person?|Bạn có kiên nhẫn không?|I'm fairly patient~ with people.|Mình khá kiên nhẫn~ với mọi người.|Slow computers are a different matter.|Máy tính chậm lại là chuyện khác.
What tests your patience?|Việc gì thử thách kiên nhẫn của bạn?|I hate waiting~ without knowing why.|Mình ghét chờ~ mà không biết lý do.|Even a rough estimate helps.|Có giờ dự kiến cũng đỡ.
What do you do in a queue?|Lúc xếp hàng bạn làm gì?|I review vocabulary~ on my phone.|Mình ôn từ~ trên điện thoại.|I can get through five cards easily.|Mình dễ dàng ôn được năm thẻ.
Were you impatient as a child?|Hồi bé bạn nóng vội không?|I hated waiting~ for birthdays.|Mình ghét chờ~ đến sinh nhật.|I counted the days on a calendar.|Mình đếm từng ngày trên lịch.
Which hobby requires patience?|Sở thích nào cần kiên nhẫn?|Learning music takes time~, especially at first.|Học nhạc mất thời gian~, nhất là lúc đầu.|Progress can mean getting two notes right.|Tiến bộ đôi khi chỉ là chơi đúng hai nốt.
Can you wait for a late friend?|Bạn đợi được bạn đến muộn không?|I don't mind~ if they let me know.|Mình không ngại~ nếu họ báo trước.|I can always order a drink.|Mình có thể gọi nước trước.
Who taught you patience?|Ai dạy bạn kiên nhẫn?|My grandfather did~ through gardening.|Ông dạy mình~ qua việc làm vườn.|You can't hurry a seed along.|Không thể giục hạt nảy mầm.
Are you patient when teaching others?|Khi dạy người khác bạn kiên nhẫn không?|I try to be~, particularly with beginners.|Mình cố gắng~, nhất là với người mới.|I remember how often I needed help.|Mình nhớ trước đây cần giúp nhiều thế nào.
Have you become more patient?|Bạn kiên nhẫn hơn chưa?|I've improved~ over the years.|Mình tiến bộ rồi~ qua nhiều năm.|I no longer switch queues every minute.|Mình không còn đổi hàng đợi liên tục.
Is there anything worth waiting for?|Có gì đáng chờ không?|Good bread is~ worth the wait.|Bánh mì ngon~ đáng để chờ.|I queue for a warm loaf on Sundays.|Chủ nhật mình xếp hàng mua bánh nóng.

Memories|Kỷ niệm|sharing old memories|ôn lại kỷ niệm|feel closer to friends|thấy gần gũi với bạn hơn
Do you have a good memory?|Bạn có trí nhớ tốt không?|I remember faces~ better than names.|Mình nhớ mặt~ giỏi hơn tên.|I recognise people years later.|Nhiều năm sau mình vẫn nhận ra người quen.
What's your earliest memory?|Ký ức sớm nhất của bạn là gì?|I remember a red gate~ outside my grandparents' house.|Mình nhớ cánh cổng đỏ~ ngoài nhà ông bà.|I can still hear it squeak.|Mình vẫn nhớ tiếng cổng kêu.
What smells bring back memories?|Mùi gì gợi bạn nhớ kỷ niệm?|Fresh bread reminds me of school~ mornings.|Bánh mì mới nướng gợi mình nhớ thời đi học~ vào buổi sáng.|We passed a bakery every day.|Ngày nào bọn mình cũng đi qua tiệm bánh.
Do you keep old photographs?|Bạn giữ ảnh cũ không?|I keep them~ in a biscuit tin.|Mình giữ ảnh~ trong hộp bánh.|I write names on the back.|Mình ghi tên phía sau.
How do you remember important dates?|Bạn nhớ ngày quan trọng thế nào?|I use calendar reminders~ for birthdays.|Mình dùng lịch nhắc~ sinh nhật.|I set them a week early.|Mình đặt trước một tuần.
What do you often forget?|Bạn hay quên gì?|I misplace my keys~ almost daily.|Mình để lạc chìa khóa~ gần như mỗi ngày.|I finally bought a hook for them.|Cuối cùng mình mua móc treo.
Do you enjoy school reunions?|Bạn thích họp lớp không?|I love reunions~ with my old classmates.|Mình thích họp mặt~ với bạn học cũ.|We remember completely different versions of events.|Mỗi người nhớ một phiên bản khác hẳn.
Can music bring back a memory?|Âm nhạc có gợi nhớ kỷ niệm không?|One song takes me back~ to graduation day.|Có bài hát đưa mình trở về~ ngày tốt nghiệp.|We played it on repeat that afternoon.|Chiều đó cả nhóm bật đi bật lại.
What's your favourite holiday memory?|Kỷ niệm đi nghỉ bạn thích nhất là gì?|I remember a boat ride~ at dawn.|Mình nhớ chuyến đi thuyền~ lúc bình minh.|We had the whole lake to ourselves.|Cả hồ chỉ có bọn mình.
Would you like to remember dreams better?|Bạn muốn nhớ giấc mơ rõ hơn không?|I'd love to remember more~ of the funny ones.|Mình muốn nhớ nhiều hơn~ những giấc mơ vui.|They'd make great stories.|Kể lại chắc hay lắm.

Challenges|Thử thách|trying new things|thử những điều mới|step outside my comfort zone|bước ra khỏi vùng an toàn
Do you enjoy a challenge?|Bạn thích thử thách không?|I like a challenge~ I can break into steps.|Mình thích thử thách~ có thể chia nhỏ.|A clear first step makes all the difference.|Biết bước đầu tiên giúp ích rất nhiều.
What have you tried recently?|Gần đây bạn thử gì mới?|I tried climbing~ at an indoor gym.|Mình thử leo núi~ ở phòng tập trong nhà.|Getting down was harder than going up.|Xuống khó hơn lên.
What was hard about your first job?|Việc đầu tiên có gì khó?|I struggled to ask for help~ at first.|Mình ngại nhờ giúp đỡ~ lúc đầu.|I thought I had to know everything.|Mình tưởng phải biết mọi thứ.
How do you react to setbacks?|Gặp trở ngại bạn phản ứng sao?|I take a walk~ before trying again.|Mình đi dạo~ trước khi thử lại.|I spot mistakes more easily afterwards.|Sau đó mình dễ nhận ra lỗi hơn.
Who encourages you to try new things?|Ai khuyến khích bạn thử điều mới?|My best friend does~ by joining me.|Bạn thân động viên mình~ bằng cách làm cùng.|It's easier being beginners together.|Cùng làm người mới thì dễ hơn.
What skill took patience to learn?|Bạn phải kiên nhẫn học kỹ năng gì?|Swimming took months~ for me.|Học bơi mất nhiều tháng~ với mình.|I kept forgetting when to breathe.|Mình cứ quên lúc nào phải thở.
Do you like competing with others?|Bạn thích thi đấu với người khác không?|I prefer beating my own record~ when running.|Mình thích phá kỷ lục bản thân~ khi chạy.|Someone faster always turns up.|Lúc nào cũng xuất hiện người nhanh hơn.
Have you ever given up a hobby?|Bạn từng bỏ sở thích nào chưa?|I gave up knitting~ after one scarf.|Mình bỏ đan len~ sau một chiếc khăn.|It got wider with every row.|Cứ thêm một hàng khăn lại rộng ra.
What challenge would you take on next?|Bạn muốn thử thách gì tiếp?|I'd enter a race~ for beginners.|Mình muốn đăng ký cuộc đua~ cho người mới.|Finishing would be enough.|Về đích là đủ rồi.
How do you celebrate overcoming a difficulty?|Bạn ăn mừng vượt khó thế nào?|I treat myself~ to a meal out.|Mình tự thưởng~ một bữa ở quán.|I invite whoever helped me.|Mình mời người đã giúp mình.

Goals|Mục tiêu|setting small goals|đặt mục tiêu nhỏ|stay motivated|giữ động lực
Do you set yourself goals?|Bạn có đặt mục tiêu không?|I set small goals~ each week.|Mình đặt mục tiêu nhỏ~ mỗi tuần.|I like knowing what to do next.|Mình thích biết việc tiếp theo.
What's your current goal?|Mục tiêu hiện tại là gì?|I'm learning to swim~ a full kilometre.|Mình tập bơi~ trọn một cây số.|I'm halfway there now.|Giờ mình được nửa đường rồi.
Do you write your goals down?|Bạn viết mục tiêu ra không?|I keep a list~ on my desk.|Mình giữ danh sách~ trên bàn.|Seeing it daily keeps me honest.|Nhìn mỗi ngày giúp mình tự giác.
How do you measure progress?|Bạn đo tiến bộ thế nào?|I compare recordings~ a month apart.|Mình so bản thu~ cách nhau một tháng.|Daily changes are hard to hear.|Thay đổi từng ngày khó nghe ra.
Who knows about your goals?|Ai biết mục tiêu của bạn?|I tell one friend~ I trust.|Mình kể một người bạn~ mình tin tưởng.|She checks in without putting pressure on me.|Bạn ấy hỏi thăm mà không gây áp lực.
Do you make New Year's resolutions?|Bạn đặt mục tiêu năm mới không?|I choose one habit~ to focus on.|Mình chọn một thói quen~ để tập trung.|Last year it was reading before bed.|Năm ngoái là đọc trước khi ngủ.
What goal have you achieved recently?|Gần đây bạn đạt mục tiêu nào?|I finished a course~ I'd been putting off.|Mình hoàn thành khóa học~ từng trì hoãn mãi.|The certificate is still on my fridge.|Chứng chỉ vẫn dán trên tủ lạnh.
Do deadlines motivate you?|Hạn chót có thúc đẩy bạn không?|Deadlines help~ when they're realistic.|Hạn chót có ích~ nếu thực tế.|A little pressure gets me started.|Chút áp lực giúp mình bắt đầu.
What happens if you miss a target?|Không đạt mục tiêu bạn làm gì?|I adjust the plan~ for next week.|Mình điều chỉnh kế hoạch~ cho tuần sau.|Usually I've tried to do too much.|Thường là mình tham quá nhiều việc.
What's a long-term ambition of yours?|Bạn có ước mơ dài hạn nào?|I'd love to teach~ a class of my own.|Mình muốn đứng lớp~ do mình phụ trách.|I'm starting by helping a few friends.|Mình bắt đầu bằng giúp vài người bạn.

Relaxation|Thư giãn|doing breathing exercises|tập thở|settle my nerves|trấn tĩnh
How do you relax after a busy day?|Bạn thư giãn sau ngày bận thế nào?|I take a shower~ and change into soft clothes.|Mình tắm~ rồi thay đồ thoải mái.|That marks the end of work for me.|Với mình thế là hết giờ làm.
Where can you really unwind?|Ở đâu bạn thật sự thư giãn?|I relax by water~, especially rivers.|Mình thư giãn bên mặt nước~, nhất là sông.|Watching boats is oddly calming.|Nhìn thuyền qua lại khiến mình dịu lòng.
Do you find cooking relaxing?|Bạn thấy nấu ăn thư giãn không?|I enjoy cooking~ without a deadline.|Mình thích nấu ăn~ khi không bị giục.|Having guests on the way changes everything.|Khách sắp tới thì lại khác.
What music helps you relax?|Nhạc gì giúp bạn thư giãn?|I put on jazz~ at low volume.|Mình bật jazz~ âm lượng nhỏ.|It fills the silence without distracting me.|Nhạc lấp khoảng lặng mà không làm mất tập trung.
How do you relax before a test?|Trước thi bạn thư giãn thế nào?|I breathe slowly~ for a minute.|Mình thở chậm~ trong một phút.|I try to drop my shoulders too.|Mình cũng cố thả lỏng vai.
Do you find it easy to switch off?|Bạn có dễ thư giãn không?|I need a transition~ after work.|Mình cần khoảng chuyển tiếp~ sau giờ làm.|Walking home usually does the trick.|Đi bộ về thường có tác dụng.
Who do you feel relaxed around?|Bên ai bạn thấy thoải mái?|I relax around old friends~ from school.|Mình thoải mái bên bạn cũ~ thời đi học.|We can sit together without talking.|Bọn mình ngồi cùng mà không cần nói.
What do you avoid when resting?|Khi nghỉ bạn tránh gì?|I avoid checking emails~ after dinner.|Mình tránh xem email~ sau bữa tối.|One message can restart my working day.|Một tin nhắn cũng đủ khiến mình quay lại làm.
Have you tried meditation?|Bạn từng thiền chưa?|I've tried short sessions~ in the morning.|Mình thử thiền ngắn~ vào buổi sáng.|My mind wanders more than I expected.|Tâm trí mình lang thang nhiều hơn mình tưởng.
Is your weekend usually relaxing?|Cuối tuần bạn thường thư thả không?|I keep one afternoon free~ on purpose.|Mình để trống một buổi chiều~ có chủ đích.|It's nice having nothing to tick off.|Không có việc phải đánh dấu hoàn thành thật dễ chịu.

Ideas|Ý tưởng|jotting down ideas|ghi nhanh ý tưởng|hold on to useful thoughts|giữ lại ý hay
When do good ideas come to you?|Khi nào bạn nảy ra ý hay?|I get ideas~ while walking.|Mình nảy ý tưởng~ lúc đi bộ.|Something clicks when I stop trying so hard.|Bớt cố quá thì tự nhiên nghĩ ra.
Where do you save ideas?|Bạn lưu ý tưởng ở đâu?|I use a notes app~ on my phone.|Mình dùng ứng dụng ghi chú~ trên điện thoại.|There's a folder called maybe later.|Có thư mục tên là để sau tính.
Do you share ideas early?|Bạn chia sẻ ý tưởng sớm không?|I share rough ideas~ with one colleague.|Mình chia sẻ ý sơ bộ~ cùng một đồng nghiệp.|She asks questions I hadn't considered.|Chị ấy hỏi những điều mình chưa nghĩ đến.
What inspires you at work?|Điều gì truyền cảm hứng khi làm việc?|I notice small frustrations~ people mention.|Mình để ý bất tiện nhỏ~ mọi người nhắc đến.|They often point to something worth fixing.|Thường chúng gợi ra điều đáng sửa.
How do you choose between ideas?|Bạn chọn giữa các ý tưởng thế nào?|I try the simplest one~ first.|Mình thử ý đơn giản nhất~ trước.|A quick test tells me a lot.|Thử nhanh cho mình biết nhiều điều.
Have you ever forgotten a good idea?|Bạn từng quên ý hay chưa?|I forgot one~ in the shower.|Mình từng quên một ý~ lúc tắm.|All I remembered was how clever it seemed.|Mình chỉ nhớ lúc đó thấy nó hay lắm.
Do you like brainstorming in groups?|Bạn thích lên ý tưởng nhóm không?|I prefer thinking alone~ before meeting up.|Mình thích tự nghĩ~ trước khi gặp nhóm.|It gives quieter people a chance.|Như vậy người trầm tính cũng có cơ hội.
How do you explain an idea?|Bạn giải thích ý tưởng thế nào?|I start with an example~ from daily life.|Mình bắt đầu bằng ví dụ~ từ đời thường.|People ask better questions afterwards.|Sau đó mọi người đặt câu hỏi sát hơn.
Do you return to old ideas?|Bạn có xem lại ý tưởng cũ không?|I reread my notes~ every few weeks.|Mình đọc lại ghi chú~ vài tuần một lần.|Two unrelated ideas sometimes fit together.|Đôi khi hai ý chẳng liên quan lại khớp nhau.
What was your last creative idea?|Ý sáng tạo gần nhất là gì?|I designed a game~ for a family trip.|Mình nghĩ ra trò chơi~ cho chuyến đi gia đình.|Everyone had to photograph something blue.|Ai cũng phải chụp thứ gì đó màu xanh.

Gratitude|Lòng biết ơn|writing thank-you notes|viết lời cảm ơn|show my appreciation|thể hiện lòng biết ơn
How do you usually thank someone?|Bạn thường cảm ơn thế nào?|I thank them in person~ if possible.|Mình cảm ơn trực tiếp~ nếu có thể.|I mention exactly what helped.|Mình nói rõ họ đã giúp điều gì.
Who have you thanked recently?|Gần đây bạn cảm ơn ai?|I thanked a neighbour~ for collecting a parcel.|Mình cảm ơn hàng xóm~ vì nhận hộ bưu kiện.|It saved me a trip across town.|Mình đỡ phải đi qua cả thành phố.
Do you write thank-you notes?|Bạn viết lời cảm ơn không?|I write cards~ for special occasions.|Mình viết thiệp~ vào dịp đặc biệt.|A handwritten line feels more personal.|Dòng chữ viết tay có vẻ chân tình hơn.
What are you grateful for today?|Hôm nay bạn biết ơn điều gì?|I'm grateful for a quiet morning~ at home.|Mình biết ơn buổi sáng yên tĩnh~ ở nhà.|I had time to eat slowly.|Mình có thời gian ăn thong thả.
Did your parents teach you to say thank you?|Bố mẹ dạy bạn cảm ơn chứ?|They reminded me~ after every visit.|Bố mẹ nhắc mình~ sau mỗi lần đến chơi.|I had to thank the host before leaving.|Trước khi về mình phải cảm ơn chủ nhà.
How do you feel when someone thanks you?|Được cảm ơn bạn thấy sao?|I feel appreciated~ even for tiny things.|Mình thấy được trân trọng~ ngay cả việc nhỏ.|It makes me want to help again.|Thế là mình lại muốn giúp.
Have you thanked a former teacher?|Bạn từng cảm ơn thầy cô cũ chưa?|I emailed a teacher~ after graduating.|Mình gửi thư cho thầy~ sau tốt nghiệp.|He remembered my first essay.|Thầy vẫn nhớ bài luận đầu của mình.
Do you give gifts to say thanks?|Bạn tặng quà cảm ơn không?|I bring snacks~ to share.|Mình mang đồ ăn nhẹ~ để chia nhau.|It feels less formal than a present.|Như vậy đỡ trang trọng hơn tặng quà.
Is it easy to express gratitude?|Bạn dễ bày tỏ lòng biết ơn không?|I find writing easier~ for emotional things.|Mình thấy viết dễ hơn~ với chuyện nhiều cảm xúc.|I can take time over the words.|Mình có thể từ từ chọn lời.
What small kindness do you remember?|Bạn nhớ việc tốt nhỏ nào?|Someone lent me an umbrella~ outside a station.|Có người cho mình mượn ô~ bên ngoài nhà ga.|I still think about that on rainy days.|Ngày mưa mình vẫn nhớ chuyện đó.

Free time|Thời gian rảnh|picking up new hobbies|thử sở thích mới|keep life interesting|làm cuộc sống thú vị
What do you enjoy doing in your free time?|Lúc rảnh bạn thích làm gì?|I play music~ with a couple of friends.|Mình chơi nhạc~ cùng vài người bạn.|We meet whenever our schedules line up.|Lịch khớp thì bọn mình gặp nhau.
Which hobby would you recommend to a friend?|Bạn gợi ý sở thích nào cho bạn bè?|I'd recommend cooking~ something you already love.|Mình gợi ý nấu ăn~ bắt đầu với món mình thích.|You get to eat the results.|Thành quả làm ra ăn được luôn.
How much free time do you have?|Bạn có bao nhiêu thời gian rảnh?|I get an hour~ most evenings.|Mình rảnh một tiếng~ hầu hết các tối.|I try to keep it free of work.|Mình cố không để việc làm chen vào.
Do you plan your spare time?|Bạn lên lịch thời gian rảnh không?|I keep it flexible~ during the week.|Mình để linh hoạt~ trong tuần.|I never know how tired I'll be.|Mình chẳng biết trước sẽ mệt cỡ nào.
What did you enjoy after school?|Tan trường bạn thích làm gì?|I rode my bike~ with the neighbours.|Mình đạp xe~ cùng mấy bạn hàng xóm.|We had to be back by dark.|Trời tối là phải về.
Do you prefer indoor hobbies?|Bạn thích sở thích trong nhà hơn không?|I stay indoors~ in the heat.|Mình ở trong nhà~ khi trời nóng.|Cooler days tempt me outside.|Ngày mát lại muốn ra ngoài.
What hobby takes up most of your time?|Sở thích nào chiếm nhiều thời gian nhất?|Reading takes up most evenings~ at the moment.|Đọc sách chiếm gần hết buổi tối~ dạo này.|I'm hooked on a series.|Mình mê một bộ truyện.
How do you spend an unexpected day off?|Bất ngờ được nghỉ bạn làm gì?|I head out~ without a plan.|Mình ra ngoài~ chẳng lên kế hoạch.|I usually end up in a bookshop.|Thường cuối cùng lại vào hiệu sách.
Have you dropped any hobbies?|Bạn đã bỏ sở thích nào chưa?|I stopped painting~ when I moved house.|Mình ngừng vẽ~ khi chuyển nhà.|I still haven't unpacked my brushes.|Mình vẫn chưa lấy cọ ra khỏi thùng.
What hobby would you like to share with others?|Bạn muốn cùng mọi người làm gì lúc rảnh?|I'd start a cooking group~ with friends.|Mình muốn lập nhóm nấu ăn~ cùng bạn.|We could each teach one dish.|Mỗi người có thể dạy một món.

Helping others|Giúp đỡ|helping other people|giúp người khác|feel useful|cảm thấy có ích
When do you offer to help someone?|Khi nào bạn đề nghị giúp người khác?|I offer help~ when someone looks lost.|Mình đề nghị giúp~ khi thấy ai có vẻ lạc đường.|I've been in that position myself.|Mình từng ở trong hoàn cảnh ấy.
How do you help friends?|Bạn giúp bạn bè thế nào?|I help with technology~, usually phones.|Mình giúp việc công nghệ~, thường là điện thoại.|I show them how to fix it next time.|Mình chỉ cách lần sau tự sửa.
Who helped you recently?|Gần đây ai giúp bạn?|A colleague helped me~ check a report.|Đồng nghiệp giúp mình~ soát báo cáo.|She spotted a date I'd got wrong.|Chị ấy phát hiện ngày mình ghi sai.
Are you comfortable asking for help?|Bạn thoải mái khi nhờ giúp không?|I'm getting better at it~ with practice.|Mình dần quen hơn~ nhờ tập nhờ người khác.|I used to waste hours trying alone.|Trước mình hay mất hàng giờ tự xoay xở.
Have you helped a stranger recently?|Gần đây bạn giúp người lạ chưa?|I carried a suitcase~ up some stairs yesterday.|Mình xách hộ va li~ lên cầu thang hôm qua.|The lift was out of order.|Thang máy bị hỏng.
Do you like helping children study?|Bạn thích giúp trẻ học không?|I enjoy explaining maths~ with everyday examples.|Mình thích giải thích toán~ bằng ví dụ đời thường.|Sharing a pizza makes fractions easier.|Chia bánh pizza giúp hiểu phân số hơn.
What help do you appreciate most?|Bạn trân trọng sự giúp đỡ nào nhất?|I appreciate practical help~ when I'm busy.|Mình quý sự giúp đỡ thiết thực~ lúc bận.|Someone bringing lunch can make my day.|Có người mang cơm trưa tới là vui cả ngày.
When did you first help around the house?|Bạn bắt đầu phụ việc nhà lúc nào?|I started young~ by watering plants.|Mình bắt đầu từ nhỏ~ bằng việc tưới cây.|I had my own little watering can.|Mình có bình tưới nhỏ riêng.
Can you say no to a favour?|Bạn từ chối giúp người khác được không?|I say no~ if I can't follow through.|Mình từ chối~ nếu không làm đến nơi được.|I'd hate to let someone down later.|Mình ngại làm người ta thất vọng về sau.
How do you help a new colleague?|Bạn giúp đồng nghiệp mới thế nào?|I invite them to lunch~ on their first day.|Mình mời họ ăn trưa~ ngay ngày đầu.|It's easier to ask questions over a meal.|Vừa ăn vừa hỏi chuyện dễ hơn.

Festivals|Lễ hội|attending local festivals|đi lễ hội địa phương|learn about traditions|tìm hiểu truyền thống
Which festival do you look forward to?|Bạn mong lễ hội nào?|I look forward to the new year~ with my family.|Mình mong dịp năm mới~ cùng gia đình.|Everyone comes home for a few days.|Mọi người về nhà vài ngày.
How do you prepare for festivals?|Bạn chuẩn bị lễ hội thế nào?|We clean the house~ from top to bottom.|Cả nhà dọn dẹp~ từ trên xuống dưới.|I usually get the windows.|Mình thường được giao lau cửa.
What festival food do you like?|Bạn thích món lễ hội nào?|I love sticky rice cakes~ made at home.|Mình thích bánh nếp~ nhà làm.|Wrapping them takes the whole afternoon.|Gói bánh mất cả buổi chiều.
Do you dress up for celebrations?|Bạn có ăn diện dịp lễ không?|I wear something new~ on the first day.|Mình mặc đồ mới~ ngày đầu tiên.|It's a tradition I still enjoy.|Mình vẫn thích truyền thống ấy.
Did you enjoy festivals more as a child?|Hồi bé bạn thích lễ hội hơn không?|I was more excited~ as a child.|Mình háo hức hơn~ hồi nhỏ.|I counted down to the lantern parade.|Mình đếm ngược đến đêm rước đèn.
Do visitors join your local festivals?|Du khách tham gia lễ hội chỗ bạn không?|Visitors come along~ for the street performances.|Du khách đến xem~ các tiết mục đường phố.|Some end up dancing too.|Có người còn nhảy cùng.
What sounds remind you of festivals?|Âm thanh nào gợi bạn nhớ lễ hội?|I think of drums~ in the street.|Mình nghĩ đến tiếng trống~ ngoài phố.|I used to run outside to watch.|Hồi bé mình hay chạy ra xem.
Do you watch fireworks?|Bạn có xem pháo hoa không?|I watch from home~ on the roof.|Mình xem ở nhà~ trên sân thượng.|I avoid the traffic afterwards.|Thế là tránh cảnh tắc đường sau đó.
Have you attended a festival abroad?|Bạn từng dự lễ hội nước ngoài chưa?|I visited a food festival~ while travelling.|Mình từng dự hội ẩm thực~ khi đi du lịch.|I learnt to make dumplings there.|Mình học gói há cảo ở đó.
What would you show a visitor during a festival?|Dịp lễ bạn sẽ giới thiệu gì với khách?|I'd take them shopping~ at the flower market.|Mình sẽ đưa họ đi mua sắm~ ở chợ hoa.|The colours are incredible before sunrise.|Trước bình minh màu sắc đẹp lạ thường.

Museums|Bảo tàng|visiting museums|đi bảo tàng|bring history to life|cảm nhận lịch sử sống động
What museums appeal to you?|Bạn thích bảo tàng nào?|I like history museums~ about everyday life.|Mình thích bảo tàng lịch sử~ về đời sống thường ngày.|Old kitchens interest me more than crowns.|Bếp xưa khiến mình tò mò hơn vương miện.
How often do you visit museums?|Bạn đi bảo tàng thường không?|I visit a few~ every year.|Mình thăm vài nơi~ mỗi năm.|Most visits happen on holiday.|Đa số là khi đi nghỉ.
Do you prefer guided tours?|Bạn thích có hướng dẫn viên không?|I prefer exploring alone~ at my own pace.|Mình thích tự khám phá~ theo nhịp riêng.|I linger over things other people skip.|Mình ngắm lâu những thứ người khác lướt qua.
What exhibit do you remember best?|Bạn nhớ hiện vật nào nhất?|I remember a suitcase~ full of wartime letters.|Mình nhớ chiếc va li~ đầy thư thời chiến.|The handwriting made it feel personal.|Nét chữ khiến câu chuyện gần gũi.
Did your school organise museum visits?|Trường bạn có tổ chức đi bảo tàng không?|We visited a science museum~ every year.|Bọn mình thăm bảo tàng khoa học~ mỗi năm.|We raced to the hands-on exhibits.|Cả lớp chạy đến khu trải nghiệm.
Do you read exhibit labels?|Bạn đọc nhãn hiện vật không?|I read short descriptions~ before looking closer.|Mình đọc chú thích ngắn~ trước khi xem kỹ.|Dates alone don't stick with me.|Chỉ có ngày tháng thì mình không nhớ.
Do you use museum audio guides?|Bạn dùng thuyết minh tự động không?|I use them~ in large museums.|Mình dùng~ ở bảo tàng lớn.|I can skip sections that don't interest me.|Mình bỏ qua phần không hứng thú được.
How long do you spend in a museum?|Bạn ở bảo tàng bao lâu?|I allow two hours~ including a break.|Mình dành hai tiếng~ tính cả nghỉ.|After that my feet start to ache.|Sau đó chân bắt đầu mỏi.
Would you revisit a museum?|Bạn có quay lại bảo tàng cũ không?|I go back~ for temporary exhibitions.|Mình quay lại~ xem triển lãm ngắn hạn.|There's usually something new to discover.|Thường có điều mới để khám phá.
What would you put in a museum?|Bạn sẽ đưa gì vào bảo tàng?|I'd display old phones~ in working order.|Mình trưng bày điện thoại cũ~ còn hoạt động.|Children could try typing with buttons.|Trẻ em có thể thử nhắn bằng nút bấm.

Sports|Thể thao|playing team sports|chơi thể thao đồng đội|work towards a common goal|hướng tới mục tiêu chung
Do you prefer team sports?|Bạn thích thể thao đồng đội hơn không?|I enjoy team sports~ more than solo training.|Mình thích môn đồng đội~ hơn tập một mình.|I turn up even when I'm tired.|Dù mệt mình vẫn có mặt.
Which sport do you play most?|Bạn chơi môn gì nhiều nhất?|I play badminton~ twice a week.|Mình chơi cầu lông~ hai buổi mỗi tuần.|We book the same court every time.|Lần nào bọn mình cũng đặt sân cũ.
Do you watch sports live?|Bạn đi xem thể thao trực tiếp không?|I watch football~ at the local stadium.|Mình xem bóng đá~ ở sân địa phương.|The noise is half the experience.|Âm thanh là nửa cái hay.
What sport did you try at school?|Bạn thử môn nào ở trường?|I tried volleyball~ in secondary school.|Mình thử bóng chuyền~ hồi cấp hai.|My serves usually hit the net.|Mình giao bóng toàn trúng lưới.
Do you follow a particular team?|Bạn theo dõi đội nào không?|I follow my hometown team~ through every season.|Mình theo đội quê nhà~ qua từng mùa.|Dad took me to my first match.|Bố dẫn mình đi xem trận đầu.
What equipment do you use?|Bạn dùng dụng cụ thể thao nào?|I use a light racket~ with a thick grip.|Mình dùng vợt nhẹ~ tay cầm dày.|My old one kept slipping.|Cây cũ cứ tuột tay.
Do you enjoy coaching beginners?|Bạn thích hướng dẫn người mới không?|I enjoy showing friends~ the basics.|Mình thích chỉ bạn bè~ những động tác cơ bản.|We start with a gentle rally.|Bọn mình bắt đầu bằng đánh qua lại nhẹ.
Have you ever won a competition?|Bạn từng thắng giải chưa?|I won a doubles match~ at a company event.|Mình thắng trận đôi~ ở hội thao công ty.|My partner did most of the work.|Bạn đánh cùng gánh gần hết.
Which sport looks difficult to you?|Môn nào trông khó với bạn?|Gymnastics looks incredibly hard~, especially the rings.|Thể dục dụng cụ có vẻ cực khó~, nhất là vòng treo.|I can't imagine holding myself that still.|Mình không tưởng tượng nổi giữ người yên như thế.
What sport would you try with friends?|Bạn sẽ thử môn gì với bạn bè?|I'd try rowing~ on the lake.|Mình muốn thử chèo thuyền~ trên hồ.|Getting everyone in sync would be fun.|Tập cho cả nhóm cùng nhịp sẽ vui.

Money|Tiền bạc|tracking my spending|theo dõi chi tiêu|stick to a budget|chi tiêu đúng ngân sách
How do you keep track of your spending?|Bạn theo dõi chi tiêu thế nào?|I write things down~ in a simple spreadsheet.|Mình ghi lại~ trong bảng tính đơn giản.|Small purchases add up surprisingly fast.|Các món nhỏ cộng lại nhanh bất ngờ.
Do you prefer cash or cards?|Bạn thích tiền mặt hay thẻ?|I carry cash~ for market stalls.|Mình mang tiền mặt~ để đi chợ.|I pay by card everywhere else.|Nơi khác mình trả thẻ.
What did you spend pocket money on?|Bạn tiêu tiền tiêu vặt vào gì?|I bought comics~ after school.|Mình mua truyện tranh~ sau giờ học.|My friends and I swapped them.|Mình và bạn đổi truyện cho nhau.
Are you saving up for anything?|Bạn đang tiết kiệm mua gì không?|I'm saving for a trip~ next spring.|Mình dành tiền cho chuyến đi~ xuân tới.|I've started packing lunch for work.|Mình bắt đầu mang cơm đi làm.
Do you compare prices in shops?|Bạn có so giá trong cửa hàng không?|I compare prices~ on bigger purchases.|Mình so giá~ khi mua món lớn.|I once saved enough to cover delivery.|Có lần mình tiết kiệm đủ tiền giao hàng.
What do you enjoy spending money on?|Bạn thích tiêu tiền vào gì?|I enjoy buying experiences~ like concert tickets.|Mình thích chi cho trải nghiệm~ như vé hòa nhạc.|I remember nights out longer than new clothes.|Mình nhớ buổi đi chơi lâu hơn quần áo mới.
Who taught you about saving?|Ai dạy bạn tiết kiệm?|Mum gave me a jar~ for spare coins.|Mẹ cho mình chiếc lọ~ đựng tiền lẻ.|Watching it fill up was satisfying.|Nhìn lọ đầy dần rất thích.
Have you ever lost your wallet?|Bạn từng mất ví chưa?|I left it behind~ in a café once.|Mình từng bỏ quên ví~ ở một quán cà phê.|The owner kept it safe for me.|Chủ quán giữ giúp mình.
Are you good at sticking to a budget?|Bạn có giỏi giữ ngân sách không?|I usually manage~ until a birthday comes up.|Mình thường làm được~ cho tới dịp sinh nhật.|I tend to overspend on gifts.|Mình hay chi quá tay cho quà.
Do you talk about money with friends?|Bạn nói chuyện tiền bạc với bạn bè không?|We discuss costs~ when planning holidays.|Bọn mình bàn chi phí~ khi lên kế hoạch nghỉ.|We want everyone to feel comfortable joining in.|Cả nhóm muốn ai cũng thoải mái tham gia.

Volunteering|Tình nguyện|doing voluntary work|làm tình nguyện|meet like-minded people|gặp người cùng chí hướng
Have you ever done voluntary work?|Bạn từng làm tình nguyện chưa?|I helped out~ at a local book fair.|Mình từng phụ việc~ ở hội sách địa phương.|I ran a stall for children's books.|Mình phụ trách quầy sách thiếu nhi.
How did you find out about volunteering?|Bạn biết hoạt động tình nguyện qua đâu?|A friend invited me~ to a clean-up.|Bạn rủ mình~ đi dọn vệ sinh.|I went along out of curiosity.|Mình đi cùng vì tò mò.
Do you volunteer regularly?|Bạn làm tình nguyện đều không?|I help occasionally~ on free weekends.|Mình thi thoảng giúp~ vào cuối tuần rảnh.|My schedule changes quite a bit.|Lịch mình thay đổi khá nhiều.
Who do you volunteer with?|Bạn làm tình nguyện cùng ai?|I join a local group~ of neighbours.|Mình tham gia nhóm địa phương~ gồm những người hàng xóm.|It's how I met people on my street.|Nhờ đó mình quen mọi người trên phố.
What did you learn from volunteering?|Bạn học gì qua tình nguyện?|I learnt to give directions~ more clearly.|Mình học cách chỉ dẫn~ rõ ràng hơn.|A queue forms quickly when people are confused.|Mọi người bối rối là hàng chờ dài ra ngay.
What do you find rewarding about helping out?|Điều gì khiến bạn vui khi góp sức?|I like seeing results~ by the end of the day.|Mình thích thấy kết quả~ ngay cuối ngày.|A clean stretch of riverbank feels like progress.|Bờ sông sạch một đoạn đã thấy có tiến triển.
Was volunteering part of school life?|Thời đi học bạn có làm tình nguyện không?|We collected books~ for a village school.|Bọn mình quyên góp sách~ cho trường làng.|I wrote notes inside the covers.|Mình viết lời nhắn trong bìa.
What skills could you offer as a volunteer?|Bạn có thể góp kỹ năng gì khi tình nguyện?|I could teach computer skills~ to older people.|Mình có thể dạy tin học~ cho người lớn tuổi.|I'd start with video calls.|Mình sẽ bắt đầu với gọi video.
Would you volunteer abroad?|Bạn muốn tình nguyện ở nước ngoài không?|I'd consider it~ with the right language skills.|Mình sẽ cân nhắc~ nếu đủ ngoại ngữ.|I'd want to understand local needs first.|Mình muốn hiểu nhu cầu địa phương trước.
How would you encourage a friend to volunteer?|Bạn sẽ khuyến khích bạn mình tham gia thế nào?|I'd invite them along~ for one afternoon.|Mình sẽ rủ họ đi cùng~ một buổi chiều.|They could try it without making a big commitment.|Họ có thể thử mà không phải cam kết nhiều.

Relationships|Các mối quan hệ|listening to people I care about|lắng nghe người thân yêu|understand what they need|hiểu nhu cầu của họ
What do you value in a close relationship?|Bạn coi trọng gì trong một mối quan hệ thân thiết?|I value honesty~, even when it's uncomfortable.|Mình coi trọng sự thành thật~, cả khi khó nói.|I'd rather hear a difficult truth from someone I trust.|Mình muốn nghe sự thật khó nói từ người mình tin.
Do you like spending all your free time with others?|Bạn thích dành hết thời gian rảnh với người khác không?|I need some time to myself~ each day.|Mình cần chút thời gian riêng~ mỗi ngày.|I'm better company once I've had a chance to recharge.|Nghỉ ngơi xong thì mình ở bên người khác cũng vui hơn.
How do you show someone you care?|Bạn thể hiện sự quan tâm thế nào?|I remember small details~ people mention in passing.|Mình nhớ chi tiết nhỏ~ mọi người vô tình nhắc đến.|I might check how an interview went.|Mình có thể hỏi buổi phỏng vấn diễn ra thế nào.
What makes you trust someone?|Điều gì khiến bạn tin một người?|I notice whether they keep promises~, even little ones.|Mình để ý họ có giữ lời không~, kể cả chuyện nhỏ.|Turning up when you said you would means a lot.|Có mặt đúng hẹn có ý nghĩa lớn.
Do you share hobbies with close friends?|Bạn có chung sở thích với bạn thân không?|We share a few~, like playing music.|Bọn mình có vài sở thích chung~, như chơi nhạc.|I enjoy hearing about things they do without me too.|Mình cũng thích nghe họ kể việc họ tự làm.
How do you handle disagreements?|Bạn giải quyết bất đồng thế nào?|I ask questions~ before defending my view.|Mình hỏi thêm~ trước khi bảo vệ quan điểm.|Sometimes we've understood the same words differently.|Có khi cùng một câu mà hai người hiểu khác.
Are you good at listening to people?|Bạn giỏi lắng nghe không?|I'm improving~ with practice.|Mình đang tiến bộ~ nhờ tập luyện.|I used to jump in with solutions too quickly.|Trước đây mình hay vội đưa giải pháp.
How do you stay close to someone far away?|Bạn giữ gắn bó với người ở xa thế nào?|We exchange little updates~ throughout the week.|Bọn mình kể nhau chuyện nhỏ~ suốt tuần.|Even a photo of lunch can start a conversation.|Đến ảnh bữa trưa cũng mở đầu được câu chuyện.
Do you make friends easily as an adult?|Lớn rồi bạn dễ kết bạn không?|It takes me longer~ than it did at school.|Mình mất nhiều thời gian hơn~ hồi đi học.|Seeing someone regularly helps.|Gặp nhau đều đặn thì dễ hơn.
Has your idea of friendship changed?|Quan niệm tình bạn của bạn thay đổi chưa?|I worry less~ about how often we meet.|Mình bớt bận tâm~ về tần suất gặp nhau.|Some friends feel close even after months apart.|Có người xa mấy tháng vẫn thân thiết.

Reading for pleasure|Đọc để suy ngẫm|reading about philosophy|đọc về triết học|question my assumptions|xem lại điều mình mặc định
What subjects do you like reading about?|Bạn thích đọc về chủ đề gì?|I enjoy philosophy~, particularly everyday questions.|Mình thích triết học~, nhất là những câu hỏi đời thường.|I like books that make me rethink a habit.|Mình thích sách khiến mình xét lại một thói quen.
Has a book ever changed how you think?|Có cuốn sách nào thay đổi cách bạn suy nghĩ không?|A book on listening did~ a few years ago.|Một cuốn về lắng nghe từng làm vậy~ vài năm trước.|I started leaving longer pauses in conversations.|Mình bắt đầu ngừng lâu hơn trong lúc trò chuyện.
Do you prefer essays or novels?|Bạn thích tiểu luận hay tiểu thuyết?|I prefer short essays~ during the week.|Mình thích tiểu luận ngắn~ các ngày trong tuần.|I can finish one before bedtime.|Mình đọc xong một bài trước khi ngủ.
Do you underline passages?|Bạn gạch chân khi đọc không?|I mark sentences~ I disagree with.|Mình đánh dấu câu~ mình không đồng tình.|They're often the most interesting ones to revisit.|Đó thường là những câu thú vị nhất khi đọc lại.
Do you talk about books with friends?|Bạn bàn về sách với bạn bè không?|I swap recommendations~ with one close friend.|Mình trao đổi gợi ý sách~ với một bạn thân.|We rarely agree on the ending.|Bọn mình hiếm khi cùng ý về kết thúc.
How do you handle a difficult book?|Gặp sách khó bạn làm gì?|I read slowly~ a few pages at a time.|Mình đọc chậm~ mỗi lần vài trang.|I try to explain each idea in my own words.|Mình cố diễn đạt từng ý bằng lời mình.
Do you go back to favourite books?|Bạn đọc lại sách yêu thích không?|I reread one book~ every winter.|Mình đọc lại một cuốn~ mỗi mùa đông.|Different lines stand out each time.|Mỗi lần lại chú ý những câu khác.
What do you look for in an author?|Bạn tìm điều gì ở tác giả?|I like clear writing~ about complicated things.|Mình thích lối viết rõ ràng~ về điều phức tạp.|A good example stays with me longer than a definition.|Ví dụ hay đọng lại lâu hơn định nghĩa.
Do you ever read poetry?|Bạn có đọc thơ không?|I read poems~ on the train.|Mình đọc thơ~ trên tàu.|A few lines can change my mood.|Vài dòng cũng thay đổi tâm trạng mình.
What would you like to read next?|Bạn muốn đọc gì tiếp?|I'd like a biography~ of a musician.|Mình muốn đọc tiểu sử~ của nhạc sĩ.|I'm curious about their daily routine.|Mình tò mò về nếp sinh hoạt của họ.

Balance|Cân bằng|keeping work and leisure separate|tách công việc và nghỉ ngơi|protect my free time|bảo vệ thời gian riêng
How do you switch off after work?|Bạn thư giãn sau giờ làm thế nào?|I change clothes~ and go for a walk.|Mình thay quần áo~ rồi đi dạo.|By the time I'm back my head feels clearer.|Về đến nhà đầu óc mình nhẹ hơn.
Do you check work messages at home?|Bạn xem tin công việc ở nhà không?|I mute notifications~ after dinner.|Mình tắt thông báo~ sau bữa tối.|People can call if it's urgent.|Gấp thì mọi người gọi được.
What do you do when work gets busy?|Khi công việc bận bạn làm gì?|I protect my lunch break~ as much as possible.|Mình giữ giờ nghỉ trưa~ tối đa có thể.|Skipping it makes the afternoon harder.|Bỏ nghỉ thì buổi chiều vất vả hơn.
Can you make time for hobbies?|Bạn thu xếp thời gian cho sở thích được không?|I set aside twenty minutes~ most evenings.|Mình dành hai mươi phút~ hầu hết các tối.|That's enough to practise a piece of music.|Thế là đủ tập một bản nhạc.
Do you like working from home?|Bạn thích làm việc tại nhà không?|I like the flexibility~ of working from home.|Mình thích sự linh hoạt~ khi làm tại nhà.|I have to remind myself to stop though.|Nhưng mình phải tự nhắc dừng.
How do you separate work and rest at home?|Ở nhà bạn tách việc và nghỉ thế nào?|I put my laptop away~ when I'm done.|Mình cất laptop~ khi xong việc.|My desk becomes a dining table again.|Bàn làm việc lại thành bàn ăn.
Do you ever turn down extra work?|Bạn có từ chối làm thêm không?|I turn it down~ if I've made plans.|Mình từ chối~ nếu đã có hẹn.|I don't like cancelling on friends.|Mình không thích hủy hẹn với bạn.
When do you spend time with family?|Bạn dành thời gian với gia đình khi nào?|We eat together~ most evenings.|Cả nhà ăn cùng nhau~ hầu hết các tối.|That hour is important to me.|Một tiếng đó rất quan trọng với mình.
What helps you notice you need rest?|Dấu hiệu nào cho bạn biết cần nghỉ?|I start rereading things~ without taking them in.|Mình bắt đầu đọc đi đọc lại~ mà không hiểu gì.|That's usually when I step away.|Thường lúc đó mình rời bàn.
What would you change about your routine?|Bạn muốn thay đổi gì trong nếp sinh hoạt?|I'd start work earlier~ and finish by four.|Mình sẽ làm sớm hơn~ và xong trước bốn giờ.|I'd love an hour of daylight to myself.|Mình muốn có một tiếng ban ngày riêng cho mình.`
      .split("\n\n")
      .map((block, i) => {
        const [heading, ...lines] = block.split("\n");
        const [name, vi, act, av, gain, gv] = heading.split("|");
        const [q, qv] = lines[0].split("|");
        return { i, group: Math.floor(i / 10), name, vi, act, av, gain, gv, q, qv, lines };
      });
  const coaches = [
    [
      /\bused to [a-z]/i,
      "A2-10",
      "Kể nếp cũ rồi nói điều gì đã thay đổi.",
      "used to + động từ nguyên mẫu",
      "Phân biệt be used to doing (đã quen) và used to do (đã từng).",
    ],
    [
      /\b(?:I've|we've|I've never|I've always|I haven't) (?:ever |never |already |just )?(?:been|done|seen|had|made|got|taken|slept|lost|\w+ed)\b/i,
      "A2-16",
      "Liên hệ trải nghiệm trước đây với hiện tại.",
      "have + phân từ quá khứ",
      "Khi nêu mốc đã kết thúc như last week, chuyển sang quá khứ đơn.",
    ],
    [
      /\b(?:I'd rather|would rather)\b/i,
      "B1-54",
      "Chọn một phương án và nói điểm khiến bạn thích nó.",
      "would rather + động từ",
      "Sau rather dùng động từ nguyên mẫu không có to.",
    ],
    [
      /\bI'd (?:love|like) to\b/i,
      "A2-44",
      "Nêu mong muốn rồi thêm một lý do riêng.",
      "I'd like to · mình muốn",
      "Sau would like to dùng động từ nguyên mẫu.",
    ],
    [
      /\b(?:usually|sometimes|often|rarely|always|hardly ever|every day|every week)\b/i,
      "A2-30",
      "Thử thay tần suất bằng lịch thật của bạn.",
      "hardly ever · hầu như không bao giờ",
      "Đặt usually trước động từ thường, sau động từ be.",
    ],
    [
      /\b(?:yesterday|ago|last (?:week|year|month|night|summer|sunday|saturday)|went|took|spent|gave|met|was|were|bought|grew|learnt|came)\b/i,
      "A2-03",
      "Chọn một kỷ niệm thật và kể một chi tiết dễ hình dung.",
      "the other day · hôm nọ",
      "Khi mở đầu bằng I went, giữ thì quá khứ cho các sự kiện cùng mốc.",
    ],
    [
      /\b(?:there's|there is)\b/i,
      "A1-26",
      "Mô tả một chi tiết về nơi chốn trước khi nói cảm nhận.",
      "There's · có một …",
      "Dùng there are khi giới thiệu nhiều đồ vật.",
    ],
    [
      /\bcan(?:'t)?\b/i,
      "A1-30",
      "Nêu điều bạn làm được rồi cho một ví dụ cụ thể.",
      "can + động từ nguyên mẫu",
      "Không thêm to hoặc đuôi s sau can.",
    ],
    [
      /\b(?:I would|I'd) (?!been|had|already|never|always|seen)/i,
      "B1-19",
      "Thử thêm điều kiện cho lựa chọn của bạn.",
      "If I had …, I'd …",
      "Với giả định hiện tại, dùng quá khứ đơn ở mệnh đề if.",
    ],
    [
      /.*/,
      "A2-46",
      "Trả lời ngay ý chính. Thêm một lý do hoặc một chi tiết của riêng bạn.",
      "because + mệnh đề",
      "Nếu dùng because để nêu lý do, đừng thêm so để nối lại cùng hai ý.",
    ],
  ];
  function coach(text) {
    return coaches.find(([re]) => re.test(text)).slice(1);
  }
  const brief = new Map(
    `30-0|I'm usually up early|Mình thường dậy sớm
33-1|I nap at weekends|Cuối tuần mình ngủ trưa
35-6|Books are my weakness|Mình dễ xiêu lòng trước sách
36-4|I like dressing up occasionally|Thỉnh thoảng mình thích ăn diện
38-3|It depends on my schedule|Còn tùy lịch của mình
38-9|I forget when I'm busy|Mình hay quên khi bận
39-2|I still write to friends|Mình vẫn viết thư cho bạn
40-3|I put on instrumental music|Mình bật nhạc không lời
40-9|I replay new favourites|Mình nghe lại những bài mới thích
42-7|It depends on the weather|Còn tùy thời tiết
43-4|I watch subtitled films|Mình xem phim có phụ đề
50-3|I keep it for years|Mình dùng nhiều năm
52-0|I really enjoy building things|Mình rất thích làm ra sản phẩm
55-5|I've done that once|Mình nhắn nhầm một lần
56-3|I write to clients|Mình viết thư cho khách hàng
57-2|It depends on the meeting|Còn tùy cuộc họp
59-9|It depends what I'm buying|Tùy món mình mua
64-8|I'd pay more occasionally|Thi thoảng mình sẽ trả thêm
41-7|I love playing with other people|Mình thích chơi nhạc cùng người khác
42-0|I'm a big fan of live music|Mình rất thích nhạc sống
54-6|I watch a few each day|Mỗi ngày mình xem vài video
55-6|I prefer quieter chats|Mình thích nhóm ít tin nhắn hơn
61-2|I occasionally miss breakfast|Đôi khi mình bỏ bữa sáng
63-0|I'm a fan of street food|Mình rất thích đồ ăn đường phố
94-4|I like watching birds|Mình thích ngắm chim
99-0|I go stargazing sometimes|Đôi lúc mình đi ngắm sao
103-5|I'm happy to wait a bit|Mình sẵn lòng đợi một chút
104-3|I keep all my old prints|Mình giữ mọi ảnh cũ đã in
110-0|I enjoy making music|Mình thích chơi nhạc
113-6|I sometimes borrow one|Đôi khi mình mượn máy thuyết minh
115-4|I shop around first|Mình xem giá vài nơi trước
74-3|I sometimes cycle to work|Mình thỉnh thoảng đạp xe đi làm
93-2|My neighbour got me started|Hàng xóm giúp mình bắt đầu
103-9|Fresh bread is worth waiting for|Bánh mì mới nướng đáng để chờ
104-2|The smell of fresh bread does|Đó là mùi bánh mì mới nướng
108-6|I like a little time to think first|Mình thích có thời gian suy nghĩ trước
119-9|I'd change my working hours|Mình sẽ thay đổi giờ làm
119-4|I like the freedom it gives me|Mình thích sự tự do khi làm ở nhà
56-5|I have a weekly clear-out|Mỗi tuần mình dọn hộp thư một lần
62-5|I've complained about cold soup|Mình từng phàn nàn vì súp bị nguội
55-9|I always check the names|Mình luôn kiểm tra tên
103-7|I try to stay patient|Mình cố giữ kiên nhẫn
55-4|I sometimes send voice messages|Thỉnh thoảng mình gửi tin thoại
65-0|I usually have tea after a meal|Mình thường uống trà sau bữa ăn
77-2|I'm pretty good with directions|Mình định hướng khá tốt
71-6|I try to leave work behind|Mình cố gác lại công việc
50-0|I mostly use it for messaging|Mình chủ yếu dùng điện thoại để nhắn tin
96-9|I remember a kite|Mình nhớ một con diều
97-9|I remember fields on the hillside|Mình nhớ ruộng trên sườn đồi
98-8|I made a plant pot|Mình làm một chậu cây
32-4|I much prefer Saturdays|Mình thích thứ bảy hơn hẳn
33-5|I find it difficult|Mình thấy khá khó
36-2|I rarely follow trends|Mình hiếm khi chạy theo xu hướng
42-9|I'd consider a trip|Mình sẽ cân nhắc đi xa
44-7|I listen fairly regularly|Mình nghe khá thường xuyên
46-0|I make quick sketches|Mình hay vẽ phác nhanh
46-8|I find doodling relaxing|Vẽ vu vơ khiến mình thư giãn
47-7|It's all about timing|Chủ yếu là đúng thời điểm
50-6|I could manage a day|Một ngày thì mình xoay xở được
53-2|It generally works well|Thường mạng chạy tốt
59-7|I find sales tempting|Mình thấy giảm giá rất hấp dẫn
61-8|I'm quiet at breakfast|Mình ít nói lúc ăn sáng
62-7|It's a small place|Đó là quán nhỏ
64-9|I lean towards coffee|Mình thiên về cà phê
65-6|Tea is very popular|Trà rất phổ biến
92-7|It depends on the season|Còn tùy mùa
94-7|I'd try volunteering first|Mình sẽ thử làm tình nguyện trước
101-3|It's usually pretty quiet|Nhà mình thường khá yên tĩnh
103-8|I'm more patient now|Giờ mình kiên nhẫn hơn
106-7|Deadlines keep me focused|Hạn chót giúp mình tập trung
117-6|I'm learning to listen|Mình đang học cách lắng nghe`
      .split("\n")
      .map((row) => {
        const [id, en, vi] = row.split("|");
        return ["t" + id, [en + ".", vi + "."]];
      }),
  );
  function item(id) {
    if (extra.has(id)) return extra.get(id);
    const [i, j] = id.slice(1).split("-").map(Number);
    const t = topics[i];
    const [en, vi, a, b, c, d, e, f] = t.lines[j].split("|");
    const direct = brief.get(id) || [a, b].map((v) => v.split("~")[0].replace(/[.!?]?$/, "."));
    const main = [a, b].map((v) => v.replace("~", ""));
    const detail = [c, d];
    const full = e ? [main, detail, [e, f]] : [main, detail];
    const answers = e ? [[main], [main, detail], full] : [[direct], [main], full];
    return {
      id,
      t,
      j,
      part: 1,
      prompt: [en, vi],
      answers,
      tip: coach(full.map((p) => p[0]).join(" ")),
      phrases: [
        [t.act, t.av],
        [t.gain, t.gv],
      ],
    };
  }
  function pauses(text) {
    let n = 0;
    return text
      .split(" ")
      .map((word, i, all) => {
        const prev = all[i - 1] || "";
        const boundary =
          all.length - i >= 3 &&
          n >= 3 &&
          (/,/.test(prev) ||
            /^(?:and|but|so|because|when|while|before|after|unless|until|which|especially|even|if|instead|whenever|although|though)$/i.test(
              word,
            ));
        n = boundary ? 1 : n + 1;
        return (boundary ? "/ " : "") + word;
      })
      .join(" ");
  }
  const ids = topics.flatMap((t) => t.lines.map((_, j) => "t" + t.i + "-" + j));
  const bands = ["5.0", "5.5", "6.0", "6.5", "7.0", "7.5", "8.0+"];
  const selfChecks = [
    [
      "Trả lời đúng ý, không dừng quá lâu",
      "Từ quen thuộc đủ để nói rõ ý",
      "Nói trọn câu với thì phù hợp",
      "Người nghe nhận ra các từ chính",
    ],
    [
      "Nối các ý rõ ràng và có ví dụ",
      "Biết diễn đạt lại khi thiếu từ",
      "Phối hợp câu đơn và câu phức",
      "Ngắt cụm hợp lý và dễ nghe",
    ],
    [
      "Duy trì mạch ý kể cả khi tự sửa",
      "Dùng cụm từ tự nhiên và diễn đạt lại linh hoạt",
      "Dùng nhiều cấu trúc, thường xuyên nói câu chính xác",
      "Nhấn trọng âm và thay đổi ngữ điệu để làm rõ ý",
    ],
    [
      "Phát triển ý liền mạch, hiếm khi phải tìm từ",
      "Dùng từ chính xác và linh hoạt khi đổi góc nhìn",
      "Kiểm soát cấu trúc phức, chỉ mắc lỗi rải rác",
      "Giữ nhịp và ngữ điệu tự nhiên, dễ hiểu xuyên suốt",
    ],
  ];
  const goals = [
    "Nói rõ ý chính bằng câu đơn. Thu lại và nghe xem người khác có nhận ra từ khóa không.",
    "Thêm lý do bằng because hoặc so. Thử nối hai ý mà không dừng giữa cụm từ.",
    "Phát triển ý bằng ví dụ cụ thể. Đổi cách nói nếu bạn chưa nhớ ra một từ.",
    "Thử một mệnh đề với when, although hoặc which. Nghe lại và sửa thì của động từ.",
    "Diễn đạt linh hoạt, dùng cụm từ đúng ngữ cảnh và kết hợp câu đơn với câu phức. Nhấn từ mang ý chính.",
    "Nói lại bằng cách diễn đạt khác, giữ mạch ý khi tự sửa và dùng ngữ điệu để làm rõ sự tương phản.",
    "Trả lời tự nhiên khi bị hỏi sâu. Chọn từ chính xác, thay đổi nhịp nói theo ý và tự kiểm tra các lỗi lặp lại.",
  ];
  // These are practice prompts, not predicted scores.
  const drills = [
    ["I usually …", "Dùng trạng từ chỉ tần suất trước động từ chính."],
    ["… because …", "Nối ý với lý do bằng một mệnh đề có chủ ngữ và động từ."],
    ["For instance, …", "Nêu ví dụ cụ thể sau nhận xét chung."],
    ["…, which …", "Dùng mệnh đề quan hệ để bổ sung một chi tiết."],
    ["What I find … is …", "Đặt thông tin muốn nhấn mạnh sau is. Đọc lại và nhấn vào thông tin đó."],
    ["Although …, …", "Thừa nhận một ý rồi nêu điều tương phản, không thêm but vào cùng cấu trúc."],
    ["Had I known …, I would have …", "Thử kể một kết quả khác nếu điều kiện trong quá khứ thay đổi."],
  ];
  const partGoals = [
    "",
    "Trả lời thẳng câu hỏi rồi chọn một chi tiết thật về bản thân.",
    "Dùng bốn gợi ý để lập dàn ý. Kể thành một câu chuyện liền mạch trong 1–2 phút.",
    "Nêu quan điểm, giải thích tác động đến một nhóm người và xét thêm một ngoại lệ.",
  ];
  const byPart = { 1: topics, 2: [], 3: [] };
  const extra = new Map();
  const splitPair = (line) => line.split("|");
  for (const set of speakingSets) {
    for (const part of [2, 3]) {
      const base = topics[set.topic];
      const t = { i: base.i, group: base.group, name: set.name || base.name, vi: set.vi || base.vi, ids: [] };
      byPart[part].push(t);
      const rows = part === 2 ? [set.story] : set.discussion;
      rows.forEach((row, j) => {
        const id = "p" + part + "-" + t.i + "-" + j;
        t.ids.push(id);
        let prompt,
          answers,
          points = [];
        if (part === 2) {
          prompt = set.cue;
          points = set.points.map(splitPair);
          const story = row.map(splitPair);
          // Keep the resolution even in the shortest outline.
          answers = [
            [0, 1, 3, 4, 5, 7],
            [0, 1, 2, 3, 4, 5, 7],
            [0, 1, 2, 3, 4, 5, 6, 7],
          ].map((indices) => indices.map((i) => story[i]));
        } else {
          const [en, vi, position, meaning, reason, why, example, detail, limit, contrast] = row.split("|");
          prompt = [en, vi];
          const response = [
            [position, meaning],
            [reason, why],
            [example, detail],
            [limit, contrast],
          ];
          answers = [response.slice(0, 2), response.slice(0, 3), response];
        }
        const phrases = part === 2 ? set.phrases : discussionPhrases[t.i][j].map(splitPair);
        extra.set(id, { id, part, t, j, prompt, points, answers, phrases });
      });
    }
  }
  function topicIds(part, index) {
    if (part === 1) return ids.slice(index * 10, index * 10 + 10);
    return byPart[part].find((t) => t.i === index)?.ids || [];
  }
  const partIds = { 1: ids, 2: byPart[2].flatMap((t) => t.ids), 3: byPart[3].flatMap((t) => t.ids) };
  const valid = new Set([...ids, ...extra.keys()]);
  const reviewDays = [1, 3, 7, 21];
  function reviewAfter(previous, now) {
    const count = (previous?.count || 0) + 1;
    if (previous && (!previous.due || previous.due > now)) return { ...previous, count, at: now };
    const step = previous ? previous.step + 1 : 0;
    if (step === reviewDays.length) return { count, at: now, step, due: 0 };
    const delay = reviewDays[step] - (reviewDays[step - 1] || 0);
    return { count, at: now, step, due: now + delay * 86400000 };
  }
  function dueFor(part, practice, now) {
    return partIds[part]
      .filter((id) => practice[id]?.due && practice[id].due <= now)
      .sort((a, b) => practice[a].due - practice[b].due);
  }
  function timer(part, elapsed, single = false) {
    if (part === 2 && elapsed < 60) return { label: "Chuẩn bị", left: 60 - elapsed };
    const limit = part === 2 ? 180 : single ? (part === 1 ? 30 : 60) : 300;
    return { label: part === 2 ? "Nói" : "Còn lại", left: Math.max(0, limit - elapsed) };
  }

  function restore(d = {}) {
    const filter = (x) => (Array.isArray(x) ? [...new Set(x.filter((id) => valid.has(id)))] : []);
    const practice = {};
    for (const [key, val] of Object.entries(d?.practice || {})) {
      if (
        valid.has(key) &&
        Number.isSafeInteger(val?.count) &&
        val.count > 0 &&
        Number.isFinite(val.at) &&
        val.at > 0 &&
        val.at <= 8640000000000000
      ) {
        const step =
          Number.isInteger(val.step) && val.step >= 0 && val.step <= reviewDays.length ? val.step : 0;
        const due =
          Number.isSafeInteger(val.due) && val.due > 0 && val.due <= 8640000000000000
            ? val.due
            : val.at + 86400000;
        practice[key] = { count: val.count, at: val.at, step, due: step === reviewDays.length ? 0 : due };
      }
    }
    return {
      part: [1, 2, 3].includes(d?.part) ? d.part : 1,
      band: bands.includes(d?.band) ? d.band : "7.0",
      accent: d?.accent === "UK" ? "UK" : "US",
      stars: filter(d?.stars),
      last: valid.has(d?.last) ? d.last : null,
      practice,
    };
  }
  function profile() {
    try {
      return JSON.parse(window.SpeakingDevice?.readProfile() || "{}");
    } catch {
      return {};
    }
  }
  function save(data) {
    if (!window.SpeakingDevice?.writeProfile(JSON.stringify(data)))
      throw Error("Không lưu được hồ sơ riêng trên thiết bị.");
    window.dispatchEvent(new Event("speaking-profile"));
  }
  function importProfile(raw) {
    const pairs = Object.entries(raw.answers || {});
    if (
      !pairs.length ||
      pairs.some(
        ([id, list]) =>
          !valid.has(id) ||
          !Array.isArray(list) ||
          !list.length ||
          list.length > 8 ||
          list.some(
            (p) =>
              !Array.isArray(p) ||
              p.length !== 2 ||
              p.some((x) => typeof x !== "string" || x.length > 400) ||
              !p[0].trim(),
          ),
      )
    )
      throw Error("Hồ sơ Speaking không hợp lệ.");
    if (
      window.confirm(
        "Nhập " + pairs.length + " câu riêng? Câu cùng mã sẽ bị thay. Tiến độ học được giữ nguyên.",
      )
    ) {
      save({ ...profile(), ...Object.fromEntries(pairs) });
      window.alert("Đã lưu hồ sơ riêng. Mở Speaking → Câu của tôi.");
    }
  }
  function mock() {
    const pick = (n) => Math.floor(Math.random() * n);
    const first = [10, 11, 20, 21][pick(4)];
    const chosen = [first];
    while (chosen.length < 3) {
      const i = pick(topics.length);
      if (!chosen.includes(i)) chosen.push(i);
    }
    return chosen.flatMap((i) => {
      // Start with the opener and sample follow-ups from different parts of the conversation.
      const range = (from, count) => from + pick(count);
      return [0, range(i >= 27 && i <= 29 ? 2 : 1, i >= 27 && i <= 29 ? 2 : 3), range(4, 3), range(7, 3)].map(
        (j) => "t" + i + "-" + j,
      );
    });
  }
  return {
    topics,
    groups,
    item,
    coach,
    pauses,
    ids,
    restore,
    profile,
    save,
    importProfile,
    mock,
    bands,
    goals,
    selfChecks,
    drills,
    partGoals,
    byPart,
    partIds,
    valid,
    topicIds,
    reviewAfter,
    dueFor,
    timer,
    developerWork,
  };
})();
