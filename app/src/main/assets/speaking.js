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
  // Stable row order is part of the progress and profile format.
  const topics =
    `Introductions|Giới thiệu|meeting new people|làm quen người mới|hear different perspectives|lắng nghe nhiều góc nhìn|struck up a conversation at a wedding|bắt chuyện ở một đám cưới|Do you enjoy meeting new people?|Bạn có thích làm quen người mới?|I do, once I get past the small talk|Có, khi đã qua đoạn xã giao
Family|Gia đình|spending time with family|dành thời gian cho gia đình|stay close to everyone|giữ sự gắn bó với mọi người|cooked dinner with my family|nấu tối cùng gia đình|What do you do with your family?|Bạn làm gì cùng gia đình?|We usually make a meal together|Nhà mình thường cùng nấu ăn
Friends|Bạn bè|catching up with friends|hỏi thăm bạn bè|feel less isolated|bớt cô đơn|met an old classmate for coffee|đi cà phê với bạn học cũ|How do you keep in touch with friends?|Bạn giữ liên lạc với bạn bè thế nào?|We try to meet up in person|Bọn mình cố gắng gặp trực tiếp
Childhood|Tuổi thơ|looking through childhood photos|xem ảnh hồi nhỏ|recall little details|nhớ lại những chi tiết nhỏ|found a picture of my first bike|tìm thấy ảnh chiếc xe đạp đầu tiên|Do you still have photos from your childhood?|Bạn còn giữ ảnh hồi bé không?|Yes, there's a whole box at home|Có, ở nhà mình có cả một hộp
Birthdays|Sinh nhật|celebrating birthdays|mừng sinh nhật|make someone feel special|khiến ai đó thấy mình đặc biệt|organised a surprise picnic|tổ chức một buổi dã ngoại bất ngờ|How do you like to celebrate birthdays?|Bạn thích mừng sinh nhật thế nào?|I prefer small gatherings|Mình thích những buổi gặp mặt nhỏ
Gifts|Quà tặng|making gifts by hand|tự làm quà|show people I care|thể hiện sự quan tâm|made a bookmark for a friend|làm dấu trang tặng bạn|What kind of gifts do you like to give?|Bạn thích tặng quà gì?|I like giving people something I've made|Mình thích tặng đồ tự làm
Names|Tên gọi|learning the stories behind names|tìm hiểu ý nghĩa tên gọi|remember people better|nhớ mọi người lâu hơn|asked a colleague about her nickname|hỏi đồng nghiệp về biệt danh của cô ấy|Do you ever ask people about their names?|Bạn có bao giờ hỏi về tên người khác?|I do if there's a story behind them|Có nếu cái tên có cả một câu chuyện
Relatives|Họ hàng|visiting relatives|thăm họ hàng|keep family stories alive|lưu giữ chuyện gia đình|heard how my grandparents met|nghe chuyện ông bà quen nhau|Are you close to your relatives?|Bạn có thân với họ hàng không?|Yes, especially the ones who live nearby|Có, nhất là những người ở gần
Neighbours|Hàng xóm|chatting with neighbours|trò chuyện với hàng xóm|feel at home|thấy thân thuộc|got a great tip about a local bakery|được mách một tiệm bánh ngon gần nhà|Do you know your neighbours well?|Bạn có biết rõ hàng xóm không?|I know a few of them quite well|Mình khá thân với vài người
Family traditions|Nếp nhà|keeping family traditions alive|giữ nếp nhà|connect with older generations|gắn kết với thế hệ trước|learnt an old family recipe|học một công thức gia truyền|Is there a tradition you want to keep?|Bạn muốn giữ truyền thống nào?|I'd love to keep our family recipes alive|Mình muốn giữ các công thức gia truyền
Work|Công việc|working in a team|làm việc nhóm|spot mistakes early|phát hiện sai sót sớm|caught a small error before a deadline|phát hiện một lỗi nhỏ trước hạn|Do you work or are you a student?|Bạn đi làm hay đang đi học?|I work full time as part of a small team|Mình làm toàn thời gian trong một nhóm nhỏ
Studies|Học tập|studying with friends|học cùng bạn|see a problem from another angle|nhìn vấn đề từ góc khác|solved a tricky maths problem with a friend|giải một bài toán khó cùng bạn|How do you prefer to study?|Bạn thích học thế nào?|I like studying with one or two friends|Mình thích học cùng một hai người bạn
University|Đại học|attending public lectures|dự bài giảng mở|explore unfamiliar subjects|khám phá lĩnh vực mới|went to a talk on urban design|đi nghe nói chuyện về thiết kế đô thị|What did you enjoy about university?|Bạn thích điều gì ở đại học?|I loved being able to sit in on lectures outside my course|Mình thích được dự thính các môn ngoài ngành
Teachers|Thầy cô|asking teachers for advice|xin lời khuyên từ thầy cô|set realistic goals|đặt mục tiêu thực tế|got some useful feedback on an essay|nhận góp ý hữu ích về bài luận|What makes a good teacher in your view?|Theo bạn giáo viên giỏi là người thế nào?|I like teachers who give practical advice|Mình thích giáo viên cho lời khuyên thiết thực
School subjects|Môn học|doing science experiments|làm thí nghiệm khoa học|see how things work|hiểu cách mọi thứ hoạt động|grew crystals in a jar|nuôi tinh thể trong lọ|What was your favourite subject at school?|Ở trường bạn thích môn nào nhất?|I particularly enjoyed science|Mình đặc biệt thích môn khoa học
Homework|Bài tập|doing practice exercises|làm bài tập luyện|identify gaps in my knowledge|tìm lỗ hổng kiến thức|discovered a mistake I kept making|phát hiện một lỗi mình hay mắc|What sort of homework do you find useful?|Bạn thấy dạng bài về nhà nào hữu ích?|Short exercises work best for me|Bài tập ngắn hợp với mình nhất
Libraries|Thư viện|studying at the library|học ở thư viện|concentrate for longer|tập trung lâu hơn|finished a whole chapter in one sitting|học hết một chương liền một mạch|Where do you go when you need to concentrate?|Khi cần tập trung bạn đi đâu?|The local library is my first choice|Mình ưu tiên thư viện gần nhà
Career plans|Nghề nghiệp|exploring career options|tìm hiểu lựa chọn nghề nghiệp|make informed decisions|ra quyết định có cơ sở|spoke to someone in publishing|trò chuyện với một người trong ngành xuất bản|Are you interested in other careers?|Bạn có quan tâm nghề khác không?|I'm curious about what other jobs involve|Mình tò mò các nghề khác làm gì
Team meetings|Họp nhóm|sharing ideas at meetings|chia sẻ ý tưởng khi họp|build confidence|xây dựng sự tự tin|suggested a simpler way to share files|đề xuất cách chia sẻ tệp đơn giản hơn|Do you usually speak up in meetings?|Bạn hay phát biểu trong cuộc họp không?|Yes, especially in a small group|Có, nhất là trong nhóm nhỏ
Learning online|Học trực tuyến|taking online courses|học trực tuyến|learn at my own pace|học theo tốc độ của mình|completed a short course on photography|học xong khóa nhiếp ảnh ngắn|Have you ever taken an online class?|Bạn từng học trực tuyến chưa?|Yes, I've taken a few short courses|Rồi, mình học vài khóa ngắn
Hometown|Quê hương|exploring my hometown|khám phá quê mình|see familiar streets in a new light|nhìn đường phố quen thuộc theo cách mới|found a courtyard behind an old shop|tìm thấy sân nhỏ sau cửa hàng cũ|Where are you from?|Bạn đến từ đâu?|I'm from a town with a lovely old centre|Mình đến từ thị trấn có khu trung tâm cổ rất đẹp
Accommodation|Nơi ở|decorating my home|trang trí nhà|make the space feel inviting|làm không gian ấm cúng hơn|put up a few family pictures|treo vài ảnh gia đình|What kind of place do you live in?|Bạn sống ở nơi như thế nào?|I live in a small but cosy flat|Mình sống trong căn hộ nhỏ mà ấm cúng
Rooms|Phòng riêng|rearranging my room|sắp xếp lại phòng|make better use of space|tận dụng không gian|moved my desk closer to the window|chuyển bàn đến gần cửa sổ|What's your favourite room at home?|Ở nhà bạn thích phòng nào nhất?|My bedroom doubles as a study, so I'd pick that|Phòng ngủ cũng là phòng học nên mình chọn nó
Local area|Khu phố|walking around my neighbourhood|đi bộ quanh khu phố|discover quiet corners|tìm những góc yên tĩnh|came across a second-hand bookshop|tình cờ thấy hiệu sách cũ|What do you like about your neighbourhood?|Bạn thích gì ở khu mình sống?|There are plenty of places to explore on foot|Có nhiều nơi để đi bộ khám phá
Public spaces|Không gian chung|relaxing in public squares|thư giãn ở quảng trường|watch the world go by|ngắm nhịp sống xung quanh|watched a street performer draw a crowd|xem nghệ sĩ đường phố thu hút đám đông|Where do people gather in your area?|Ở khu bạn mọi người hay tụ tập ở đâu?|The main square is a popular meeting spot|Quảng trường chính là điểm hẹn quen thuộc
Buildings|Kiến trúc|photographing old buildings|chụp ảnh nhà cổ|notice unusual details|nhận ra chi tiết lạ|took a close-up of a carved door|chụp cận cảnh một cánh cửa chạm khắc|Do you find old buildings interesting?|Bạn có thấy nhà cổ thú vị không?|Yes, I love the craftsmanship|Có, mình thích sự khéo léo trong từng chi tiết
Countryside|Nông thôn|visiting the countryside|về vùng nông thôn|escape the noise|tránh tiếng ồn|spent a morning on a farm|dành cả sáng ở trang trại|Do you like spending time in the countryside?|Bạn có thích về vùng quê?|I love how peaceful it is|Mình thích sự yên bình ở đó
Cities|Thành phố|exploring busy cities|khám phá đô thị nhộn nhịp|experience different ways of life|trải nghiệm nhiều lối sống|wandered through a night market|đi dạo chợ đêm|What do you enjoy about big cities?|Bạn thích gì ở thành phố lớn?|I love the variety of things to do|Mình thích vì có nhiều hoạt động đa dạng
Housework|Việc nhà|tidying up at home|dọn dẹp nhà cửa|clear my head|đầu óc thư thái hơn|sorted out a drawer full of cables|sắp xếp lại ngăn kéo đầy dây cáp|Is there a household task you enjoy?|Bạn thích việc nhà nào?|I actually enjoy putting things in order|Mình thực sự thích sắp xếp đồ đạc
Views|Khung cảnh|watching the sunset from home|ngắm hoàng hôn từ nhà|slow down after work|sống chậm lại sau giờ làm|saw the clouds turn bright pink|thấy mây chuyển hồng rực|What can you see from your window?|Từ cửa sổ bạn nhìn thấy gì?|I get a clear view of the evening sky|Mình nhìn rõ bầu trời chiều
Mornings|Buổi sáng|getting up early|dậy sớm|avoid the morning rush|tránh giờ cao điểm sáng|had breakfast before the streets got busy|ăn sáng trước khi phố đông|Are you a morning person?|Bạn có thích dậy sớm?|Yes, I'm usually up before everyone else|Có, mình thường dậy trước mọi người
Evenings|Buổi tối|going for evening walks|đi dạo buổi tối|unwind before bed|thư giãn trước khi ngủ|walked along the river after dinner|đi bộ dọc sông sau bữa tối|What do you do after dinner?|Bạn làm gì sau bữa tối?|I like to get some fresh air|Mình thích ra ngoài hít thở
Weekends|Cuối tuần|planning weekend outings|lên kế hoạch đi chơi cuối tuần|break up my routine|thay đổi nếp sinh hoạt|arranged a day out by the lake|lên lịch đi chơi bên hồ|Do you make plans for the weekend?|Bạn có lên kế hoạch cuối tuần?|Yes, I like having something to look forward to|Có, mình thích có điều để mong chờ
Sleep|Giấc ngủ|taking short naps|ngủ trưa ngắn|regain my energy|lấy lại năng lượng|took a quick nap after lunch|chợp mắt sau bữa trưa|Do you ever sleep during the day?|Bạn có ngủ ban ngày không?|Sometimes I have a quick nap at lunchtime|Đôi khi mình chợp mắt buổi trưa
Time management|Quản lý thời gian|making to-do lists|lập danh sách việc cần làm|keep track of deadlines|theo dõi hạn chót|crossed five things off my list|gạch xong năm việc trong danh sách|How do you organise a busy day?|Bạn sắp xếp ngày bận rộn ra sao?|I write down my priorities|Mình viết ra những việc ưu tiên
Shopping|Mua sắm|shopping at local markets|đi chợ gần nhà|compare prices easily|dễ so sánh giá|picked up a bargain at a market stall|mua được món hời ở sạp chợ|Where do you buy your groceries?|Bạn mua thực phẩm ở đâu?|I usually head to the market nearby|Mình thường ra chợ gần nhà
Clothes|Quần áo|trying out different outfits|thử phối đồ|express my personality|thể hiện cá tính|paired an old jacket with new jeans|phối áo khoác cũ với quần bò mới|Do you enjoy choosing what to wear?|Bạn có thích chọn đồ mặc không?|Yes, I like mixing old and new clothes|Có, mình thích kết hợp đồ cũ và mới
Exercise|Thể dục|working out at home|tập thể dục tại nhà|fit exercise into my day|sắp xếp thời gian tập trong ngày|did a short workout before breakfast|tập nhanh trước bữa sáng|Where do you usually exercise?|Bạn thường tập ở đâu?|I mostly exercise in my living room|Mình chủ yếu tập trong phòng khách
Breaks|Nghỉ giải lao|taking regular breaks|nghỉ giải lao đều đặn|stay focused|giữ tập trung|stepped outside between meetings|ra ngoài giữa hai cuộc họp|How do you rest during a busy day?|Bạn nghỉ thế nào trong ngày bận rộn?|I get away from my desk for a few minutes|Mình rời bàn vài phút
Writing|Viết lách|keeping a diary|viết nhật ký|put my thoughts into words|diễn đạt suy nghĩ bằng lời|wrote about a difficult decision|viết về một quyết định khó|Do you write about your day?|Bạn có viết về một ngày của mình?|Yes, usually just a few lines before bed|Có, thường chỉ vài dòng trước khi ngủ
Music|Âm nhạc|listening to music|nghe nhạc|switch off after work|thư giãn sau giờ làm|rediscovered a favourite album on the bus|tình cờ nghe lại album yêu thích trên xe buýt|When do you listen to music?|Bạn nghe nhạc lúc nào?|I put music on during my journey home|Mình bật nhạc trên đường về
Instruments|Nhạc cụ|playing an instrument|chơi nhạc cụ|express how I feel|diễn tả cảm xúc|played a tune for a friend|chơi một giai điệu cho bạn nghe|Can you play a musical instrument?|Bạn có biết chơi nhạc cụ nào không?|Yes, I can play a few simple tunes|Có, mình chơi được vài giai điệu đơn giản
Concerts|Hòa nhạc|going to live shows|đi xem biểu diễn trực tiếp|soak up the atmosphere|hòa mình vào bầu không khí|saw a local band in a tiny venue|xem nhóm nhạc địa phương ở một sân khấu nhỏ|Would you rather hear music live or at home?|Bạn thích nghe trực tiếp hay ở nhà?|I'd choose a small live show|Mình chọn buổi diễn nhỏ
Films|Phim ảnh|watching films|xem phim|step into someone else's shoes|đặt mình vào vị trí người khác|watched a film about a single parent|xem phim về một người nuôi con một mình|What kind of films do you like?|Bạn thích thể loại phim gì?|I go for stories about ordinary people|Mình thích chuyện về người bình thường
Books|Sách|reading novels|đọc tiểu thuyết|stretch my imagination|mở rộng trí tưởng tượng|stayed up to finish a mystery novel|thức khuya đọc hết truyện trinh thám|What do you read for fun?|Bạn đọc gì để giải trí?|I love a good mystery|Mình thích truyện bí ẩn hấp dẫn
Art|Mỹ thuật|visiting art galleries|đi xem triển lãm mỹ thuật|discover new artists|biết thêm họa sĩ mới|saw a striking portrait in a small gallery|thấy bức chân dung ấn tượng trong phòng tranh nhỏ|Do you like looking at paintings?|Bạn thích ngắm tranh không?|Yes, especially portraits|Có, nhất là tranh chân dung
Drawing|Vẽ|sketching outdoors|vẽ phác ngoài trời|pay attention to light and shade|chú ý đến sáng tối|sketched a tree beside a pond|phác họa cây bên ao|What do you like to draw?|Bạn thích vẽ gì?|I tend to draw whatever I see outdoors|Mình thường vẽ những gì thấy ngoài trời
Photography|Nhiếp ảnh|taking photos|chụp ảnh|capture everyday moments|ghi lại khoảnh khắc đời thường|caught a lovely smile on camera|chụp được một nụ cười đẹp|What do you take pictures of?|Bạn hay chụp gì?|Mostly people doing ordinary things|Chủ yếu là mọi người trong sinh hoạt thường ngày
Television|Truyền hình|watching documentaries|xem phim tài liệu|learn about other cultures|hiểu các nền văn hóa khác|saw a programme about island life|xem chương trình về cuộc sống trên đảo|What programmes do you watch?|Bạn xem chương trình gì?|I usually watch travel documentaries|Mình thường xem phim tài liệu du lịch
Games|Trò chơi|playing board games|chơi trò chơi bàn cờ|think ahead|tính trước vài bước|won a close game of chess|thắng một ván cờ sát nút|What games do you play with friends?|Bạn chơi trò gì với bạn bè?|We enjoy games that involve a bit of strategy|Bọn mình thích trò cần chút chiến thuật
Phones|Điện thoại|trying new mobile apps|thử ứng dụng di động|save time on small tasks|tiết kiệm thời gian làm việc nhỏ|found an app that scans receipts|tìm thấy ứng dụng quét hóa đơn|What apps do you use most?|Bạn dùng ứng dụng nào nhiều nhất?|I use simple tools for everyday tasks|Mình dùng công cụ đơn giản cho việc hằng ngày
Computers|Máy tính|using keyboard shortcuts|dùng phím tắt|work more efficiently|làm việc hiệu quả hơn|learnt a shortcut for switching tabs|học phím tắt chuyển thẻ|How do you save time on a computer?|Bạn tiết kiệm thời gian khi dùng máy tính thế nào?|I rely on keyboard shortcuts|Mình hay dùng phím tắt
Programming|Lập trình|writing code|viết mã|turn ideas into working tools|biến ý tưởng thành công cụ hữu ích|built a simple timer|làm một bộ đếm giờ đơn giản|Is coding something you enjoy?|Bạn có thích lập trình không?|Yes, especially when I can solve a practical problem|Có, nhất là khi giải quyết được vấn đề thực tế
Internet|Internet|looking things up online|tra cứu trên mạng|find answers quickly|tìm câu trả lời nhanh|looked up how to fix a leaking tap|tra cách sửa vòi nước rỉ|What do you use the internet for?|Bạn dùng mạng làm gì?|Mostly to find out how to do things|Chủ yếu để tìm hướng dẫn
Social media|Mạng xã hội|sharing photos online|chia sẻ ảnh trên mạng|keep in touch with distant friends|giữ liên lạc với bạn ở xa|posted a picture from a reunion|đăng ảnh buổi họp mặt|What do you share on social media?|Bạn chia sẻ gì trên mạng xã hội?|Mostly pictures of special occasions|Chủ yếu là ảnh những dịp đặc biệt
Messages|Tin nhắn|sending voice messages|gửi tin nhắn thoại|get my tone across|truyền đạt đúng sắc thái|sent a birthday greeting to a friend abroad|gửi lời mừng sinh nhật cho bạn ở nước ngoài|Do you prefer voice messages or texts?|Bạn thích tin nhắn thoại hay chữ?|I'd go with voice messages for personal things|Mình chọn tin thoại cho chuyện riêng
Email|Thư điện tử|organising my inbox|sắp xếp hộp thư|find important messages|tìm thư quan trọng|set up a folder for travel bookings|tạo thư mục lưu thông tin đặt chỗ|How do you manage your emails?|Bạn quản lý email thế nào?|I sort them into folders|Mình xếp thư vào các thư mục
Video calls|Gọi video|making video calls|gọi video|read facial expressions|quan sát nét mặt|caught up with a cousin overseas|trò chuyện với anh họ ở nước ngoài|Who do you make video calls to?|Bạn thường gọi video cho ai?|Mostly relatives who live far away|Chủ yếu là họ hàng ở xa
News|Tin tức|reading the news online|đọc báo mạng|keep up with local events|nắm bắt sự kiện địa phương|read about a new train line|đọc về tuyến tàu mới|How do you get your news?|Bạn theo dõi tin tức bằng cách nào?|I read local news on my phone|Mình đọc tin địa phương trên điện thoại
Online shopping|Mua hàng online|comparing products online|so sánh sản phẩm trên mạng|avoid impulse purchases|tránh mua sắm bốc đồng|checked several reviews before buying headphones|xem nhiều đánh giá trước khi mua tai nghe|What do you check before buying something online?|Bạn kiểm tra gì trước khi mua hàng online?|I look at reviews and compare prices|Mình đọc đánh giá và so giá
Cooking|Nấu ăn|cooking at home|nấu ăn ở nhà|experiment with flavours|thử phối hợp hương vị|made soup from leftover vegetables|nấu súp từ rau còn thừa|Do you enjoy cooking?|Bạn có thích nấu ăn không?|Yes, I like making things from scratch|Có, mình thích tự nấu từ nguyên liệu cơ bản
Breakfast|Bữa sáng|making breakfast|làm bữa sáng|start the day well|khởi đầu ngày mới suôn sẻ|tried a new way of cooking eggs|thử cách làm trứng mới|What do you usually have for breakfast?|Bạn thường ăn sáng món gì?|Eggs and toast are my usual choice|Mình thường chọn trứng và bánh mì nướng
Restaurants|Nhà hàng|eating out|đi ăn ngoài|try unfamiliar dishes|thử món lạ|ordered something I couldn't pronounce|gọi một món mình không đọc được tên|What do you look for in a restaurant?|Bạn tìm điều gì ở nhà hàng?|I like a menu with a few surprises|Mình thích thực đơn có vài món bất ngờ
Street food|Ẩm thực đường phố|trying street food|thử đồ ăn đường phố|eat well on a budget|ăn ngon với chi phí thấp|had a bowl of noodles at a roadside stall|ăn một bát mì ở quán ven đường|Do you ever buy food from street stalls?|Bạn có mua đồ ăn ở hàng quán ven đường?|Yes, especially when I'm in a hurry|Có, nhất là khi mình vội
Coffee|Cà phê|making coffee|pha cà phê|enjoy a quiet moment|tận hưởng phút yên tĩnh|tried a different blend of beans|thử loại hạt phối trộn khác|How do you like your coffee?|Bạn thích uống cà phê thế nào?|I prefer it strong and freshly brewed|Mình thích cà phê đậm và mới pha
Tea|Trà|drinking tea|uống trà|relax in the afternoon|thư giãn buổi chiều|shared a pot of jasmine tea with a friend|uống chung ấm trà nhài với bạn|When do you drink tea?|Bạn uống trà lúc nào?|Usually in the late afternoon|Thường vào cuối giờ chiều
Fruit|Trái cây|buying seasonal fruit|mua trái cây theo mùa|enjoy fresh produce|thưởng thức nông sản tươi|bought some perfectly ripe mangoes|mua vài quả xoài chín tới|What fruit do you like best?|Bạn thích quả gì nhất?|I love mangoes when they're in season|Mình thích xoài vào chính vụ
Baking|Làm bánh|baking bread|nướng bánh mì|practise being patient|rèn tính kiên nhẫn|baked a loaf with a crisp crust|nướng ổ bánh có vỏ giòn|Have you ever made your own bread?|Bạn từng tự làm bánh mì chưa?|Yes, I've tried it a few times|Rồi, mình đã thử vài lần
Snacks|Đồ ăn nhẹ|preparing my own snacks|tự chuẩn bị đồ ăn nhẹ|choose what goes into my food|tự chọn nguyên liệu|packed some nuts for a long trip|gói ít hạt cho chuyến đi dài|What do you eat between meals?|Bạn ăn gì giữa các bữa?|I often carry nuts or fruit with me|Mình hay mang theo hạt hoặc trái cây
Family meals|Bữa cơm gia đình|eating with my family|ăn cùng gia đình|hear about everyone's day|nghe chuyện trong ngày của mọi người|had a long chat over dinner|trò chuyện rất lâu trong bữa tối|Which meal do you enjoy most?|Bạn thích bữa nào nhất?|Dinner is when we all get together|Bữa tối là lúc cả nhà quây quần
Travel|Du lịch|planning trips|lên kế hoạch đi du lịch|make the most of my time|tận dụng tối đa thời gian|worked out a route through three towns|lên lộ trình qua ba thị trấn|Do you plan your trips in advance?|Bạn có lên kế hoạch trước chuyến đi?|I like to have a rough itinerary|Mình thích có lịch trình sơ bộ
Holidays|Kỳ nghỉ|taking short holidays|đi nghỉ ngắn ngày|recharge my batteries|nạp lại năng lượng|spent a weekend by the sea|nghỉ cuối tuần bên biển|What kind of holidays do you prefer?|Bạn thích kỳ nghỉ thế nào?|I prefer short breaks near the sea|Mình thích kỳ nghỉ ngắn gần biển
Buses|Xe buýt|travelling by bus|đi xe buýt|save money on transport|tiết kiệm tiền đi lại|took a direct bus to the museum|bắt xe buýt thẳng tới bảo tàng|Do you use public transport?|Bạn có dùng phương tiện công cộng?|Yes, I take the bus when I can|Có, mình đi xe buýt khi có thể
Trains|Tàu hỏa|taking the train|đi tàu hỏa|enjoy the scenery|thưởng ngoạn phong cảnh|watched rice fields roll by|ngắm ruộng lúa lướt qua|Do you like travelling by train?|Bạn có thích đi tàu hỏa?|I do, especially if I get a window seat|Có, nhất là khi được ngồi cạnh cửa sổ
Cycling|Xe đạp|riding a bike|đạp xe|stay active|duy trì vận động|cycled around a lake at sunrise|đạp xe quanh hồ lúc bình minh|Do you ride a bicycle?|Bạn có đi xe đạp không?|Yes, mostly for exercise|Có, chủ yếu để vận động
Walking|Đi bộ|getting around on foot|đi lại bằng chân|notice changes in the area|để ý thay đổi trong khu vực|spotted a new mural on my way home|thấy bức tranh tường mới trên đường về|Do you walk to places nearby?|Bạn có đi bộ tới những nơi gần nhà?|Yes, I prefer walking short distances|Có, mình thích đi bộ quãng ngắn
Road trips|Đường bộ|going on road trips|đi du lịch bằng ô tô|stop whenever I like|dừng tùy thích|stopped for lunch in a fishing village|dừng ăn trưa ở làng chài|Do you enjoy long car journeys?|Bạn có thích đi ô tô đường dài?|I do if there's no rush|Có nếu không phải vội
Maps|Bản đồ|using paper maps|dùng bản đồ giấy|get a sense of direction|rèn khả năng định hướng|found a shortcut through a park|tìm thấy đường tắt qua công viên|Can you read a paper map?|Bạn biết đọc bản đồ giấy không?|Yes, I find them quite useful|Có, mình thấy chúng khá hữu ích
Flights|Máy bay|travelling by plane|đi máy bay|cover long distances quickly|đi xa trong thời gian ngắn|caught an early flight to the coast|đáp chuyến bay sớm tới vùng biển|When would you choose to fly?|Khi nào bạn chọn đi máy bay?|I'd fly if I only had a few days away|Mình sẽ bay nếu chỉ được nghỉ vài ngày
Souvenirs|Kỷ vật|collecting postcards|sưu tầm bưu thiếp|remember places I've visited|nhớ những nơi từng đến|bought a postcard of an old lighthouse|mua bưu thiếp in hình hải đăng cổ|What do you bring back from a trip?|Bạn mang gì về sau chuyến đi?|I usually bring back a postcard|Mình thường mang về một tấm bưu thiếp
Languages|Ngoại ngữ|learning foreign languages|học ngoại ngữ|connect with more people|kết nối với nhiều người hơn|helped a visitor find the station|giúp du khách tìm nhà ga|Do you enjoy learning languages?|Bạn thích học ngoại ngữ không?|I do, especially when I get to use them|Có, nhất là khi được dùng thật
English|Tiếng Anh|speaking English|nói tiếng Anh|express ideas more clearly|diễn đạt ý rõ hơn|explained a problem to a foreign colleague|giải thích vấn đề cho đồng nghiệp nước ngoài|When do you use English?|Bạn dùng tiếng Anh khi nào?|I use it in conversations at work|Mình dùng khi trò chuyện ở chỗ làm
Pronunciation|Phát âm|practising pronunciation|luyện phát âm|make myself understood|giúp người khác hiểu mình|recorded a tricky sentence several times|ghi âm một câu khó vài lần|How do you work on your pronunciation?|Bạn cải thiện phát âm thế nào?|I record myself and listen back|Mình tự ghi âm và nghe lại
Vocabulary|Từ vựng|learning new expressions|học cách diễn đạt mới|sound more natural|nói tự nhiên hơn|used a new phrase in a conversation|dùng cụm mới trong cuộc trò chuyện|How do you remember new words?|Bạn ghi nhớ từ mới thế nào?|I learn them in short phrases|Mình học theo cụm ngắn
Listening|Nghe|listening to podcasts|nghe podcast|get used to different accents|làm quen với nhiều giọng|listened to an interview on my commute|nghe phỏng vấn trên đường đi làm|What do you listen to on the way to work?|Bạn nghe gì trên đường đi làm?|I usually put on a podcast|Mình thường bật podcast
Conversation|Hội thoại|having long conversations|trò chuyện sâu|understand other people better|hiểu người khác hơn|spent an hour talking about childhood dreams|trò chuyện một giờ về ước mơ hồi nhỏ|What do you talk about with close friends?|Bạn nói gì với bạn thân?|We often talk about our plans and worries|Bọn mình thường nói về dự định và lo lắng
Stories|Kể chuyện|telling stories|kể chuyện|entertain my friends|làm bạn bè vui|told a funny story about a train journey|kể chuyện vui về chuyến tàu|Do you like telling stories?|Bạn có thích kể chuyện?|Yes, especially when something goes wrong on a trip|Có, nhất là khi gặp trục trặc trong chuyến đi
Handwriting|Chữ viết|writing by hand|viết tay|remember key points|nhớ ý chính|took notes during a workshop|ghi chép trong buổi hội thảo|Do you still use a pen and paper?|Bạn còn dùng giấy bút không?|Yes, I prefer taking notes by hand|Có, mình thích ghi chú bằng tay hơn
Public speaking|Thuyết trình|giving presentations|thuyết trình|organise my thoughts|sắp xếp suy nghĩ|gave a short talk at work|nói ngắn trước đồng nghiệp|Are you comfortable speaking in front of people?|Bạn có thoải mái khi nói trước mọi người?|I'm getting more comfortable with it|Mình đang dần thấy thoải mái hơn
Advice|Lời khuyên|asking friends for advice|xin bạn bè lời khuyên|weigh up my options|cân nhắc lựa chọn|talked through a job offer with a friend|bàn với bạn về lời mời làm việc|Who do you turn to for advice?|Bạn hỏi ai khi cần lời khuyên?|I usually turn to a close friend|Mình thường tìm đến bạn thân
Weather|Thời tiết|checking the weather forecast|xem dự báo thời tiết|plan my day|lên kế hoạch trong ngày|packed a raincoat just in time|kịp mang theo áo mưa|Does the weather affect your plans?|Thời tiết ảnh hưởng đến kế hoạch của bạn không?|Yes, especially if I'm going out|Có, nhất là khi định ra ngoài
Parks|Công viên|spending time in parks|dành thời gian ở công viên|take a break from screens|nghỉ nhìn màn hình|sat under a tree with a book|ngồi đọc sách dưới gốc cây|What do you do in a park?|Bạn làm gì ở công viên?|I like to find a shady spot to read|Mình thích tìm chỗ râm đọc sách
Flowers|Hoa|growing flowers|trồng hoa|brighten up my home|làm nhà cửa tươi sáng hơn|grew some daisies on a windowsill|trồng hoa cúc trên bậu cửa|Do you keep flowers at home?|Bạn có trồng hoa ở nhà?|Yes, I keep a few by the window|Có, mình để vài cây bên cửa sổ
Gardening|Làm vườn|growing herbs|trồng rau thơm|add fresh flavours to meals|thêm hương vị tươi mới cho bữa ăn|picked some mint for a salad|hái bạc hà làm salad|What would you grow in a garden?|Bạn sẽ trồng gì trong vườn?|I'd start with herbs I could cook with|Mình sẽ bắt đầu với rau thơm dùng nấu ăn
Animals|Động vật|watching birds|ngắm chim|develop patience|rèn tính kiên nhẫn|spotted a kingfisher by a stream|thấy chim bói cá bên suối|What wild animals do you see near home?|Bạn thấy động vật hoang dã nào gần nhà?|Mostly birds near the water|Chủ yếu là chim gần mặt nước
Pets|Thú cưng|looking after pets|chăm thú cưng|become more responsible|sống có trách nhiệm hơn|looked after a friend's cat|trông mèo giúp bạn|Do you like looking after animals?|Bạn thích chăm động vật không?|I do, especially cats|Có, nhất là mèo
Beaches|Bãi biển|walking along the beach|đi dạo bờ biển|forget about work|quên công việc|watched fishing boats return at dawn|ngắm thuyền đánh cá về lúc rạng đông|What do you enjoy doing at the seaside?|Bạn thích làm gì ở biển?|I like walking along the water's edge|Mình thích đi dọc mép nước
Mountains|Núi|hiking in the mountains|đi bộ đường núi|challenge myself|thử thách bản thân|reached a viewpoint above the clouds|tới điểm ngắm cảnh trên mây|Would you enjoy a holiday in the mountains?|Bạn có thích nghỉ trên núi?|Absolutely, I'd love to explore the trails|Chắc chắn rồi, mình thích khám phá đường mòn
Recycling|Tái chế|reusing old things|tái sử dụng đồ cũ|cut down on waste|giảm rác thải|turned a jar into a pencil holder|biến chiếc lọ thành ống bút|How do you reduce waste at home?|Bạn giảm rác thải ở nhà thế nào?|I try to find new uses for old things|Mình cố tìm công dụng mới cho đồ cũ
Sky|Bầu trời|looking at the stars|ngắm sao|put things in perspective|nhìn mọi việc bình tâm hơn|saw a shooting star on a camping trip|thấy sao băng khi cắm trại|Do you ever look at the night sky?|Bạn có hay nhìn bầu trời đêm?|Yes, whenever I'm away from city lights|Có, mỗi khi rời xa ánh đèn đô thị
Happiness|Hạnh phúc|noticing small joys|để ý niềm vui nhỏ|appreciate ordinary days|trân trọng ngày bình thường|stopped to enjoy the smell of fresh bread|dừng lại tận hưởng mùi bánh mới|What makes you happy on an ordinary day?|Điều gì làm bạn vui trong ngày bình thường?|Little things like a warm meal make me happy|Những điều nhỏ như bữa ăn nóng khiến mình vui
Quiet time|Sự tĩnh lặng|spending time alone|dành thời gian một mình|sort out my thoughts|sắp xếp suy nghĩ|spent an afternoon without my phone|trải qua một buổi chiều không dùng điện thoại|Do you like being on your own?|Bạn thích ở một mình không?|Yes, I need a little quiet time each day|Có, mỗi ngày mình cần chút yên tĩnh
Humour|Hài hước|sharing jokes|kể chuyện cười|break the ice|phá tan sự ngại ngùng|made a new colleague laugh|làm đồng nghiệp mới bật cười|Do you enjoy making people laugh?|Bạn thích chọc mọi người cười không?|I do, especially when people seem nervous|Có, nhất là khi mọi người có vẻ căng thẳng
Patience|Kiên nhẫn|doing puzzles|giải đố|stay calm under pressure|bình tĩnh khi chịu áp lực|finished a difficult crossword|giải xong ô chữ khó|What helps you practise patience?|Điều gì giúp bạn rèn tính kiên nhẫn?|I find puzzles surprisingly helpful|Mình thấy giải đố hữu ích đến bất ngờ
Memories|Kỷ niệm|sharing old memories|ôn lại kỷ niệm|feel closer to friends|thấy gần gũi với bạn hơn|recalled a school trip with an old friend|cùng bạn cũ nhớ lại chuyến đi thời đi học|What do you remember about school?|Bạn nhớ điều gì về thời đi học?|I mainly remember trips with my classmates|Mình nhớ nhất những chuyến đi cùng lớp
Challenges|Thử thách|trying new things|thử những điều mới|step outside my comfort zone|bước ra khỏi vùng an toàn|joined a dance class for beginners|tham gia lớp nhảy cơ bản|Do you like doing things for the first time?|Bạn có thích trải nghiệm lần đầu?|Yes, even if I'm a little nervous|Có, dù hơi hồi hộp
Goals|Mục tiêu|setting small goals|đặt mục tiêu nhỏ|stay motivated|giữ động lực|set myself a weekly reading target|đặt mục tiêu đọc hằng tuần|How do you keep yourself motivated?|Bạn giữ động lực bằng cách nào?|I break big tasks into smaller goals|Mình chia việc lớn thành mục tiêu nhỏ
Relaxation|Thư giãn|doing breathing exercises|tập thở|settle my nerves|trấn tĩnh|took a few deep breaths before a talk|hít thở sâu trước khi thuyết trình|What helps you relax before an important event?|Bạn thư giãn thế nào trước sự kiện quan trọng?|A few slow breaths usually help|Thường thì thở chậm vài nhịp sẽ giúp mình
Ideas|Ý tưởng|jotting down ideas|ghi nhanh ý tưởng|hold on to useful thoughts|giữ lại ý hay|wrote down an idea on a napkin|ghi ý tưởng lên khăn giấy|What do you do when you have a good idea?|Bạn làm gì khi nảy ra ý hay?|I write it down straight away|Mình ghi lại ngay
Gratitude|Lòng biết ơn|writing thank-you notes|viết lời cảm ơn|show my appreciation|thể hiện lòng biết ơn|thanked a teacher in a handwritten letter|viết thư tay cảm ơn thầy cô|How do you thank someone who's helped you?|Bạn cảm ơn người đã giúp mình thế nào?|I like to write them a personal note|Mình thích viết vài dòng riêng gửi họ
Free time|Thời gian rảnh|picking up new hobbies|thử sở thích mới|keep life interesting|làm cuộc sống thú vị|tried pottery for the first time|lần đầu làm gốm|What do you like doing in your free time?|Bạn thích làm gì lúc rảnh?|I like trying out different hobbies|Mình thích thử nhiều sở thích
Helping others|Giúp đỡ|helping other people|giúp người khác|feel useful|cảm thấy có ích|helped a neighbour carry some boxes|giúp hàng xóm bê thùng|When do you offer to help someone?|Bạn đề nghị giúp người khác khi nào?|Usually when I see someone struggling|Thường là khi thấy ai đó gặp khó khăn
Festivals|Lễ hội|attending local festivals|đi lễ hội địa phương|learn about traditions|tìm hiểu truyền thống|watched a parade in the town centre|xem diễu hành ở trung tâm|Do you like going to festivals?|Bạn thích đi lễ hội không?|Yes, I love seeing local customs up close|Có, mình thích tận mắt xem phong tục địa phương
Museums|Bảo tàng|visiting museums|đi bảo tàng|bring history to life|cảm nhận lịch sử sống động|saw a collection of ancient coins|xem bộ sưu tập tiền cổ|What kinds of museums interest you?|Bạn thích loại bảo tàng nào?|I enjoy museums about everyday life in the past|Mình thích bảo tàng về đời sống ngày xưa
Sports|Thể thao|playing team sports|chơi thể thao đồng đội|work towards a common goal|hướng tới mục tiêu chung|played in a friendly football match|tham gia trận bóng giao hữu|Do you prefer team sports or individual sports?|Bạn thích thể thao nhóm hay cá nhân?|I'd rather play as part of a team|Mình thích chơi theo đội hơn
Money|Tiền bạc|tracking my spending|theo dõi chi tiêu|stick to a budget|chi tiêu đúng ngân sách|found a subscription I no longer needed|phát hiện gói đăng ký không cần nữa|How do you manage your money?|Bạn quản lý tiền ra sao?|I make a note of what I spend|Mình ghi lại các khoản chi
Volunteering|Tình nguyện|doing voluntary work|làm tình nguyện|meet like-minded people|gặp người cùng chí hướng|helped out at a book fair|phụ giúp ở hội sách|Have you ever been a volunteer?|Bạn từng làm tình nguyện chưa?|Yes, I've helped at a few local events|Rồi, mình từng hỗ trợ vài sự kiện địa phương
Relationships|Các mối quan hệ|listening to people I care about|lắng nghe người thân yêu|understand what they need|hiểu nhu cầu của họ|listened to a friend without interrupting|lắng nghe bạn mà không ngắt lời|What do you value in a close relationship?|Bạn coi trọng điều gì ở một mối quan hệ thân thiết?|I value being able to talk openly|Mình trân trọng việc có thể nói chuyện cởi mở
Reading for pleasure|Đọc để suy ngẫm|reading about philosophy|đọc về triết học|question my assumptions|xem lại điều mình mặc định|read an essay about kindness|đọc bài luận về lòng tốt|What topics do you like reading about?|Bạn thích đọc về chủ đề gì?|I'm drawn to books about how to live well|Mình bị thu hút bởi sách về cách sống tốt
Balance|Cân bằng|keeping work and leisure separate|tách công việc và nghỉ ngơi|protect my free time|bảo vệ thời gian riêng|turned off work notifications over the weekend|tắt thông báo công việc cuối tuần|How do you switch off after work?|Bạn tạm gác công việc thế nào?|I put my work phone away|Mình cất điện thoại công việc đi`
      .split("\n")
      .map((row, i) => {
        const [name, vi, act, av, gain, gv, past, pv, q, qv, reply, rv] = row.split("|");
        return { i, name, vi, act, av, gain, gv, past, pv, q, qv, reply, rv, group: Math.floor(i / 10) };
      });
  const tips = [
    [
      "A2-46",
      "Trả lời thẳng rồi thêm một lý do hoặc chi tiết thật.",
      "because + mệnh đề · because of + danh từ",
      "Tránh dùng because và so để nối cùng một cặp ý.",
    ],
    [
      "A2-30",
      "Nêu tần suất rồi nói khi nào lịch thay đổi.",
      "every now and then · thỉnh thoảng",
      "Dùng twice a week, không dùng twice in a week để nói thói quen.",
    ],
    [
      "A2-03",
      "Nhắc mốc thời gian, kể một hành động rồi nêu cảm nhận.",
      "the other day · hôm nọ",
      "Khi có last week, hãy dùng quá khứ đơn thay cho hiện tại hoàn thành.",
    ],
    [
      "A2-10",
      "So sánh thói quen trước đây và hiện tại.",
      "used to + động từ nguyên mẫu · đã từng",
      "Phân biệt used to do với be used to doing (đã quen).",
    ],
    [
      "B1-19",
      "Nêu lựa chọn giả định rồi nói lý do.",
      "If I had …, I would … · Nếu có …, mình sẽ …",
      "Dùng had sau if khi giả định ở hiện tại.",
    ],
    [
      "A2-47",
      "Nêu điểm bất tiện và điều khiến bạn vẫn tiếp tục.",
      "although + mệnh đề · mặc dù",
      "Tránh ghép although và but trong cùng một cặp mệnh đề.",
    ],
    [
      "A2-38",
      "Đưa lời khuyên cụ thể từ kinh nghiệm riêng.",
      "give it a go · thử sức",
      "Sau should dùng động từ nguyên mẫu không có to.",
    ],
    [
      "A2-16",
      "Nêu thay đổi gần đây rồi lấy ví dụ.",
      "lately · gần đây",
      "Với chủ ngữ I, dùng have + phân từ quá khứ.",
    ],
    [
      "A2-44",
      "Nói mong muốn sắp tới và cách thực hiện.",
      "make room for · dành chỗ hoặc thời gian cho",
      "Dùng would like to do, tránh would like doing khi nói mong muốn.",
    ],
    [
      "A1-30",
      "Nêu lợi ích cụ thể và trải nghiệm minh họa.",
      "what I get out of it · điều mình nhận được",
      "Sau can dùng động từ nguyên mẫu, không thêm to hoặc s.",
    ],
  ];
  // Selected interview follow-ups use their own progressively expanded responses.
  const interviews = new Map(
    `0-1|How do you usually introduce yourself?|Bạn thường giới thiệu bản thân thế nào?|I start with my name|Mình bắt đầu bằng tên|Then I mention what I do for a living|Rồi mình nói về nghề nghiệp|If we have a hobby in common, the conversation tends to take care of itself|Nếu có sở thích chung thì câu chuyện thường tự nhiên tiếp diễn
1-1|Who do you live with?|Bạn sống cùng ai?|I live with my family|Mình sống cùng gia đình|We each have our own routines|Mỗi người có lịch sinh hoạt riêng|Dinner is usually the one time we all sit down together|Bữa tối thường là lúc duy nhất cả nhà ngồi lại với nhau
1-2|Who are you closest to in your family?|Bạn thân với ai nhất trong gia đình?|I'm probably closest to my sister|Có lẽ mình thân nhất với chị gái|She's the first person I call when I have news|Chị là người đầu tiên mình gọi khi có tin mới|Even a five-minute chat with her can put a bad day in perspective|Chỉ năm phút nói chuyện với chị cũng giúp mình nhìn lại một ngày tệ nhẹ nhàng hơn
10-1|What do you like most about your job?|Bạn thích điều gì nhất ở công việc?|I like solving problems|Mình thích giải quyết vấn đề|There's usually more than one way to do something|Thường có nhiều cách để làm một việc|I enjoy weighing up the options and finding the simplest one that works|Mình thích cân nhắc các phương án rồi chọn cách đơn giản nhất mà hiệu quả
10-2|How long have you been doing this job?|Bạn làm việc này bao lâu rồi?|I've been doing it for a few years|Mình làm được vài năm rồi|At first I needed help with almost everything|Lúc đầu mình cần giúp đỡ gần như mọi việc|These days people sometimes come to me for advice, which is a nice change|Giờ đôi khi mọi người xin mình lời khuyên, một thay đổi rất vui
10-3|Why did you choose this line of work?|Vì sao bạn chọn nghề này?|I wanted to do something practical|Mình muốn làm việc có tính thực tế|I tried it during a summer placement|Mình thử việc này trong kỳ thực tập hè|By the end of that summer I could picture myself doing it for a living|Cuối mùa hè ấy mình đã hình dung được chuyện theo nghề này
10-4|What would you change about your job?|Bạn muốn thay đổi điều gì ở công việc?|I'd cut down on meetings|Mình sẽ giảm số cuộc họp|Some updates could easily go in an email|Có những cập nhật chỉ cần viết email là đủ|If I had an uninterrupted morning, I could get the hardest tasks out of the way early|Nếu có một buổi sáng liền mạch mình có thể xử lý sớm những việc khó nhất
11-1|What did you study at university?|Bạn học ngành gì ở đại học?|I studied business|Mình học kinh doanh|My favourite part was working on case studies|Mình thích nhất phần phân tích tình huống|It gave me a chance to see how a decision on paper could affect real people|Mình thấy được quyết định trên giấy có thể tác động tới con người ra sao
11-2|Where did you go to university?|Bạn học đại học ở đâu?|I went to a university near home|Mình học ở trường gần nhà|I could get there by bus in half an hour|Mình đi xe buýt mất nửa tiếng|That meant I could stay with my family throughout my degree|Nhờ vậy mình ở cùng gia đình suốt thời đại học
11-3|Do you still use what you learnt at university?|Bạn còn dùng kiến thức đại học không?|Yes, quite a lot|Có, khá nhiều|I use the basic ideas almost every day|Mình dùng kiến thức nền gần như mỗi ngày|The details have changed, but the way I approach problems is much the same|Chi tiết đã thay đổi nhưng cách tiếp cận vấn đề vẫn khá giống trước
20-1|Have you always lived in your hometown?|Bạn luôn sống ở quê mình à?|I've spent most of my life there|Mình sống ở đó phần lớn cuộc đời|I moved away briefly for work|Mình từng đi nơi khác làm một thời gian ngắn|Coming back made me appreciate how easy it is to see old friends here|Khi quay lại mình càng quý việc có thể dễ dàng gặp bạn cũ ở đây
20-2|What's your favourite thing about your hometown?|Bạn thích nhất điều gì ở quê mình?|I'd say the food|Có lẽ là đồ ăn|There's a little market near my home|Gần nhà mình có một khu chợ nhỏ|I love being able to walk there and get a hot breakfast in minutes|Mình thích việc đi bộ ra đó và có bữa sáng nóng hổi chỉ trong vài phút
20-3|How has your hometown changed since you were a child?|Quê bạn thay đổi thế nào từ hồi bạn còn nhỏ?|It's become busier|Nơi đó nhộn nhịp hơn|There used to be a field opposite our house|Đối diện nhà mình từng có một cánh đồng|Now there's a row of shops where we used to play after school|Giờ có một dãy cửa hàng ở nơi bọn mình từng chơi sau giờ học
20-4|Would you like to live there in the future?|Sau này bạn muốn sống ở đó không?|Yes, I think so|Có, mình nghĩ vậy|Most of the people I care about live nearby|Hầu hết người thân yêu đều sống gần đó|Even if I worked somewhere else for a while, I'd probably come back|Ngay cả nếu đi làm nơi khác một thời gian có lẽ mình vẫn sẽ trở về
21-1|Do you live alone or with other people?|Bạn sống một mình hay cùng người khác?|I share a flat with a friend|Mình ở chung căn hộ với bạn|We take turns doing the cooking|Bọn mình thay phiên nấu cơm|It's nice to have someone to talk to at the end of a long day|Sau ngày dài có người để trò chuyện là điều rất vui
40-1|What kind of music do you enjoy?|Bạn thích thể loại nhạc nào?|I enjoy instrumental music|Mình thích nhạc không lời|I find it easier to focus without lyrics|Không có lời thì mình dễ tập trung hơn|If I'm working on something tricky, I usually put on a quiet playlist|Khi làm việc khó mình hay bật danh sách nhạc nhẹ
41-1|Which instrument would you like to get better at?|Bạn muốn chơi nhạc cụ nào giỏi hơn?|I'd like to improve my piano playing|Mình muốn chơi piano tốt hơn|I can manage simple pieces quite well|Mình chơi được các bài đơn giản khá ổn|What I find tricky is keeping a steady rhythm with both hands|Điều mình thấy khó là giữ nhịp đều bằng cả hai tay
52-1|What do you like making on a computer?|Bạn thích tạo ra thứ gì trên máy tính?|I like making small tools|Mình thích làm các công cụ nhỏ|I usually start with a task I find repetitive|Mình thường bắt đầu từ việc phải lặp đi lặp lại|It's satisfying when a few lines of code save me ten minutes every day|Thật vui khi vài dòng mã giúp mình tiết kiệm mười phút mỗi ngày
60-1|Who do you usually cook for?|Bạn thường nấu ăn cho ai?|I mostly cook for myself|Mình chủ yếu nấu cho bản thân|That gives me room to experiment|Thế nên mình thoải mái thử nghiệm|If a dish goes wrong, I'm the only one who has to eat it|Nếu món ăn bị hỏng thì chỉ mình phải ăn thôi
80-1|Which languages are you learning at the moment?|Hiện tại bạn học những ngôn ngữ nào?|I'm working on my English|Mình đang trau dồi tiếng Anh|I can already hold a conversation|Mình đã có thể giao tiếp|What I want now is to explain more complicated ideas without pausing so much|Giờ mình muốn giải thích ý phức tạp mà không phải ngừng nhiều
81-1|What would you like to improve about your English?|Bạn muốn cải thiện gì ở tiếng Anh của mình?|I'd like to speak more fluently|Mình muốn nói trôi chảy hơn|I sometimes hesitate when I need a precise word|Đôi khi mình ngập ngừng khi cần từ chính xác|I'm practising explaining the same idea in several ways so I can keep going|Mình đang luyện diễn đạt một ý theo nhiều cách để tiếp tục mạch nói
110-1|Which hobby would you recommend to a friend?|Bạn sẽ gợi ý sở thích nào cho bạn bè?|I'd suggest cooking|Mình gợi ý nấu ăn|You can start with a dish you already love|Có thể bắt đầu với món mình đã thích|Even if it takes a few attempts, you get something useful out of the process|Dù phải thử vài lần bạn vẫn học được điều hữu ích
117-1|Do you like spending all your free time with other people?|Bạn có thích dành hết thời gian rảnh với người khác?|No, I need some time to myself|Không, mình cần thời gian riêng|I like having space to pursue my own interests|Mình thích có không gian theo đuổi sở thích riêng|It also gives us more to talk about when we meet up again|Nhờ đó khi gặp lại bọn mình có nhiều chuyện để nói hơn
118-1|Has a book ever changed the way you think?|Có cuốn sách nào thay đổi cách bạn suy nghĩ không?|Yes, a book about listening did|Có, một cuốn sách về lắng nghe|I used to jump in with advice straight away|Trước đây mình thường vội đưa lời khuyên|Now I try to find out whether the other person just wants to be heard|Giờ mình cố tìm hiểu liệu đối phương chỉ muốn được lắng nghe hay không`
      .split("\n")
      .map((line) => {
        const [key, en, vi, a, b, c, d, e, f] = line.split("|");
        return [
          "t" + key,
          {
            prompt: [en, vi],
            lines: [
              [a + ".", b + "."],
              [c + ".", d + "."],
              [e + ".", f + "."],
            ],
          },
        ];
      }),
  );
  function item(id) {
    const [i, j] = id.slice(1).split("-").map(Number);
    const t = topics[i],
      { act: a, av: v, gain: g, gv: w, past: p, pv: z } = t;
    const you = a.replace(/\bmy\b/g, "your").replace(/\bI\b/g, "you");
    if (interviews.has(id)) {
      const { prompt, lines } = interviews.get(id);
      return {
        id,
        t,
        j,
        prompt,
        answers: [lines.slice(0, 1), lines.slice(0, 2), lines],
        tip: tips[0],
        phrases: [
          [a, v],
          [g, w],
          [p, z],
        ],
      };
    }
    const reason = ["It helps me " + g + ".", "Việc đó giúp mình " + w + "."];
    const example = ["For instance, I " + p + ".", "Chẳng hạn, mình đã " + z + "."];
    const event = ["I " + p + ".", "Mình đã " + z + "."];
    const benefit = ["I find that " + a + " helps me " + g + ".", "Mình thấy " + v + " giúp mình " + w + "."];
    const prompt = [
      [t.q, t.qv],
      [
        "How often do you get around to " + you + "?",
        "Bạn dành thời gian " + v + " thường xuyên đến mức nào?",
      ],
      [
        "Can you tell me about a recent experience you had with " + you + "?",
        "Bạn kể một trải nghiệm gần đây khi " + v + " được không?",
      ],
      ["Did you enjoy " + you + " when you were younger?", "Hồi nhỏ hơn bạn có thích " + v + " không?"],
      [
        "If you had more free time, would you spend it " + you + "?",
        "Nếu rảnh hơn bạn có dành thời gian đó để " + v + " không?",
      ],
      ["Is there anything you dislike about " + you + "?", "Bạn không thích điều gì khi " + v + "?"],
      ["Would you recommend " + you + " to a friend?", "Bạn có khuyên bạn bè thử " + v + " không?"],
      [
        "Has your attitude towards " + you + " changed recently?",
        "Gần đây cách bạn nhìn nhận việc " + v + " có thay đổi không?",
      ],
      [
        "Would you like to spend more time " + you + " in the future?",
        "Sau này bạn muốn dành thêm thời gian " + v + " không?",
      ],
      ["What do you get out of " + you + "?", "Bạn nhận được gì từ việc " + v + "?"],
    ][j];
    const pair = (en, vi) => [en, vi];
    const direct = pair(t.reply + ".", t.rv + ".");
    const when = ["Last weekend", "A few weeks ago", "The other day", "A while ago"][i % 4];
    const whenVi = ["Cuối tuần trước", "Vài tuần trước", "Hôm nọ", "Cách đây một thời gian"][i % 4];
    const story = pair(when + ", I " + p + ".", whenVi + ", mình đã " + z + ".");
    const explain = pair(
      "One thing I like about " + a + " is that it helps me " + g + ".",
      "Một điều mình thích khi " + v + " là nó giúp mình " + w + ".",
    );
    const answers = [
      [[direct], [direct, reason], [direct, ...(i % 2 ? [story, explain] : [benefit, example])]],
      [
        [pair("Every now and then.", "Thỉnh thoảng thôi.")],
        [pair("It depends on how busy I am.", "Còn tùy mình bận đến đâu."), story],
        [
          pair("It tends to come in bursts.", "Mình thường làm theo từng đợt."),
          pair(
            "I can go for weeks without " + a + ", and then suddenly find time for it again.",
            "Có thể vài tuần mình không " + v + ", rồi bất chợt lại có thời gian.",
          ),
          story,
        ],
      ],
      [
        [event],
        [story, reason],
        [
          story,
          pair("It was a small thing, but it stuck with me.", "Chuyện nhỏ thôi nhưng mình nhớ mãi."),
          pair(
            "That's when I realised how much it helps me " + g + ".",
            "Khi đó mình nhận ra việc ấy giúp mình " + w + " đến mức nào.",
          ),
        ],
      ],
      [
        [pair("Not as much as I do now.", "Không thích bằng bây giờ.")],
        [pair("I used to have other interests.", "Trước đây mình có những sở thích khác."), benefit],
        [
          pair(
            "To be honest, I used to take it for granted.",
            "Thú thật, mình từng coi đó là điều hiển nhiên.",
          ),
          pair(
            "It wasn't until I got older that I realised it could help me " + g + ".",
            "Mãi khi lớn hơn mình mới nhận ra việc ấy có thể giúp mình " + w + ".",
          ),
          example,
        ],
      ],
      [
        [pair("Yes, I probably would.", "Có, chắc là mình sẽ làm.")],
        [
          pair(
            "If I had more time, I'd do it more often.",
            "Nếu có thêm thời gian mình sẽ làm thường xuyên hơn.",
          ),
          reason,
        ],
        [
          pair(
            "I'd be tempted, especially after my last experience.",
            "Mình cũng muốn, nhất là sau lần gần đây nhất.",
          ),
          story,
          pair(
            "If I had a bit more time to spare, I'd make " + a + " a priority.",
            "Nếu rảnh hơn một chút mình sẽ ưu tiên " + v + ".",
          ),
        ],
      ],
      [
        [pair("Sometimes it's hard to find the time.", "Đôi khi khó thu xếp thời gian.")],
        [
          pair("I don't like feeling rushed.", "Mình không thích cảm giác vội vã."),
          pair(
            "I enjoy " + a + " more when I have time to spare.",
            "Mình thích " + v + " hơn khi có thời gian rảnh.",
          ),
        ],
        [
          pair(
            "The only downside is fitting it into a busy week.",
            "Điểm bất tiện duy nhất là phải thu xếp giữa một tuần bận rộn.",
          ),
          pair(
            "Although I enjoy " + a + ", it can feel like a chore when I'm in a rush.",
            "Dù thích " + v + ", mình thấy nó giống việc phải làm khi đang vội.",
          ),
          pair(
            "So I try to leave myself some breathing space.",
            "Vì thế mình cố chừa chút thời gian thư thả.",
          ),
        ],
      ],
      [
        [pair("Yes, I'd recommend it.", "Có, mình sẽ khuyên thử.")],
        [pair("I think my friends should give it a go.", "Mình nghĩ bạn bè mình nên thử."), reason],
        [
          pair("It would depend on the friend.", "Cũng tùy người bạn đó."),
          pair(
            "I'd tell them how " + a + " helps me " + g + ", and let them decide.",
            "Mình sẽ kể việc " + v + " giúp mình " + w + " thế nào rồi để họ tự quyết.",
          ),
          pair(
            "I don't think anyone should feel pressured into it.",
            "Mình nghĩ không ai nên thấy bị ép làm điều đó.",
          ),
        ],
      ],
      [
        [pair("Yes, I appreciate it more now.", "Có, giờ mình trân trọng việc ấy hơn.")],
        [
          pair("I've started to enjoy " + a + " more lately.", "Gần đây mình bắt đầu thích " + v + " hơn."),
          story,
        ],
        [
          pair("I've come to see it as time well spent.", "Mình dần thấy đó là khoảng thời gian đáng bỏ ra."),
          story,
          pair(
            "What surprised me was how much it helped me " + g + ".",
            "Điều khiến mình ngạc nhiên là nó đã giúp mình " + w + " rất nhiều.",
          ),
        ],
      ],
      [
        [pair("I'd like to, yes.", "Có, mình muốn thế.")],
        [
          pair("I'd like to make more time for " + a + ".", "Mình muốn dành thêm thời gian " + v + "."),
          reason,
        ],
        [
          pair(
            "I'd like to make room for it without turning it into another obligation.",
            "Mình muốn dành thời gian cho việc đó mà không biến nó thành nghĩa vụ.",
          ),
          explain,
          pair(
            "Even an occasional free afternoon would make a difference.",
            "Chỉ cần thỉnh thoảng có một buổi chiều rảnh cũng đủ tạo khác biệt.",
          ),
        ],
      ],
      [
        [reason],
        [pair("It means I can " + g + ".", "Nhờ đó mình có thể " + w + "."), example],
        [
          pair(
            "For me, the real benefit is being able to " + g + ".",
            "Với mình, lợi ích thật sự là có thể " + w + ".",
          ),
          story,
          pair(
            "It's a good example of what I can get out of " + a + ".",
            "Đó là ví dụ rõ về điều mình có thể nhận được từ việc " + v + ".",
          ),
        ],
      ],
    ][j];
    return {
      id,
      t,
      j,
      prompt,
      answers,
      tip: tips[j],
      phrases: [
        [a, v],
        [g, w],
        [p, z],
      ],
    };
  }
  const ids = topics.flatMap((t) => tips.map((_, j) => "t" + t.i + "-" + j));
  const valid = new Set(ids);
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
        val.at < 9e15
      )
        practice[key] = { count: val.count, at: val.at };
    }
    return {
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
    const sets = [
      [0, 1, 3, 8],
      [0, 9, 2, 5],
      [0, 7, 4, 6],
    ];
    return chosen.flatMap((i, k) => sets[k].map((j) => "t" + i + "-" + j));
  }
  return { topics, groups, item, ids, restore, profile, save, importProfile, mock };
})();
