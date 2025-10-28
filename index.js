// index.js
import axios from "axios";
import { Parser } from "xml2js";
import ytdl from "ytdl-core";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const CHANNEL_ID = ""; // THAY ĐỔI ID 
const CHECK_INTERVAL_MS = 1 * 60 * 1000; // 1 phút

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DOWNLOAD_DIR = path.join(__dirname, "downloads");
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

let knownVideoUrls = new Set();
let isFirstRun = true;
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
    const newVideosToDownload = [];

    for (const entry of entries) {
      const videoId = entry["yt:videoId"][0];
      const url = `https://www.youtube.com/watch?v=${videoId}`;

      if (isFirstRun) {
        knownVideoUrls.add(url);
      } else if (!knownVideoUrls.has(url)) {
        newVideosToDownload.push({ url: url, title: entry.title[0] });
      }
    }

    if (isFirstRun) {
      console.log(`Khởi chạy lần đầu. Đã biết ${knownVideoUrls.size} video.`);
      isFirstRun = false;
    } else if (newVideosToDownload.length > 0) {
      console.log(`!!! PHÁT HIỆN ${newVideosToDownload.length} VIDEO MỚI !!!`);

      newVideosToDownload.reverse();

      for (const video of newVideosToDownload) {
        console.log(`Phát hiện: ${video.title} (${video.url})`);
        await downloadVideo(video.url);
        knownVideoUrls.add(video.url);
      }
    } else {
      console.log("Không có video mới.");
    }
  } catch (err) {
    console.error("Đã xảy ra lỗi khi kiểm tra RSS:", err.message);
  }
}

async function downloadVideo(url) {
  try {
    if (!fs.existsSync(DOWNLOAD_DIR)) {
      fs.mkdirSync(DOWNLOAD_DIR);
    }

    const info = await ytdl.getInfo(url);
    const title = info.videoDetails.title.replace(/[\/\\?%*:|"<>]/g, "-");
    const filePath = path.join(DOWNLOAD_DIR, `${title}.mp4`);

    console.log(`Đang lưu vào: ${filePath}`);

    const stream = ytdl(url, {
      quality: "highest",
      filter: (format) => format.hasAudio && format.hasVideo,
    });

    stream.pipe(fs.createWriteStream(filePath));

    stream.on("end", () => {
      console.log(`--- Đã tải xong: ${title} ---`);
    });

    stream.on("error", (err) => console.error("Lỗi khi tải video:", err));
  } catch (err) {
    console.error("Không thể lấy thông tin hoặc tải video:", err.message);
  }
}

console.log(`Khởi động trình theo dõi RSS feed...`);
console.log(`Kiểm tra mỗi ${CHECK_INTERVAL_MS / 1000 / 60} phút.`);

checkNewVideo();
setInterval(checkNewVideo, CHECK_INTERVAL_MS);
