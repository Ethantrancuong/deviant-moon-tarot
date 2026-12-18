# Data schema

Dữ liệu là JSON thuần, nằm trong `app/data/`. App đọc bằng `fetch`, service worker cache lại để chạy offline.

## File

| File | Nội dung |
| --- | --- |
| `cards/major.json` | 22 lá ẩn chính |
| `cards/wands.json`, `cups.json`, `swords.json`, `pentacles.json` | 14 lá mỗi bộ |
| `lenses/major.json` | góc nhìn theo chủ đề cho ẩn chính, riêng từng lá |
| `lenses/suits.json` | góc nhìn theo bộ × chủ đề cho lá phụ |
| `themes.json` | danh sách chủ đề |
| `qa.json` | nhóm câu hỏi mẫu và mẫu trả lời (Phase 4) |
| `spreads.json` | mẫu trải bài, tên vị trí (Phase 4) |

## Mã lá

- Ẩn chính: `maj-00` đến `maj-21`.
- Lá phụ: `wands-01` đến `wands-14` (tương tự `cups-`, `swords-`, `pentacles-`). 01 = Át, 11 = Tiểu Đồng, 12 = Hiệp Sĩ, 13 = Hoàng Hậu, 14 = Quốc Vương.

## Một lá

```json
{
  "id": "maj-00",
  "ten": { "vi": "Kẻ Khờ", "en": "The Fool" },
  "loai": "major",
  "bo": null,
  "so": "0",
  "tuKhoa": { "xuoi": ["...", "..."], "nguoc": ["...", "..."] },
  "moTaHinh": {
    "tongQuan": "1 câu về bố cục và không khí lá bài",
    "chiTiet": [
      { "id": "h1", "noiDung": "..." },
      { "id": "h2", "noiDung": "..." }
    ]
  },
  "xuoi": {
    "tomTat": "...",
    "y": [
      { "noiDung": "...", "loai": "tu_hinh", "dua_tren": ["h1"] },
      { "noiDung": "...", "loai": "truyen_thong", "dua_tren": [] }
    ]
  },
  "nguoc": { "tomTat": "...", "y": [] },
  "doTinCay": "cao",
  "ghiChuNguon": "Đối chiếu: [tên các trang/nguồn], không chép nội dung"
}
```

| Trường | Quy tắc |
| --- | --- |
| `loai` | `major` hoặc `minor` |
| `bo` | `wands`, `cups`, `swords`, `pentacles`, hoặc `null` với ẩn chính |
| `so` | ẩn chính: chuỗi `"0"`–`"21"`; lá phụ: số 1–14 |
| `tuKhoa.*` | tối đa 5 từ |
| `moTaHinh.chiTiet` | 3–6 mục, id duy nhất trong lá |
| `y[].loai` | `tu_hinh` (bắt buộc có `dua_tren`) hoặc `truyen_thong` |
| `y[].dua_tren` | mảng id chi tiết hình có thật trong cùng lá |
| `doTinCay` | `cao`, `trung`, `thap`; `thap` phải có mục trong decisions.md |

## Góc nhìn theo chủ đề

`lenses/major.json`:

```json
{ "maj-00": { "tinh-cam": { "xuoi": "...", "nguoc": "..." }, "su-nghiep": { "xuoi": "...", "nguoc": "..." } } }
```

`lenses/suits.json`:

```json
{ "cups": { "tinh-cam": { "xuoi": "...", "nguoc": "..." } } }
```

App ghép: ý riêng của lá + góc nhìn theo chủ đề (ẩn chính: theo lá; lá phụ: theo bộ).

## Chủ đề

```json
[ { "id": "tinh-cam", "ten": "Tình cảm", "bieuTuong": "heart", "ghiChu": null },
  { "id": "suc-khoe", "ten": "Sức khỏe", "bieuTuong": "leaf", "ghiChu": "Góc nhìn tham khảo, không thay lời bác sĩ." } ]
```

## Kiểm tra tự động (`tools/validate-data.mjs`, task 2.4.1)

1. Đúng 78 lá, id duy nhất, đủ 22 + 4×14.
2. Mỗi lá đủ trường bắt buộc, `tuKhoa` ≤ 5 từ.
3. Mọi `dua_tren` trỏ tới id có thật; ý `tu_hinh` không để trống `dua_tren`.
4. Mỗi ý ≤ 30 từ.
5. Mỗi chủ đề có góc nhìn cho đủ 22 ẩn chính và đủ 4 bộ.
6. Không còn chuỗi `...` hoặc `TODO`.
