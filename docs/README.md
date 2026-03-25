# Hướng Dẫn Cài Đặt (Setup Guide)

## Yêu Cầu Tiên Quyết
*   Node.js (`v16` trở lên)
*   NPM hoặc Yarn
*   Git

## Các Bước Cài Đặt
1. **Clone dự án (nếu dùng repo):**
   ```bash
   git clone <repo_url>
   cd task-management-system-with-priority-react
   ```

2. **Cài Đặt Backend:**
   ```bash
   cd backend
   npm install
   ```

3. **Cài Đặt Frontend:**
   ```bash
   cd ../frontend
   npm install
   ```

## Khởi Động Máy Chủ Phát Triển
1. **Bật Backend (Terminal 1):**
   ```bash
   cd backend
   node server.js
   # Chạy ở http://localhost:5001
   ```

2. **Bật Frontend (Terminal 2):**
   ```bash
   cd frontend
   npm run dev
   # Chạy ở http://localhost:5173 (Vite default)
   ```

## Bảng Tham Chiếu Môi Trường
| Tên Biến | Mặc Định | Mô tả |
|----------|----------|-------|
| `PORT` (backend) | `5001` | Port chạy máy chủ REST API |
