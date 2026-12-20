# Roadmap

Bản chia sẻ có ô chọn trạng thái: https://claude.ai/artifact/QVHBNPBVsXxYSYWYm5HsK5
File này là bản trong repo; cập nhật cùng lúc với Doc. Cập nhật lần cuối: 2026-12-19.

Trạng thái: Chưa làm / Đang làm / Xong / Bị chặn.

## Tổng quan tiến độ

Đã xong 18 trong 51 task nhỏ (35%). Phase 1 đã qua cổng chuyển phase (user duyệt 2026-12-19). App chạy tại https://ethantrancuong.github.io/deviant-moon-tarot/

| Phase | Task lớn | Xong / Tổng | % |
| --- | --- | --- | --- |
| **Phase 0 – Chuẩn bị** | **Cả phase** | **9 / 9** | **100%** |
| Phase 0 | 0.1 Brainstorm và chốt quyết định | 4 / 4 | 100% |
| Phase 0 | 0.2 Bộ file nền tảng | 5 / 5 | 100% |
| **Phase 1 – Khung PWA** | **Cả phase** | **9 / 9** | **100%** |
| Phase 1 | 1.1 Giao diện nền tối | 3 / 3 | 100% |
| Phase 1 | 1.2 PWA và icon | 3 / 3 | 100% |
| Phase 1 | 1.3 Đưa lên mạng và thử trên điện thoại | 3 / 3 | 100% |
| **Phase 2 – Dữ liệu 78 lá** | **Cả phase** | **10 / 14** | **71%** |
| Phase 2 | 2.1 Quy tắc nội dung | 1 / 2 | 50% |
| Phase 2 | 2.2 Ẩn chính 22 lá | 3 / 3 | 100% |
| Phase 2 | 2.3 Bộ phụ 56 lá | 4 / 4 | 100% |
| Phase 2 | 2.4 Kiểm tra dữ liệu | 2 / 5 | 40% |
| **Phase 3 – Tab Một lá và Thư viện** | **Cả phase** | **0 / 7** | **0%** |
| Phase 3 | 3.1 Tab Thư viện | 0 / 2 | 0% |
| Phase 3 | 3.2 Tab Một lá | 0 / 4 | 0% |
| Phase 3 | 3.3 Thử trên điện thoại | 0 / 1 | 0% |
| **Phase 4 – Trải bài và Hỏi–Đáp** | **Cả phase** | **0 / 8** | **0%** |
| Phase 4 | 4.1 Tab Trải bài | 0 / 4 | 0% |
| Phase 4 | 4.2 Tab Hỏi–Đáp | 0 / 4 | 0% |
| **Phase 5 – Hoàn thiện và phát hành** | **Cả phase** | **0 / 7** | **0%** |
| Phase 5 | 5.1 Chất lượng | 0 / 3 | 0% |
| Phase 5 | 5.2 Tùy chọn | 0 / 2 | 0% |
| Phase 5 | 5.3 Chốt và bàn giao | 0 / 2 | 0% |
| **Tổng** | | **28 / 54** | **52%** |

## Phase 0 – Chuẩn bị

Cổng chuyển phase: user duyệt roadmap và bộ file nền tảng. Chưa qua cổng thì chưa viết code.

**0.1 Brainstorm và chốt quyết định**
- 0.1.1 Chốt nguồn nội dung – Xong
- 0.1.2 Chốt hosting GitHub Pages – Xong
- 0.1.3 Chốt 4 tab, cách xử lý ảnh, tab Hỏi–Đáp – Xong
- 0.1.4 User duyệt roadmap – Xong (2026-12-19)

**0.2 Bộ file nền tảng**
- 0.2.1 Cây thư mục dự án – Xong
- 0.2.2 CLAUDE.md và README.md – Xong
- 0.2.3 docs/roadmap.md và docs/decisions.md – Xong
- 0.2.4 content-guide, design-system, data-schema, pwa-guide – Xong
- 0.2.5 User duyệt bộ file nền tảng – Xong (2026-12-19)

## Phase 1 – Khung PWA

Cổng chuyển phase: app cài được lên điện thoại user từ link GitHub Pages, mở được 3 lá mẫu, user xác nhận giao diện đúng ý.

**1.1 Giao diện nền tối**
- 1.1.1 User gửi ảnh chụp màn hình tham chiếu phong cách – Xong (2 ảnh, 2026-12-19)
- 1.1.2 Chốt bảng màu, font tiếng Việt, cỡ chữ – Xong (3 font đều có subset tiếng Việt, tự host)
- 1.1.3 Thanh 4 tab ở đáy màn hình – Xong

**1.2 PWA và icon**
- 1.2.1 Manifest và service worker để chạy offline – Xong (đã thử offline trên Chrome headless)
- 1.2.2 Icon app đơn giản, đủ kích cỡ iPhone và Android – Xong
- 1.2.3 Màn Giới thiệu kèm credit – Xong

