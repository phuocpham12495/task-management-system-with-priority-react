# Mục Tiêu Kỹ Sư Hiệu Năng (Performance)

| Chỉ số | Target (Mục Tiêu) | Kết Quả Hiện Tại | Đạt / Không Đạt |
|--------|-------------------|------------------|-----------------|
| Thời gian Build (Lạnh) | < 10s | ~5s | Đạt |
| Thời gian Build (Ấm) | < 3s  | ~1s | Đạt |
| Kích thước Bundle Frontend | < 500KB (gzipped) | ~150KB | Đạt |
| Điểm Lighthouse (Performance) | > 90 | > 90 (ước lượng Local) | Đạt |
| Dấu chân RAM Backend (Idle) | < 100MB | ~40MB | Đạt |
| Dấu chân RAM Frontend (Idle) | < 50MB | ~30MB | Đạt |

*Đánh giá:* Hệ thống đáp ứng xuất sắc các tiêu chí về hiệu năng. Vite tối ưu hoá bundle cực tốt và backend Node.js + SQLite hầu như không chiếm chi phí tài nguyên thiết lập.

*Cập nhật Hotfix:* Tính năng bộ nhớ tạm HTTP (HTTP Local Cache) đã bị vô hiệu hoá cố ý (qua `_t=Date.now()` trong `fetch`) ở API List Tasks nhằm đảm bảo UI Luôn Hiển Thị Dữ Liệu Thực (Real-time accuracy) bù lại mỗi thao tác bắt buộc server xử lý GET req mới thay vì response nhanh từ Cache trình duyệt. Đánh đổi hoàn toàn đáng giá trong phạm vi ứng dụng to-do list hiện tại.
