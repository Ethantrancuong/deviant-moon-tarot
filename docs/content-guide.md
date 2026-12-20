# Content guide – quy tắc viết nội dung 78 lá

Áp dụng cho mọi lá ở Phase 2. Mục tiêu: người đọc nhìn lá bài và hiểu vì sao lá mang ý nghĩa đó.

## 1. Mỗi lá có 4 khối

| Khối | Nội dung | Độ dài |
| --- | --- | --- |
| Mô tả hình | tổng quan 2–3 câu, chỉ tả điều nhìn thấy trên ảnh Deviant Moon (D-020) + 3–6 chi tiết nhìn thấy trên lá, mỗi chi tiết có id `h1`, `h2`... | mỗi chi tiết 1–2 câu đủ chủ vị, nói rõ vị trí, màu, hành động |
| Diễn giải xuôi | tóm tắt 1–2 câu + 2–4 ý | mỗi ý 20–60 từ, câu hoàn chỉnh; ý có hình thường 30–50 từ (D-019) |
| Diễn giải ngược | tóm tắt 1–2 câu + 2–4 ý | mỗi ý 20–60 từ, câu hoàn chỉnh; ý có hình thường 30–50 từ (D-019) |
| Góc nhìn theo chủ đề | 1 đoạn cho mỗi chủ đề và chiều xuôi/ngược | 2–3 câu, nêu lý do rồi gợi ý việc nên làm |

## 2. Bám sát hình

- Mỗi ý diễn giải ghi rõ nó dựa trên chi tiết hình nào (`dua_tren: ["h1", "h3"]`). App hiện dạng: "Vì thấy [chi tiết], nên [ý nghĩa]".
- Ý có trong truyền thống Tarot nhưng không thấy trên hình: gắn `loai: "truyen_thong"` và app ghi nhãn "Ý truyền thống".
- Không bịa chi tiết hình. Không chắc một chi tiết có trên lá hay không: bỏ chi tiết đó và ghi vào `decisions.md`.

## 3. Bản quyền

- Sách hướng dẫn kèm bộ bài và cuốn sách 340 trang của Patrick Valenza (U.S. Games Systems) có bản quyền.
- Chỉ dùng nguồn để hiểu ý, rồi viết lại bằng cách diễn đạt và cấu trúc câu của mình. Không dịch sát câu, không giữ trình tự ý của một nguồn duy nhất.
- Không trích câu dài từ bất kỳ nguồn nào. Đối chiếu ít nhất 2 nguồn cho mỗi lá.
- Ghi `ghiChuNguon` cho mỗi lá: các nguồn đã đối chiếu (tên trang, không chép nội dung).

## 4. Giọng văn

- Rõ và đủ ý, ngôn ngữ đời thường, viết thành câu hoàn chỉnh. Không dùng kiểu rút gọn "hình ảnh: ý nghĩa"; nói hình ảnh nói lên điều gì và vì sao, rồi nêu điều đó có thể áp vào đời sống ra sao. Dùng "có thể", "thường gợi ý"; tránh phán chắc chắn về tương lai.
- Chiều ngược không mặc định là "xấu". Mô tả theo đúng nguồn: bị chặn, quá mức, hướng vào trong, hoặc ngược lại của ý xuôi.
- Tên lá và tên bộ luôn viết tiếng Anh (D-016): The Fool, Ace of Cups, Wands. Không dịch tên lá sang tiếng Việt, kể cả trong câu diễn giải. Phần còn lại viết tiếng Việt.

## 5. Thuật ngữ (đề xuất, chốt ở task 2.1.1)

Tên lá theo bộ gốc. Nếu tên lá Deviant Moon khác tên phổ biến, ghi vào `decisions.md`.

| Bộ | Tên Việt |
| --- | --- |
| Wands | Gậy |
| Cups | Cốc |
| Swords | Kiếm |
| Pentacles | Tiền |

Bậc cung đình: Page – Tiểu Đồng, Knight – Hiệp Sĩ, Queen – Hoàng Hậu, King – Quốc Vương. Ace – Át.

Ẩn chính: 0 Kẻ Khờ, I Nhà Ảo Thuật, II Nữ Tư Tế, III Nữ Hoàng (Empress), IV Hoàng Đế, V Giáo Hoàng, VI Cặp Đôi (Lovers), VII Cỗ Xe, VIII Sức Mạnh, IX Ẩn Sĩ, X Bánh Xe Vận Mệnh, XI Công Lý, XII Người Treo Ngược, XIII Thần Chết, XIV Tiết Độ, XV Ác Quỷ, XVI Tòa Tháp, XVII Ngôi Sao, XVIII Mặt Trăng, XIX Mặt Trời, XX Phán Xét, XXI Thế Giới.

## 6. Chủ đề

7 chủ đề: Tình cảm, Sức khỏe, Học hành, Gia đình, Sự nghiệp, Mối quan hệ, Lời khuyên tư vấn. Có thể thêm chủ đề sau, chỉ thêm vào `themes.json` và `lenses/`.

- Ẩn chính: viết riêng góc nhìn cho từng lá, mỗi chủ đề, mỗi chiều.
- Lá phụ: viết góc nhìn theo bộ × chủ đề (giọng chung của bộ), ghép với ý riêng của lá.
- Chủ đề Sức khỏe luôn kèm dòng nhắc: đây là góc nhìn tham khảo, không thay lời bác sĩ.

## 7. Hỏi–Đáp

Nhóm câu hỏi mẫu chốt ở task 4.2.1 (ví dụ: Có/Không, Nên hay không, Khi nào, Người kia nghĩ gì, Điều đang cản trở). Mỗi nhóm có mẫu trả lời gồm: nghiêng về hướng nào, lý do bám chi tiết hình, một lưu ý.

## 8. Checklist kiểm một lá

- [ ] Đủ 4 khối, mô tả hình có 3–6 chi tiết có id
- [ ] Mỗi ý xuôi/ngược có `dua_tren` hợp lệ hoặc nhãn `truyen_thong`
- [ ] Không câu nào là dịch sát hoặc chép lại một nguồn
- [ ] Mỗi ý ≤ 60 từ, đọc một lần là hiểu; từ khóa ≤ 5 mỗi chiều
- [ ] Dấu tiếng Việt đúng, tên lá viết tiếng Anh
- [ ] `doTinCay` và `ghiChuNguon` đã điền
