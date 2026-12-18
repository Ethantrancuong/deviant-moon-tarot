# PWA guide

## 1. Mục tiêu

Mở link GitHub Pages trên điện thoại, chọn Add to Home Screen, app chạy toàn màn hình như app thường và dùng được khi mất mạng.

## 2. Thành phần bắt buộc

| Thành phần | Ghi chú |
| --- | --- |
| `manifest.webmanifest` | `name`, `short_name`, `lang: "vi"`, `display: "standalone"`, `start_url: "./"`, `scope: "./"`, `background_color` và `theme_color` theo `--bg` |
| Icon | 192×192 và 512×512 (cả bản `maskable`), `apple-touch-icon` 180×180 |
| `sw.js` | cache toàn bộ file trong `app/` lần đầu (cache-first), phiên bản hóa tên cache |
| Thẻ `<meta>` | `viewport` có `viewport-fit=cover`, `theme-color`, `apple-mobile-web-app-capable`, `apple-mobile-web-app-title` |

Dùng đường dẫn tương đối (`./`, `./js/main.js`) vì GitHub Pages phục vụ app ở đường dẫn con (`/<tên-repo>/`).

## 3. Service worker

- Cài đặt: cache danh sách file (HTML, CSS, JS, font, icon, toàn bộ JSON dữ liệu).
- Fetch: trả từ cache trước, không có thì tải mạng.
- Cập nhật: chạy `node tools/gen-precache.mjs` trước mỗi lần phát hành. Script ghi danh sách file và số phiên bản (băm nội dung) vào `app/sw.js`; bản mới xóa cache cũ khi kích hoạt. App hiện dòng "Đã có bản mới. Mở lại app để dùng bản mới nhất."
- Kiểm tra offline: bật chế độ máy bay rồi mở app từ icon.

## 4. Lưu ý iPhone và Android

- iPhone: mở bằng Safari, Chia sẻ → Thêm vào MH chính (Add to Home Screen). Cần `apple-touch-icon`; manifest chỉ được dùng một phần nên giữ các thẻ `<meta>` Apple.
- Android: Chrome → menu → Cài đặt ứng dụng (Install app) hoặc Thêm vào màn hình chính.
- Thanh trạng thái: dùng `black-translucent` và chừa safe area phía trên.
- Cuộn: tắt kéo-để-tải-lại (`overscroll-behavior: none`) để không thoát nhầm khi đang chọn lá.
- Dữ liệu người dùng (chủ đề đã chọn, lịch sử, ảnh tùy chọn) lưu ở `localStorage`/IndexedDB của chính thiết bị; xóa app thì mất.

## 5. Deploy lên GitHub Pages (task 1.3.1)

1. Tạo repo (D-010: công khai).
2. Workflow `.github/workflows/pages.yml`: khi push lên `main`, đóng gói thư mục `app/` và deploy bằng `actions/upload-pages-artifact` và `actions/deploy-pages` (D-013).
3. Trong Settings → Pages, chọn Source là GitHub Actions.
4. Link cuối: `https://<tên-tài-khoản>.github.io/<tên-repo>/`.
5. Sau khi deploy, user thử Add to Home Screen (task 1.3.2).

## 6. Danh sách kiểm trước khi phát hành

- [ ] Mở được khi mất mạng
- [ ] Icon đúng trên iPhone và Android
- [ ] Không có chữ tiếng Anh ngoài thuật ngữ chuyên môn và tên lá
- [ ] Dấu tiếng Việt hiển thị đúng ở cả 3 font
- [ ] Màn Giới thiệu có credit Patrick Valenza và U.S. Games Systems
- [ ] Không có ảnh gốc Deviant Moon trong repo
