# YouTube Channel Monitor (Trình theo dõi kênh YouTube)

Một script Node.js đơn giản để tự động theo dõi kênh YouTube và tải về các video mới nhất ngay khi chúng được đăng tải.

Script này sử dụng phương pháp **RSS Feed** để theo dõi, giúp đảm bảo tốc độ, hiệu suất cao và tránh bị chặn IP.

## Tính năng

- **Theo dõi qua RSS:** Sử dụng RSS feed chính thức của YouTube để phát hiện video mới.
- **Tự động tải về:** Sử dụng `ytdl-core` để tải video mới nhất với chất lượng cao nhất (có cả âm thanh và hình ảnh).
- **Phát hiện nhiều video:** Có khả năng phát hiện và tải về nhiều video nếu kênh đăng tải nhiều video cùng lúc.
- **Công cụ tìm Channel ID:** Đi kèm một script (`findChannelId.js`) sử dụng Puppeteer để dễ dàng tìm `CHANNEL_ID` của bất kỳ kênh nào từ URL của họ.

## Cài đặt

1.  Clone hoặc tải về dự án này.
2.  Mở terminal trong thư mục dự án.
3.  Chạy lệnh sau để cài đặt các thư viện cần thiết:
    ```bash
    npm install
    ```

## Hướng dẫn sử dụng

Quá trình sử dụng gồm 3 bước đơn giản:

### Bước 1: Tìm `CHANNEL_ID` của kênh

Bạn cần `CHANNEL_ID` (ví dụ: `UCX6OQ3DkcsbYNE6H8uQQuVA`) chứ không phải tên (`@MrBeast`). Chạy script `findChannelId.js` để tìm nó:

```bash
# Thay bằng URL kênh bạn muốn theo dõi
node findChannelId.js [https://www.youtube.com/@MrBeast](https://www.youtube.com/@MrBeast)
```
