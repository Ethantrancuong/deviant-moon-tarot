# Deviant Moon Tarot PWA

App web tiếng Việt, nền tối, giúp giải mã và đọc ý nghĩa 78 lá bộ Tarot Deviant Moon. Cài vào điện thoại bằng Add to Home Screen. Dùng cá nhân để học.

- Roadmap (bản chia sẻ, chọn trạng thái trực tiếp): https://claude.ai/artifact/QVHBNPBVsXxYSYWYm5HsK5
- Trạng thái hiện tại: Phase 1 xong; Phase 2 – dữ liệu 78 lá đã viết xong, chờ user duyệt giọng văn và cổng phase. App chạy trên GitHub Pages (https://ethantrancuong.github.io/deviant-moon-tarot/). Xem `docs/roadmap.md`.

## 4 tab

| Tab | Việc làm được |
| --- | --- |
| Một lá | Chọn chủ đề, chọn lá, chọn xuôi/ngược, xem mô tả hình + diễn giải xuôi + diễn giải ngược |
| Trải bài | Trải 3–10 lá, xem từng lá theo vị trí và cái nhìn chung cả trải |
| Hỏi–Đáp | Chọn câu hỏi mẫu, chọn 1–3 lá, nhận câu trả lời theo kiểu câu hỏi |
| Thư viện | Duyệt đủ 78 lá để tự học |

## Cây thư mục

Chỉ `CLAUDE.md`, `README.md` và `docs/` tồn tại ở Phase 0. Các phần còn lại được tạo theo phase.

```
deviant-moon-pwa/
├── CLAUDE.md
├── README.md
├── docs/
│   ├── roadmap.md            Phase → task lớn → task nhỏ, trạng thái, %
│   ├── decisions.md          nhật ký quyết định và lá nguồn mâu thuẫn
│   ├── content-guide.md      quy tắc viết nội dung 78 lá
│   ├── data-schema.md        cấu trúc dữ liệu JSON
│   ├── design-system.md      màu, font, thành phần, hệ icon illustration
│   └── pwa-guide.md          manifest, service worker, iOS/Android, deploy
├── app/                      (Phase 1+) phần được đưa lên GitHub Pages
│   ├── index.html
│   ├── manifest.webmanifest
│   ├── sw.js
│   ├── css/
│   ├── js/
│   │   ├── main.js  router.js  store.js
│   │   ├── views/            one-card.js  spread.js  qa.js  library.js  about.js
│   │   └── ui/               card-art.js  picker.js  tabbar.js
│   ├── data/
│   │   ├── cards/            major.json  wands.json  cups.json  swords.json  pentacles.json
│   │   ├── lenses/           góc nhìn theo chủ đề
│   │   ├── themes.json  qa.json  spreads.json
│   ├── fonts/
│   └── icons/
├── tools/
│   └── validate-data.mjs     (Phase 2) kiểm đủ 78 lá, đủ trường, không trùng
└── .github/workflows/pages.yml   (Phase 1) deploy thư mục app/
```

## Bản quyền và credit

Deviant Moon Tarot do Patrick Valenza sáng tác, U.S. Games Systems, Inc. phát hành. Ảnh lá bài và sách hướng dẫn thuộc bản quyền của tác giả và nhà phát hành. Dự án này không chứa ảnh gốc; mô tả và diễn giải là bản viết lại bằng tiếng Việt từ nhiều nguồn tham khảo, chỉ phục vụ học tập cá nhân. Mua bộ bài và sách chính thức để ủng hộ tác giả.
