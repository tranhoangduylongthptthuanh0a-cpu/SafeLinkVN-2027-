# Báo Cáo Nâng Cấp: `SafeLinkVN_KHKT_2026-2027_KyNguyenVuonMinh`

Tài liệu này tóm tắt sự khác biệt vượt trội giữa bản gốc cũ (`D:\My Project\SafeLinkVN_KHKT_2026-2027`, dựa trên bản starter ban đầu của `SafeLinkVN`) và bản nâng cấp toàn diện (`D:\My Project\SafeLinkVN_KHKT_2026-2027_KyNguyenVuonMinh`, xây dựng từ `SafeLinkVN-2027-` mới nhất).

## 1. So sánh tổng quan

| Tiêu chí | Bản cũ (`SafeLinkVN_KHKT_2026-2027`) | Bản nâng cấp (`KyNguyenVuonMinh`) |
| --- | --- | --- |
| **Giao diện Web** | Giao diện starter đơn giản (`SafeLinkVN_Starter/templates/index.html`) | Thiết kế lại toàn diện trong `docs/` với bố cục responsive 3 breakpoint (`980px`, `760px`, `420px`) |
| **Hỗ trợ mọi độ tuổi** | Cỡ chữ cố định, chỉ chế độ sáng | Nút chuyển **Chữ vừa / Chữ lớn**, **Sáng / Tối**, `skip-link`, `prefers-reduced-motion`, thông điệp tiếng Việt dễ hiểu |
| **Chế độ kiểm tra** | Kiểm tra URL cơ bản | 5 tab hoàn chỉnh: **Kiểm tra URL · Tin nhắn · Mã QR · Danh sách · Số liệu** |
| **Xử lý link rút gọn ẩn đích** | Chưa tách biệt rõ trạng thái `opaque_shortener` | Đồng bộ 3 mức cảnh báo + hiển thị **`Ẩn đích`** trên thước đo nguy cơ, bảng danh sách và bản sao tóm tắt |
| **Tiện ích mở rộng (Extension)** | Bản cơ bản | Nâng cấp `popup.html`, `popup.css`, `popup.js` (nút **Dán** clipboard 1 chạm, hiển thị **`Trạng thái: Ẩn tên miền đích`**, cảnh báo hover thông minh) |
| **Khởi chạy 1 chạm** | Phải mở terminal cài Python/Flask | Có sẵn **`START_SAFELINK_VN.bat`** (tự mở web ngoại tuyến hoặc chạy `server.js` nếu đã có Express) |
| **Hạ tầng chạy** | Chỉ Python starter | Song song cả **Web tĩnh ngoại tuyến (`docs/`)**, **Node.js/Express (`server.js`, `package.json`, `bun.lock`)**, và **Python ML đầy đủ (`app.py`, `train_model.py`, `models.py`, `scripts/`, `tests/`)** |
| **Hồ sơ KHKT** | Nằm rải rác ở thư mục gốc | Sắp xếp gọn trong `khkt_docs/` (giữ nguyên liên kết ảnh tương đối `figures/...`, gồm cả `.docx`, `.md`, `.zip`) |
| **Bản cũ dự phòng** | — | Lưu nguyên vẹn tại `_legacy_starter/` (đã loại bỏ `.venv` nặng) để tiện đối chiếu khi cần |

## 2. Cách sử dụng nhanh

### Cách 1 — Mở ngay không cần cài đặt (Khuyên dùng cho mọi độ tuổi)
- Nhấp đúp **`START_SAFELINK_VN.bat`** (hoặc mở trực tiếp **`docs/index.html`** bằng Chrome/Edge/Firefox).
- Toàn bộ phân tích URL, tin nhắn, danh sách, mã QR và giải thích AI chạy **100% ngoại tuyến** trong trình duyệt.

### Cách 2 — Chạy qua Node.js/Express
```powershell
npm install
npm start
```
Sau đó mở `http://localhost:3000`.

### Cách 3 — Chạy backend & kiểm thử Python
```powershell
pip install -r requirements.txt
pytest tests/test_safelink.py
python app.py
```

## 3. Đồng bộ mã nguồn với `SafeLinkVN-2027-`
Thư mục này đã tích hợp:
- Giao diện web & tiện ích mở rộng thiết kế lại từ commit `1c04c11`.
- Bộ mã nguồn Python, `feature_extraction.py`, `models.py`, `train_model.py`, `scripts/`, `tests/` và sửa lỗi engine từ `SafeLinkVN` (`17ea3f8`, hợp nhất tại `181461a`).
- Toàn bộ hồ sơ KHKT 2026–2027 trong `khkt_docs/` (`68b680b`, `8943654`).
- Đồng bộ hiển thị 3 mức & `Ẩn đích` (`opaque_shortener`) trực tiếp vào `docs/index.html` mới.
