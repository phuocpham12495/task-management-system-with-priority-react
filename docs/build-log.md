# Nhật ký xây dựng - Hệ Thống Quản Lý Công Việc

| Thời gian | Hành động | Lý do / Quyết định |
|---|---|---|
| Khởi tạo | Tạo cấu trúc dự án cơ bản | Phân chia rõ backend và frontend để dễ quản lý. |
| Khởi tạo | Cài đặt Express, SQLite3, CORS | Các dependency cần thiết cho backend API. |
| Khởi tạo | Tạo React App bằng Vite | Vite cung cấp tốc độ build nhanh và trải nghiệm phát triển tốt. |
| Hoàn thành Backend | Code `server.js`, `database.js` | Đảm bảo tính năng API lấy, tạo, cập nhật, xóa task hoạt động ổn định với SQLite. |
| Hoàn thành Frontend | Code `App`, `TaskList`, `TaskItem`, `TaskForm`, `FilterSortControls` | Ghép nối React với API, xử lý UI lọc và đánh dấu công việc khẩn cấp (sắp đến due date). |
| Build & Review | Kiểm duyệt tổng thể | Tất cả User Stories đã được đáp ứng hoàn chỉnh, hệ thống chạy trơn tru. |
| **HotFix** | Đổi Port Backend sang `5001` | Tránh lỗi `EACCES` port `5000` bị conflict trên hệ điều hành Windows. |
| **HotFix** | Xóa bộ nhớ đệm (Cache) trên UI `api.js` | Sửa lỗi List không load lại sau khi tạo/sửa/xóa task do trình duyệt tự động cache HTTP GET requests. Dùng `_t=Date.now()` và `cache: 'no-store'`. |
