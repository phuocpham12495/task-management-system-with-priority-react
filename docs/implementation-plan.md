# Kế Hoạch Triển Khai Dành Cho Quản Lý Dự Án

## Giai đoạn 1: Khởi tạo và Thiết kế (P0)
- Tạo cấu trúc thư mục.
- Viết hệ thống tài liệu ban đầu.
- Cấu hình server Express cơ bản.

## Giai đoạn 2: Phát triển Backend API (P0)
- Thiết lập table SQLite `tasks`.
- Tạo endpoints RESTful đầy đủ.
- Tích hợp CORS.

## Giai đoạn 3: Frontend Foundation (P0)
- Thiết lập components: `App`, `TaskList`, `TaskItem`, `TaskForm`.
- Kết nối API `GET` và `POST`.

## Giai đoạn 4: Tính Năng Frontend Chuyên Sâu (P1)
- Tính năng sửa/xóa công việc (`PUT`, `DELETE`).
- Phân loại mức độ ưu tiên và ngày đến hạn.

## Giai đoạn 5: Hoàn Thiện Trải Nghiệm & Cảnh Báo (P2)
- Nhắc nhở cho các task sắp đến hạn trên UI.
- Thêm bộ lọc và tính năng sắp xếp.

## Giai đoạn 6: Triển Khai Hotfixes (P1)
- **Cập nhật CORS & Port**: Chuyển Port sang 5001 để tránh xung đột hệ thống chặn quyền (EACCES) trên Windows.
- **Vô hiệu hoá HTTP Cache**: Bỏ qua cache mặc định của trình duyệt để đảm bảo UI cập nhật Component thời gian thực sau khi Submit Data.

**Đánh giá rủi ro**: Chuyển trạng thái task nhiều quá dễ gây mất đồng bộ dữ liệu.
*Giải pháp*: Cập nhật DB trước rồi cập nhật UI sau khi nhận thành công kết quả từ server.

---
**Cập nhật tiến độ**: Tất cả các giai đoạn từ 1 đến 5 đã được triển khai hoàn tất theo đúng đặc tả kỹ thuật và user stories. Mã nguồn đã vượt qua toàn bộ các kiểm thử (TC001-TC009).
