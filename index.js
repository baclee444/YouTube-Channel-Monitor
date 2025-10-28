// index.js
import axios from "axios";
import { Parser } from "xml2js";
import YTDlp from "yt-dlp-exec";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const CHANNEL_ID = "UCDyise9Qo8ucWy1qQ6Fd6lQ";
const CHECK_INTERVAL_MS = 5 * 60 * 1000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DOWNLOAD_DIR = path.join(__dirname, "downloads");
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

const parser = new Parser();

async function checkNewVideo() {
  console.log(`[${new Date().toLocaleString()}] Đang kiểm tra RSS feed...`);

  try {
    const response = await axios.get(FEED_URL);
    const result = await parser.parseStringPromise(response.data);

    if (!result.feed || !result.feed.entry) {
      console.log("Feed không hợp lệ hoặc không có video.");
      return;
    }

    const entries = result.feed.entry.slice(0, 15);


    console.log("--- 15 video mới nhất trên kênh ---");
    let videoCounter = 1;

    for (const entry of entries) {
      const videoId = entry["yt:videoId"][0];
      const title = entry.title[0];
      const publishedDate = entry.published[0];
      console.log(
        `${videoCounter}. ID: ${videoId} | Ngày đăng: ${publishedDate} | Title (gốc): ${title}`
      );
      videoCounter++;
    }

    console.log("-----------------------------------");

    // --- LOGIC MỚI: LẤY VÀ TẢI VIDEO ĐẦU TIÊN ---
    if (entries && entries.length > 0) {
      const firstVideo = entries[0]; // Lấy video đầu tiên
      const videoId = firstVideo["yt:videoId"][0];
      const url = `https://www.youtube.com/watch?v=${videoId}`;
      const title = firstVideo.title[0];

      try {
        console.log("...Đang kiểm tra loại video (Short hay thường) bằng yt-dlp...");
        
        // Lấy thông tin JSON đầy đủ từ yt-dlp
        // GỠ BỎ: Cờ --lang vì yt-dlp không hỗ trợ
        const infoString = await YTDlp(url, {
          dumpSingleJson: true, // Lấy thông tin dạng JSON
        });

        const info = infoString; // Parse chuỗi JSON
        const isShort = info.is_short; // Kiểm tra cờ 'is_short'
        const videoTitle = info.title; // Lấy tiêu đề từ yt-dlp

        console.log(`...Tiêu đề (từ yt-dlp): ${videoTitle}`);

        if (isShort) {
          console.log(`-> LÀ VIDEO SHORT. Bỏ qua tải về.`);
        } else {
          console.log(`-> LÀ VIDEO THƯỜNG. Bắt đầu tải...`);
          await downloadVideo(url, info); // Truyền object info
        }
      } catch (err) {
        console.error(`Lỗi khi lấy info video (yt-dlp) ${url}: ${err.message}`);
      }
    } else {
      console.log("Không có video nào trong feed để tải.");
    }
    // --- KẾT THÚC LOGIC MỚI ---
  } catch (err) {
    console.error("Đã xảy ra lỗi khi kiểm tra RSS:", err.message);
  }
}

async function downloadVideo(url, info) {
  try {
    if (!fs.existsSync(DOWNLOAD_DIR)) {
      fs.mkdirSync(DOWNLOAD_DIR);
    }

    const title = info.title.replace(/[\/\\?%*:|"<>]/g, "-");
    const filePath = path.join(DOWNLOAD_DIR, `${title}.mp4`);

    console.log(`Đang lưu vào: ${filePath}`);

    const options = {
      format: "best[ext=mp4]/best",
      output: filePath,
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      addHeader: "Accept-Language:en-US,en;q=0.9",
    };

    await YTDlp(url, options);
    
    console.log(`--- Đã tải xong: ${title} ---`);

  } catch (err) {
    console.error("Không thể lấy thông tin hoặc tải video (yt-dlp):", err.message);
  }
}

// --- Khởi chạy trình theo dõi ---
console.log(`Khởi động trình theo dõi RSS feed...`);
console.log(`Kiểm tra mỗi ${CHECK_INTERVAL_MS / 1000 / 60} phút.`);

checkNewVideo(); // Chạy lần đầu
setInterval(checkNewVideo, CHECK_INTERVAL_MS); // Lặp lại