# Decisions

Nhật ký quyết định. Trạng thái: **Chốt** (user đã đồng ý) hoặc **Đề xuất** (chờ user duyệt).

| ID | Ngày | Quyết định | Trạng thái |
| --- | --- | --- | --- |
| D-001 | 2026-12-19 | Nguồn nội dung: Claude đối chiếu nhiều nguồn và viết lại bằng tiếng Việt, user không duyệt lại từng lá. Không chép nguyên văn sách của Patrick Valenza (có bản quyền). | Chốt |
| D-002 | 2026-12-19 | Hosting: GitHub Pages, link HTTPS cố định, chạy offline. | Chốt |
| D-003 | 2026-12-19 | Ảnh lá bài: bản công khai không chứa ảnh gốc, ghi credit tác giả và US Games ở màn Giới thiệu. Tùy chọn Phase 5: user tự nạp ảnh bộ bài của mình, chỉ lưu trong máy. Lý do: GitHub Pages là trang công khai nên đưa ảnh lên đó là phân phối công khai, kể cả khi chỉ dùng cá nhân. | Chốt |
| D-004 | 2026-12-19 | 4 tab: Một lá, Trải bài, Hỏi–Đáp, Thư viện 78 lá. | Chốt |
| D-005 | 2026-12-19 | Tab Hỏi–Đáp: nhóm câu hỏi mẫu, chọn 1–3 lá, trả lời theo kiểu câu hỏi. Danh sách nhóm chốt ở task 4.2.1. | Chốt |
| D-006 | 2026-12-19 | Khi chưa có ảnh lá bài, dùng icon illustration SVG tự vẽ theo hệ trong design-system.md. | Chốt |
| D-007 | 2026-12-19 | Phong cách giao diện theo 2 ảnh tham chiếu user gửi: nền tối, tiêu đề serif lớn, nhãn mono, thẻ gradient có grain, thanh tab dưới đáy. Chỉ lấy tinh thần, không dùng asset hay logo của app gốc. | Chốt |
| D-008 | 2026-12-19 | Stack: vanilla HTML/CSS/ES modules, dữ liệu JSON, không build step. Lý do: deploy đơn giản lên GitHub Pages, user tự sửa nội dung dễ, ít thứ hỏng. Đánh đổi: tự quản lý state và router nhỏ. | Chốt (2026-12-19) |
| D-009 | 2026-12-19 | Font: Fraunces cho tiêu đề, Be Vietnam Pro cho nội dung, JetBrains Mono cho nhãn. Tự host (không gọi Google Fonts) để chạy offline. Đã xác nhận cả 3 font có subset tiếng Việt (task 1.1.2). | Chốt (2026-12-19) |
| D-010 | 2026-12-19 | Repo công khai (GitHub Pages miễn phí). Repo riêng tư cần gói GitHub trả phí. | Chốt (2026-12-19) |
| D-011 | 2026-12-19 | Góc nhìn theo chủ đề: ẩn chính viết riêng từng lá, lá phụ viết theo bộ × chủ đề. | Chốt (trong roadmap) |
| D-012 | 2026-12-19 | Chủ đề Sức khỏe luôn hiện dòng nhắc đây là góc nhìn tham khảo, không thay lời bác sĩ. | Chốt (trong roadmap) |
| D-013 | 2026-12-19 | App deploy từ thư mục `app/` bằng GitHub Actions, vì `docs/` chứa file dự án không đưa lên mạng. | Chốt (2026-12-19) |
| D-014 | 2026-12-19 | Icon illustration ẩn chính: Phase 1 vẽ 2 lá mẫu (0 Kẻ Khờ, XVIII Mặt Trăng) và dùng biểu tượng dự phòng cho các lá còn lại. 20 lá còn lại được vẽ cùng lúc nhập dữ liệu ẩn chính ở Phase 2.2. Lá phụ đã có đủ bố cục theo bộ. | Chốt |
| D-015 | 2026-12-19 | Phiên bản cache của service worker sinh bằng `node tools/gen-precache.mjs` (băm nội dung file), chạy mỗi lần trước khi phát hành. | Chốt |
| D-016 | 2026-12-19 | Tên lá bài hiển thị hoàn toàn bằng tiếng Anh (The Fool, Ace of Cups, Queen of Swords), gồm cả bộ lọc (Major Arcana, Wands, Cups, Swords, Pentacles) và ô tìm kiếm (gõ tên Anh). Mọi nội dung còn lại vẫn tiếng Việt. Dữ liệu `ten` là một chuỗi tiếng Anh, bỏ `ten.vi`. Nhãn bậc cung đình trên hình: A, P, Kn, Q, K. | Chốt (user, 2026-12-19) |
| D-017 | 2026-12-19 | Nguồn chi tiết hình: user chọn chỉ dựa vào chữ trên mạng. Kiểm tra thử (The Fool, The Moon) cho thấy các trang web gần như chỉ nêu ý nghĩa, phần mô tả hình thường lấy từ Rider-Waite-Smith, không phải Deviant Moon. Không viết mô tả hình theo suy đoán. 2026-12-20: user dán mô tả hình 22 lá Ẩn chính từ nguồn ngoài (không rõ nguồn gốc, nhiều lá giống Rider-Waite-Smith). Chốt: dùng làm nguồn chi tiết hình, viết lại bằng lời mới, đánh dấu `doTinCay: thap` cho mọi lá dùng nguồn này; app hiện banner "độ tin cậy thấp". Cùng ngày user dán tiếp mô tả hình 56 lá bộ phụ, dùng cùng cách. Bản gốc dán không đưa vào repo. | Chốt (2026-12-20) |
| D-018 | 2026-12-20 | User cấp phép dùng ảnh lá bài từ trang dich.kabala.vn. Trang chặn công cụ đọc web (robots), và quyền dùng ảnh thuộc nhà phát hành bộ bài nên lời cấp phép của user chưa đủ để đưa ảnh vào repo public. Giữ nguyên: không đưa ảnh gốc vào `app/` hay repo; làm chế độ user tự nạp ảnh vào máy (IndexedDB trên thiết bị, không lên GitHub). 2026-12-20: user gửi ảnh chụp 78 lá từ điện thoại, đã cắt và đóng gói thành file JSON nằm ngoài repo; Thư viện có nút "Nạp ảnh từ file". Phát hiện nhiều mô tả hình user dán không khớp ảnh thật (vd Ace of Cups, 3 of Cups, 6 of Cups, Ace of Wands), cần viết lại mô tả từ ảnh. | Chốt (2026-12-20) |
| D-019 | 2026-12-20 | User góp ý: mô tả và lời khuyên đang quá gọn, khó hiểu. Chốt: viết dài và rõ hơn (ý 25–60 từ, câu hoàn chỉnh, tổng quan 2–3 câu), nới giới hạn 30 → 60 từ trong schema và validator. Viết lại toàn bộ sau khi user check xong tab Check, vì mô tả hình sẽ đổi theo ảnh. Thêm tab Check (tab 5, tạm thời) để user đối chiếu từng lá. Ảnh lá bài: cắt bỏ thanh tên dưới và số La Mã trên, phóng 2x (FSRCNN) có làm nét. Giao diện đổi sang tông ấm nâu-vàng-xanh rêu cho hợp ảnh. | Chốt (2026-12-20) |
| D-020 | 2026-12-21 | User báo toàn bộ mô tả hình đang tả bộ Rider-Waite, không phải Deviant Moon. Chốt: bỏ hết mô tả ngoài đã dán (chưa từng đúng với ảnh), Claude nhìn từng ảnh trong 78 lá và viết lại `moTaHinh` + diễn giải xuôi/ngược theo D-019. `doTinCay` = `trung` (viết từ ảnh độ phân giải thấp, chờ user duyệt ở tab Check). Trạng thái Check lưu ở khóa mới `check2` để bỏ các đánh dấu cũ. Lens theo chủ đề giữ nguyên vì chỉ dựa nghĩa Tarot, sẽ viết dài hơn ở bước sau. | Chốt (2026-12-21) |

## Lá nguồn mâu thuẫn

Chưa có. Ghi từ task 2.1.2 theo mẫu: mã lá, chi tiết mâu thuẫn, các nguồn, cách xử lý.
