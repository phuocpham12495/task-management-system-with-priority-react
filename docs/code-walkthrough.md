# Mã Nguồn - Hướng Dẫn Mentor (Code Walkthrough)

## Backend Walkthrough
- `backend/server.js`: Root file của máy chủ Express. Nhận yêu cầu và giao tiếp database.
- `backend/database.js` (Sau này khai báo file chuyên biệt hoặc để trong server.js): Module chuyên trách SQLite.

## Frontend Walkthrough
- `frontend/src/App.jsx`: Component cấp trên quản lý Router (nếu có) và state tổng (Danh sách tác vụ).
- `<TaskList>`: Render danh sách `<TaskItem>`.
- `<TaskForm>`: Render UI form nhập dữ liệu tác vụ và dispatch lên backend thông qua Fetch API.

## Data & State Flow (Luồng Dữ liệu)
1. **Khởi động**: Khi `App.jsx` mount, hàm `loadTasks` móc vào `fetchTasks` trong `api.js` để gửi `GET /api/tasks` lấy danh sách công việc.
2. **Cập nhật Giao diện (Lọc/Sắp xếp)**: `FilterSortControls.jsx` truyền các giá trị thay đổi vào state `filters` của `App.jsx`. `useEffect` lắng nghe `filters` thay đổi và tự gọi lại `loadTasks()`.
3. **Thao tác Form**: `TaskForm.jsx` xử lý nhập liệu, validation (`task title cannot be empty`) và parse Due Date sang chuẩn ISO trước khi gọi hàm `onSubmit` trỏ tới `createTask` hoăc `updateTask`.
4. **Hiển thị Item**: `TaskItem.jsx` cung cấp các tính năng Toggle hoàn thành, nhắc nhở (Kiểm tra `dueDate` bé hơn 24h để đánh dấu `urgent-warning`), kèm các nút điều hướng Edit/Delete. Sửa xóa gửi `PUT/DELETE` API xong thì `App.jsx` sẽ tải lại danh sách, một vòng Data Flow một chiều React chuẩn.
