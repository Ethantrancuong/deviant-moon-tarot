# Design system

Mọi giá trị màu dưới đây là xấp xỉ từ 2 ảnh tham chiếu, chốt ở task 1.1.2.

## 1. Phong cách tham chiếu

Từ 2 ảnh user gửi, chỉ lấy tinh thần, không dùng asset hay logo của app gốc:

- Ảnh 1 (nền indigo): nền gần đen ánh tím, chấm sao nhỏ, tiêu đề serif lớn màu kem, nhãn mono in hoa nhỏ, thẻ bài gradient xanh–tím có grain, thanh tab dưới đáy với nút tròn nổi ở giữa.
- Ảnh 2 (nền navy): nền navy than, tiêu đề serif đậm cỡ lớn, nút chọn dạng pill (đang chọn: gradient xanh–tím), khung bo góc lớn viền mảnh, illustration phẳng có grain, tab dưới đáy gồm icon và chữ nhỏ.

Áp dụng: nền indigo tối, bề mặt navy, tiêu đề serif kem, nhãn mono, pill gradient, thẻ bài có grain.

## 2. Màu

| Token | Giá trị | Dùng cho |
| --- | --- | --- |
| `--bg` | `#0E0824` | nền chính |
| `--surface` | `#1A1730` | khung, thẻ nội dung |
| `--surface-2` | `#25213F` | thanh tab, ô chọn |
| `--line` | `rgba(255,255,255,.10)` | viền mảnh |
| `--text` | `#F1EDD8` | chữ chính (kem) |
| `--text-dim` | `#A9A3C4` | chữ phụ |
| `--accent-from` / `--accent-to` | `#3F4EE8` / `#A15CF5` | pill đang chọn, nút chính |
| `--gold` | `#E6C37A` | điểm nhấn, biểu tượng ẩn chính |

Màu theo bộ (nền thẻ illustration):

| Bộ | Gradient |
| --- | --- |
| Ẩn chính | `#3B1F7A` → `#0E0824`, biểu tượng vàng |
| Gậy (Wands) | `#F29A6B` → `#D9567A` |
| Cốc (Cups) | `#5CC8F0` → `#5B6CF0` |
| Kiếm (Swords) | `#B8C4F5` → `#6B74B8` |
| Tiền (Pentacles) | `#D9B26B` → `#7A9B6B` |

Độ tương phản chữ chính trên nền ≥ 7:1; chữ phụ ≥ 4.5:1.

## 3. Chữ

| Vai trò | Font (đề xuất D-009) | Cỡ trên điện thoại |
| --- | --- | --- |
| Tiêu đề | Fraunces | 28–34 px |
| Nội dung | Be Vietnam Pro | 15 px, dòng 22 px |
| Nhãn | JetBrains Mono, in hoa, giãn chữ 0.12em | 11 px |

- Chữ vừa đủ: mỗi màn tối đa 1 tiêu đề lớn, đoạn nội dung ≤ 4 dòng trước khi có nút "Xem thêm".
- Tự host font (`app/fonts/`), kiểm có subset tiếng Việt trước khi chốt.

## 4. Khung màn hình

- Một cột, lề 20 px, khoảng cách giữa khối 16–24 px, bo góc 20 px cho thẻ lớn.
- Thanh tab dưới đáy 4 mục: **Một lá**, **Trải bài**, **Hỏi–Đáp**, **Thư viện**. Mục đang chọn sáng và có chấm nhỏ; vùng bấm ≥ 44 px.
- Tôn trọng safe area (`env(safe-area-inset-*)`) cho iPhone.
- Hỗ trợ `prefers-reduced-motion`: tắt hiệu ứng lật và lấp lánh.

## 5. Thành phần

| Thành phần | Mô tả |
| --- | --- |
| Pill chọn | Chủ đề, chiều xuôi/ngược, bộ lọc; đang chọn dùng gradient |
| Bộ chọn lá | Hàng pill lọc: Tất cả / Ẩn chính / Gậy / Cốc / Kiếm / Tiền, ô tìm tên, lưới thẻ nhỏ |
| Thẻ lá | Tỉ lệ 2:3, bo 20 px, illustration + số La Mã/số + tên Việt và Anh |
| Khối nội dung | Tiêu đề nhãn mono, mô tả hình dạng danh sách, mỗi ý kèm chip chi tiết hình mà nó dựa trên |
| Nút chính | Pill gradient, chữ kem |

## 6. Hệ icon illustration cho lá bài (khi chưa có ảnh)

Sinh bằng SVG trong code (`app/js/ui/card-art.js`), không cần file ảnh. Tất cả là thiết kế gốc, không sao chép tranh Deviant Moon.

- **Khung**: thẻ 2:3, gradient theo bộ, grain bằng `feTurbulence`, vài chấm sao.
- **Lá phụ số (Át–10)**: xếp đúng số biểu tượng của bộ (cốc, gậy, kiếm, đồng xu) theo bố cục pip; Át là một biểu tượng lớn giữa thẻ.
- **Lá cung đình**: biểu tượng của bộ ở dưới, phía trên là dấu hiệu bậc: Tiểu Đồng – ngôi sao nhỏ, Hiệp Sĩ – mũ giáp, Hoàng Hậu – vương miện thấp, Quốc Vương – vương miện cao.
- **22 ẩn chính**, mỗi lá một biểu tượng vàng đơn giản:

| Lá | Biểu tượng | Lá | Biểu tượng |
| --- | --- | --- | --- |
| 0 Kẻ Khờ | vách đá nhỏ và ngôi sao | XII Người Treo Ngược | vòng sáng và hình đảo ngược |
| I Nhà Ảo Thuật | ký hiệu vô cực và đũa | XIII Thần Chết | lưỡi hái và đóa hoa |
| II Nữ Tư Tế | trăng lưỡi liềm giữa hai cột | XIV Tiết Độ | hai cốc rót vào nhau |
| III Nữ Hoàng | đóa hoa | XV Ác Quỷ | cặp sừng và dây xích |
| IV Hoàng Đế | vương miện trên ngai | XVI Tòa Tháp | tòa tháp và tia chớp |
| V Giáo Hoàng | chìa khóa chéo | XVII Ngôi Sao | ngôi sao tám cánh |
| VI Cặp Đôi | hai vòng tròn lồng nhau | XVIII Mặt Trăng | mặt trăng và hai tháp |
| VII Cỗ Xe | bánh xe và hai trăng lưỡi liềm | XIX Mặt Trời | mặt trời |
| VIII Sức Mạnh | vô cực và đầu sư tử đơn giản | XX Phán Xét | chiếc kèn |
| IX Ẩn Sĩ | chiếc đèn lồng | XXI Thế Giới | vòng nguyệt quế |
| X Bánh Xe Vận Mệnh | bánh xe | | |
| XI Công Lý | cán cân | | |

- **Chiều ngược**: xoay thẻ 180° và hiện nhãn mono "NGƯỢC".
- **Ảnh thật** (task 5.2.1): nếu user nạp ảnh bộ bài của mình, ảnh thay icon, lưu trong máy (IndexedDB), không đưa lên repo.

## 7. Icon app

Đơn giản: trăng lưỡi liềm vàng trên nền gradient indigo, vài ngôi sao nhỏ, bo góc. Xuất đủ kích cỡ ở task 1.2.2 (xem `pwa-guide.md`). Không dùng hình từ bộ bài gốc.
