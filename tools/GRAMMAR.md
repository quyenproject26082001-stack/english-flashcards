# English Flashcards 4.0

## Học và ôn

Trong Ngữ pháp, chọn một mức hoặc nhập từ khóa để tìm cả sáu mức. Cấp độ là thứ tự gợi ý của ứng dụng. Một chủ điểm có thể xuất hiện ở nhiều mức. Khi xem một thẻ từ vựng, mở Tra cứu để tìm bài liên quan nếu bộ dò mẫu nhận ra cấu trúc. Liên kết dựa trên mẫu chữ, không phải kết quả phân tích cú pháp đầy đủ.

Đúng một ví dụ ở bất kỳ dạng nào sẽ đánh dấu ví dụ đó một lần. Một bài hoàn thành khi cả 10 vị trí ví dụ đều đã có lượt đúng. Điểm từng lượt vẫn được ghi riêng. Bài dịch, viết lại, xếp câu và chép chính tả cho phép tự chấm khi câu khác mẫu trong lúc luyện. Đề kiểm tra tự so khớp sau khi chuẩn hóa chữ hoa, dấu câu thông dụng và khoảng trắng.

Luyện tập có 100 đề mỗi mức và 100 đề gộp. Các đề lấy câu từ cùng kho và có thể trùng câu giữa các đề. Bài công sở tự soạn dùng chung 24 câu cho dạng câu lẻ và 6 đoạn văn. Đây là tài liệu thực hành, không quy đổi thành điểm thi hay chứng chỉ.

## Dữ liệu và kiểm thử

- curriculum.js chứa quy tắc, mẫu câu, đáp án trong ngoặc vuông và bản dịch. Các ký hiệu %, @, #, + và ~ chọn người, tài liệu, địa điểm, vật số nhiều và cụm động từ. Chỉ số 0–4 sau ~ lần lượt chỉ dạng nguyên mẫu, ngôi ba, quá khứ, phân từ quá khứ và dạng ing.
- grammar.js tạo ví dụ, đề, bài chuyển đổi và lưu lịch sử. Để giữ ID, thêm bài vào cuối từng cấp, không đổi thứ tự bài, danh sách cụm từ và các dạng luyện đã phát hành.
- grammar-ui.js xử lý các tab, dạng bài, tự chấm, liên kết từ vựng, kết quả và ôn lỗi. workplace.js chứa bài đọc công sở.
- Chạy `node tools/grammar-test.cjs` bằng Node.js 22. Chạy `node tools/test.cjs` với React và React Test Renderer 18.3.1 cho kiểm thử tích hợp. Kiểm thử tự động không chứng minh mọi lựa chọn và bản dịch đều tự nhiên.
- Trên Android, dùng giọng tiếng Anh offline cài sẵn. Giữ applicationId và chữ ký khi cài đè. Xuất tiến độ trước khi nâng cấp. Bản sao lưu 3.0 nạp được trong 4.0 với phần ngữ pháp trống.

## Tham khảo cách phân cấp

[CEFR của Hội đồng châu Âu](https://www.coe.int/en/web/common-european-framework-reference-languages/level-descriptions) và [British Council LearnEnglish](https://learnenglish.britishcouncil.org/grammar). Cách gán từng mẫu ngữ pháp vào cấp độ và ví dụ là của ứng dụng.