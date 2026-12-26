# Kiểm tra English Flashcards 5.1

## Từ vựng

Hai lộ trình tham chiếu cùng mã thẻ. Mỗi mã xuất hiện một lần trong mỗi lộ trình. Mỗi nhóm học có tối đa 20 thẻ. Nếu cấp độ hoặc chủ đề còn dư, nhóm cuối ngắn hơn. Kết quả, lịch ôn, lịch sử và số lần đúng sai đều dùng mã thẻ gốc. Có thể tiếp tục phiên học trước bản 5.1.

Chạy node tools/vocab-map.cjs với đối số là đường dẫn thư mục dữ liệu gồm freq.txt, common.txt, package/dict/data.noun, data.verb, data.adj và data.adv. File vocab-map.js đã được đóng gói sẵn nên không cần tạo lại khi build. Thứ tự ALL phải được giữ nguyên. 8.723 thẻ có mức cũ và 16.277 thẻ dùng mức gợi ý dựa trên từ gốc, thứ hạng tần suất và cấu trúc cụm. Các mức ước tính không thay đổi nhãn gốc hoặc ngân hàng kiểm tra phân mức. Chủ đề là nhãn học chính được chọn theo nhóm gốc, từ khóa Anh–Việt và loại nghĩa WordNet. Từ đa nghĩa có thể cần hiệu chỉnh thủ công.

## Hiểu bản chất từ

Bộ học ngoại tuyến ghép 100 bài trong `meaning-bank.js` với 900 bài trong `meaning-contexts.js`. Mỗi từ có bốn ngữ cảnh. Một số ngữ cảnh minh họa cùng một nghĩa trong các kết hợp từ khác nhau. Phần liên tưởng dùng để ghi nhớ và có thể gộp những cách dùng khác nguồn gốc.

Mỗi mục mới dùng một trong hai dạng dữ liệu sau.

- `contexts` gồm bốn cặp [cụm hoặc câu tiếng Anh, bản dịch tiếng Việt]. Người học chọn bản dịch của cả ngữ cảnh.
- `senses` gồm bốn mục có nghĩa, cụm cần đánh dấu, câu tiếng Anh và bản dịch. Dùng `tip` để thêm mẹo riêng cho bài có câu đầy đủ.

Ví dụ được chọn lọc, biên tập và bổ sung từ [FVDP](https://www.informatik.uni-leipzig.de/~duc/Dict/) của Hồ Ngọc Đức và bộ thẻ có sẵn. Dạng từ lịch sử sử dụng [Etymological Wordnet của Gerard de Melo](https://www1.icsi.berkeley.edu/~demelo/etymwn/) qua [ety](https://github.com/jmsv/ety-python), từ đóng góp của cộng đồng [Wiktionary](https://en.wiktionary.org/) theo [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Dữ liệu đã được chọn lọc và Việt hóa tên ngôn ngữ. Một số mục đối chiếu thêm với Etymonline, gồm [quarter](https://www.etymonline.com/word/quarter) và [through](https://www.etymonline.com/word/through).

Chạy `node tools/test.cjs` để kiểm tra liên kết thẻ, số ngữ cảnh, tìm kiếm và luyện tập. Bài kiểm tra tự động không đánh giá độ tự nhiên của bản dịch.

## Speaking Part 1

- Chạy `node tools/test.cjs` và `node tools/grammar-test.cjs` ở gốc dự án. Dùng Gradle để chạy assembleDebug và lintDebug.
- Mỗi chủ đề có một câu mở đầu, sau đó là chín câu hỏi viết theo ngữ cảnh. Ba độ dài có thể dùng chung một ý và các câu liên quan có thể cùng kể một sự việc. Trong speaking.js, dấu ~ đánh dấu chi tiết có thể lược bớt. Các dòng có ba cặp câu trả lời được mở rộng theo từng câu. Giữ nguyên thứ tự chủ đề trong speaking.js để đảm bảo mã câu ổn định. Ba mức gợi ý giúp phát triển ý. Phần tự đánh giá không dự báo điểm thi.
- Tệp speaking-ipa.js đã đóng gói cả hai giọng. Để tạo lại, chạy `node tools/speaking-ipa.cjs <thư-mục-nguồn>` với en_UK.txt, en_US.txt và ipa-license của ipa-dict cùng phon/package/dist/phonemizer.js. IPA là phiên âm theo từng từ. Dùng giọng TTS ngoại tuyến đã cài trên máy để nghe cả câu.
- Nhập JSON riêng từ mục Speaking. Ví dụ tối thiểu `{"format":"speaking-profile-v1","answers":{"t10-0":[["I work in a shop.","Mình làm ở cửa hàng."]]}}`. Mỗi câu hỏi nhận tối đa 8 cặp Anh–Việt. Giữ tệp riêng ngoài kho mã. Khi nhập lại chỉ những câu trùng mã bị ghi đè.
- Quyền micro chỉ cần khi ghi âm. Trên điện thoại, thử từ chối rồi cấp quyền, thu và phát lại, chuyển ứng dụng khi đang thu, kiểm tra giới hạn 90 giây và xóa bản thu. Hồ sơ và tối đa 30 tệp M4A nằm trong noBackupFilesDir. Gỡ ứng dụng sẽ xóa chúng. Sao lưu tiến độ có số lượt, lần luyện cuối và dấu sao, không chứa hồ sơ hay âm thanh.

## Kiểm tra tương thích các phiên bản trước

Chạy từ thư mục gốc của project với Node.js và hai thư viện react và react-test-renderer cùng phiên bản 18.3.1.

```
node tools/test.cjs
```

Bài kiểm tra dùng React Test Renderer và mô phỏng cầu nối Android. Cần thử riêng giọng đọc đã cài và bộ chọn tệp trên điện thoại.

## Dữ liệu

Bản APK dùng trực tiếp alignment.js đã lưu trong Git. Bước tạo lại chỉ cần khi thay đổi dữ liệu. Dùng lệnh `node tools/enrich.cjs <thư-mục-nguồn>` với dict.txt (FVDP), levels.csv (CEFR-J 1.5) và advanced.csv (Octanove 1.0) của bộ dữ liệu 2.0. Tên nguồn, giấy phép và đường dẫn tham khảo có trong app. Dấu * trong hai tệp ví dụ đánh dấu vị trí từ cần điền. Cột thứ ba tùy chọn cập nhật nghĩa chính.

Mức từ vựng được ghép theo từ và từ loại. Với nhiều từ loại, ưu tiên mức gốc nếu khớp một trong các từ loại, nếu không thì lấy mức đầu tiên khớp theo thứ tự trên thẻ. Những mức cũ chưa đối chiếu được không dùng cho bài kiểm tra 20 câu. Bộ TOEIC tập hợp các chủ đề công sở, giao dịch và một số từ nâng cao đã chọn trong kho. Điểm bài tập không quy đổi thành điểm thi.

Bản 3.0 giữ mã thẻ, tên gói, tệp lưu và cấu trúc sao lưu cũ. Thống kê đúng sai được khởi tạo từ lịch sử còn lưu (tối đa 300 lượt). Nếu thay đổi CEFR ảnh hưởng đến bộ thẻ đang học khi nâng cấp, app giữ nguyên thứ tự và vị trí, chuyển bộ lọc về tất cả chủ đề.
