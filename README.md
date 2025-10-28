# YouTube Channel Video Tracker

## Hướng dẫn sử dụng

Quá trình sử dụng gồm **3 bước đơn giản**:

---
### Bước 1: Tìm `CHANNEL_ID` của kênh

Bạn cần **`CHANNEL_ID`** (ví dụ: `UCX6OQ3DkcsbYNE6H8uQQuVA`) chứ **không phải** tên kênh (ví dụ: `@MrBeast`).

Chạy script **`findChannelId.js`** để tìm ID kênh:

```bash
# Thay bằng URL kênh bạn muốn theo dõi
node findChannelId.js https://www.youtube.com/@MrBeast
```

Script sẽ in ra **CHANNEL_ID** của kênh.  
Hãy copy ID này để dùng ở bước tiếp theo.

---

### Bước 2: Cấu hình Script chính

Mở file **`index.js`** và dán `CHANNEL_ID` bạn vừa copy vào biến `CHANNEL_ID`:

```javascript
// index.js

// --- CẤU HÌNH ---
// Dán CHANNEL_ID bạn tìm được ở Bước 1 vào đây
const CHANNEL_ID = 'UCX6OQ3DkcsbYNE6H8uQQuVA'; // THAY ĐỔI ID NÀY
const CHECK_INTERVAL_MS = 5 * 60 * 1000; // 5 phút
// --- KẾT THÚC CẤU HÌNH ---
```

Bạn cũng có thể thay đổi `CHECK_INTERVAL_MS` (thời gian kiểm tra) nếu muốn,  
ví dụ: 10 phút = `10 * 60 * 1000`.

---

### Bước 3: Chạy trình theo dõi

Chạy script **`index.js`** để bắt đầu theo dõi:

```bash
node index.js
```

Script sẽ:
1. Lần đầu chạy: lấy danh sách video hiện có của kênh.  
2. Sau đó: cứ mỗi 5 phút sẽ tự kiểm tra kênh.  
3. Khi phát hiện video mới → sẽ **tự động tải về** thư mục `downloads`.

---

**Hoàn tất!**  
Giờ đây bạn đã có thể tự động theo dõi và tải video mới từ bất kỳ kênh YouTube nào.