**1.3 Đưa lên mạng và thử trên điện thoại**
- 1.3.1 Tạo repo và bật GitHub Pages – Xong (repo `Ethantrancuong/deviant-moon-tarot`, deploy bằng GitHub Actions)
- 1.3.2 User thử Add to Home Screen – Xong (user xác nhận icon ổn, 2026-12-19)
- 1.3.3 Ba lá mẫu để thử khung (dùng icon illustration SVG) – Xong (nội dung giữ chỗ, đánh dấu `mau: true`)

## Phase 2 – Dữ liệu 78 lá

Cổng chuyển phase: đủ 78 lá, qua kiểm tra tự động, mọi lá nguồn mâu thuẫn đã ghi vào decisions.md.

**2.1 Quy tắc nội dung**
- 2.1.1 Chốt data-schema và content-guide – Xong (2026-12-20)
- 2.1.2 Đối chiếu nguồn, đánh dấu lá nguồn mâu thuẫn – Chưa làm

**2.2 Ẩn chính 22 lá**
- 2.2.1 Ẩn chính 0 đến VII (8 lá) – Xong (2026-12-20)
- 2.2.2 Ẩn chính VIII đến XIV (7 lá) – Xong (2026-12-20)
- 2.2.3 Ẩn chính XV đến XXI (7 lá) – Xong (2026-12-20)

**2.3 Bộ phụ 56 lá**
- 2.3.1 Bộ Gậy 14 lá – Xong (2026-12-20)
- 2.3.2 Bộ Cốc 14 lá – Xong (2026-12-20)
- 2.3.3 Bộ Kiếm 14 lá – Xong (2026-12-20)
- 2.3.4 Bộ Tiền 14 lá – Xong (2026-12-20)

**2.4 Kiểm tra dữ liệu**
- 2.4.1 Kiểm tự động: đủ 78 lá, đủ trường, không trùng – Xong (2026-12-20)
- 2.4.2 Rà xem diễn giải đã bám chi tiết hình chưa – Chưa làm
- 2.4.3 User check mô tả hình với ảnh trong tab Check – Đang làm
- 2.4.4 Viết lại mô tả và diễn giải theo ảnh Deviant Moon, dài và rõ hơn (D-019, D-020) – Xong
- 2.4.5 Viết dài và rõ hơn phần góc nhìn theo chủ đề (lens) – Chưa làm

## Phase 3 – Tab Một lá và Thư viện

Cổng chuyển phase: user thử trên điện thoại, đọc 10 lá bất kỳ ở cả hai tab không lỗi, xác nhận cách trình bày dễ hiểu.

**3.1 Tab Thư viện**
- 3.1.1 Danh sách 78 lá, bộ lọc theo bộ, ô tìm tên – Chưa làm
- 3.1.2 Màn chi tiết lá: mô tả hình, xuôi, ngược – Chưa làm

**3.2 Tab Một lá**
- 3.2.1 Bước chọn chủ đề – Chưa làm
- 3.2.2 Bước chọn lá và chọn xuôi/ngược – Chưa làm
- 3.2.3 Màn kết quả sau khi xác nhận – Chưa làm
- 3.2.4 Lớp góc nhìn theo chủ đề (ẩn chính viết riêng, lá phụ theo bộ) – Chưa làm

**3.3 Thử trên điện thoại**
- 3.3.1 User dùng thử và báo lỗi – Chưa làm

## Phase 4 – Trải bài và Hỏi–Đáp

Cổng chuyển phase: user chạy thử một trải 3 lá, một trải 10 lá và mỗi nhóm câu hỏi một lần, kết quả đọc hợp lý.

**4.1 Tab Trải bài**
- 4.1.1 Chọn chủ đề, số lá 3–10, đặt tên vị trí hoặc dùng mẫu – Chưa làm
- 4.1.2 Nhập từng lá theo vị trí kèm xuôi/ngược – Chưa làm
- 4.1.3 Cái nhìn chung của cả trải – Chưa làm
- 4.1.4 Thử với trải 3, 5, 10 lá – Chưa làm

**4.2 Tab Hỏi–Đáp**
- 4.2.1 Soạn nhóm câu hỏi mẫu, user chọn – Chưa làm
- 4.2.2 Viết mẫu trả lời cho từng nhóm – Chưa làm
- 4.2.3 Màn chọn câu hỏi, chọn 1–3 lá, kết quả – Chưa làm
- 4.2.4 User dùng thử và báo lỗi – Chưa làm

## Phase 5 – Hoàn thiện và phát hành

Cổng chuyển phase: user dùng một tuần trên điện thoại không gặp lỗi chặn.

**5.1 Chất lượng**
- 5.1.1 Kiểm tiếng Việt: dấu, font, xuống dòng trên màn nhỏ – Chưa làm
- 5.1.2 Tốc độ, offline, cập nhật phiên bản – Chưa làm
- 5.1.3 Chạy thử iPhone và Android – Chưa làm

**5.2 Tùy chọn**
- 5.2.1 Nạp ảnh bộ bài của user, chỉ lưu trong máy – Chưa làm
- 5.2.2 Lưu lịch sử trải bài trong máy – Chưa làm

**5.3 Chốt và bàn giao**
- 5.3.1 Rà credit tác giả và ghi chú nguồn – Chưa làm
- 5.3.2 Hướng dẫn cập nhật nội dung về sau – Chưa làm
