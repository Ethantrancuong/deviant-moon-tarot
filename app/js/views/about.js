import { head } from "../ui/layout.js";

export const APP_VERSION = "0.1.0";

export function renderAbout(root, { data }) {
  root.innerHTML = `
    ${head("Giới thiệu", "Về ứng dụng này")}
    <section class="panel"><span class="label">Mục đích</span>
      <p>Ứng dụng cá nhân giúp học và đọc ý nghĩa 78 lá bộ Tarot Deviant Moon bằng tiếng Việt.</p></section>
    <section class="panel"><span class="label">Bản quyền và credit</span>
      <p>Deviant Moon Tarot do Patrick Valenza sáng tác, U.S. Games Systems, Inc. phát hành. Ảnh lá bài và sách hướng dẫn thuộc bản quyền của tác giả và nhà phát hành.</p>
      <p style="margin-top:10px">Ứng dụng không chứa ảnh gốc. Hình lá bài ở đây là icon illustration tự vẽ. Mô tả và diễn giải là bản viết lại bằng tiếng Việt từ nhiều nguồn tham khảo, chỉ phục vụ học tập cá nhân. Hãy mua bộ bài và sách chính thức để ủng hộ tác giả.</p></section>
    <section class="panel"><span class="label">Lưu ý</span>
      <p>Nội dung mang tính tham khảo, không thay lời khuyên của bác sĩ, luật sư hay chuyên gia tài chính.</p></section>
    <section class="panel"><span class="label">Phiên bản</span>
      <p>${APP_VERSION} · bản thử khung, có ${data.cards.length}/${data.total} lá (nội dung mẫu).</p></section>`;
}
