# Kiểm tra English Flashcards 5.0

## Speaking Part 1

- Chạy `node tools/test.cjs` và `node tools/grammar-test.cjs` ở gốc dự án. Dùng Gradle để chạy assembleDebug và lintDebug.
- Mỗi chủ đề có một câu mở đầu, sau đó là câu hỏi tiếp nối riêng hoặc biến thể theo khung. Giữ nguyên thứ tự chủ đề trong speaking.js để đảm bảo mã câu ổn định. Ba mức gợi ý giúp phát triển ý. Phần tự đánh giá không dự báo điểm thi.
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
