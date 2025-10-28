// findChannelId.js
import puppeteer from 'puppeteer';

const channelUrl = process.argv[2];

if (!channelUrl) {
    console.error('Lỗi: Vui lòng cung cấp URL kênh.');
    console.log('Ví dụ: node findChannelId.js https://www.youtube.com/@MrBeast');
    process.exit(1);
}

(async () => {
    let browser;
    try {
        browser = await puppeteer.launch({ headless: 'new' });
        const page = await browser.newPage();
        
        await page.goto(channelUrl, { waitUntil: 'networkidle2' });

        const html = await page.content();
        const regex = /"channelId":"(UC[\w-]{22})"/;
        const match = html.match(regex);

        if (match && match[1]) {
            const channelId = match[1];
            console.log(`tìm thấy CHANNEL_ID: ${channelId}`);
            console.log('Copy ID này và dán vào biến CHANNEL_ID trong file index.js');
        } else {
            console.error('Không thể tìm thấy CHANNEL_ID. Kênh có thể bị ẩn hoặc URL không đúng.');
        }

    } catch (err) {
        console.error('Đã xảy ra lỗi:', err.message);
    } finally {
        if (browser) {
            await browser.close();
        }
    }
})();