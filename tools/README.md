# Kiểm tra English Flashcards 3.0

Chạy từ thư mục gốc của project với Node.js và hai thư viện react và react-test-renderer cùng phiên bản 18.3.1.

```
node tools/test.cjs
```

Bài kiểm tra dùng React Test Renderer và mô phỏng cầu nối Android. Cần thử riêng giọng đọc đã cài và bộ chọn tệp trên điện thoại.

## Dữ liệu

Bản APK dùng trực tiếp alignment.js đã lưu trong Git. Bước tạo lại chỉ cần khi thay đổi dữ liệu. Dùng lệnh `node tools/enrich.cjs <thư-mục-nguồn>` với dict.txt (FVDP), levels.csv (CEFR-J 1.5) và advanced.csv (Octanove 1.0) của bộ dữ liệu 2.0. Tên nguồn, giấy phép và đường dẫn tham khảo có trong app. Dấu * trong hai tệp ví dụ đánh dấu vị trí từ cần điền. Cột thứ ba tùy chọn cập nhật nghĩa chính.

Mức từ vựng được ghép theo từ và từ loại. Với nhiều từ loại, ưu tiên mức gốc nếu khớp một trong các từ loại, nếu không thì lấy mức đầu tiên khớp theo thứ tự trên thẻ. Những mức cũ chưa đối chiếu được không dùng cho bài kiểm tra 20 câu. Bộ TOEIC tập hợp các chủ đề công sở, giao dịch và một số từ nâng cao đã chọn trong kho. Điểm bài tập không quy đổi thành điểm thi.

Bản 3.0 giữ mã thẻ, tên gói, tệp lưu và cấu trúc sao lưu cũ. Thống kê đúng sai được khởi tạo từ lịch sử còn lưu (tối đa 300 lượt). Nếu thay đổi CEFR ảnh hưởng đến bộ thẻ đang học khi nâng cấp, app giữ nguyên thứ tự và vị trí, chuyển bộ lọc về tất cả chủ đề.
