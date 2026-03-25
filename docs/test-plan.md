# Tài Liệu Kế Hoạch Kiểm Thử (Test Plan)

## 1. Unit Tests
*   **Backend**: Kiểm thử các route express và logic truy vấn cơ sở dữ liệu.
    *   Mẫu: Gửi request giả đến controller.
*   **Frontend**: Sẽ kiểm thử render của các component React.
    *   Mẫu: Render `TaskItem` và kiểm tra nút xóa/hoàn thành.

## 2. Integration Tests
*   Kết nối frontend với API backend: Đảm bảo fetch trả về danh sách task chuẩn xác.
*   Thử lưu task mới: Frontend gửi payload -> DB lưu -> Cập nhật UI.

## 3. End-to-End (E2E) Test Flow
*   Căn cứ trên các `User Stories`:
    *   User vào ứng dụng, thấy danh sách trống.
    *   User tạo "Task 1", xác nhận thấy task trên UI.
    *   User sửa "Task 1", xác nhận nội dung thay đổi.
    *   User chọn ưu tiên "High" và thời gian đến hạn sớm. Xác nhận cờ màu sắc khác biệt.
    *   User xóa task, xác nhận UI xóa.
    *   **Hotfix Test**: Ngay sau khi thêm/sửa/xóa, kiểm tra List cập nhật ngay lập tức mà không cần F5 (Xác minh đã bypass trình duyệt cache thành công bằng `_t` arg).

## 4. CI/CD Pipeline
*   Chưa cấu hình cho giai đoạn này. Dùng test thủ công và script local.
