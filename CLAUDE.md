# CLAUDE.md – Deviant Moon Tarot PWA

Web app PWA tiếng Việt, nền tối, giúp đọc 78 lá bộ Tarot Deviant Moon. Dùng cá nhân, cài bằng Add to Home Screen, host trên GitHub Pages.

## Quy trình (bắt buộc)
1. Mọi việc đi theo `docs/roadmap.md` (Phase → task lớn → task nhỏ). Không vượt cổng chuyển phase khi user chưa duyệt.
2. Quyết định mới ghi vào `docs/decisions.md` trước khi làm.
3. Cần user chọn: hỏi dạng lựa chọn, tối đa 4 câu, đánh dấu phương án khuyến nghị.
4. Cập nhật trạng thái task trong `docs/roadmap.md` và Roadmap Doc (link ở README) sau mỗi phiên làm việc.

## Ngôn ngữ
- Trả lời và toàn bộ UI bằng tiếng Việt. Giữ nguyên thuật ngữ chuyên môn, tên tool, tên file bằng tiếng Anh.

## Nội dung (chi tiết: `docs/content-guide.md`)
- Viết lại bằng lời mới từ nhiều nguồn, không chép nguyên văn sách của Patrick Valenza.
- Mỗi ý diễn giải trỏ về một chi tiết trong mô tả hình (`dua_tren`).
- Lá nào các nguồn mâu thuẫn: ghi vào `docs/decisions.md`, không đoán.
- Không đưa ảnh gốc Deviant Moon vào `app/` hay repo.

## Kỹ thuật (chi tiết: `docs/pwa-guide.md`, `docs/data-schema.md`)
- Vanilla HTML/CSS/ES modules, không build step (D-008, chờ duyệt).
- `app/` là phần được deploy; `docs/` và `tools/` không deploy.
- Dữ liệu ở `app/data/**/*.json` theo `docs/data-schema.md`; chạy `tools/validate-data.mjs` trước khi commit (có từ Phase 2).

## Giao diện (chi tiết: `docs/design-system.md`)
- Nền tối, chữ vừa đủ, font hỗ trợ tiếng Việt, icon illustration tự vẽ (SVG) khi chưa có ảnh lá.
- Tab dưới đáy: Một lá, Trải bài, Hỏi–Đáp, Thư viện.
