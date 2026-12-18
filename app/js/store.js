// Lưu lựa chọn nhẹ trong máy (localStorage). Mọi thao tác bọc try/catch vì có chế độ không cho lưu.
const KEY = "dm:v1";

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

export const store = {
  get(k, fallback = null) {
    const v = read()[k];
    return v === undefined ? fallback : v;
  },
  set(k, v) {
    try {
      const s = read();
      s[k] = v;
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {
      /* bỏ qua */
    }
  },
};
