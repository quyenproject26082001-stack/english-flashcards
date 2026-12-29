// title | rule | sentence with [key/distractor/distractor] | translation
const grammarSource = {
A1:`=Động từ be
I am|Chủ ngữ I đi với am ở hiện tại.|I [am/is/are] at #.|Tôi đang ở #.
Be số ít|Dùng is với một người hoặc một vật ở ngôi thứ ba số ít, kể cả khi chủ ngữ là một cụm như my seat.|% [is/am/are] ready.|% đã sẵn sàng.
Be số nhiều|Chủ ngữ số nhiều đi với are.|+ [are/is/am] here.|+ ở đây.
Phủ định với be|Đặt not ngay sau be. Không thêm do.|% [is not/does not be/not is] at #.|% không có mặt ở #.
Câu hỏi với be|Khi chủ ngữ là he, she, it hoặc một danh từ số ít, đưa is ra trước chủ ngữ để hỏi.|[Is/Do/Are] @ ready?|@ đã sẵn sàng chưa?
=Đại từ
Đại từ chủ ngữ|Dùng we ở vị trí chủ ngữ. Us là tân ngữ, our đứng trước danh từ.|[We/Us/Our] are at #.|Chúng tôi ở #.
Tân ngữ|Khi nói về chính mình, dùng I làm chủ ngữ và me làm tân ngữ của động từ hoặc giới từ.|% knows [me/I/my].|% biết tôi.
Tính từ sở hữu|Đặt my trước danh từ để nói về sự sở hữu.|% is [my/mine/me] friend.|% là bạn tôi.
Đại từ sở hữu|Mine đứng độc lập, thay cho my và danh từ đã biết.|@ is [mine/my/me].|@ là của tôi.
Sở hữu cách|Tên riêng số ít thêm ’s trước vật thuộc sở hữu.|This is [%'s/%s/%s'] bag.|Đây là túi của %.
=Danh từ và mạo từ
Mạo từ a|Khi giới thiệu một vật đếm được số ít chưa xác định, dùng a nếu từ ngay sau bắt đầu bằng âm phụ âm.|% has [a/an/many] dog.|% có một con chó.
Mạo từ an|Dùng an cho một vật chưa xác định nếu âm tiếp theo là nguyên âm. Trong an empty table, hãy nghe âm đầu của empty.|% has [an/a/many] umbrella.|% có một chiếc ô.
Mạo từ the|Dùng the khi cả hai người đã biết vật nào đang được nói tới.|% has a bike. [The/An/These] bike is red.|% có một chiếc xe đạp. Chiếc xe ấy màu đỏ.
Số nhiều thường|Khi đếm từ hai trở lên, dùng dạng số nhiều. Phần lớn danh từ thêm s hoặc es.|% has two [cats/cat/cat's].|% có hai con mèo.
Số nhiều bất quy tắc|Số nhiều của child là children.|% has three [children/child/childs].|% có ba người con.
Danh từ không đếm được|Milk, rice và water thường không đếm được khi chỉ chất. Khi làm chủ ngữ theo nghĩa này, chúng đi với động từ số ít.|The water at # [is/are/am] cold.|Nước ở # lạnh.
=Thì hiện tại
Hiện tại đơn · I|Sau I dùng động từ nguyên mẫu không to để nói về thói quen.|I [~0/~1/~4] every Monday.|Tôi ~ vào mỗi thứ Hai.
Hiện tại đơn · ngôi ba|Ở hiện tại đơn, thêm s hoặc es sau động từ thường khi chủ ngữ là ngôi thứ ba số ít. Take thành takes, wash thành washes.|% [~1/~0/~4] every week.|% ~ mỗi tuần.
Have và has|Dùng has với ngôi ba số ít ở hiện tại đơn.|% [has/have/having] a new phone.|% có điện thoại mới.
Phủ định với do|Sau I dùng do not và động từ nguyên mẫu.|I [do not/does not/am not] ~0 on Sundays.|Tôi không ~ vào Chủ nhật.
Phủ định với does|Sau does not, động từ chính trở về nguyên mẫu.|% does not [~0/~1/~4].|% không ~.
Hỏi với do|Đưa do ra trước you. Giữ động từ chính ở nguyên mẫu.|[Do/Does/Are] you ~0 every day?|Bạn có ~ mỗi ngày không?
Hỏi với does|Dùng Does trước chủ ngữ ngôi ba số ít và động từ nguyên mẫu.|[Does/Do/Is] % ~0 every day?|% có ~ mỗi ngày không?
Hiện tại tiếp diễn|Để tả việc đang diễn ra, chia be theo chủ ngữ và dùng V-ing. Chỉ thêm ing mà thiếu be thì câu chưa đủ động từ.|% is [~4/~0/~1] right now.|Ngay bây giờ % đang ~.
Tiếp diễn · câu hỏi|Đảo are lên trước you và giữ động từ dạng ing.|[Are/Does/Do] you ~4 now?|Bạn đang ~ à?
=Cấu trúc câu
There is|There is giới thiệu một vật số ít.|There [is/are/am] a clock at #.|Có một chiếc đồng hồ ở #.
There are|Trong văn viết chuẩn dùng there are trước nhiều vật.|There [are/is/am] two chairs at #.|Có hai chiếc ghế ở #.
Mệnh lệnh|Bắt đầu lời yêu cầu bằng động từ nguyên mẫu.|Please [~0/~1/~4].|Làm ơn hãy ~.
Mệnh lệnh phủ định|Dùng do not trước động từ nguyên mẫu để yêu cầu ai đừng làm gì.|Do not [~0/~1/~4] yet.|Khoan hãy ~.
Can chỉ khả năng|Sau can dùng động từ nguyên mẫu không to.|% can [~0/to ~0/~1].|% có thể ~.
Let’s đề nghị|Sau let’s dùng động từ nguyên mẫu không to.|Let's [~0/~4/to ~0] now.|Chúng ta hãy ~ ngay nhé.
=Giới từ và câu hỏi
At với giờ|Dùng at trước thời điểm tính bằng giờ.|% starts work [at/on/in] nine o'clock.|% bắt đầu làm việc lúc chín giờ.
On với ngày|Dùng on trước tên ngày trong tuần.|% works [on/at/in] Mondays.|% làm việc vào các ngày thứ Hai.
In với tháng|Dùng in khi chỉ tháng, không có ngày cụ thể.|% starts school [in/at/on] September.|% bắt đầu đi học vào tháng Chín.
To chỉ hướng|Dùng to để chỉ điểm đến với các động từ di chuyển như go, cycle. Với home, nói go home.|% goes [to/at/on] # every day.|% đến # mỗi ngày.
Where|Dùng where để hỏi địa điểm.|[Where/When/Why] is %? At home.|% đang ở đâu? Ở nhà.
When|Dùng when để hỏi thời điểm.|[When/Where/Who] does % leave? At noon.|% đi lúc nào? Lúc trưa.
How old|Dùng how old để hỏi tuổi.|[How old/How many/How much] is %? Twenty years old.|% bao nhiêu tuổi? Hai mươi tuổi.
How many|Dùng how many với danh từ đếm được số nhiều.|[How many/How much/How old] books does % own?|% có bao nhiêu cuốn sách?
How much|Dùng how much trước danh từ không đếm được để hỏi lượng.|[How much/How many/How old] water does % need?|% cần bao nhiêu nước?
=Thành phần câu
Chủ ngữ và động từ|Câu kể thông thường đặt chủ ngữ trước động từ đã chia.|[% works/Works % to/% working] at #.|% làm việc ở #.
Chủ ngữ, động từ và tân ngữ|Đặt vật chịu tác động sau ngoại động từ trong câu kể trung tính.|% [likes music/music likes to/like music] very much.|% rất thích âm nhạc.
Tính từ sau be|Sau be hoặc động từ nối như look, dùng tính từ để miêu tả chủ ngữ.|% is [happy/happily/happiness].|% vui vẻ.
Tính từ trước danh từ|Tính từ tiếng Anh thường đứng trước danh từ và không thêm s.|% has two [red bags/reds bags/bags redly].|% có hai chiếc túi đỏ.
Hai tân ngữ với give|Give có thể nhận người nhận trước rồi tới vật được trao.|Please give [me a pen/I a pen/a pen I], %.|Làm ơn đưa tôi một chiếc bút, %.
It chỉ thời tiết|Dùng it làm chủ ngữ hình thức khi nói về thời tiết.|[It/He there/There it] is raining outside #.|Trời đang mưa bên ngoài #.
It chỉ giờ|Dùng it làm chủ ngữ để báo giờ.|[It/They/There are] is six o'clock at #.|Ở # bây giờ là sáu giờ.
This và that|This đi với danh từ số ít ở gần người nói.|[This/These/Those] key belongs to %.|Chiếc chìa khóa này là của %.
These và those|Those chỉ nhiều đối tượng ở xa.|[Those/That/This] houses over there belong to %.|Những căn nhà đằng kia thuộc về %.
Nghề nghiệp với a|Danh từ chỉ nghề đếm được số ít cần từ hạn định như a.|% is [a/an/many] doctor.|% là bác sĩ.
=Câu hỏi cơ bản
What hỏi sự vật|What dùng để hỏi tên hoặc thông tin về vật.|[What/Who/Where] is % reading? A novel.|% đang đọc gì? Một cuốn tiểu thuyết.
Who hỏi người|Who làm chủ ngữ câu hỏi, không thêm do trong câu hỏi trung tính.|[Who/Where/When] knows %? My sister does.|Ai biết %? Chị tôi biết.
Why hỏi lý do|Dùng why để hỏi nguyên nhân và because để dẫn câu trả lời.|[Why/Where/Who] is % here? Because I called.|Tại sao % ở đây? Vì tôi đã gọi.
Whose hỏi sở hữu|Whose đứng trước vật được hỏi về chủ sở hữu.|[Whose/Who/Who's] bag is this? It belongs to %.|Đây là túi của ai? Của %.
How often|How often hỏi tần suất, thường trả lời bằng số lần.|[How often/How far/How long] does % swim? Twice a week.|% bơi bao lâu một lần? Hai lần mỗi tuần.
Trả lời ngắn với do|Lặp trợ động từ của câu hỏi thay vì lặp động từ chính.|Do you know %? Yes, I [do/am/does].|Bạn biết % không? Có.
Trả lời ngắn với be|Khi được hỏi Are you …?, có thể trả lời Yes, I am hoặc No, I'm not. Giữ be trong câu trả lời.|Are you at #? Yes, I [am/are/do].|Bạn ở # à? Đúng vậy.
=Giới từ cơ bản
Phương tiện với by|By và tên phương tiện không có mạo từ trong mẫu chỉ cách đi lại.|% travels [by/at/with] bus.|% đi lại bằng xe buýt.
Trên bề mặt|Dùng on khi một vật nằm trên hoặc gắn vào bề mặt, kể cả bề mặt thẳng đứng như tường.|% put a sticker [on/among/during] the flat surface of the desk.|% dán một nhãn lên mặt bàn.
Between hai đối tượng|Giữa hai đối tượng xác định dùng between A and B.|A café is between # [and/or/nor] the park.|Một quán cà phê nằm giữa # và công viên.`,
A2:`=Quá khứ
Was|Dùng was trong câu kể quá khứ với I, he, she, it và danh từ số ít. You vẫn đi với were.|% [was/were/is] at # yesterday.|Hôm qua % ở #.
Were|Dùng were ở quá khứ với you, we, they và chủ ngữ số nhiều.|+ [were/was/are] here yesterday.|Hôm qua + ở đây.
Quá khứ đơn|Dùng V2 kể sự việc đã kết thúc trong quá khứ. Với động từ có quy tắc như rent, thêm ed.|% [~2/~1/~4] yesterday.|Hôm qua % đã ~.
Động từ bất quy tắc|Một số động từ đổi dạng khi kể chuyện đã qua. Go thành went, take thành took. Gone và taken là dạng V3.|% [went/goes/gone] to # last week.|Tuần trước % đã đến #.
Did not|Sau did not dùng nguyên mẫu vì did đã mang dấu quá khứ.|% did not [~0/~2/~4] yesterday.|Hôm qua % không ~.
Hỏi quá khứ|Did đứng đầu câu hỏi quá khứ đơn với động từ thường.|[Did/Does/Was] % ~0 yesterday?|Hôm qua % có ~ không?
Quá khứ tiếp diễn|Dùng was hoặc were cùng V-ing để diễn tả việc đang diễn ra tại một thời điểm trong quá khứ.|% was [~4/~0/~1] at noon yesterday.|Trưa hôm qua % đang ~.
Hành động xen vào|Việc đang diễn ra dùng quá khứ tiếp diễn, sự kiện xen vào dùng quá khứ đơn.|I was ~4 when % [called/calls/calling].|Tôi đang ~ thì % gọi.
Ago|Đặt ago sau khoảng thời gian tính ngược từ hiện tại.|% left two hours [ago/since/during].|% đã đi cách đây hai tiếng.
Used to|Dùng used to và động từ gốc để nói về thói quen hoặc trạng thái trước đây đã thay đổi. Không chia động từ lần thứ hai.|% used to [~0/~4/~1].|% từng thường xuyên ~.
=Tương lai
Will|Sau will dùng nguyên mẫu không to.|% will [~0/~1/~4] tomorrow.|Ngày mai % sẽ ~.
Won’t|Won’t là dạng rút gọn của will not, theo sau là nguyên mẫu.|I won't [~0/~2/to ~0] today.|Hôm nay tôi sẽ không ~.
Be going to|Kế hoạch dùng am, is hoặc are theo chủ ngữ trước going to.|% [is/are/am] going to ~0.|% định ~.
Hiện tại tiếp diễn chỉ lịch hẹn|Dùng be và V-ing với mốc tương lai cho kế hoạch đã sắp xếp.|We are [meeting/meet/met] % tomorrow.|Ngày mai chúng tôi có hẹn gặp %.
Lịch trình|Dùng hiện tại đơn với thời gian biểu cố định.|The bus to # [leaves/leave/leaving] at six every day.|Xe buýt đến # khởi hành lúc sáu giờ mỗi ngày.
=Hoàn thành
Have và V3|Hiện tại hoàn thành của I dùng have và quá khứ phân từ.|I [have/has/am] already ~3.|Tôi đã ~ rồi.
Has và V3|Chủ ngữ ngôi ba số ít dùng has và V3.|% has already [~3/~0/~4].|% đã ~ rồi.
Ever|Hỏi trải nghiệm tới hiện tại với Have you ever và V3.|Have you ever [~3/~0/~4]?|Bạn đã bao giờ ~ chưa?
Yet|Yet cuối câu phủ định diễn tả tới giờ vẫn chưa xảy ra.|% hasn't ~3 [yet/ago/last night].|% vẫn chưa ~.
Since và for|Since nêu điểm bắt đầu như March hoặc 2020. For nêu độ dài như six months.|% has lived here [since/for/during] 2020.|% sống ở đây từ năm 2020.
For chỉ khoảng thời gian|For đi với độ dài thời gian.|% has worked here [for/since/ago] five years.|% đã làm ở đây được năm năm.
=So sánh và bổ nghĩa
So sánh hơn ngắn|Tính từ ngắn thêm er, sau đó là than.|% is [taller/tallest/more taller] than me.|% cao hơn tôi.
So sánh hơn dài|Dùng more với tính từ dài trước than.|@ is [more useful/most useful/usefuller] than I expected.|@ hữu ích hơn tôi tưởng.
So sánh nhất|Dùng the và dạng so sánh nhất để chọn người hoặc vật nổi bật nhất trong một nhóm.|% is the [youngest/younger/most youngest] person here.|% là người trẻ nhất ở đây.
Good và better|So sánh hơn bất quy tắc của good là better.|@ is [better/gooder/best] than the old one.|@ tốt hơn bản cũ.
So sánh bằng|Giữa hai từ as dùng dạng tính từ gốc.|% is as [busy/busier/busiest] as I am.|% bận như tôi.
Too và to|Too cộng tính từ rồi to và nguyên mẫu diễn tả vượt mức cho phép.|% is too tired [to ~0/~1/~2].|% quá mệt nên không thể ~.
Enough|Enough đứng sau tính từ và trước to-infinitive.|% is [old enough/enough old/old much] to drive.|% đủ tuổi lái xe.
Trạng từ chỉ cách thức|Dùng trạng từ để bổ nghĩa cho hành động.|% speaks English [fluently/fluent/fluency].|% nói tiếng Anh trôi chảy.
Trạng từ tần suất|Vị trí trung tính của always là trước động từ thường và sau be.|% [is always/always be/are always] polite.|% luôn lịch sự.
=Lượng từ và đại từ
Some|Some đi với danh từ số nhiều hoặc không đếm được trong lời mời.|Would % like [some/a/many] tea in this cup?|% có muốn dùng chút trà trong cốc này không?
Any|Trong câu hỏi trung tính dùng any trước danh từ số nhiều.|Does % have [any/a/much] questions?|% có câu hỏi nào không?
A few|A few đi với danh từ đếm được số nhiều.|% has [a few/a little/much] friends here.|% có vài người bạn ở đây.
A little|A little đi với danh từ không đếm được.|% needs [a little/a few/many] advice.|% cần một chút lời khuyên.
Every|Sau every dùng danh từ đếm được số ít.|% reads every [message/messages/messaging] carefully.|% đọc kỹ từng tin nhắn.
Phản thân|Khi chủ ngữ I và tân ngữ cùng chỉ một người, dùng myself.|I introduced [myself/my/itself] to %.|Tôi tự giới thiệu mình với %.
This và these|These đi với danh từ số nhiều ở gần.|[These/This/That] shoes belong to %.|Đôi giày này là của %.
=Động từ và liên kết
Should|Should đưa ra lời khuyên, theo sau là nguyên mẫu.|% should [~0/~1/to ~0].|% nên ~.
Must|Must diễn tả nghĩa vụ, theo sau là nguyên mẫu.|You must [~0/~4/to ~0] first.|Bạn phải ~ trước.
Have to|Ngôi ba số ít ở hiện tại dùng has to.|% [has to/have to/having to] ~0 today.|Hôm nay % phải ~.
Không bắt buộc|Don’t have to diễn tả không có nghĩa vụ, khác với mustn’t chỉ cấm đoán.|It's optional. You [don't have to/mustn't/can't] ~0, but you may.|Đây là việc tùy chọn. Bạn không buộc phải ~ nhưng vẫn có thể làm.
Want to|Sau want dùng to và nguyên mẫu.|% wants [to ~0/~1/~2].|% muốn ~.
Enjoy doing|Enjoy nhận bổ ngữ động từ dạng ing.|% enjoys [~4/to ~0/~1].|% thích việc ~.
Would like|Would like theo sau bởi to-infinitive khi nói điều muốn làm.|I would like [to ~0/~1/~2].|Tôi muốn ~.
Giới từ và V-ing|Động từ đứng ngay sau giới từ before dùng dạng ing.|Call % before [~4/~2/to ~0].|Hãy gọi % trước khi ~.
Because|Because dẫn một mệnh đề có chủ ngữ và động từ.|% stayed home [because/because of/despite] it was raining.|% ở nhà vì trời mưa.
Although|Although đứng trước mệnh đề nhượng bộ, không đi cùng but trong mẫu này.|[Although/Despite/In spite of] % was tired, we kept walking.|Dù % mệt, chúng tôi vẫn đi tiếp.
If loại 0|Điều kiện diễn tả quy luật dùng hiện tại đơn ở cả hai vế.|If % heats ice enough, it [melts/melting/melt].|Nếu % làm nóng nước đá đủ mức, nó tan.
If loại 1|Vế if chỉ khả năng thực ở tương lai dùng hiện tại đơn.|If % [agrees/will agrees/agree], I will ~0.|Nếu % đồng ý, tôi sẽ ~.
Who chỉ người|Who thay cho người và làm chủ ngữ trong mệnh đề quan hệ.|% is the person [who/which/where] helped me.|% là người đã giúp tôi.
=Mạo từ và lượng từ
Không mạo từ trước môn học|Tên môn học theo nghĩa chung thường không dùng mạo từ.|% studies [biology/a biology/an biology] at university.|% học sinh học ở đại học.
The với nhạc cụ|Mẫu phổ biến play the và tên nhạc cụ.|% plays [the piano/an piano/many piano] at concerts.|% chơi đàn piano trong các buổi hòa nhạc.
A hay an theo âm|Chọn mạo từ theo âm đầu. Trong hour và honest, h không được phát âm nên dùng an.|% waited for [an/a/some of] hour.|% đã chờ một tiếng.
A trước âm /j/|University, uniform và used bắt đầu bằng âm phụ âm như trong yes nên dùng a.|% works at [a/an/many] university.|% làm việc ở một trường đại học.
Đơn vị của danh từ khối|Advice và information không đếm trực tiếp trong cách dùng này. Đếm bằng a piece of hoặc số đếm và pieces of.|% gave me two [pieces of advice/advices/piece of advice].|% cho tôi hai lời khuyên.
A lot of|A lot of dùng được với cả danh từ đếm được và không đếm được.|% has a lot [of/for/at] homework.|% có nhiều bài tập về nhà.
Too much|Too much chỉ lượng quá mức của danh từ không đếm được.|% drank too [much/many/few] coffee.|% uống quá nhiều cà phê.
Too many|Too many chỉ số lượng quá mức của danh từ số nhiều.|% received too [many/much/little] emails.|% nhận quá nhiều email.
Enough trước danh từ|Đặt enough trước danh từ chỉ thứ có đủ.|% has [enough time/enough times/time enough to] to help.|% có đủ thời gian để giúp.
No và danh từ|No đứng trực tiếp trước danh từ để diễn tả không có.|% has [no/not/none] pets.|% không có thú cưng.
=Cụm động từ và đại từ
Turn it off|Với cụm động từ tách được, đại từ tân ngữ đặt giữa động từ và tiểu từ.|%, please [turn it off/turn off it/turn it to off].|%, hãy tắt nó đi.
Look for|Cụm look for không tách được, đặt tân ngữ sau for.|% is [looking for it/looking it for/look for it].|% đang tìm nó.
Everybody|Đại từ bất định everybody dùng động từ số ít.|Everybody at # [is/are/am] ready.|Mọi người ở # đã sẵn sàng.
Something và tính từ|Tính từ bổ nghĩa cho something đặt ngay sau nó.|% needs [something warm/warm something of/something warmly].|% cần thứ gì đó ấm.
One và ones|Ones thay danh từ đếm được số nhiều đã nhắc đến.|Of these pens, % prefers the blue [ones/one's/ones of].|Trong các bút này, % thích những chiếc màu xanh.
=Liên từ và giới từ
From … to|Nêu điểm đầu và cuối khoảng thời gian bằng from và to.|% works from nine [to/at/since] five.|% làm việc từ chín giờ đến năm giờ.
At night|Nói chung về ban đêm dùng at night.|% often works [at/on/to] night.|% thường làm việc ban đêm.
Adjective và giới từ|Interested in đi với danh từ hoặc V-ing.|% is interested [in/on/to] photography.|% thích nhiếp ảnh.
And và song song|Hai động từ cùng chủ ngữ ở hiện tại đơn cùng phải chia đúng ngôi.|% sings and [plays/play/playing] the guitar.|% hát và chơi đàn ghi-ta.
So chỉ kết quả|So nối nguyên nhân với kết quả ở mệnh đề sau.|It was raining, [so/despite/because of] % took an umbrella.|Trời mưa nên % mang ô.`,
B1:`=Thì và thể
Hiện tại hoàn thành tiếp diễn|Dùng have hoặc has been và V-ing để nhấn vào quá trình bắt đầu trước đây và còn liên quan tới hiện tại.|% has been [working/work/works] at # since May.|% làm việc ở # liên tục từ tháng Năm.
Quá khứ hoàn thành|Had và V3 chỉ việc đã hoàn tất trước một mốc quá khứ.|By the time I arrived, % had [~3/~0/~4].|Khi tôi tới thì % đã ~ xong.
Tương lai tiếp diễn|Will be và V-ing chỉ việc sẽ đang diễn ra.|This time tomorrow, % will be [~4/~0/~1].|Giờ này ngày mai % sẽ đang ~.
Been và gone|Has gone thường ngụ ý người đó đã đi và chưa về. Has been to thường nói về trải nghiệm đi đến một nơi và đã trở về.|% has [gone/went/go] to # and is still there.|% đã đến # và vẫn còn ở đó.
Động từ trạng thái|Know và own thường mô tả trạng thái. Khi chỉ sự hiểu biết hay quyền sở hữu, dùng dạng đơn.|% [knows/is knowing/know] the answer.|% biết đáp án.
How long|Hỏi độ dài của trạng thái còn tiếp diễn bằng how long và hiện tại hoàn thành.|How long [has % known/does % known/has % know] you?|% đã quen bạn bao lâu rồi?
Mốc quá khứ đã kết thúc|Khi nói rõ thời gian đã khép lại như last night hoặc in 2018, dùng quá khứ đơn cho sự việc đã xảy ra.|% [~2/has ~3/~1] last night.|Tối qua % đã ~.
Just với hiện tại hoàn thành|Trong mẫu has just, dùng V3 sau just.|% has just [~3/~0/~1].|% vừa mới ~.
Mệnh đề thời gian tương lai|Dùng hiện tại đơn sau when hoặc as soon as trong mệnh đề thời gian nói về tương lai.|I'll call as soon as % [arrives/arrive/will arrives].|Tôi sẽ gọi ngay khi % tới.
Until|Not … until nhấn mạnh phải tới một mốc mới xảy ra.|I won't ~0 [until/during/since] % arrives.|Tôi sẽ đợi tới khi % đến mới ~.
=Bị động
Hiện tại đơn bị động|Chủ ngữ số ít nhận hành động dùng is và V3.|@ is [checked/check/checking] by our team every week.|@ được nhóm chúng tôi kiểm tra mỗi tuần.
Quá khứ đơn bị động|Was hoặc were theo số của chủ ngữ, sau đó là V3.|+ [were/was/are] delivered yesterday.|+ đã được giao hôm qua.
Tương lai bị động|Dùng will be và V3 khi chủ ngữ nhận hành động.|@ will [be reviewed/be reviewing/reviewed] by % tomorrow.|@ sẽ được % xem xét ngày mai.
Bị động tiếp diễn|Is being và V3 diễn tả việc đang được thực hiện.|@ is [being edited/being edit/be edited] now.|@ đang được chỉnh sửa.
Bị động hoàn thành|Has been và V3 nhấn mạnh kết quả đã hoàn tất.|@ has [been approved/be approved/been approve].|@ đã được phê duyệt.
Bị động với modal|Sau must dùng be và V3 trong câu bị động.|+ must [be sent/be send/sent] today.|+ phải được gửi hôm nay.
Tác nhân với by|By giới thiệu người thực hiện hành động trong câu bị động.|@ was written [by/with/from] %.|@ do % viết.
Hai tân ngữ|Người nhận có thể trở thành chủ ngữ bị động của give.|% [was given/was gave/did given] a key.|% được trao một chiếc chìa khóa.
=Điều kiện và mong ước
Điều kiện loại 2|Giả định xa thực tế ở hiện tại dùng if và quá khứ đơn, vế chính dùng would.|If % [had/has/will have] more time, we would travel together.|Nếu % có nhiều thời gian hơn, chúng tôi sẽ đi du lịch cùng nhau.
If I were|Trong giả định trang trọng, dùng were cho mọi ngôi với be.|If I [were/am/will be] you, I would ~0.|Nếu là bạn, tôi sẽ ~.
Unless|Unless mang nghĩa nếu không. Tránh thêm phủ định làm đảo nghĩa mong muốn.|Unless % [calls/call/will calls], I'll ~0.|Nếu % không gọi, tôi sẽ ~.
Wish ở hiện tại|Wish và quá khứ đơn diễn tả điều trái với hiện tại.|I wish I [knew/know/will know] where % lives.|Ước gì tôi biết % sống ở đâu.
Wish với could|Could sau wish diễn tả khả năng còn thiếu.|I wish I could [~0/~4/to ~0].|Ước gì tôi có thể ~.
In case|In case chỉ sự đề phòng trước một khả năng.|Take a map in case % [gets/get/will gets] lost.|Hãy mang bản đồ phòng khi % bị lạc.
As long as|Điều kiện cần để được phép làm gì dùng as long as và mệnh đề.|You can ~0 as long as % [agrees/agree/agreeing].|Bạn có thể ~ miễn là % đồng ý.
=Động từ khuyết thiếu
May chỉ khả năng|May và nguyên mẫu diễn tả khả năng chưa chắc chắn.|% may [~0/to ~0/~1] later.|Có thể lát nữa % sẽ ~.
Might not|Đặt not sau might rồi đến nguyên mẫu.|% might not [~0/~2/to ~0].|Có thể % sẽ không ~.
Could lịch sự|Could you và nguyên mẫu dùng để nhờ vả.|Could you [~0/~4/to ~0] for me?|Bạn có thể ~ giúp tôi được không?
Must suy đoán|Dùng must be khi suy luận với độ tin cậy cao.|The lights are on. % must [be/is/being] home.|Đèn đang sáng. Hẳn % đang ở nhà.
Can’t suy đoán|Can’t be chỉ kết luận rằng điều gì khó có thể đúng.|% is abroad, so that [can't be/must be/can't is] % at the door.|% đang ở nước ngoài nên người ngoài cửa không thể là %.
Needn’t|Needn’t làm trợ động từ, theo sau là nguyên mẫu.|You needn't [~0/to ~0/~4] twice.|Bạn không cần ~ hai lần.
Be able to|Sau will dùng be able to thay cho việc ghép hai modal.|% will [be able to/can/be able] ~0 soon.|% sẽ sớm có thể ~.
Had better|Sau had better dùng nguyên mẫu không to.|We had better [~0/~4/to ~0] now.|Tốt hơn hết chúng ta nên ~ ngay.
=Quan hệ và câu hỏi
Which chỉ vật|Which thay vật và làm chủ ngữ mệnh đề quan hệ.|@, [which/who/where] arrived today, is long.|@ đến hôm nay và khá dài.
Whose|Whose đi trước danh từ để chỉ sở hữu.|% is the writer [whose/who/whom] book won.|% là tác giả có cuốn sách đoạt giải.
Where chỉ nơi|Where thay cho cụm giới từ chỉ nơi chốn trong mệnh đề quan hệ.|This is the town [where/which/what] % grew up.|Đây là thị trấn nơi % lớn lên.
When chỉ thời điểm|When nối danh từ chỉ thời điểm với mệnh đề hoàn chỉnh.|I remember the day [when/what/who] % arrived.|Tôi nhớ ngày % đến.
That trong mệnh đề xác định|That có thể làm chủ ngữ thay vật ở mệnh đề không có dấu phẩy.|Show % the file [that/where/what] contains the data.|Hãy cho % xem tệp chứa dữ liệu.
Bỏ đại từ quan hệ|Có thể bỏ đại từ làm tân ngữ. Không lặp lại tân ngữ đó sau động từ.|The book % [bought/bought it/buying] is here.|Cuốn sách % mua ở đây.
Câu hỏi gián tiếp|Trong câu hỏi lồng dùng trật tự chủ ngữ rồi động từ.|Do you know where [% lives/does % live/lives %]?|Bạn biết % sống ở đâu không?
Câu hỏi đuôi khẳng định|Mệnh đề chính khẳng định dùng đuôi phủ định với cùng trợ động từ.|You know %, [don't you/do you/aren't you]?|Bạn biết %, đúng không?
Câu hỏi đuôi phủ định|Vế trước có not thì đuôi khẳng định.|You don't know %, [do you/don't you/are you]?|Bạn không biết %, phải không?
=Gián tiếp và bổ ngữ
Say và tell|Tell cần người nghe ngay sau động từ trong mẫu tell someone that.|% [told/said/spoke] me that the shop was closed.|% nói với tôi rằng cửa hàng đã đóng cửa.
Tường thuật mệnh lệnh|Tell someone to do diễn đạt yêu cầu gián tiếp.|% told me [to ~0/~1/~2].|% bảo tôi ~.
Tường thuật yêu cầu phủ định|Đặt not trước to-infinitive trong mẫu yêu cầu phủ định.|% asked us [not to ~0/don't ~0/not ~1].|% đề nghị chúng tôi đừng ~.
Tường thuật yes/no|Dùng whether hoặc if với trật tự câu kể.|% asked whether [I was/was I/did I be] ready.|% hỏi tôi đã sẵn sàng chưa.
Would trong lời kể|Khi lùi thì của will, dùng would và nguyên mẫu.|% said we would [~0/~1/~2].|% nói chúng ta sẽ ~.
Decide to|Sau decide dùng to-infinitive.|% decided [to ~0/~4/~2].|% đã quyết định ~.
Avoid doing|Sau avoid dùng danh động từ.|% avoids [~4/to ~0/~1].|% tránh việc ~.
Suggest doing|Khi không nêu người thực hiện, có thể dùng suggest và V-ing.|% suggested [~4/to ~0/us to ~0].|% đề nghị nên ~.
Ask someone to|Ask và tân ngữ đi với to-infinitive.|Can you ask % [to ~0/~1/~2]?|Bạn có thể nhờ % ~ không?
Make someone do|Make chủ động với nghĩa bắt làm dùng tân ngữ rồi nguyên mẫu không to.|% made me [~0/to ~0/~2].|% bắt tôi ~.
Let someone do|Let chỉ cho phép, dùng động từ nguyên mẫu không to.|% let us [~0/to ~0/~2].|% cho phép chúng tôi ~.
Would rather|Would rather cùng chủ ngữ dùng nguyên mẫu không to.|I'd rather [~0/~4/to ~0] first.|Tôi muốn ~ trước hơn.
=Liên từ và lượng từ
Both|Both hoặc both of đi với chủ ngữ số nhiều, do đó động từ cũng chia ở số nhiều.|Both of %'s sisters [work/works/working] here.|Cả hai chị em gái của % đều làm việc ở đây.
Neither … nor|Khi cả hai chủ ngữ số ít, dùng động từ số ít trong mẫu trang trọng.|Neither % nor my brother [is/are/am] available.|Cả % lẫn anh tôi đều không rảnh.
So … that|Dùng so trước tính từ rồi that để chỉ kết quả.|% was [so/such/much] tired that we stopped.|% mệt đến mức chúng tôi dừng lại.
Such … that|Such đứng trước cụm a và tính từ cùng danh từ số ít.|% told [such/so/too] a funny story that we laughed.|% kể chuyện vui đến mức chúng tôi bật cười.
Despite|Despite nhận danh từ hoặc V-ing. Không thêm of sau despite.|[Despite/Although/Even though] the rain, % went out.|Dù trời mưa, % vẫn ra ngoài.
During và while|While dẫn mệnh đề có chủ ngữ và động từ.|[While/During/Despite] % was talking, I took notes.|Trong lúc % nói, tôi ghi chép.
=Động từ và mẫu câu
Động từ nối chỉ cảm giác|Sau động từ nối như sound hoặc taste, dùng tính từ để tả đặc điểm của chủ ngữ.|% sounds [confident/confidently/confidence].|% nghe có vẻ tự tin.
Dạng ing và ed của tính từ|Đuôi ed chỉ cảm xúc người trải nghiệm. Đuôi ing thường chỉ tác nhân gây ra cảm xúc.|% felt [bored/boredom/bore] during the lecture.|% thấy chán trong buổi giảng.
Dạng ing chỉ tác nhân|Đuôi ing trong surprising, interesting và annoying mô tả điều gây ra cảm xúc.|% found the talk [interesting/interestingly/to interest of].|% thấy bài nói chuyện thú vị.
Động từ hai tân ngữ với to|Khi vật được chuyển đi đứng trước người nhận, dùng send hoặc pass + vật + to + người.|Please send @ [to/at/toward to] %.|Vui lòng gửi @ cho %.
Động từ hai tân ngữ với for|Dùng for khi mua hoặc làm một thứ cho người khác. Đặt món đồ trước for, người hưởng lợi sau for.|I bought a ticket [for/at/among] %.|Tôi mua vé cho %.
Giới từ phụ thuộc động từ|Dùng depend on để nói điều gì phụ thuộc vào yếu tố nào. Rely on cũng đi với on khi nói đến sự dựa vào.|Our success depends [on/at/of] %.|Thành công của chúng ta phụ thuộc vào %.
Prefer … to|So sánh sở thích với prefer A to B, giữ hai thành phần song song.|% prefers walking [to/than/with] driving.|% thích đi bộ hơn lái xe.
Vừa đủ với so sánh|As much đi với danh từ không đếm được trong so sánh bằng.|% has as [much/many/few] experience as I do.|% có nhiều kinh nghiệm ngang tôi.
=Lượng từ và cấu trúc danh từ
Few và a few|Few nhấn vào số lượng ít đến mức thiếu. A few nhấn vào một số vẫn có.|% has very [few/little/much] opportunities to travel.|% có rất ít cơ hội đi du lịch.
Little và a little|Little chỉ lượng nhỏ với danh từ khối, thường mang sắc thái thiếu.|% has very [little/few/many] free time.|% có rất ít thời gian rảnh.
Another và other|Another đi trước danh từ đếm được số ít, nghĩa là thêm một.|% needs [another/others/an other of] week.|% cần thêm một tuần.
The other|The other chỉ thành viên còn lại trong cặp xác định.|% has two pens. One is red and [the other/the others/another of] is black.|% có hai bút. Một chiếc màu đỏ và chiếc còn lại màu đen.
Others thay danh từ|Others đứng độc lập thay danh từ số nhiều chưa xác định.|Some people agree with %. [Others/Other/Another] disagree.|Một số người đồng ý với %. Những người khác thì không.
None of|Trước cụm danh từ đã xác định dùng none of để chỉ không thành viên nào.|[None/No/Not] of the guests recognized %.|Không vị khách nào nhận ra %.
Sở hữu kép|Dùng đại từ sở hữu như mine sau a friend of hoặc a neighbour of. My cần thêm danh từ đi sau.|% is a friend of [mine/my/me myself].|% là một người bạn của tôi.`,
B2:`=Thì và thể
Quá khứ hoàn thành tiếp diễn|Had been và V-ing nhấn thời lượng tới mốc quá khứ.|% had been [waiting/wait/waits] for an hour when we arrived.|Khi chúng tôi đến, % đã đợi suốt một tiếng.
Tương lai hoàn thành|Will have và V3 chỉ việc hoàn tất trước hạn tương lai.|By Friday, % will have [~3/~0/~4].|Trước khi hết thứ Sáu, % sẽ ~ xong.
Tương lai hoàn thành tiếp diễn|Will have been và V-ing tính thời lượng tới mốc tương lai.|By June, % will have been [teaching/teach/teaches] here for ten years.|Đến tháng Sáu, % sẽ dạy ở đây được mười năm.
Tương lai trong quá khứ|Was going to chỉ dự định nhìn từ quá khứ.|% was going [to ~0/~1/~2], but the plan changed.|% đã định ~ nhưng kế hoạch thay đổi.
Sắp xảy ra|Be about to dùng nguyên mẫu khi việc sắp diễn ra.|% was about [to ~0/~1/~2] when I called.|% vừa định ~ thì tôi gọi.
Từng thường làm|Would đi với nguyên mẫu chỉ hành động lặp lại trong khung quá khứ rõ ràng.|Back then, % would [~0/~2/~4] every week.|Hồi đó % thường ~ mỗi tuần.
Be used to|Trong be used to, to là giới từ. Theo sau bằng danh từ hoặc V-ing để nói điều đã quen.|% is used to [~4/~0/~2].|% quen với việc ~.
Get used to|Get used to nhấn vào quá trình dần quen. Sau to dùng danh từ hoặc V-ing.|% is getting used to [~4/~0/~1].|% đang dần quen với việc ~.
Lần đầu tiên|This is the first time thường đi với hiện tại hoàn thành.|This is the first time % has [~3/~0/~4].|Đây là lần đầu % ~.
Dự kiến theo lịch|Be due to và nguyên mẫu chỉ việc dự kiến xảy ra.|% is due [to ~0/~2/~1] today.|Theo lịch, % sẽ ~ hôm nay.
=Điều kiện và giả định
Điều kiện loại 3|If và had cộng V3 cho giả định không có thật ở quá khứ.|If % had [~3/~0/~4], we would have saved time.|Nếu % đã ~ thì chúng tôi đã tiết kiệm được thời gian.
Kết quả trong quá khứ|Vế kết quả loại 3 dùng would have và V3.|If I had known, I would have [~3/~0/~4].|Nếu tôi biết thì tôi đã ~.
Điều kiện hỗn hợp · quá khứ tới hiện tại|Nguyên nhân trái quá khứ đi với kết quả trái hiện tại.|If % had studied law, they [would be/would have been to/will be to] a lawyer now.|Nếu % từng học luật thì giờ đã là luật sư.
Điều kiện hỗn hợp · hiện tại tới quá khứ|Đặc điểm hiện tại giả định đi với kết quả would have và V3.|If I were more careful, I would not [have missed/had missed/have miss] the call from %.|Nếu cẩn thận hơn thì tôi đã không bỏ lỡ cuộc gọi của %.
Wish và quá khứ hoàn thành|Dùng wish và had cộng V3 để tiếc về quá khứ.|I wish I had [~3/~0/~1] earlier.|Ước gì tôi đã ~ sớm hơn.
Wish với would|Wish và would diễn tả mong người khác đổi hành vi.|I wish % would [listen/listens/listened] to me.|Ước gì % chịu nghe tôi.
If only|If only và quá khứ hoàn thành diễn tả tiếc nuối mạnh.|If only % had [~3/~0/~4]!|Giá mà % đã ~!
Provided that|Provided that đặt điều kiện cần cho một kết quả.|We can ~0 provided that % [consents/consent/consenting].|Chúng tôi có thể ~ với điều kiện % đồng ý.
It’s time|Trong mẫu it’s time và chủ ngữ, dùng quá khứ đơn cho việc nên làm ngay.|It's time we [~2/~4/have ~0].|Đến lúc chúng ta phải ~ rồi.
Would rather khác chủ ngữ|Would rather và một chủ ngữ khác có thể dùng quá khứ đơn cho mong muốn hiện tại.|I'd rather % [stayed/stays/will stayed] here tonight.|Tôi muốn % ở lại đây tối nay hơn.
=Suy luận và tình thái
Must have|Must have và V3 diễn tả suy luận chắc chắn về quá khứ.|% must have [~3/~0/~4] already.|Hẳn % đã ~ rồi.
Can’t have|Can’t have và V3 phủ nhận khả năng một việc đã xảy ra.|% can't have [~3/~0/~4] so quickly.|% không thể đã ~ nhanh như vậy được.
Might have|Might have và V3 chỉ một khả năng trong quá khứ.|% might have [~3/~0/~4] by mistake.|Có lẽ % đã vô tình ~.
Should have|Should have và V3 nói về việc lẽ ra nên làm.|I should have [~3/~0/~4] sooner.|Lẽ ra tôi nên ~ sớm hơn.
Shouldn’t have|Shouldn’t have và V3 thường diễn tả phê bình việc đã làm.|I shouldn't have [~3/~0/~4] without asking.|Lẽ ra tôi không nên ~ khi chưa hỏi.
Could have|Could have và V3 có thể chỉ cơ hội đã không tận dụng.|We could have [~3/~0/~4], but we didn't.|Chúng tôi đã có thể ~ nhưng lại không làm.
Needn’t have|Needn’t have và V3 cho biết việc đã làm là không cần thiết.|You needn't have [~3/~0/~4] again.|Bạn đã ~ thêm lần nữa dù không cần thiết.
Ought to|Ought cần to trước nguyên mẫu.|% ought [to ~0/~1/~4].|% nên ~.
Be supposed to|Be supposed to nêu việc được mong đợi theo quy định.|% is supposed [to ~0/~2/~1] today.|Theo quy định, hôm nay % phải ~.
Be allowed to|Sau be allowed dùng to và nguyên mẫu để nói về sự cho phép.|% is allowed [to ~0/~1/~2] now.|Bây giờ % được phép ~.
=Bị động và sai khiến
Have something done|Have và tân ngữ cộng V3 chỉ việc nhờ người khác làm.|% had the car [repaired/repair/to repair].|% đã mang xe đi sửa.
Get something done|Get và tân ngữ cộng V3 nhấn việc thu xếp để việc được làm.|% got the lock [replaced/replace/to replace].|% đã cho thay khóa.
Have someone do|Sau have và người thực hiện dùng nguyên mẫu không to.|% had me [~0/to ~0/~2].|% nhờ tôi ~.
Get someone to do|Sau get và người thực hiện dùng to-infinitive.|% got me [to ~0/~0/~2].|% thuyết phục tôi ~.
Be made to|Make ở dạng bị động cần to trước nguyên mẫu.|I was made [to ~0/~0/~1] by %.|Tôi bị % bắt ~.
Động từ nguyên mẫu bị động|To be và V3 diễn tả chủ thể nhận tác động.|@ needs to [be revised/be revise/revised].|@ cần được chỉnh sửa.
Danh động từ bị động|Being và V3 tạo danh động từ bị động.|% dislikes [being interrupted/being interrupt/be interrupted].|% không thích bị ngắt lời.
Bị động tường thuật|Mẫu it is believed that dẫn một mệnh đề hoàn chỉnh.|It is [believed/believe/believing] that % lives here.|Người ta tin rằng % sống ở đây.
Be said to|Khi tường thuật về hiện tại, dùng chủ ngữ và be said to cộng nguyên mẫu.|% is said [to live/lives/living] abroad.|Nghe nói % sống ở nước ngoài.
Bị động với giới từ|Trong bị động của look after, giữ giới từ after.|% was looked [after/afterwards/along] by a nurse.|% được một y tá chăm sóc.
=Mệnh đề quan hệ và phân từ
Không xác định|Sau dấu phẩy dùng which cho vật, không dùng that.|@, [which/that/what] I wrote last year, is online.|@ mà tôi viết năm ngoái đã có trên mạng.
Whom sau giới từ|Dùng whom cho người ngay sau giới từ trong văn trang trọng.|% is the person to [whom/that/whose] I wrote.|% là người tôi viết thư cho.
Which chỉ cả mệnh đề|Which sau dấu phẩy có thể nhận cả sự việc trước làm tiền ngữ.|% arrived early, [which/what/that] surprised us.|% đến sớm, điều đó khiến chúng tôi bất ngờ.
Some of whom|Dùng whom thay người sau lượng từ và of.|% met ten delegates, some of [whom/who/that] spoke French.|% gặp mười đại biểu, một số người nói tiếng Pháp.
One of which|Sau one of chỉ vật trong mệnh đề quan hệ dùng which.|% sent two files, one of [which/that/what] was empty.|% gửi hai tệp, một tệp trong đó trống.
Rút gọn chủ động|Dùng V-ing sau danh từ khi danh từ thực hiện hành động.|The people [waiting/waited/waits] for % are outside.|Những người đang đợi % ở bên ngoài.
Rút gọn bị động|Dùng V3 sau danh từ khi danh từ nhận hành động.|The notes [written/wrote/write] by % are clear.|Ghi chú do % viết rất rõ.
Phân từ chỉ thời gian|Chủ thể của cụm V-ing đầu câu phải là chủ ngữ của mệnh đề chính.|[Walking/Walked/Walks] home, % saw a fox.|Khi đi bộ về nhà, % thấy một con cáo.
Phân từ hoàn thành|Having và V3 nhấn việc đã hoàn thành trước hành động chính.|Having [~3/~0/~4], % went home.|Sau khi ~ xong, % về nhà.
The first to|Sau the first chỉ người đầu tiên thực hiện việc gì, dùng to-infinitive.|% was the first [to ~0/~1/~2].|% là người đầu tiên ~.
=Bổ ngữ động từ
Remember to do|Remember to chỉ nhớ thực hiện một nhiệm vụ.|Please remember [to ~0/~1/~2] tomorrow.|Ngày mai nhớ ~ nhé.
Remember doing|Remember và V-ing chỉ ký ức về việc đã xảy ra.|I remember [~4/to ~0/~1] last year.|Tôi nhớ mình đã ~ năm ngoái.
Stop doing|Stop và V-ing chỉ ngừng chính hoạt động đó.|% stopped [smoking/smoke/smoked] for good.|% bỏ hút thuốc hẳn.
Stop to do|Stop to chỉ dừng một việc để làm việc khác.|On the way home, % stopped [to rest/rest/rested] for a moment.|Trên đường về, % dừng lại để nghỉ một lát.
Try doing|Try và V-ing diễn tả thử một biện pháp xem có hiệu quả không.|Try [restarting/restart/restarted] the phone, %.|Thử khởi động lại điện thoại đi, %.
Regret doing|Regret và V-ing chỉ hối tiếc về việc đã làm.|% regrets [leaving/leave/left] early yesterday.|% hối tiếc vì đã đi sớm hôm qua.
Regret to inform|Regret to inform là công thức báo tin không vui.|We regret [to inform/inform/informed] % that the flight is full.|Chúng tôi rất tiếc phải báo cho % rằng chuyến bay đã kín chỗ.
Look forward to|To là giới từ trong look forward to nên theo sau là V-ing.|We look forward to [meeting/meet/met] %.|Chúng tôi mong được gặp %.
Prevent from|Prevent someone from và V-ing chỉ ngăn hành động.|The delay prevented % from [~4/~0/~1].|Sự chậm trễ khiến % không thể ~.
Insist on|Sau insist on dùng danh từ hoặc V-ing.|% insisted on [~4/~0/to ~0].|% nhất quyết ~.
=Liên kết và so sánh
So that|So that dẫn mệnh đề chỉ mục đích có chủ ngữ và modal.|I left early [so that/in order to/despite] % could use the room.|Tôi đi sớm để % có thể dùng phòng.
In order to|Sau in order to dùng động từ nguyên mẫu.|% stayed late in order to [~0/~1/~4].|% ở lại muộn để ~.
Even though|Even though dẫn mệnh đề có chủ ngữ và động từ.|[Even though/Despite/In spite of] % apologized, I was upset.|Dù % xin lỗi, tôi vẫn buồn.
Whereas|Whereas nối hai mệnh đề tương phản.|% likes tea, [whereas/unlike/despite] I prefer coffee.|% thích trà, còn tôi thích cà phê hơn.
The more … the more|Mỗi vế so sánh đồng biến bắt đầu bằng the và dạng so sánh hơn.|The harder % works, [the better/the best/better the] the results are.|% càng nỗ lực, kết quả càng tốt.
Much và so sánh hơn|Much nhấn mức độ chênh lệch trước tính từ so sánh hơn.|@ is [much/very/many] shorter than expected.|@ ngắn hơn dự kiến rất nhiều.
By far và so sánh nhất|By far nhấn mạnh sự vượt trội với so sánh nhất.|% is by far the [best/better/good] player here.|% là cầu thủ giỏi nhất ở đây với khoảng cách rõ rệt.
Either … or|Hai lựa chọn song song nối bằng either và or.|% will either call [or/nor/and] send a text.|% sẽ gọi hoặc gửi tin nhắn.
Not only … but also|Giữ hai thành phần song song sau not only và but also.|% not only sings but also [dances/dancing/to dance].|% không chỉ hát mà còn nhảy.
So do I|Đồng tình với câu khẳng định có động từ thường ở hiện tại dùng so và trợ động từ trước chủ ngữ.|% likes coffee, and so [do I/I do/am I].|% thích cà phê, tôi cũng vậy.
=Tường thuật nâng cao
Đại từ và thời gian trong lời kể|The following day và the following week chỉ ngày hoặc tuần kế tiếp tính từ mốc đang kể.|% promised to return the [following/follow/follows] day.|% hứa trở lại vào ngày hôm sau.
Deny doing|Deny nhận V-ing khi phủ nhận hành động.|% denied [~4/to ~0/~2].|% phủ nhận việc ~.
Accuse of|Accuse someone of và V-ing diễn đạt cáo buộc.|They accused % of [~4/~0/to ~0] too late.|Họ cáo buộc % đã ~ quá muộn.
Apologize for|Dùng apologize for và V-ing để nêu việc xin lỗi.|% apologized for [~4/~2/to ~0] late.|% xin lỗi vì ~ muộn.
Warn against|Sau warn someone against dùng V-ing.|% warned us against [~4/~0/to ~0] too soon.|% cảnh báo chúng tôi không nên ~ quá sớm.
=Động từ tri giác và phân từ
See someone do|Dùng nguyên mẫu không to sau see và tân ngữ để trình bày sự kiện trọn vẹn.|I saw % [cross/to cross/crossed] the street from start to finish.|Tôi thấy % băng qua đường từ đầu đến cuối.
Catch someone doing|Sau catch và tân ngữ dùng V-ing chỉ việc bị bắt gặp đang diễn ra.|I caught % [reading/read to/reads] my diary.|Tôi bắt gặp % đang đọc nhật ký của tôi.
Find oneself doing|Mẫu find oneself và V-ing diễn tả bất chợt nhận ra mình đang làm gì.|I found myself [thinking/think/thought] about %.|Tôi chợt thấy mình đang nghĩ về %.
Động từ và giới từ to|Object to dùng to như giới từ, theo sau bởi V-ing.|% objected to [working/work/worked] late.|% phản đối việc làm muộn.
Be worth|Sau be worth dùng V-ing với nghĩa đáng để làm.|@ is worth [reading/to read/read to] twice.|@ đáng đọc hai lần.`,
C1:`=Đảo ngữ
Never trước mệnh đề|Đặt never đầu câu để nhấn mạnh thì đảo trợ động từ lên trước chủ ngữ.|Never [have I seen/I have seen/have seen I] % so happy.|Tôi chưa từng thấy % vui đến thế.
Rarely|Với hiện tại đơn, đưa do hoặc does ra trước chủ ngữ khi rarely đứng đầu.|Rarely [does % arrive/% arrives/does % arrives] late.|% hiếm khi đến muộn.
Seldom|Seldom đầu câu quá khứ đơn cần did và nguyên mẫu.|Seldom [did % speak/% spoke/did % spoke] in class back then.|Hồi ấy % hiếm khi phát biểu trong lớp.
Hardly … when|Hardly đầu câu đi với đảo ngữ quá khứ hoàn thành rồi when.|Hardly had % arrived [when/than/as if] the lights went out.|% vừa đến thì mất điện.
No sooner … than|Dùng than với no sooner và đảo had khi đặt đầu câu.|No sooner had I ~3 [than/when/that] the phone rang.|Tôi vừa ~ xong thì điện thoại reo.
Not until|Sau cụm not until, đảo ngữ ở mệnh đề chính.|Not until noon [did % reply/% replied/did % replied].|Mãi đến trưa % mới trả lời.
Only after|Đảo trợ động từ ở vế chính, giữ trật tự thường ở mệnh đề after.|Only after % left [did I notice/I noticed/did I noticed] the note.|Chỉ sau khi % đi tôi mới để ý tờ giấy.
Under no circumstances|Trạng ngữ phủ định đặt đầu kéo theo đảo modal.|Under no circumstances [should you/you should/should to you] ~0 twice.|Trong bất kỳ hoàn cảnh nào bạn cũng không nên ~ hai lần.
Not only đầu câu|Đảo trợ động từ trong vế mở bằng not only.|Not only [did % call/% called/did % called], but I also received a letter.|Không những % gọi mà tôi còn nhận được một lá thư.
Little did|Little mang nghĩa hầu như không biết, dùng đảo ngữ ở đầu câu.|Little [did % know/% knew/did % knew] what lay ahead.|% đâu biết điều gì đang chờ phía trước.
=Giả định và điều kiện
Đảo if loại 3|Bỏ if rồi đưa had ra trước chủ ngữ và V3.|Had % [~3/~0/~4], we might have finished.|Nếu % đã ~ thì có lẽ chúng tôi đã xong.
Đảo if loại 2|Dùng were và chủ ngữ rồi to-infinitive cho giả định xa.|Were % [to resign/resigns/resigned] tomorrow, we would need a plan.|Nếu mai % từ chức thì chúng ta sẽ cần kế hoạch.
Đảo if với should|Should đầu mệnh đề điều kiện đi với chủ ngữ rồi nguyên mẫu.|Should % [call/calls/called], take a message.|Nếu % có gọi, hãy ghi lại lời nhắn.
Were it not for|Were it not for chỉ điều kiện trái hiện tại.|Were it not [for/to/by] %, we would be lost.|Nếu không nhờ % thì giờ chúng tôi đã lạc.
Had it not been for|Dùng had it not been for để loại một yếu tố khỏi quá khứ giả định.|Had it not been for %, we would [have failed/had failed/have fail].|Nếu không nhờ % thì chúng tôi đã thất bại.
Giả định sau demand|Trong mẫu giả định trang trọng dùng nguyên mẫu cho mọi ngôi.|They demanded that % [leave/leaves to/left to] immediately.|Họ yêu cầu % rời đi ngay.
Giả định bị động|Động từ giả định bị động dùng be và V3, không chia be theo chủ ngữ.|They requested that @ [be revised/be revise/been revised].|Họ đề nghị chỉnh sửa @.
It is essential|Trong mẫu giả định dùng dạng gốc sau essential that.|It is essential that % [be/be to/been] present.|% nhất thiết phải có mặt.
But for|But for và cụm danh từ nêu điều kiện giả định phủ định.|But [for/by/with] %'s help, I would have failed.|Nếu không có sự giúp đỡ của % thì tôi đã thất bại.
Supposing|Supposing dẫn mệnh đề giả định tương tự if.|Supposing % [were to leave/were leave/were leaving to], what would you do?|Giả sử % rời đi, bạn sẽ làm gì?
=Nhấn mạnh và thay thế
Câu chẻ chủ ngữ|It was và người được nhấn mạnh nối với mệnh đề bằng who hoặc that.|It was % [who/which/whose] solved the problem.|Chính % đã giải quyết vấn đề.
Câu chẻ thời gian|Sau thời điểm được nhấn mạnh trong câu chẻ dùng that.|It was only yesterday [that/what/which] % replied.|Mới hôm qua % trả lời.
Câu chẻ với what|What trong mệnh đề danh từ có nghĩa điều mà.|[What/That/Which it] % needs is a break.|Điều % cần là nghỉ ngơi.
All … is|All mở mệnh đề chỉ điều duy nhất, theo sau là be và bổ ngữ.|All % wants [is/are/be] a quiet room.|Tất cả những gì % muốn là một căn phòng yên tĩnh.
Do nhấn mạnh|Does mang dấu ngôi, động từ chính ở dạng gốc.|% does [care/cares/cared] about the result.|% thực sự quan tâm đến kết quả.
Did nhấn mạnh|Did nhấn mạnh quá khứ và đòi hỏi động từ nguyên mẫu.|I did [~0/~2/~4] as promised.|Tôi thực sự đã ~ như đã hứa.
Thay thế với do so|Do so thay hành động đã nêu, sau should dùng do.|If % wants to apply, they should [do so/does so/doing so] now.|Nếu % muốn ứng tuyển thì nên làm ngay.
So sau think|Think so thay cả mệnh đề khẳng định đã nêu.|Will % come? I [think so/think such/think it so that].|% sẽ đến chứ? Tôi nghĩ là có.
Neither đảo ngữ|Sau phát biểu phủ định, neither đi trước trợ động từ và chủ ngữ.|% didn't object, and neither [did I/I did/do I did].|% không phản đối và tôi cũng không.
Lược bỏ động từ sau modal|Khi động từ đã rõ, giữ modal mà không nhắc lại cụm động từ.|I can't ~0, but % [can/can to/cans].|Tôi không thể ~ nhưng % thì có thể.
=Mệnh đề phi hữu hạn
Phân từ hoàn thành bị động|Having been và V3 chỉ hành động bị động xảy ra trước.|Having been [warned/warn/warning] twice, % resigned.|Sau khi bị cảnh cáo hai lần, % đã từ chức.
Phân từ phủ định|Đặt not trước cụm phân từ hiện tại.|Not [knowing/knew/knows] what to say, % stayed silent.|Không biết nói gì, % im lặng.
Phân từ bị động đầu câu|Chủ ngữ chính nhận tác động nên dùng V3.|[Asked/Asking/Ask] by a reporter, % declined to comment.|Khi được phóng viên hỏi, % từ chối bình luận.
On doing|On và V-ing có nghĩa ngay khi thực hiện hành động.|On [hearing/heard/hear] the news, % called me.|Ngay khi nghe tin, % đã gọi tôi.
Without having done|Sau without có thể dùng having và V3 để chỉ việc chưa xảy ra trước đó.|% left without having [~3/~0/~4].|% rời đi khi chưa ~.
To have done|To have và V3 đặt hành động trước mốc của động từ chính.|% claims to have [~3/~1/~4].|% khẳng định đã ~.
To have been done|Dạng bị động hoàn thành của nguyên mẫu là to have been và V3.|@ appears to have been [altered/alter/altering].|@ có vẻ đã bị sửa đổi.
To be doing|Nguyên mẫu tiếp diễn nhấn một việc đang diễn ra tại mốc nhận định.|% seems to be [~4/~1/~0].|% dường như đang ~.
For và chủ ngữ nguyên mẫu|Sau for dùng dạng tân ngữ trước to-infinitive.|It was unusual for [me/I/my] to disagree with %.|Việc tôi bất đồng với % là chuyện hiếm.
With và phân từ|With và danh từ cộng V3 chỉ hoàn cảnh bị động đi kèm.|With @ [finished/finish/finishes], we went home.|Khi @ đã hoàn tất, chúng tôi về nhà.
=Hòa hợp và danh hóa
A number of|A number of mang nghĩa nhiều, động từ chia số nhiều.|A number of %'s colleagues [are/is/be] absent.|Nhiều đồng nghiệp của % vắng mặt.
The number of|The number là hạt nhân số ít, bất kể danh từ sau of.|The number of visitors to # [has/have/are] risen.|Số khách đến # đã tăng.
Each of|Trong văn viết chuẩn, each làm chủ ngữ nhận động từ số ít.|Each of %'s ideas [has/have/are] been tested.|Từng ý tưởng của % đã được thử nghiệm.
As well as|Cụm chen giữa với as well as không làm đổi số của chủ ngữ chính.|%, as well as my parents, [is/are/am] invited.|% cùng với bố mẹ tôi được mời.
One of those who|Trong mẫu one of the researchers who study…, who thay cho researchers nên động từ trong mệnh đề quan hệ chia ở số nhiều.|% is one of those people who [love/loves/loving] a challenge.|% thuộc nhóm người thích thử thách.
Danh hóa hành động|Sau tính từ sở hữu dùng danh từ approval để gọi tên sự chấp thuận.|We need %'s [approval/approve/approved to] before proceeding.|Chúng tôi cần sự chấp thuận của % trước khi tiếp tục.
Danh từ và to-infinitive|Decision nhận bổ ngữ to-infinitive chỉ hành động được chọn.|% announced a decision [to ~0/~1/~2].|% công bố quyết định ~.
Danh từ và giới từ|Ghi nhớ từng cụm như a response to, access to hoặc a solution to. Sau to trong các cụm này là đối tượng được nhắc tới.|We are awaiting a response [to/at/for to] @.|Chúng tôi đang chờ phản hồi về @.
Mệnh đề đồng vị|That giới thiệu nội dung đầy đủ của danh từ fact.|The fact [that/what/which] % agreed surprised us.|Việc % đồng ý khiến chúng tôi bất ngờ.
Mệnh đề danh từ làm chủ ngữ|Mệnh đề whether hoạt động như một chủ ngữ số ít.|Whether % agrees [remains/remain/remaining] unclear.|Vẫn chưa rõ % có đồng ý hay không.
=Liên kết và văn phong
In spite of the fact|Dùng the fact that để đưa mệnh đề sau cụm giới từ.|In spite of the fact [that/what/which] % was ill, the work continued.|Dù % ốm, công việc vẫn tiếp diễn.
Much as|Much as mở đầu mệnh đề nhượng bộ với nghĩa dù rất.|Much [as/despite/whereas] I admire %, I disagree.|Dù rất ngưỡng mộ %, tôi không đồng ý.
However và tính từ|However đứng trước tính từ trong mệnh đề nhượng bộ.|[However/Despite/Although much] busy % is, we always talk.|Dù % bận đến đâu, chúng tôi vẫn trò chuyện.
No matter|No matter đứng trước từ hỏi trong mệnh đề nhượng bộ.|No matter [how/that/which is] hard % tries, the door stays shut.|Dù % cố thế nào, cửa vẫn đóng.
Whereby|Whereby diễn tả cơ chế qua đó một kết quả đạt được.|% devised a method [whereby/what/whose] costs could be reduced.|% nghĩ ra phương pháp giúp giảm chi phí.
In which|Giới từ trước which biểu thị quan hệ với danh từ chỉ bối cảnh.|% described a situation in [which/that/what] nobody could win.|% mô tả tình huống không ai có thể thắng.
To whom|Trong văn trang trọng, dùng whom ngay sau to khi chỉ người.|To [whom/whoever that/whose] did % send the invitation?|% gửi lời mời tới ai?
Thereby|Thereby và V-ing nêu kết quả trực tiếp của hành động trước.|% simplified the form, thereby [reducing/reduced/reduce] errors.|% đơn giản hóa biểu mẫu, nhờ đó giảm lỗi.
So as not to|Dùng so as not to và nguyên mẫu để nêu mục đích tránh việc gì.|% whispered so as not [to wake/waking/woke] the baby.|% nói thầm để em bé không thức giấc.
On the grounds that|Cụm on the grounds that dẫn lý do cho một quyết định.|% objected on the grounds [that/which/what] the cost was excessive.|% phản đối với lý do chi phí quá cao.
=Hòa hợp và phạm vi phủ định
Số tiền như một đơn vị|Một tổng tiền được xem là một lượng duy nhất nên có thể đi với động từ số ít.|For %, ten dollars [is/are being/have] enough for lunch.|Với %, mười đô la là đủ ăn trưa.
More than one|More than one đi với danh từ và động từ số ít trong mẫu này.|More than one guest [has/have/are] asked about %.|Đã có hơn một vị khách hỏi về %.
Many a|Cách viết trang trọng many a đi với danh từ và động từ số ít.|Many a traveller [has/have/are] visited #.|Rất nhiều du khách đã đến #.
Not every|Not every là phủ định một phần, nghĩa là không phải tất cả.|Not every student [agrees/agree/agreeing] with %.|Không phải sinh viên nào cũng đồng ý với %.
No longer|No longer đầu câu đòi hỏi đảo trợ động từ và chủ ngữ.|No longer [does % work/% works/does % works] here.|% không còn làm việc ở đây.
=Văn phong báo cáo
Đề nghị trang trọng|Recommend that có thể đi với dạng giả định không chia theo ngôi.|We recommend that % [attend/attending/to attend] the hearing.|Chúng tôi đề nghị % tham dự buổi điều trần.
Động từ tường thuật bị động|Sau is believed dùng to have và V3 cho hành động xảy ra trước thời điểm báo cáo.|% is believed to have [~3/~0/~4] yesterday.|Người ta cho rằng hôm qua % đã ~.
Có khả năng xảy ra|There is likely to be diễn tả khả năng tồn tại một vấn đề.|There is likely [to be/being/be to] a delay at #.|Có thể sẽ có sự chậm trễ ở #.
Bổ ngữ danh từ trừu tượng|Khả năng xảy ra một việc dùng likelihood of và V-ing.|% discussed the likelihood of [winning/win/to win] the contract.|% bàn về khả năng giành được hợp đồng.
Toàn bộ mệnh đề sau preposition|Sau about có thể dùng whether trước mệnh đề nghi vấn gián tiếp.|We argued about [whether/that if/which that] % should resign.|Chúng tôi tranh luận về việc % có nên từ chức hay không.`,
C2:`=Đảo ngữ và nhượng bộ
So … that đầu câu|Khi so và tính từ được đưa lên đầu, đảo be trước chủ ngữ.|So convincing [was %/% was/was % being to] that everyone agreed.|% thuyết phục đến mức ai cũng đồng ý.
Such was|Such và be đứng trước cụm danh từ để nhấn mức độ trong văn trang trọng.|Such [was/were/being] %'s influence that no one objected.|Ảnh hưởng của % lớn đến nỗi không ai phản đối.
Only by|Khi Only by và V-ing mở câu, đảo trợ động từ trong mệnh đề chính.|Only by negotiating [could %/% could/could to %] secure a deal.|Chỉ bằng đàm phán % mới đạt được thỏa thuận.
At no point|Cụm phủ định đầu câu kéo theo đảo trợ động từ ở vế chính.|At no point [did % admit/% admitted/did % admitted] fault.|Không lúc nào % nhận lỗi.
On no account|Cụm on no account nhấn cấm đoán, dùng đảo modal khi đứng đầu.|On no account [may %/% may/may to %] enter alone.|Tuyệt đối không được để % vào một mình.
Scarcely … when|Scarcely đầu câu có thể dùng đảo had với quá khứ phân từ.|Scarcely [had % sat/% had sat/had % sit] down when the bell rang.|% vừa ngồi xuống thì chuông reo.
Tính từ trước as|Đưa tính từ lên đầu trước as tạo mệnh đề nhượng bộ trang trọng.|Tired [as/despite/for to] % was, the work went on.|Dù % mệt, công việc vẫn tiếp tục.
Try as … might|Try as và chủ ngữ cộng might diễn tả cố gắng vẫn không đạt kết quả.|Try [as/like if/despite] % might, the key would not turn.|Dù % cố đến đâu, chìa khóa vẫn không xoay được.
Be that as it may|Cụm nhượng bộ cố định dùng nguyên mẫu giả định be.|[Be/Is/Being] that as it may, % still needs an answer.|Dù thế nào, % vẫn cần câu trả lời.
Đảo ngữ địa điểm|Với cụm nơi chốn đầu câu và chủ ngữ danh từ, động từ vẫn hòa hợp theo số.|Outside # [stood/standing/was stood by] two guards.|Hai bảo vệ đứng bên ngoài #.
=Tình thái và lập trường
Should trong phản ứng|Should sau tính từ cảm xúc nêu phản ứng trước sự việc. Sau should dùng nguyên mẫu.|It is strange that % should [object/objects/objected] now.|Thật lạ khi bây giờ % lại phản đối.
Should have thể hiện kỳ vọng|Should have + V3 có thể nêu dự đoán về việc đáng lẽ đã hoàn thành ở thời điểm hiện tại, ngay cả khi chưa biết kết quả.|By now, % should have [arrived/arrive/arriving] at #.|Đến giờ lẽ ra % đã tới #.
May well|May well nhấn khả năng đáng kể, theo sau bởi nguyên mẫu.|% may well [~0/~1/to ~0] anyway.|Rất có thể % vẫn sẽ ~.
Might as well|Might as well diễn tả lựa chọn hợp lý khi không có phương án tốt hơn.|We might as well [~0/~4/to ~0] while we wait.|Trong lúc đợi, chi bằng ta ~.
Could hardly have|Could hardly have và V3 nêu điều gần như không thể trong hoàn cảnh trước đó.|% could hardly have [foreseen/foresaw/foresee] the crisis.|% khó lòng lường trước được cuộc khủng hoảng.
Would have thought|Mẫu I would have thought diễn tả kỳ vọng có phần dè dặt.|I would have [thought/think/thinking] % knew better.|Tôi cứ nghĩ % hẳn phải hiểu rõ hơn.
Bound to|Be bound to cộng nguyên mẫu nêu dự đoán với độ chắc chắn cao.|% is bound [to notice/notices/noticed] the change.|Chắc chắn % sẽ nhận ra thay đổi.
Unlikely to have|Unlikely và nguyên mẫu hoàn thành đánh giá khả năng của việc trước đó.|% is unlikely to have [~3/~0/~4] alone.|Ít có khả năng % đã tự ~.
Would sooner khác chủ ngữ|Would sooner có thể dùng với một mệnh đề quá khứ để nói sở thích hiện tại.|I'd sooner % [kept/keeps/will kept] this private.|Tôi muốn % giữ kín chuyện này hơn.
As if và thời điểm trước|Had và V3 sau as if đặt sự việc giả định trước hành động kể.|% spoke as if we had [met/meet/meeting] before.|% nói cứ như chúng tôi đã gặp nhau trước đó.
=Cô đọng mệnh đề
Cấu trúc tuyệt đối|Cụm phân từ có chủ ngữ riêng có thể chỉ hoàn cảnh đi kèm.|The meeting [having ended/has ended/ends], % left the room.|Cuộc họp đã kết thúc nên % rời phòng.
With và V-ing|Dùng with và danh từ cộng V-ing cho hoàn cảnh chủ động đang diễn ra.|With costs [rising/rose/to rising], % cut spending.|Trước tình hình chi phí tăng, % đã cắt giảm chi tiêu.
If need be|Cụm điều kiện cố định dùng be ở dạng gốc.|If need [be/is/being], % can stay here.|Nếu cần, % có thể ở đây.
If anything|If anything đưa vào lời điều chỉnh ngược với dự đoán.|If [anything/thing/anythings], % seemed calmer after the news.|Nếu có gì khác thì % có vẻ bình tĩnh hơn sau khi nghe tin.
If necessary|Có thể lược it is sau if khi chủ thể và nghĩa rõ.|If [necessary/necessarily/necessity], % will intervene.|Nếu cần thiết, % sẽ can thiệp.
Although rút gọn|Khi chủ ngữ trùng, có thể lược chủ ngữ và be trước phân từ bị động.|Although [invited/invite/inviting by] by %, I stayed home.|Dù được % mời, tôi vẫn ở nhà.
Once rút gọn|Once và V3 rút gọn mệnh đề bị động có cùng chủ thể.|Once [approved/approve/approves], @ will be published.|Sau khi được duyệt, @ sẽ được công bố.
To be understood|Sau too và tính từ, nguyên mẫu bị động nêu điều khó thực hiện lên chủ ngữ.|@ is too vague to [be understood/be understand/been understood] without context.|@ quá mơ hồ để hiểu được nếu thiếu bối cảnh.
Lược cụm động từ sau have|Trong so sánh với thì hoàn thành, có thể chỉ giữ have làm trợ động từ.|% has travelled more than I [have/has/having].|% đã đi nhiều nơi hơn tôi.
Lược sau to|Khi cụm động từ đã rõ, có thể giữ to sau want.|I didn't ~0, although I wanted [to/for/do to].|Tôi đã không ~ dù tôi muốn làm vậy.
=Cấu trúc trang trọng
It is not so much … as|Not so much X as Y điều chỉnh trọng tâm từ X sang Y.|% is not so much angry [as/than/like to] disappointed.|% thất vọng nhiều hơn là tức giận.
Much less|Much less tiếp nối ý phủ định bằng một việc càng khó xảy ra.|% could barely stand, much less [run/ran/runs] a mile.|% còn khó đứng vững, nói gì đến chạy một dặm.
Lest|Lest chỉ mục đích tránh một khả năng. Trong mẫu có should, động từ sau đó ở dạng gốc.|% kept quiet lest anyone should [notice/notices/noticed].|% im lặng vì sợ có người nhận ra.
Suffice it to say|Công thức trang trọng dùng nguyên mẫu giả định đầu câu.|[Suffice/Suffices/Sufficing] it to say that % disagreed.|Chỉ cần nói rằng % đã không đồng ý.
Far be it from me|Cụm giả định cố định dùng be để rào trước lời nhận xét.|Far [be/is/being] it from me to criticize %.|Tôi nào có ý chỉ trích %.
Whether … or not|Dùng whether trước or not khi hai từ này đi liền ngay sau liên từ.|[Whether/If/Unless] or not % agrees, we must act.|Dù % có đồng ý hay không, chúng ta vẫn phải hành động.
The extent to which|Danh từ extent đi với to trước which trong mệnh đề quan hệ.|% questioned the extent [to which/to that/at what] the results could be trusted.|% đặt câu hỏi về mức độ đáng tin cậy của kết quả.
What with|What with dẫn các yếu tố cùng góp phần gây nên kết quả.|What [with/for to/of to] the delays and the rain, % missed the train.|Vì vừa bị chậm vừa gặp mưa, % đã lỡ tàu.
Insofar as|Insofar as giới hạn phạm vi đúng của nhận định.|Insofar [as/than/for] I can tell, % acted fairly.|Trong phạm vi tôi biết, % đã hành xử công bằng.
Were it to|Were và chủ ngữ rồi to-infinitive nêu khả năng giả định xa theo văn phong trang trọng.|Were the plan [to fail/fails/failure], % would resign.|Nếu kế hoạch thất bại, % sẽ từ chức.
=Nhấn mạnh trong nghị luận
Not for a moment|Cụm phủ định đầu câu đòi hỏi đảo ngữ và động từ chính dạng gốc.|Not for a moment [did % doubt/% doubted/did % doubted] the outcome.|% chưa từng nghi ngờ kết quả dù chỉ một thoáng.
Not since|Not since đi với mốc ở đầu, theo sau là đảo ngữ trong mệnh đề chính.|Not since last year [has % spoken/% has spoken/has % spoke] in public.|Từ năm ngoái đến giờ % chưa từng phát biểu trước công chúng.
Only then|Only then chỉ một thời điểm giới hạn, gây đảo ngữ khi đứng đầu câu.|Only then [did % realize/% realized/did % realized] the implications.|Chỉ khi ấy % mới nhận ra những hệ quả.
Do so sau nguyên mẫu|Trong văn trang trọng, to do so thay cụm hành động trước mà vẫn giữ to của động từ chính.|% was asked to resign but refused [to do so/doing so/to did so].|% được yêu cầu từ chức nhưng đã từ chối.
Bổ ngữ giới hạn với save|Save for mang nghĩa ngoại trừ, theo sau là danh từ.|Save [for/to/with] a brief pause, % spoke continuously.|Ngoại trừ một quãng dừng ngắn, % nói liên tục.`,
};
