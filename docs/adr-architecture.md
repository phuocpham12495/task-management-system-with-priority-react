# Bản Ghi Quyết Định Kiến Trúc (ADR)
## 1. Mẫu Thiết Kế
*   **Kiến trúc tổng thể**: Client-Server
*   **Backend**: RESTful API
*   **Frontend**: Single Page Application (SPA), sử dụng Kiến trúc Component gốc của React

## 2. Dependencies
*   **Backend**: `express` (Web framework), `sqlite3` (Cơ sở dữ liệu nhẹ, không cần setup phức tạp), `cors` (Bật chia sẻ tài nguyên cross-origin).
*   **Frontend**: `react`, `react-dom`, `vite` (Công cụ build nhanh chóng).
*   *Lý do:* Phù hợp với đặc tả hệ thống và đủ nhẹ nhàng để thực hiện một ứng dụng quản lý công việc với hiệu năng cao.

## 3. Đánh đổi
*   **Cơ sở dữ liệu SQLite**: Thiếu tính năng mở rộng lớn cho hàng triệu truy vấn đồng thời, nhưng tối ưu tuyệt đối cho dự án cá nhân hoặc ứng dụng đơn giản do việc cấu hình cực kỳ dễ dàng (không cần database server độc lập).
*   **Không có Auth**: Giảm bớt phức tạp an ninh nhưng không thể phân vùng dữ liệu người dùng tại thời điểm hiện tại.
*   **Vô hiệu hoá HTTP Cache cho Frontend GET requests**: Do trình duyệt thỉnh thoảng cache API List Tasks dẫn đến trải nghiệm realtime kém (UI không cập nhật sau khi CRUD data). Chọn đánh đổi hiệu năng cache server (phải đánh index mọi lúc) để đảm bảo tính chính xác dữ liệu cực cao phía frontend. Dùng kĩ thuật URL Cache Busting `_t=Date.now()`.
