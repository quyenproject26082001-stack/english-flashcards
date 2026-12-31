# Sao lưu English Flashcards bằng Google Drive

## Thiết lập Google Cloud một lần

1. Mở [Google Cloud Console](https://console.cloud.google.com/), tạo hoặc chọn dự án riêng cho English Flashcards. Bật [Google Drive API](https://console.cloud.google.com/apis/library/drive.googleapis.com) trong dự án đó.
2. Vào [Google Auth Platform](https://console.cloud.google.com/auth/overview), thiết lập Branding với tên English Flashcards, email hỗ trợ và liên hệ. Nếu dùng Gmail cá nhân, chọn External. Khi để Testing, thêm từng tài khoản dùng thử vào Audience → Test users.
3. Trong Data Access chọn quyền `https://www.googleapis.com/auth/drive.appdata`. App chỉ dùng vùng dữ liệu riêng, không yêu cầu quyền xem toàn bộ Drive.
4. Mở [Clients](https://console.cloud.google.com/auth/clients) → Create client → Android. Nhập package `vn.englishflashcards` và SHA-1 của khóa ký. Dùng cùng dự án Cloud cho các bản của app.

| Bản cài | SHA-1 chứng chỉ trên máy phát triển |
| --- | --- |
| Release ký bằng ~/.android/english-flashcards/release.p12 | `04:0E:39:5B:DB:60:50:D2:5B:01:79:4C:AF:D6:FE:23:DC:53:C2:A6` |
| Debug trên máy này | `95:4A:F2:CC:9D:89:B2:80:40:D5:A3:3B:6A:7C:B1:E8:DA:C3:CE:D9` |

Tạo client riêng cho mỗi chứng chỉ cần dùng. Với Play App Signing, lấy SHA-1 của chứng chỉ ký ứng dụng từ Play Console. Luồng này chọn tài khoản trên Android rồi dùng AuthorizationClient xin quyền Drive. Không thêm client secret, mật khẩu hoặc keystore vào Git.

## Kiểm tra trên thiết bị

- Dùng bản cài mới có tính năng Drive. Mở Đăng nhập, chọn tài khoản Google, cho phép truy cập. Lần đầu app sẽ liệt kê các bản có sẵn trước khi gửi dữ liệu.
- Nếu máy này có tiến độ cần giữ, chọn Sao lưu ngay và xác nhận. Nếu cài trên máy khác, chọn Khôi phục theo ngày và xác nhận thay dữ liệu cục bộ. Không có bước tải hay chọn file JSON.
- Đổi tiến độ, chờ 15 giây sau lần lưu cuối khi app đang chạy. Kiểm tra thời điểm lưu trong Quản lý. Thử tắt mạng, học tiếp, rồi mở lại app khi có mạng. Đây là sao lưu theo phiên, không có tác vụ nền khi tiến trình đã dừng.
- Thử thay đổi trên máy thứ hai. Khi thấy bản Drive mới, app tạm dừng gửi tự động. Chọn bản muốn giữ, không tự gộp hai máy. Mỗi lần cài lưu tối đa ba bản gần nhất do chính lần cài đó tạo sau khi dọn dẹp thành công.
- Đăng xuất chỉ dừng sao lưu và bỏ liên kết trên máy. Dữ liệu học vẫn nằm trên máy, kể cả khi đổi tài khoản. Chỉ bật sao lưu trên tài khoản bạn muốn chứa dữ liệu đó. Để thu hồi quyền, dùng phần quản lý ứng dụng kết nối của tài khoản Google.
- Tiến độ và nội dung Writing được gửi lên Drive. Hồ sơ Speaking riêng và âm thanh ở lại thiết bị. Có thể xuất và nhập JSON thủ công như trước. Giới hạn dữ liệu 8 MiB trước nén, tối đa 5 MiB cho yêu cầu tải lên.

Tài liệu tham khảo gồm [ủy quyền Google trên Android](https://developer.android.com/identity/authorization), [vùng dữ liệu riêng](https://developers.google.com/workspace/drive/api/guides/appdata) và [tạo OAuth client](https://developers.google.com/workspace/guides/create-credentials).
